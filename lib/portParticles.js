const VERTEX = `
attribute vec3 aPosition;
attribute vec3 aColor;
attribute float aSeed;
attribute float aSize;
uniform vec2 uViewport;
uniform vec2 uCenter;
uniform vec3 uCamera;
uniform vec3 uCameraRight;
uniform vec3 uCameraUp;
uniform vec3 uCameraForward;
uniform vec2 uPointer;
uniform float uFocal;
uniform float uInteract;
uniform float uTime;
uniform float uDpr;
varying vec3 vColor;
varying float vOpacity;
varying float vAngle;
varying float vOutline;

void main() {
  float phase = aSeed * 6.283185;
  float wave = (1.0 - smoothstep(0.04, 0.42, abs(aPosition.y))) * step(0.1, length(aPosition.xz));
  vec3 position = aPosition;
  position.y += wave * sin(position.z * 0.46 + position.x * 0.22 - uTime * 1.5) * 0.15;
  vec3 relative = position - uCamera;
  float depth = dot(relative, uCameraForward);
  if (depth < 2.0) {
    gl_Position = vec4(2.0, 2.0, 0.0, 1.0);
    gl_PointSize = 1.0;
    return;
  }
  vec2 projected = vec2(dot(relative, uCameraRight), -dot(relative, uCameraUp));
  vec2 onScreen = uCenter + projected * uFocal / depth;
  vec2 delta = onScreen - uPointer;
  float proximity = (1.0 - smoothstep(0.0, min(132.0, uViewport.x * 0.22), length(delta))) * uInteract;
  onScreen += delta / max(length(delta), 14.0) * proximity * (8.0 + 18.0 * aSeed);
  // Keep point depths: front faces must occlude rear faces, even while orbiting.
  gl_Position = vec4(onScreen.x / uViewport.x * 2.0 - 1.0, 1.0 - onScreen.y / uViewport.y * 2.0, 142.0 / 138.0 - 560.0 / (138.0 * depth), 1.0);
  float shimmer = 0.94 + 0.06 * sin(uTime * 0.7 + phase);
  float fog = 1.0 - smoothstep(58.0, 108.0, depth);
  vOpacity = min(0.98, (0.86 + 0.12 * aSeed) * fog * shimmer + proximity * 0.2);
  vec3 lit = pow(aColor, vec3(0.9)) * 1.16;
  vColor = mix(lit, vec3(1.0, 0.85, 0.65), proximity * 0.57);
  vAngle = aSeed * 6.28 + uTime * (0.06 + proximity * 0.4);
  vOutline = max(step(0.94, aSeed), smoothstep(0.3, 0.9, proximity));
  float perspective = clamp(52.0 / depth, 0.48, 1.55);
  float scale = clamp(uViewport.x / 1000.0, 0.74, 1.28);
  gl_PointSize = uDpr * scale * perspective * (0.85 + aSize * 1.7 + proximity * 2.9);
}
`;

const FRAGMENT = `
precision mediump float;
varying vec3 vColor;
varying float vOpacity;
varying float vAngle;
varying float vOutline;

void main() {
  vec2 coordinate = (gl_PointCoord - 0.5) * 2.0;
  float dotAlpha = 1.0 - smoothstep(0.4, 0.98, length(coordinate));
  vec2 p = mat2(cos(vAngle), -sin(vAngle), sin(vAngle), cos(vAngle)) * coordinate;
  float triangle = max(-p.y - 0.39, abs(p.x) * 0.866 + p.y * 0.5 - 0.39);
  float edgeAlpha = (1.0 - smoothstep(-0.02, 0.16, triangle)) * smoothstep(-0.42, -0.17, triangle);
  float alpha = mix(dotAlpha, edgeAlpha, vOutline) * vOpacity;
  if (alpha < 0.18) discard;
  gl_FragColor = vec4(vColor, alpha);
}
`;

const TARGET = [2, 4.8, 0];

// An invisible surface pass hides the rear of the ship between the particles.
// The visible scene is still drawn entirely with points.
const SURFACE_VERTEX = `
attribute vec3 aPosition;
uniform vec2 uViewport;
uniform vec2 uCenter;
uniform vec3 uCamera;
uniform vec3 uCameraRight;
uniform vec3 uCameraUp;
uniform vec3 uCameraForward;
uniform float uFocal;
void main() {
  vec3 relative = aPosition - uCamera;
  float depth = dot(relative, uCameraForward);
  vec2 projected = vec2(dot(relative, uCameraRight), -dot(relative, uCameraUp));
  vec2 screen = uCenter + projected * uFocal / depth;
  gl_Position = vec4(screen.x / uViewport.x * 2.0 - 1.0, 1.0 - screen.y / uViewport.y * 2.0, 142.0 / 138.0 - 560.0 / (138.0 * depth) + 0.00016, 1.0);
}
`;
const SURFACE_FRAGMENT = `
precision mediump float;
void main() { gl_FragColor = vec4(0.0); }
`;

function dot(a, b) {
  return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
}

function unit(x, y, z) {
  const length = Math.hypot(x, y, z);
  return [x / length, y / length, z / length];
}

function cameraFor(width, height, orbitX = 0, orbitY = 0, progress = 0) {
  const mobile = width <= 760 || (width <= 900 && height >= width);
  const yaw = -0.82 + orbitX * 0.25 + progress * 0.09;
  const elevation = 0.24 + orbitY * 0.10;
  const distance = 48;
  const level = Math.cos(elevation) * distance;
  const camera = [
    TARGET[0] + Math.sin(yaw) * level,
    TARGET[1] + Math.sin(elevation) * distance,
    TARGET[2] + Math.cos(yaw) * level,
  ];
  const forward = unit(TARGET[0] - camera[0], TARGET[1] - camera[1], TARGET[2] - camera[2]);
  const right = unit(-forward[2], 0, forward[0]);
  const up = [
    right[1] * forward[2] - right[2] * forward[1],
    right[2] * forward[0] - right[0] * forward[2],
    right[0] * forward[1] - right[1] * forward[0],
  ];
  const focal = mobile ? Math.min(width * 1.18, height * 0.65) : Math.min(width * 0.69, height * 1.2);
  return {
    camera,
    forward,
    right,
    up,
    focal: focal * (1 + progress * 0.15),
    center: [width * (mobile ? 0.50 : 0.705 - progress * 0.06), height * (mobile ? 0.51 : 0.56)],
  };
}

function compile(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;
  gl.deleteShader(shader);
  return null;
}

function link(gl, vertexSource, fragmentSource) {
  const vertex = compile(gl, gl.VERTEX_SHADER, vertexSource);
  const fragment = compile(gl, gl.FRAGMENT_SHADER, fragmentSource);
  const program = gl.createProgram();
  if (vertex && fragment) {
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
  }
  if (vertex) gl.deleteShader(vertex);
  if (fragment) gl.deleteShader(fragment);
  if (gl.getProgramParameter(program, gl.LINK_STATUS)) return program;
  gl.deleteProgram(program);
  return null;
}

export function createPortParticles(canvas) {
  const gl = canvas.getContext("webgl", { alpha: true, antialias: false, depth: true, powerPreference: "low-power" });
  if (!gl) return null;
  const program = link(gl, VERTEX, FRAGMENT);
  if (!program) return null;
  const surfaceProgram = link(gl, SURFACE_VERTEX, SURFACE_FRAGMENT);

  gl.useProgram(program);
  const buffer = gl.createBuffer();
  const attributes = [["aPosition", 3, 0], ["aColor", 3, 3], ["aSeed", 1, 6], ["aSize", 1, 7]].map(([name, size, offset]) => [gl.getAttribLocation(program, name), size, offset]);
  const surfaceBuffer = surfaceProgram ? gl.createBuffer() : null;
  const surfacePosition = surfaceProgram ? gl.getAttribLocation(surfaceProgram, "aPosition") : -1;
  const uniforms = {};
  const names = ["Viewport", "Center", "Camera", "CameraRight", "CameraUp", "CameraForward", "Pointer", "Focal", "Interact", "Time", "Dpr"];
  for (const name of names) uniforms[name] = gl.getUniformLocation(program, `u${name}`);
  const surfaceUniforms = {};
  if (surfaceProgram) {
    for (const name of ["Viewport", "Center", "Camera", "CameraRight", "CameraUp", "CameraForward", "Focal"]) {
      surfaceUniforms[name] = gl.getUniformLocation(surfaceProgram, `u${name}`);
    }
  }
  gl.enable(gl.BLEND);
  gl.enable(gl.DEPTH_TEST);
  gl.depthFunc(gl.LEQUAL);
  gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  let width = 1;
  let height = 1;
  let count = 0;
  let surfaceCount = 0;
  let dpr = 1;

  function setView(locations, view) {
    gl.uniform2f(locations.Viewport, width, height);
    gl.uniform3fv(locations.Camera, view.camera);
    gl.uniform3fv(locations.CameraRight, view.right);
    gl.uniform3fv(locations.CameraUp, view.up);
    gl.uniform3fv(locations.CameraForward, view.forward);
    gl.uniform2fv(locations.Center, view.center);
    gl.uniform1f(locations.Focal, view.focal);
  }

  return {
    setScene(points, surfaces) {
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, points, gl.STATIC_DRAW);
      count = points.length / 8;
      surfaceCount = surfaceBuffer && surfaces ? surfaces.length / 3 : 0;
      if (surfaceCount) {
        gl.bindBuffer(gl.ARRAY_BUFFER, surfaceBuffer);
        gl.bufferData(gl.ARRAY_BUFFER, surfaces, gl.STATIC_DRAW);
      }
    },
    resize(nextWidth, nextHeight) {
      width = nextWidth;
      height = nextHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
    },
    draw(time, x, y, engaged, progress, orbitX, orbitY) {
      const view = cameraFor(width, height, orbitX, orbitY, progress);
      gl.depthMask(true);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      if (surfaceCount) {
        gl.useProgram(surfaceProgram);
        gl.bindBuffer(gl.ARRAY_BUFFER, surfaceBuffer);
        for (const [location] of attributes) gl.disableVertexAttribArray(location);
        gl.enableVertexAttribArray(surfacePosition);
        gl.vertexAttribPointer(surfacePosition, 3, gl.FLOAT, false, 0, 0);
        setView(surfaceUniforms, view);
        gl.colorMask(false, false, false, false);
        gl.drawArrays(gl.TRIANGLES, 0, surfaceCount);
        gl.colorMask(true, true, true, true);
        gl.disableVertexAttribArray(surfacePosition);
      }
      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      for (const [location, size, offset] of attributes) {
        gl.enableVertexAttribArray(location);
        gl.vertexAttribPointer(location, size, gl.FLOAT, false, 8 * 4, offset * 4);
      }
      setView(uniforms, view);
      gl.uniform1f(uniforms.Dpr, dpr);
      gl.uniform2f(uniforms.Pointer, x, y);
      gl.uniform1f(uniforms.Interact, engaged);
      gl.uniform1f(uniforms.Time, time);
      gl.depthMask(false);
      gl.drawArrays(gl.POINTS, 0, count);
    },
    destroy() {
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      if (surfaceBuffer) gl.deleteBuffer(surfaceBuffer);
      if (surfaceProgram) gl.deleteProgram(surfaceProgram);
    },
  };
}

export function drawStaticPort(canvas, points, width, height, surfaces) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return false;
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  ctx.scale(dpr, dpr);
  const { camera, forward, right, up, focal, center } = cameraFor(width, height);

  function project(x, y, z) {
    const relative = [x - camera[0], y - camera[1], z - camera[2]];
    const depth = dot(relative, forward);
    return [center[0] + dot(relative, right) * focal / depth, center[1] - dot(relative, up) * focal / depth, depth];
  }

  // A small software depth buffer gives the non-WebGL view the same silhouette.
  const bufferWidth = Math.ceil(width / 2);
  const bufferHeight = Math.ceil(height / 2);
  const depths = new Float32Array(bufferWidth * bufferHeight);
  if (surfaces) {
    for (let i = 0; i < surfaces.length; i += 9) {
      const vertices = [0, 3, 6].map((offset) => {
        const p = project(surfaces[i + offset], surfaces[i + offset + 1], surfaces[i + offset + 2]);
        return [p[0] / 2, p[1] / 2, 1 / p[2]];
      });
      const [a, b, c] = vertices;
      const determinant = (b[1] - c[1]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[1] - c[1]);
      if (Math.abs(determinant) < 0.0001) continue;
      const left = Math.max(0, Math.floor(Math.min(a[0], b[0], c[0])));
      const rightEdge = Math.min(bufferWidth - 1, Math.ceil(Math.max(a[0], b[0], c[0])));
      const top = Math.max(0, Math.floor(Math.min(a[1], b[1], c[1])));
      const bottom = Math.min(bufferHeight - 1, Math.ceil(Math.max(a[1], b[1], c[1])));
      for (let y = top; y <= bottom; y++) {
        for (let x = left; x <= rightEdge; x++) {
          const u = ((b[1] - c[1]) * (x + 0.5 - c[0]) + (c[0] - b[0]) * (y + 0.5 - c[1])) / determinant;
          const v = ((c[1] - a[1]) * (x + 0.5 - c[0]) + (a[0] - c[0]) * (y + 0.5 - c[1])) / determinant;
          if (u < 0 || v < 0 || u + v > 1) continue;
          const inverseDepth = u * a[2] + v * b[2] + (1 - u - v) * c[2];
          const index = y * bufferWidth + x;
          depths[index] = Math.max(depths[index], inverseDepth);
        }
      }
    }
  }

  for (let i = 0; i < points.length; i += 8) {
    const [x, y, depth] = project(points[i], points[i + 1], points[i + 2]);
    if (depth < 2) continue;
    if (x < -4 || x > width + 4 || y < -4 || y > height + 4) continue;
    const index = Math.floor(y / 2) * bufferWidth + Math.floor(x / 2);
    if (1 / depth + 0.00012 < (depths[index] || 0)) continue;
    const size = (0.6 + points[i + 7] * 1.08) * Math.max(0.45, Math.min(1.4, 52 / depth));
    ctx.fillStyle = `rgb(${Math.round(points[i + 3] * 255)},${Math.round(points[i + 4] * 255)},${Math.round(points[i + 5] * 255)})`;
    ctx.globalAlpha = Math.max(0.15, 1.1 - depth / 130);
    ctx.fillRect(x - size * 0.5, y - size * 0.5, size, size);
  }
  return true;
}

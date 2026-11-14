const palette = {
  hull: [0.31, 0.57, 0.78],
  hullLow: [0.20, 0.34, 0.49],
  rail: [0.78, 0.90, 0.97],
  deck: [0.28, 0.40, 0.51],
  bridge: [0.76, 0.85, 0.88],
  glass: [0.13, 0.36, 0.49],
  copper: [1.0, 0.43, 0.16],
  crane: [0.73, 0.37, 0.20],
  cable: [0.39, 0.49, 0.59],
  pier: [0.25, 0.37, 0.48],
  water: [0.13, 0.27, 0.39],
};

const stations = [
  // z, half breadth at deck, deck height
  [-18, 2.9, 3.25], [-16, 3.8, 3.35], [-12, 4.35, 3.5], [-5, 4.45, 3.5],
  [6, 4.45, 3.5], [10.5, 4.12, 3.6], [13.5, 3.40, 3.8], [16, 2.35, 4.15],
  [17.6, 1.30, 4.43], [18.7, 0.38, 4.60], [19.0, 0, 4.65],
];

const containerPaint = [
  [0.25, 0.48, 0.68],
  [0.95, 0.42, 0.16],
  [0.42, 0.63, 0.74],
  [0.72, 0.78, 0.79],
  [0.71, 0.33, 0.16],
  [0.23, 0.38, 0.53],
];

const mix = (a, b, t) => a + (b - a) * t;

function hullAt(z) {
  const i = stations.findIndex((station) => station[0] >= z);
  if (i <= 0) return i === 0 ? stations[0].slice(1) : stations.at(-1).slice(1);
  const [backZ, backWidth, backHeight] = stations[i - 1];
  const [frontZ, frontWidth, frontHeight] = stations[i];
  const t = (z - backZ) / (frontZ - backZ);
  return [mix(backWidth, frontWidth, t), mix(backHeight, frontHeight, t)];
}

function makePoints(detail) {
  const points = [];
  const surfaces = [];
  const resolution = Math.sqrt(Math.max(0.3, Math.min(detail, 1.25)));
  let state = 0x1a0951;

  function random() {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  }

  function point(x, y, z, color, size, shade = 1) {
    const light = shade * mix(0.94, 1.06, random());
    points.push(x, y, z, ...color.map((channel) => Math.min(1, channel * light)), random(), size);
  }

  function sweep(width, height, spacing, plot) {
    const columns = Math.max(1, Math.ceil(width * resolution / spacing));
    const rows = Math.max(1, Math.ceil(height * resolution / spacing));
    for (let col = 0; col < columns; col++) {
      for (let row = 0; row < rows; row++) {
        plot((col + mix(0.30, 0.70, random())) / columns, (row + mix(0.30, 0.70, random())) / rows);
      }
    }
  }

  function line(from, to, color, size = 1.15, spacing = 0.22) {
    const length = Math.hypot(to[0] - from[0], to[1] - from[1], to[2] - from[2]);
    const steps = Math.max(1, Math.ceil(length * resolution / spacing));
    for (let i = 0; i < steps; i++) {
      const t = (i + 0.5) / steps;
      point(mix(from[0], to[0], t), mix(from[1], to[1], t), mix(from[2], to[2], t), color, size);
    }
  }

  // Depth-only triangles keep particles on the hidden side of the vessel
  // from showing through its hull and cargo. They never carry visible color.
  function quad(a, b, c, d) {
    surfaces.push(...a, ...b, ...c, ...a, ...c, ...d);
  }

  function cuboid(min, max, color, options = {}) {
    const [x, y, z] = min;
    const [xx, yy, zz] = max;
    const { caps = true, sides = true, roof = true, edge = palette.rail, spacing = 0.4, size = 0.93, occlude = false } = options;
    if (roof) {
      if (occlude) quad([x, yy, z], [x, yy, zz], [xx, yy, zz], [xx, yy, z]);
      sweep(xx - x, zz - z, spacing, (u, v) => point(mix(x, xx, u), yy, mix(z, zz, v), color, size, 1.13));
      for (const end of [z, zz]) line([x, yy, end], [xx, yy, end], edge, size * 1.18, 0.17);
      for (const side of [x, xx]) line([side, yy, z], [side, yy, zz], edge, size * 1.18, 0.17);
    }
    if (sides) {
      for (const [side, shade] of [[x, 1.02], [xx, 0.62]]) {
        if (occlude) quad([side, y, z], [side, y, zz], [side, yy, zz], [side, yy, z]);
        sweep(yy - y, zz - z, spacing, (u, v) => point(side, mix(y, yy, u), mix(z, zz, v), color, size, shade));
      }
    }
    if (caps) {
      for (const [end, shade] of [[z, 0.72], [zz, 1]]) {
        if (occlude) quad([x, y, end], [xx, y, end], [xx, yy, end], [x, yy, end]);
        sweep(xx - x, yy - y, spacing, (u, v) => point(mix(x, xx, u), mix(y, yy, v), end, color, size, shade));
      }
    }
    for (const f of [z, zz]) {
      for (const g of [x, xx]) line([g, y, f], [g, yy, f], edge, size * 1.1, 0.23);
    }
  }

  return { points, surfaces, point, random, sweep, line, cuboid, quad };
}

function drawShip({ point, sweep, line, cuboid: addCuboid, random, quad }) {
  const cuboid = (min, max, color, options = {}) => addCuboid(min, max, color, { ...options, occlude: true });
  function hullSurface(side, z, height) {
    const [halfWidth, deckHeight] = hullAt(z);
    const beam = mix(0.76, 1, Math.sin(height * Math.PI / 2));
    return [side * halfWidth * beam, mix(-0.16, deckHeight, height), z];
  }

  for (const side of [-1, 1]) {
    const shade = side < 0 ? 1 : 0.72;
    sweep(37, 4.5, 0.29, (u, v) => {
      const z = mix(-18, 19, u);
      const color = v < 0.21 ? palette.hullLow : palette.hull;
      point(...hullSurface(side, z, v), color, v > 0.87 ? 1.12 : 0.82, shade * mix(0.8, 1.05, v));
    });
    for (let station = 1; station < stations.length; station++) {
      const back = stations[station - 1][0];
      const front = stations[station][0];
      for (let band = 0; band < 6; band++) {
        quad(
          hullSurface(side, back, band / 6),
          hullSurface(side, front, band / 6),
          hullSurface(side, front, (band + 1) / 6),
          hullSurface(side, back, (band + 1) / 6),
        );
      }
    }
    for (const [height, color, size] of [[0.15, palette.copper, 1.0], [0.66, palette.hull, 0.85], [0.98, palette.rail, 1.5]]) {
      for (let i = 1; i < stations.length; i++) {
        line(hullSurface(side, stations[i - 1][0], height), hullSurface(side, stations[i][0], height), color, size);
      }
    }
    for (let z = -15.8; z < 18.1; z += 1.72) {
      const [x, y] = hullSurface(side, z, 1);
      line([x, y, z], [x, y + 0.48, z], palette.rail, 0.76, 0.16);
      const next = Math.min(18.8, z + 1.72);
      const [xx, yy] = hullSurface(side, next, 1);
      line([x, y + 0.48, z], [xx, yy + 0.48, next], palette.rail, 0.82);
    }
  }

  sweep(37, 8.5, 0.52, (u, v) => {
    const z = mix(-18, 19, u);
    const [breadth, deck] = hullAt(z);
    point(mix(-breadth, breadth, v), deck, z, palette.deck, 0.69);
  });
  for (let station = 1; station < stations.length; station++) {
    const [backZ, backWidth, backHeight] = stations[station - 1];
    const [frontZ, frontWidth, frontHeight] = stations[station];
    quad(
      [-backWidth, backHeight, backZ],
      [-frontWidth, frontHeight, frontZ],
      [frontWidth, frontHeight, frontZ],
      [backWidth, backHeight, backZ],
    );
  }
  for (let band = 0; band < 6; band++) {
    quad(
      hullSurface(-1, -18, band / 6),
      hullSurface(1, -18, band / 6),
      hullSurface(1, -18, (band + 1) / 6),
      hullSurface(-1, -18, (band + 1) / 6),
    );
  }
  sweep(5.8, 3.3, 0.29, (u, v) => {
    point(mix(-2.9, 2.9, u) * mix(0.76, 1, v), mix(-0.16, 3.25, v), -18, palette.hull, 0.83);
  });

  const tiers = [
    [2, 3, 2], [3, 3, 3], [3, 3, 3],
    [3, 3, 3], [2, 3, 2], [1, 2, 1],
  ];
  for (let bay = 0; bay < tiers.length; bay++) {
    const z = -10 + bay * 4.04;
    for (let lane = 0; lane < 3; lane++) {
      const x = -3.56 + lane * 2.43;
      const height = tiers[bay][lane];
      for (let tier = 0; tier < height; tier++) {
        const y = 3.58 + tier * 1.98;
        const color = containerPaint[(bay * 3 + lane * 5 + tier * 2) % containerPaint.length];
        const brightEdge = color.map((channel) => Math.min(1, channel * 1.18 + 0.075));
        const roof = tier === height - 1;
        const sides = lane === 0 || lane === 2 || tier >= Math.min(tiers[bay][lane - 1] ?? 0, tiers[bay][lane + 1] ?? 0);
        const caps = tier >= Math.min(tiers[bay - 1]?.[lane] ?? 0, tiers[bay + 1]?.[lane] ?? 0);
        cuboid([x, y, z], [x + 2.24, y + 1.86, z + 3.74], color, { sides, caps, roof, edge: brightEdge, spacing: 0.52, size: 0.87 });
        if (sides) {
          const portSide = lane < 2 ? x - 0.018 : x + 2.258;
          for (let rib = 0; rib < 7; rib++) {
            const ribZ = z + 0.22 + rib * 0.55;
            line([portSide, y + 0.15, ribZ], [portSide, y + 1.70, ribZ], color, 0.68, 0.36);
          }
          line([portSide, y + 1.79, z], [portSide, y + 1.79, z + 3.74], brightEdge, 1.1, 0.18);
          line([portSide, y + 0.07, z], [portSide, y + 0.07, z + 3.74], brightEdge, 0.96, 0.22);
        }
      }
    }
  }

  // Aft bridge, dark pilothouse windows and pale navigation mast.
  cuboid([-3.18, 3.37, -16.1], [3.18, 4.28, -10.55], palette.deck, { spacing: 0.35 });
  cuboid([-2.63, 4.26, -15.68], [2.63, 9.55, -11.03], palette.bridge, { spacing: 0.40, size: 0.86 });
  cuboid([-3.48, 9.55, -15.43], [3.48, 10.98, -10.43], palette.bridge, { spacing: 0.30 });
  cuboid([-2.9, 10.97, -15.39], [2.9, 11.22, -10.48], palette.rail, { spacing: 0.30 });
  cuboid([-0.68, 5.85, -17.12], [0.68, 10.5, -15.75], palette.copper, { spacing: 0.35 });
  cuboid([-0.72, 10.28, -17.16], [0.72, 10.69, -15.71], palette.hullLow, { spacing: 0.23 });
  for (const level of [5.15, 6.65, 8.15]) {
    for (const side of [-1, 1]) {
      line([side * 2.65, level, -15.5], [side * 2.65, level, -11.2], palette.rail, 0.9, 0.20);
      for (let z = -14.9; z < -11.2; z += 0.96) {
        line([side * 2.67, level + 0.38, z], [side * 2.67, level + 0.38, z + 0.38], palette.glass, 1.38, 0.1);
      }
    }
  }
  for (let i = 0; i < 9; i++) {
    const x = -2.73 + i * 0.62;
    for (let row = 0; row < 3; row++) {
      line([x, 10.18 + row * 0.14, -10.38], [x + 0.43, 10.18 + row * 0.14, -10.38], palette.glass, 1.53, 0.10);
    }
  }
  for (const side of [-1, 1]) {
    for (let i = 0; i < 6; i++) {
      const z = -14.75 + i * 0.69;
      for (let row = 0; row < 3; row++) {
        line([3.5 * side, 10.16 + row * 0.14, z], [3.5 * side, 10.16 + row * 0.14, z + 0.46], palette.glass, 1.42, 0.10);
      }
    }
    point(side * 3.45, 10.8, -10.48, side < 0 ? [1, 0.36, 0.22] : [0.52, 0.95, 0.79], 2.55);
  }
  line([0, 11.22, -13.55], [0, 14.48, -13.55], palette.rail, 1.16, 0.14);
  line([-1.57, 13.15, -13.55], [1.57, 13.15, -13.55], palette.rail, 1, 0.15);
  line([-0.55, 13.83, -13.55], [0.67, 13.83, -13.55], palette.rail, 1.15, 0.13);
  point(0, 14.48, -13.55, [1.0, 0.83, 0.55], 2.7);
  line([0, 4.26, 16.1], [0, 6.36, 16.1], palette.rail, 0.95, 0.15);
  line([-0.65, 5.76, 16.1], [0.65, 5.76, 16.1], palette.rail, 0.78);
  point(0, 6.36, 16.1, [1.0, 0.81, 0.51], 2.4);
  for (const x of [-0.75, 0.75]) {
    cuboid([x - 0.26, 4.15, 15.3], [x + 0.24, 4.45, 16.45], palette.deck, { spacing: 0.23, size: 0.74 });
  }
  for (const [start, end] of [[14.1, 9.1], [-15.8, -19.7]]) {
    line([3.3, 3.8, start], [8.2, 1.24, end], palette.copper, 0.63, 0.28);
    if (random() > 0.22) line([3.35, 3.9, start + 0.44], [8.2, 1.24, end + 0.85], palette.cable, 0.63, 0.28);
  }
}

function drawPort({ point, sweep, line, cuboid }) {
  const base = 1.15;
  const edge = 8.1;
  sweep(68, 19, 1.18, (u, v) => point(mix(edge, 29, v), base, mix(-52, 16, u), palette.pier, 0.53, mix(0.65, 0.32, v)));
  sweep(68, base, 0.58, (u, v) => point(edge, v * base, mix(-52, 16, u), palette.pier, 0.65));
  line([edge, base + 0.04, -52], [edge, base + 0.04, 16], palette.pier, 0.86, 0.36);
  line([edge, 0.12, -52], [edge, 0.12, 16], palette.pier, 0.65, 0.44);
  for (const x of [9.55, 17.5, 22.05]) line([x, base + 0.04, -51], [x, base + 0.04, 11], palette.pier, 0.62, 0.43);

  for (let z = -48; z <= 13; z += 4.35) {
    line([edge - 0.01, 0.08, z], [edge - 0.01, base, z], palette.pier, 0.79);
    cuboid([edge + 0.08, base, z - 0.35], [edge + 0.42, base + 0.21, z + 0.35], palette.copper, { spacing: 0.18, size: 0.66, edge: palette.pier });
  }

  // Two portal cranes. Twin profiles and diagonal lattice make the gantries readable from different angles.
  for (const [centerZ, height] of [[-8.5, 18.4], [-25.4, 17.0]]) {
    for (const z of [centerZ - 2, centerZ + 2]) {
      const arch = [
        [[9.5, base, z], [11.1, height - 0.7, z]],
        [[18.5, base, z], [16.9, height - 0.7, z]],
        [[1.6, height, z], [22.8, height, z]],
        [[1.6, height - 0.76, z], [22.8, height - 0.76, z]],
        [[11.1, height - 0.65, z], [16.9, height - 0.65, z]],
      ];
      for (const [from, to] of arch) {
        line(from, to, palette.crane, 1.24, 0.15);
        line([from[0] + 0.31, from[1], z], [to[0] + 0.31, to[1], z], palette.copper, 0.75, 0.19);
      }
      for (let x = 2; x < 22; x += 1.7) {
        line([x, height - 0.73, z], [x + 0.85, height, z], palette.crane, 0.83, 0.20);
        line([x + 0.85, height, z], [x + 1.7, height - 0.73, z], palette.crane, 0.83, 0.20);
      }
      for (const side of [9.5, 18.5]) {
        const incline = side < 14 ? 1.6 : -1.6;
        for (let y = base + 0.45; y < height - 1.8; y += 1.6) {
          const x = side + incline * ((y - base) / (height - base));
          line([x, y, z], [x + 0.67, y + 0.85, z], palette.crane, 0.72, 0.20);
          line([x + 0.67, y + 0.85, z], [x + 0.06, y + 1.58, z], palette.crane, 0.72, 0.20);
        }
      }
    }
    for (const x of [1.6, 5.4, 9.1, 11.1, 16.9, 20.2, 22.8]) {
      line([x, height, centerZ - 2], [x, height, centerZ + 2], palette.crane, 0.86, 0.18);
    }
    for (const x of [10.24, 17.82]) {
      line([x, 7.7, centerZ - 2], [x, 7.7, centerZ + 2], palette.crane, 0.77);
      line([x, 4.8, centerZ - 2], [x, 7.7, centerZ + 2], palette.crane, 0.77);
      line([x, 7.7, centerZ - 2], [x, 4.8, centerZ + 2], palette.crane, 0.77);
    }
    cuboid([4.1, height - 1.24, centerZ - 0.86], [5.75, height - 0.73, centerZ + 0.86], palette.copper, { spacing: 0.23 });
    for (const z of [centerZ - 0.63, centerZ + 0.63]) {
      line([4.88, height - 1.23, z], [4.88, 10.2, z], palette.cable, 0.67, 0.21);
    }
    line([4.88, 10.2, centerZ - 0.63], [4.88, 10.2, centerZ + 0.63], palette.copper, 1.04, 0.15);
    point(1.6, height, centerZ - 2, [1, 0.68, 0.37], 2.45);
    point(1.6, height, centerZ + 2, [1, 0.68, 0.37], 2.45);
  }

  // Distant warehouse rooflines and a handful of craneside lamps.
  for (const [x, z, height, length] of [[19.5, -48, 3.9, 11], [23, -35.5, 4.8, 10], [21.5, -23, 3.2, 8]]) {
    cuboid([x, base, z], [x + 6, height, z + length], palette.pier, { spacing: 0.82, size: 0.61, edge: palette.pier });
  }
  for (const z of [-47, -35, -21, -4, 7]) {
    line([12.3, base, z], [12.3, 5.8, z], palette.cable, 0.67, 0.3);
    line([12.3, 5.8, z], [11.3, 5.8, z], palette.cable, 0.67, 0.3);
    point(11.3, 5.8, z, [1, 0.75, 0.44], 2.15);
  }
}

function drawWater({ point, sweep, random }) {
  sweep(81, 102, 2.05, (u, v) => {
    const z = mix(-55, 47, v);
    const x = mix(-43, 38, u);
    const [breadth] = hullAt(z);
    if ((z > -18 && z < 19 && Math.abs(x) < breadth) || (x > 8 && z < 16)) return;
    const y = Math.sin(z * 1.15 + x * 0.28) * 0.055 + random() * 0.07;
    point(x, y, z, palette.water, mix(0.35, 0.66, random()), mix(0.56, 0.83, random()));
  });
  for (const side of [-1, 1]) {
    for (let band = 0; band < 3; band++) {
      sweep(37, 0.45, 0.38, (u, v) => {
        const z = mix(-19, 19.5, u);
        const [breadth] = hullAt(z);
        const ripple = 4 * Math.sin(z * 0.63 + band * 0.56);
        const x = side * (breadth + 0.24 + band * 0.89 + v * 0.47 + ripple * 0.073);
        if (side > 0 && x > 7.9) return;
        const color = band === 0 ? palette.hull : palette.water;
        point(x, 0.035 + random() * 0.11, z, color, mix(0.45, 0.76, random()), mix(0.67, 0.93, random()));
      });
    }
  }
  for (let i = 0; i < 180; i++) {
    const z = mix(-31, 25, random());
    const x = mix(6.4, 11.3, random());
    if (x > 8.05 && z < 16) continue;
    point(x, 0.05, z, palette.copper, mix(0.44, 0.86, random()), mix(0.47, 0.71, random()));
  }
}

/** Particle vertices: XYZ + RGB + seed + diameter; depth triangles: XYZ. */
export function createPortModel(detail = 1) {
  const model = makePoints(detail);
  drawShip(model);
  drawPort(model);
  drawWater(model);
  return {
    points: new Float32Array(model.points),
    surfaces: new Float32Array(model.surfaces),
  };
}

/** Compatibility for the static point renderer. */
export function createPortScene(detail = 1) {
  return createPortModel(detail).points;
}

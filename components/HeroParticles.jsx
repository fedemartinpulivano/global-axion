"use client";

import { useEffect, useRef, useState } from "react";
import { createPortParticles, drawStaticPort } from "@/lib/portParticles";
import { createPortModel } from "@/lib/portScene";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import styles from "./Hero.module.css";

export default function HeroParticles() {
  const canvasRef = useRef(null);
  const fallbackRef = useRef(null);
  const sceneryRef = useRef(null);
  const [mode, setMode] = useState("");
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const fallback = fallbackRef.current;
    const scenery = sceneryRef.current;
    const hero = scenery.parentElement;
    const pointer = { x: 0, y: 0, active: false };
    let frame = 0;
    let renderer;
    let width = 0;
    let height = 0;
    let points;
    let surfaces;
    let density;
    let sizeReady = false;
    let visible = true;
    let alive = true;
    let elapsed = 0;
    let lastTime = 0;
    let engaged = 0;
    let progress = 0;
    let orbitX = 0;
    let orbitY = 0;

    function stop() {
      cancelAnimationFrame(frame);
      frame = 0;
      lastTime = 0;
    }

    function schedule() {
      if (!frame && renderer && sizeReady && visible && !document.hidden && !reducedMotion) {
        frame = requestAnimationFrame(draw);
      }
    }

    function draw(now) {
      frame = 0;
      const step = lastTime ? Math.min((now - lastTime) / 1000, 0.035) : 0;
      const target = Math.max(0, Math.min(1, -hero.getBoundingClientRect().top / height));
      elapsed += step;
      engaged += ((pointer.active ? 1 : 0) - engaged) * Math.min(1, step * 7);
      progress += (target - progress) * Math.min(1, step * 6);
      const x = pointer.active ? (pointer.x / width * 2 - 1) : 0;
      const y = pointer.active ? (0.5 - pointer.y / height) * 1.6 : 0;
      orbitX += (x - orbitX) * Math.min(1, step * 3.5);
      orbitY += (y - orbitY) * Math.min(1, step * 3.5);
      renderer.draw(elapsed, pointer.x, pointer.y, engaged, progress, orbitX + Math.sin(elapsed * 0.16) * 0.29, orbitY);
      lastTime = now;
      schedule();
    }

    function resize() {
      const rect = scenery.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      sizeReady = width > 0 && height > 0;
      if (!sizeReady) return;
      const nextDensity = width <= 900 ? 0.74 : 1;
      if (density !== nextDensity) {
        ({ points, surfaces } = createPortModel(nextDensity));
        density = nextDensity;
        renderer?.setScene(points, surfaces);
      }
      if (!renderer) {
        if (drawStaticPort(fallback, points, width, height, surfaces)) setMode("canvas");
        return;
      }
      renderer.resize(width, height);
      renderer.draw(elapsed, pointer.x, pointer.y, engaged, progress, orbitX, orbitY);
      setMode("webgl");
      schedule();
    }

    function onPointer(event) {
      if (!sizeReady || event.pointerType === "touch") return;
      const current = scenery.getBoundingClientRect();
      pointer.x = event.clientX - current.left;
      pointer.y = event.clientY - current.top;
      pointer.active = true;
    }

    function onLeave() {
      pointer.active = false;
    }

    function onVisibility() {
      if (document.hidden) stop();
      else schedule();
    }

    function onLost(event) {
      event.preventDefault();
      stop();
      renderer = null;
      resize();
    }

    const sizeObserver = new ResizeObserver(resize);
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) schedule();
      else stop();
    });

    function start() {
      if (!alive) return;
      renderer = reducedMotion ? null : createPortParticles(canvas);
      if (renderer && points) renderer.setScene(points, surfaces);
      resize();
    }

    start();
    sizeObserver.observe(hero);
    visibilityObserver.observe(hero);
    hero.addEventListener("pointermove", onPointer, { passive: true });
    hero.addEventListener("pointerleave", onLeave);
    canvas.addEventListener("webglcontextlost", onLost);
    canvas.addEventListener("webglcontextrestored", start);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      alive = false;
      stop();
      sizeObserver.disconnect();
      visibilityObserver.disconnect();
      hero.removeEventListener("pointermove", onPointer);
      hero.removeEventListener("pointerleave", onLeave);
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.removeEventListener("webglcontextrestored", start);
      document.removeEventListener("visibilitychange", onVisibility);
      renderer?.destroy();
    };
  }, [reducedMotion]);

  return (
    <div ref={sceneryRef} className={styles.scenery} data-renderer={mode} aria-hidden="true">
      <canvas ref={fallbackRef} className={styles.staticPort} />
      <canvas ref={canvasRef} className={styles.particles} />
    </div>
  );
}

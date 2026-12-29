"use client";

import * as React from "react";

interface Point {
  x: number;
  y: number;
}

interface Trace {
  points: Point[];
  color: string;
  speed: number;
  offset: number;
  length: number;
  width: number;
}

/**
 * High-voltage 60fps HTML5 Canvas "Silicon Wiring Highway".
 * Signal Orange (#FF5C1A) and Electric Lab Mint (#00F0A8) neuro-signals race
 * through dark carbon circuits and react smoothly to cursor / touch movement.
 */
export function SiliconCircuitCanvas() {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let traces: Trace[] = [];
    let junctions: Array<{ x: number; y: number; color: string }> = [];

    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
      radius: 170,
    };

    const totalLength = (pts: Point[]) => {
      let sum = 0;
      for (let i = 1; i < pts.length; i++) {
        sum += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
      }
      return Math.max(sum, 1);
    };

    const pointAt = (pts: Point[], dist: number): Point => {
      let remaining = dist;
      for (let i = 1; i < pts.length; i++) {
        const seg = Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
        if (remaining <= seg || i === pts.length - 1) {
          const t = seg > 0 ? Math.max(0, Math.min(1, remaining / seg)) : 0;
          return {
            x: pts[i - 1].x + (pts[i].x - pts[i - 1].x) * t,
            y: pts[i - 1].y + (pts[i].y - pts[i - 1].y) * t,
          };
        }
        remaining -= seg;
      }
      return pts[0];
    };

    const buildTraces = (w: number, h: number) => {
      const step = w < 640 ? 44 : 56;
      const cols = Math.ceil(w / step) + 1;
      const rows = Math.ceil(h / step) + 1;
      const count = w < 640 ? 18 : 34;
      const generated: Trace[] = [];
      const nodes: Array<{ x: number; y: number; color: string }> = [];

      let seed = 8821;
      const rand = () => {
        seed = (seed * 16807) % 2147483647;
        return (seed - 1) / 2147483646;
      };

      for (let i = 0; i < count; i++) {
        let cx = Math.floor(rand() * cols);
        let cy = Math.floor(rand() * rows);
        const pts: Point[] = [{ x: cx * step, y: cy * step }];
        const segs = 4 + Math.floor(rand() * 4);

        for (let s = 0; s < segs; s++) {
          const horiz = (s + i) % 2 === 0;
          const delta = (rand() > 0.48 ? 1 : -1) * (1 + Math.floor(rand() * 4));
          if (horiz) {
            cx = Math.max(0, Math.min(cols, cx + delta));
          } else {
            cy = Math.max(0, Math.min(rows, cy + delta));
          }
          pts.push({ x: cx * step, y: cy * step });
        }

        const isMint = i % 2 === 0;
        const color = isMint ? "#00F0A8" : "#FF5C1A";
        generated.push({
          points: pts,
          color,
          speed: 0.00022 + rand() * 0.00028,
          offset: rand(),
          length: totalLength(pts),
          width: i % 5 === 0 ? 1.6 : 1.1,
        });

        for (let k = 0; k < pts.length; k++) {
          nodes.push({ x: pts[k].x, y: pts[k].y, color });
        }
      }

      traces = generated;
      junctions = nodes;
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildTraces(width, height);
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active =
        pointer.x >= 0 &&
        pointer.x <= rect.width &&
        pointer.y >= 0 &&
        pointer.y <= rect.height;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const render = (now: number) => {
      ctx.clearRect(0, 0, width, height);

      // Subtle dark carbon grid matrix underneath
      const gridStep = width < 640 ? 44 : 56;
      ctx.beginPath();
      for (let x = 0; x <= width; x += gridStep) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = 0; y <= height; y += gridStep) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.strokeStyle = "rgba(255, 255, 255, 0.032)";
      ctx.lineWidth = 1;
      ctx.stroke();

      // Reactive pointer halo
      if (pointer.active) {
        const grad = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          pointer.radius,
        );
        grad.addColorStop(0, "rgba(255, 92, 26, 0.14)");
        grad.addColorStop(0.45, "rgba(0, 240, 168, 0.07)");
        grad.addColorStop(1, "rgba(7, 9, 14, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, pointer.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw traces + racing comet signals
      for (const trace of traces) {
        if (trace.points.length < 2) continue;

        let proximityBoost = 0;
        if (pointer.active) {
          for (const p of trace.points) {
            const d = Math.hypot(p.x - pointer.x, p.y - pointer.y);
            if (d < pointer.radius) {
              proximityBoost = Math.max(
                proximityBoost,
                1 - d / pointer.radius,
              );
            }
          }
        }

        // Base circuit path
        ctx.beginPath();
        ctx.moveTo(trace.points[0].x, trace.points[0].y);
        for (let i = 1; i < trace.points.length; i++) {
          ctx.lineTo(trace.points[i].x, trace.points[i].y);
        }
        ctx.strokeStyle = trace.color;
        ctx.globalAlpha = 0.24 + proximityBoost * 0.42;
        ctx.lineWidth = trace.width + proximityBoost * 0.9;
        ctx.stroke();

        // Racing comet pulse
        if (!prefersReduced) {
          const speedBoost = 1 + proximityBoost * 0.7;
          const headT = (now * trace.speed * speedBoost + trace.offset) % 1;
          const headDist = headT * trace.length;
          const tailLen = Math.min(72, trace.length * 0.22);
          const steps = 6;

          for (let s = 0; s < steps; s++) {
            const frac = s / steps;
            const d0 = headDist - tailLen * (1 - frac);
            const d1 = headDist - tailLen * (1 - (s + 1) / steps);
            if (d1 < 0) continue;
            const p0 = pointAt(trace.points, Math.max(0, d0));
            const p1 = pointAt(trace.points, Math.min(trace.length, d1));

            ctx.beginPath();
            ctx.moveTo(p0.x, p0.y);
            ctx.lineTo(p1.x, p1.y);
            ctx.strokeStyle = trace.color;
            ctx.globalAlpha = (0.18 + frac * 0.75) * (0.85 + proximityBoost * 0.2);
            ctx.lineWidth = 1.6 + frac * 1.8;
            ctx.stroke();
          }

          const head = pointAt(trace.points, headDist);
          ctx.beginPath();
          ctx.arc(head.x, head.y, 5.5 + proximityBoost * 2.5, 0, Math.PI * 2);
          ctx.fillStyle = trace.color;
          ctx.globalAlpha = 0.28 + proximityBoost * 0.25;
          ctx.fill();

          ctx.beginPath();
          ctx.arc(head.x, head.y, 2.2, 0, Math.PI * 2);
          ctx.fillStyle = "#F8FAFC";
          ctx.globalAlpha = 0.95;
          ctx.fill();
        }
      }

      // Draw junction pads + cursor tether arcs
      for (let i = 0; i < junctions.length; i++) {
        const node = junctions[i];
        const dist = pointer.active
          ? Math.hypot(node.x - pointer.x, node.y - pointer.y)
          : Infinity;
        const boost =
          dist < pointer.radius ? 1 - dist / pointer.radius : 0;

        ctx.beginPath();
        ctx.arc(node.x, node.y, 1.8 + boost * 2.2, 0, Math.PI * 2);
        ctx.fillStyle = boost > 0.35 ? "#F8FAFC" : node.color;
        ctx.globalAlpha = 0.36 + boost * 0.62;
        ctx.fill();

        if (boost > 0.28 && i % 2 === 0) {
          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.strokeStyle = node.color;
          ctx.globalAlpha = boost * 0.28;
          ctx.lineWidth = 0.85;
          ctx.stroke();
        }
      }

      ctx.globalAlpha = 1;

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    resize();
    render(performance.now());

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave);
    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
    />
  );
}

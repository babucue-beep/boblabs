"use client";

import * as React from "react";

interface Trace {
  points: Array<{ x: number; y: number }>;
  color: string;
  speed: number;
  offset: number;
  length: number;
}

/**
 * Subtle HTML5 canvas silicon-wiring circuit background in Burnished Copper (#E87A3E)
 * and Precision Emerald (#2DD4A0) at ~45% opacity over Deep Burgundy Ink (#120609).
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

    const buildTraces = (w: number, h: number): Trace[] => {
      const step = w < 640 ? 48 : 64;
      const cols = Math.ceil(w / step) + 1;
      const rows = Math.ceil(h / step) + 1;
      const count = w < 640 ? 12 : 22;
      const generated: Trace[] = [];

      // Deterministic pseudo-random generator for clean, stable wiring
      let seed = 4219;
      const rand = () => {
        seed = (seed * 16807) % 2147483647;
        return (seed - 1) / 2147483646;
      };

      for (let i = 0; i < count; i++) {
        let cx = Math.floor(rand() * cols);
        let cy = Math.floor(rand() * rows);
        const pts: Array<{ x: number; y: number }> = [{ x: cx * step, y: cy * step }];
        const segs = 3 + Math.floor(rand() * 4);

        for (let s = 0; s < segs; s++) {
          const horiz = s % 2 === 0;
          const delta = (rand() > 0.5 ? 1 : -1) * (1 + Math.floor(rand() * 3));
          if (horiz) {
            cx = Math.max(0, Math.min(cols, cx + delta));
          } else {
            cy = Math.max(0, Math.min(rows, cy + delta));
          }
          pts.push({ x: cx * step, y: cy * step });
        }

        const isEmerald = i % 3 === 0;
        generated.push({
          points: pts,
          color: isEmerald ? "#2DD4A0" : "#E87A3E",
          speed: 0.00018 + rand() * 0.00022,
          offset: rand(),
          length: totalLength(pts),
        });
      }

      return generated;
    };

    const totalLength = (pts: Array<{ x: number; y: number }>) => {
      let sum = 0;
      for (let i = 1; i < pts.length; i++) {
        sum += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
      }
      return Math.max(sum, 1);
    };

    const pointAt = (pts: Array<{ x: number; y: number }>, dist: number) => {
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
      traces = buildTraces(width, height);
    };

    const render = (now: number) => {
      ctx.clearRect(0, 0, width, height);

      for (const trace of traces) {
        if (trace.points.length < 2) continue;

        // Static orthogonal wiring path
        ctx.beginPath();
        ctx.moveTo(trace.points[0].x, trace.points[0].y);
        for (let i = 1; i < trace.points.length; i++) {
          ctx.lineTo(trace.points[i].x, trace.points[i].y);
        }
        ctx.strokeStyle = trace.color;
        ctx.globalAlpha = 0.22;
        ctx.lineWidth = 1;
        ctx.stroke();

        // Junction nodes
        for (let i = 0; i < trace.points.length; i++) {
          const p = trace.points[i];
          const isEnd = i === 0 || i === trace.points.length - 1;
          ctx.beginPath();
          ctx.arc(p.x, p.y, isEnd ? 2.6 : 1.5, 0, Math.PI * 2);
          ctx.fillStyle = trace.color;
          ctx.globalAlpha = isEnd ? 0.55 : 0.28;
          ctx.fill();
        }

        // Animated signal pulse
        if (!prefersReduced) {
          const t = (now * trace.speed + trace.offset) % 1;
          const dist = t * trace.length;
          const pulse = pointAt(trace.points, dist);

          ctx.beginPath();
          ctx.arc(pulse.x, pulse.y, 4.2, 0, Math.PI * 2);
          ctx.fillStyle = trace.color;
          ctx.globalAlpha = 0.25;
          ctx.fill();

          ctx.beginPath();
          ctx.arc(pulse.x, pulse.y, 2, 0, Math.PI * 2);
          ctx.fillStyle = trace.color;
          ctx.globalAlpha = 0.85;
          ctx.fill();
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
    return () => {
      window.removeEventListener("resize", resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.45]"
    />
  );
}

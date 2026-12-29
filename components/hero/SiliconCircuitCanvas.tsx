"use client";

import * as React from "react";

interface Lane {
  offset: number; // -1..1 horizontal spread at foreground
  curve: number; // subtle diagonal sweep curvature
  color: string;
  speed: number;
  phase: number;
  width: number;
  dash: boolean;
}

interface NexusNode {
  laneIdx: number;
  t: number; // 0 (horizon) .. 1 (foreground)
  color: string;
  ripplePhase: number;
  rippleSpeed: number;
}

interface DustParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  color: string;
}

interface BurstPulse {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  color: string;
}

/**
 * Diagonal sweeping 3D-perspective Silicon Highway HTML5 Canvas.
 * Renders Signal Orange (#FF5C1A) & Electric Lab Mint (#00F0A8) neuro-signal light trails,
 * nexus nodes with concentric ripples, floating data dust, mouse/touch parallax,
 * and click-to-pulse bursts — without blocking pointer events on hero controls.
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

    // Smooth parallax target in [-1, 1]
    const targetParallax = { x: 0, y: 0 };
    const parallax = { x: 0, y: 0 };

    const lanes: Lane[] = [];
    const nexusNodes: NexusNode[] = [];
    const dust: DustParticle[] = [];
    const bursts: BurstPulse[] = [];

    // Deterministic generator for stable composition
    let seed = 7331;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    const initScene = () => {
      lanes.length = 0;
      nexusNodes.length = 0;
      dust.length = 0;
      seed = 7331;

      const laneCount = width < 640 ? 16 : 26;
      for (let i = 0; i < laneCount; i++) {
        const norm = laneCount > 1 ? (i / (laneCount - 1)) * 2 - 1 : 0;
        const isMint = i % 3 === 0;
        lanes.push({
          offset: norm * 1.15,
          curve: (rand() - 0.5) * 0.14 + 0.18,
          color: isMint ? "#00F0A8" : "#FF5C1A",
          speed: 0.00018 + rand() * 0.00028,
          phase: rand(),
          width: i % 4 === 0 ? 1.55 : 0.95,
          dash: i % 5 === 0,
        });
      }

      const nodeCount = width < 640 ? 8 : 14;
      for (let i = 0; i < nodeCount; i++) {
        const laneIdx = Math.floor(rand() * laneCount);
        nexusNodes.push({
          laneIdx,
          t: 0.22 + rand() * 0.66,
          color: lanes[laneIdx].color,
          ripplePhase: rand(),
          rippleSpeed: 0.00035 + rand() * 0.00025,
        });
      }

      const dustCount = width < 640 ? 28 : 54;
      for (let i = 0; i < dustCount; i++) {
        dust.push({
          x: rand() * Math.max(width, 1),
          y: rand() * Math.max(height, 1),
          vx: (rand() - 0.35) * 0.18,
          vy: -0.06 - rand() * 0.14,
          size: 0.8 + rand() * 1.8,
          alpha: 0.16 + rand() * 0.38,
          color: rand() > 0.45 ? "#00F0A8" : "#FF5C1A",
        });
      }
    };

    /**
     * Evaluate a 3D-projected point along a sweeping diagonal highway lane.
     * t = 0 sits at the distant upper-right vanishing horizon; t = 1 sweeps past the lower-left foreground.
     */
    const projectLane = (lane: Lane, t: number) => {
      const px = parallax.x;
      const py = parallax.y;

      // Perspective depth scaling
      const p = Math.pow(t, 1.85);

      // Vanishing point on right upper-mid horizon
      const vx = width * 0.84 + px * 26;
      const vy = height * 0.22 + py * 18;

      // Foreground exit sweep off bottom-right / bottom-center-left
      const spreadX = width * 0.68;
      const fx = width * 0.52 + lane.offset * spreadX + px * 62;
      const fy = height * 1.18 + py * 32;

      // Diagonal arc bend for sleek 3D highway sweep
      const bendX = -Math.sin(t * Math.PI) * width * lane.curve;
      const bendY = Math.sin(t * Math.PI) * height * 0.06;

      return {
        x: vx + (fx - vx) * p + bendX * (0.35 + p * 0.65),
        y: vy + (fy - vy) * p + bendY,
        scale: 0.25 + p * 1.35,
      };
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
      initScene();
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (width === 0 || height === 0) return;
      targetParallax.x = (e.clientX / width) * 2 - 1;
      targetParallax.y = (e.clientY / height) * 2 - 1;
    };

    const handlePointerDown = (e: PointerEvent) => {
      // Trigger pulse burst on hero clicks without blocking button interactions
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x < 0 || x > rect.width || y < 0 || y > rect.height) return;

      bursts.push({
        x,
        y,
        radius: 6,
        maxRadius: width < 640 ? 150 : 240,
        alpha: 0.72,
        color: bursts.length % 2 === 0 ? "#FF5C1A" : "#00F0A8",
      });
    };

    const render = (now: number) => {
      // Smooth spring lerp for parallax
      parallax.x += (targetParallax.x - parallax.x) * 0.045;
      parallax.y += (targetParallax.y - parallax.y) * 0.045;

      ctx.clearRect(0, 0, width, height);

      // Draw subtle horizon glow behind vanishing point
      const vx = width * 0.84 + parallax.x * 26;
      const vy = height * 0.22 + parallax.y * 18;
      const horizonGlow = ctx.createRadialGradient(
        vx,
        vy,
        8,
        vx,
        vy,
        Math.max(width * 0.45, 280),
      );
      horizonGlow.addColorStop(0, "rgba(255, 92, 26, 0.22)");
      horizonGlow.addColorStop(0.4, "rgba(0, 240, 168, 0.08)");
      horizonGlow.addColorStop(1, "rgba(7, 9, 14, 0)");
      ctx.fillStyle = horizonGlow;
      ctx.fillRect(0, 0, width, height);

      // Cross-latitude perspective ribs
      const ribCount = 9;
      for (let r = 1; r <= ribCount; r++) {
        const rt = r / (ribCount + 1);
        ctx.beginPath();
        for (let i = 0; i < lanes.length; i++) {
          const pt = projectLane(lanes[i], rt);
          if (i === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.strokeStyle = "rgba(255, 255, 255, 0.055)";
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }

      // Draw sweeping highway lanes + racing neuro-signal trails
      const segments = 32;
      for (const lane of lanes) {
        ctx.beginPath();
        if (lane.dash) {
          ctx.setLineDash([7, 9]);
        } else {
          ctx.setLineDash([]);
        }
        for (let s = 0; s <= segments; s++) {
          const pt = projectLane(lane, s / segments);
          if (s === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.strokeStyle = lane.color;
        ctx.globalAlpha = 0.16;
        ctx.lineWidth = lane.width;
        ctx.stroke();
        ctx.setLineDash([]);

        // Animated light trail along lane
        if (!prefersReduced) {
          const headT = (now * lane.speed + lane.phase) % 1;
          const tailLen = 0.19;
          const trailSteps = 8;

          for (let k = 0; k < trailSteps; k++) {
            const f0 = k / trailSteps;
            const f1 = (k + 1) / trailSteps;
            const t0 = headT - tailLen * (1 - f0);
            const t1 = headT - tailLen * (1 - f1);
            if (t1 < 0) continue;

            const p0 = projectLane(lane, Math.max(0, t0));
            const p1 = projectLane(lane, Math.min(1, t1));

            ctx.beginPath();
            ctx.moveTo(p0.x, p0.y);
            ctx.lineTo(p1.x, p1.y);
            ctx.strokeStyle = lane.color;
            ctx.globalAlpha = 0.12 + f1 * 0.78;
            ctx.lineWidth = (1.1 + f1 * 2.1) * p1.scale;
            ctx.stroke();
          }

          const head = projectLane(lane, headT);
          ctx.beginPath();
          ctx.arc(head.x, head.y, 4.5 * head.scale, 0, Math.PI * 2);
          ctx.fillStyle = lane.color;
          ctx.globalAlpha = 0.34;
          ctx.fill();

          ctx.beginPath();
          ctx.arc(head.x, head.y, 1.8 * head.scale, 0, Math.PI * 2);
          ctx.fillStyle = "#F8FAFC";
          ctx.globalAlpha = 0.96;
          ctx.fill();
        }
      }

      // Draw nexus nodes with concentric ripples
      for (const node of nexusNodes) {
        const lane = lanes[node.laneIdx];
        if (!lane) continue;
        const pt = projectLane(lane, node.t);

        if (!prefersReduced) {
          const rp = (now * node.rippleSpeed + node.ripplePhase) % 1;
          const maxR = 26 * pt.scale;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, rp * maxR, 0, Math.PI * 2);
          ctx.strokeStyle = node.color;
          ctx.globalAlpha = (1 - rp) * 0.45;
          ctx.lineWidth = 1;
          ctx.stroke();

          const rp2 = (rp + 0.5) % 1;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, rp2 * maxR, 0, Math.PI * 2);
          ctx.strokeStyle = node.color;
          ctx.globalAlpha = (1 - rp2) * 0.32;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 2.8 * pt.scale, 0, Math.PI * 2);
        ctx.fillStyle = node.color;
        ctx.globalAlpha = 0.9;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 1.2 * pt.scale, 0, Math.PI * 2);
        ctx.fillStyle = "#F8FAFC";
        ctx.globalAlpha = 0.95;
        ctx.fill();
      }

      // Floating data dust
      for (const p of dust) {
        if (!prefersReduced) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.y < -6) {
            p.y = height + 6;
            p.x = (p.x + width * 0.3) % Math.max(width, 1);
          }
          if (p.x < -6) p.x = width + 6;
          if (p.x > width + 6) p.x = -6;
        }
        ctx.beginPath();
        ctx.arc(p.x + parallax.x * 16, p.y + parallax.y * 12, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
      }

      // Click-to-pulse bursts
      for (let i = bursts.length - 1; i >= 0; i--) {
        const b = bursts[i];
        b.radius += 4.6;
        b.alpha *= 0.94;
        if (b.radius >= b.maxRadius || b.alpha < 0.02) {
          bursts.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
        ctx.strokeStyle = b.color;
        ctx.globalAlpha = b.alpha;
        ctx.lineWidth = 1.8;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(b.x, b.y, b.radius * 0.62, 0, Math.PI * 2);
        ctx.strokeStyle = "#F8FAFC";
        ctx.globalAlpha = b.alpha * 0.5;
        ctx.lineWidth = 1;
        ctx.stroke();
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
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-95"
    />
  );
}

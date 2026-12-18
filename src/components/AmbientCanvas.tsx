import { useEffect, useRef } from 'react';
import type { PortfolioMode } from '../data/portfolioData';

interface AmbientCanvasProps {
  mode: PortfolioMode;
}

interface DriftNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  depth: number;
  shape: 'circle' | 'diamond';
}

export function AmbientCanvas({ mode }: AmbientCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const beamRef = useRef<HTMLDivElement | null>(null);
  const modeRef = useRef<PortfolioMode>(mode);
  const pointerRef = useRef({ x: 0.5, y: 0.35, targetX: 0.5, targetY: 0.35 });

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;

    const nodes: DriftNode[] = [];
    const NODE_COUNT = 26;

    const initNodes = () => {
      nodes.length = 0;
      for (let i = 0; i < NODE_COUNT; i++) {
        const col = i % 6;
        const row = Math.floor(i / 6);
        nodes.push({
          x: ((col + 0.5 + Math.sin(i * 1.7) * 0.3) / 6) * width,
          y: ((row + 0.5 + Math.cos(i * 2.1) * 0.3) / 5) * height,
          vx: Math.sin(i * 3.1) * 0.24 || 0.14,
          vy: Math.cos(i * 2.7) * 0.18 || -0.11,
          radius: i % 4 === 0 ? 2.2 : 1.4,
          depth: 0.35 + (i % 3) * 0.28,
          shape: i % 5 === 0 ? 'diamond' : 'circle',
        });
      }
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      initNodes();
    };

    resize();

    const handlePointerMove = (e: PointerEvent) => {
      pointerRef.current.targetX = e.clientX / Math.max(1, width);
      pointerRef.current.targetY = e.clientY / Math.max(1, height);
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    let rafId = 0;
    let lastDrawTime = 0;
    const FRAME_INTERVAL = 33;

    const drawFrame = (now: number) => {
      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
      if (document.hidden || (lastDrawTime && now - lastDrawTime < FRAME_INTERVAL)) {
        return;
      }
      lastDrawTime = now;

      const t = now * 0.00045;
      const p = pointerRef.current;
      p.x += (p.targetX - p.x) * 0.08;
      p.y += (p.targetY - p.y) * 0.08;

      const driftX = prefersReducedMotion ? 0 : Math.sin(t) * 18;
      const driftY = prefersReducedMotion ? 0 : Math.cos(t * 0.85) * 14;
      const parallaxX = (p.x - 0.5) * 28 + driftX;
      const parallaxY = (p.y - 0.5) * 20 + driftY;

      if (beamRef.current) {
        beamRef.current.style.transform = `translate3d(${parallaxX.toFixed(1)}px, ${parallaxY.toFixed(1)}px, 0)`;
      }

      const isQa = modeRef.current === 'qa';
      const accentRgb = isQa ? '16, 185, 129' : '56, 189, 248';

      ctx.clearRect(0, 0, width, height);

      // Update & draw drifting geometric nodes + connecting hairline links
      const maxLinkDist = 175;
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!prefersReducedMotion) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < -18) n.x = width + 18;
          if (n.x > width + 18) n.x = -18;
          if (n.y < -18) n.y = height + 18;
          if (n.y > height + 18) n.y = -18;
        }
      }

      ctx.lineWidth = 0.85;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        const ax = a.x + parallaxX * a.depth * 0.35;
        const ay = a.y + parallaxY * a.depth * 0.35;

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const bx = b.x + parallaxX * b.depth * 0.35;
          const by = b.y + parallaxY * b.depth * 0.35;
          const dist = Math.hypot(ax - bx, ay - by);
          if (dist < maxLinkDist) {
            const alpha = (1 - dist / maxLinkDist) * 0.16;
            ctx.strokeStyle = `rgba(${accentRgb}, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(ax, ay);
            ctx.lineTo(bx, by);
            ctx.stroke();
          }
        }

        ctx.fillStyle =
          i % 3 === 0 ? `rgba(${accentRgb}, 0.65)` : 'rgba(248, 250, 252, 0.34)';
        if (a.shape === 'diamond') {
          const r = a.radius + 1.1;
          ctx.beginPath();
          ctx.moveTo(ax, ay - r);
          ctx.lineTo(ax + r, ay);
          ctx.lineTo(ax, ay + r);
          ctx.lineTo(ax - r, ay);
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(ax, ay, a.radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    drawFrame(performance.now());

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  const isQa = mode === 'qa';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#0B0D10]"
    >
      {/* Subtle architectural blueprint grid rendered on GPU layer */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(248,250,252,0.034)_1px,transparent_1px),linear-gradient(to_bottom,rgba(248,250,252,0.034)_1px,transparent_1px)] bg-[size:72px_72px]" />

      {/* Soft moving & cursor-reactive directional light beams */}
      <div ref={beamRef} className="absolute -inset-12 will-change-transform">
        <div
          className={`absolute -left-24 -top-24 h-[580px] w-[580px] transition-opacity duration-500 ${
            isQa
              ? 'bg-[radial-gradient(circle,rgba(16,185,129,0.13)_0%,rgba(16,185,129,0.035)_45%,transparent_72%)]'
              : 'bg-[radial-gradient(circle,rgba(56,189,248,0.13)_0%,rgba(56,189,248,0.035)_45%,transparent_72%)]'
          }`}
        />
        <div className="absolute right-[4%] top-[4%] h-[500px] w-[500px] bg-[radial-gradient(circle,rgba(248,250,252,0.065)_0%,rgba(248,250,252,0.015)_45%,transparent_70%)]" />
      </div>

      {/* Live HTML5 Canvas with drifting geometric nodes & sweeping light beam */}
      <canvas
        ref={canvasRef}
        data-testid="ambient-canvas"
        className="relative h-full w-full"
      />
    </div>
  );
}

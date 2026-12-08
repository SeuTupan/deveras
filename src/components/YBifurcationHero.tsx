import React, { useEffect, useRef, useState } from 'react';
import { Zap, AlertCircle, Plus } from 'lucide-react';
import type { Locale } from '../data/content';

interface YBifurcationHeroProps {
  locale: Locale;
}

interface FlowParticle {
  t: number; // 0..1 along path
  speed: number;
  offset: number;
  branch: 'manual' | 'optimized';
  size: number;
}

/**
 * Front-and-center interactive Y Bifurcation Flow Engine (60fps HTML5 Canvas)
 * Instantly communicates optimization, efficiency, and business value in 2 seconds:
 * - Left branch ("Rota manual"): tasks slow down and pile up in a bottleneck.
 * - Right red branch ("Rota Deveras · Y"): tasks accelerate cleanly with zero queue.
 * Visitors can toggle the mode OR click "+ Enviar demanda" to stress-test the flow live.
 */
export const YBifurcationHero: React.FC<YBifurcationHeroProps> = ({ locale }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [optimized, setOptimized] = useState(true);
  const optimizedRef = useRef(optimized);
  const particlesRef = useRef<FlowParticle[]>([]);
  const [surgeCount, setSurgeCount] = useState(0);

  useEffect(() => {
    optimizedRef.current = optimized;
  }, [optimized]);

  const injectDemandSurge = () => {
    setSurgeCount((c) => c + 1);
    const modeBranch = optimizedRef.current ? 'optimized' : 'manual';
    for (let i = 0; i < 14; i++) {
      particlesRef.current.push({
        t: Math.random() * 0.12,
        speed: modeBranch === 'optimized' ? 0.0055 + Math.random() * 0.003 : 0.0022 + Math.random() * 0.0012,
        offset: (Math.random() - 0.5) * 14,
        branch: modeBranch,
        size: 3 + Math.random() * 2.5,
      });
    }
    if (particlesRef.current.length > 140) {
      particlesRef.current = particlesRef.current.slice(-140);
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Seed initial particles
    if (particlesRef.current.length === 0) {
      for (let i = 0; i < 64; i++) {
        particlesRef.current.push({
          t: Math.random(),
          speed: 0.0035 + Math.random() * 0.003,
          offset: (Math.random() - 0.5) * 12,
          branch: i % 5 === 0 ? 'manual' : 'optimized',
          size: 2.6 + Math.random() * 2.2,
        });
      }
    }

    let width = 560;
    let height = 460;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(rect.width, 300);
      height = Math.max(rect.height, 340);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    // Cubic bezier helper
    const bezier = (
      t: number,
      p0: [number, number],
      p1: [number, number],
      p2: [number, number],
      p3: [number, number]
    ): [number, number] => {
      const u = 1 - t;
      const tt = t * t;
      const uu = u * u;
      const uuu = uu * u;
      const ttt = tt * t;
      return [
        uuu * p0[0] + 3 * uu * t * p1[0] + 3 * u * tt * p2[0] + ttt * p3[0],
        uuu * p0[1] + 3 * uu * t * p1[1] + 3 * u * tt * p2[1] + ttt * p3[1],
      ];
    };

    let rafId = 0;
    let pulse = 0;

    const draw = () => {
      rafId = requestAnimationFrame(draw);
      ctx.clearRect(0, 0, width, height);

      const isOpt = optimizedRef.current;
      if (!reducedMotion) pulse += 0.03;

      const cx = width * 0.5;
      const startY = height * 0.88;
      const splitY = height * 0.52;
      const topY = height * 0.16;
      const leftX = width * 0.2;
      const rightX = width * 0.8;

      // Subtle architectural radial spotlight behind Y
      const glow = ctx.createRadialGradient(
        isOpt ? rightX * 0.88 : leftX * 1.1,
        isOpt ? topY * 1.4 : splitY,
        10,
        cx,
        splitY,
        width * 0.6
      );
      glow.addColorStop(0, isOpt ? 'rgba(229, 25, 43, 0.22)' : 'rgba(255, 255, 255, 0.07)');
      glow.addColorStop(1, 'rgba(10, 10, 11, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // 1. Draw Main Trunk (Bottom -> Split)
      ctx.beginPath();
      ctx.moveTo(cx, startY);
      ctx.lineTo(cx, splitY);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.stroke();

      // 2. Draw Left Branch (Manual / Conventional Route)
      ctx.beginPath();
      ctx.moveTo(cx, splitY);
      ctx.bezierCurveTo(cx, splitY - height * 0.16, leftX + 24, topY + height * 0.12, leftX, topY);
      ctx.strokeStyle = !isOpt ? 'rgba(255, 255, 255, 0.72)' : 'rgba(255, 255, 255, 0.14)';
      ctx.lineWidth = !isOpt ? 4 : 2;
      ctx.setLineDash(!isOpt ? [] : [6, 6]);
      ctx.stroke();
      ctx.setLineDash([]);

      // 3. Draw Right Branch (Optimized Red Y Route)
      ctx.beginPath();
      ctx.moveTo(cx, splitY);
      ctx.bezierCurveTo(cx, splitY - height * 0.16, rightX - 24, topY + height * 0.12, rightX, topY);
      ctx.strokeStyle = isOpt ? '#E5192B' : 'rgba(229, 25, 43, 0.25)';
      ctx.lineWidth = isOpt ? 5 : 2;
      ctx.stroke();

      // Red outer aura on active optimal branch
      if (isOpt) {
        ctx.beginPath();
        ctx.moveTo(cx, splitY);
        ctx.bezierCurveTo(cx, splitY - height * 0.16, rightX - 24, topY + height * 0.12, rightX, topY);
        ctx.strokeStyle = 'rgba(229, 25, 43, 0.25)';
        ctx.lineWidth = 14;
        ctx.stroke();
      }

      // 4. Update and draw flowing demand particles
      const particles = particlesRef.current;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        // Gradually steer new cycles toward the active toggle mode
        if (!reducedMotion) {
          const baseStep = isOpt ? p.speed * 1.45 : p.speed * 0.55;
          // In manual mode, simulate bottleneck slowdown near 0.55..0.78
          const slowDown = !isOpt && p.t > 0.52 && p.t < 0.82 ? 0.28 : 1;
          p.t += baseStep * slowDown;
          if (p.t >= 1) {
            p.t = 0;
            p.branch = isOpt ? 'optimized' : 'manual';
          }
        }

        let x = cx;
        let y = startY;
        const activeBranch = p.t < 0.42 ? 'trunk' : p.branch;

        if (activeBranch === 'trunk') {
          const lt = p.t / 0.42;
          x = cx + p.offset * 0.4;
          y = startY + (splitY - startY) * lt;
        } else if (activeBranch === 'optimized') {
          const lt = (p.t - 0.42) / 0.58;
          const [bx, by] = bezier(
            lt,
            [cx, splitY],
            [cx, splitY - height * 0.16],
            [rightX - 24, topY + height * 0.12],
            [rightX, topY]
          );
          x = bx + p.offset * 0.35;
          y = by + p.offset * 0.25;
        } else {
          const lt = (p.t - 0.42) / 0.58;
          const [bx, by] = bezier(
            lt,
            [cx, splitY],
            [cx, splitY - height * 0.16],
            [leftX + 24, topY + height * 0.12],
            [leftX, topY]
          );
          // Jitter/pileup in manual bottleneck
          const pile = !isOpt && lt > 0.2 && lt < 0.7 ? Math.sin(pulse * 2 + i) * 7 : 0;
          x = bx + p.offset * 0.9 + pile;
          y = by + p.offset * 0.7;
        }

        ctx.beginPath();
        ctx.arc(x, y, p.size, 0, Math.PI * 2);
        if (activeBranch === 'optimized' && isOpt) {
          ctx.fillStyle = p.size > 4.2 ? '#FFFFFF' : '#FF3344';
        } else if (activeBranch === 'manual' && !isOpt) {
          ctx.fillStyle = 'rgba(255, 255, 255, 0.78)';
        } else {
          ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
        }
        ctx.fill();
      }

      // 5. Key Junction Nodes (Origin, Bifurcation, Left End, Right Optimal Node)
      // Origin
      ctx.beginPath();
      ctx.arc(cx, startY, 6, 0, Math.PI * 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();

      // Bifurcation Center Node
      ctx.beginPath();
      ctx.arc(cx, splitY, 10, 0, Math.PI * 2);
      ctx.fillStyle = '#0A0A0B';
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = isOpt ? '#E5192B' : '#FFFFFF';
      ctx.stroke();

      // Left Terminal Node (Manual)
      ctx.beginPath();
      ctx.arc(leftX, topY, 8, 0, Math.PI * 2);
      ctx.fillStyle = !isOpt ? '#FFFFFF' : '#25252B';
      ctx.fill();

      // Right Terminal Node (Optimal Y)
      const pulseR = isOpt ? 13 + Math.sin(pulse * 1.4) * 4 : 10;
      if (isOpt) {
        ctx.beginPath();
        ctx.arc(rightX, topY, pulseR, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(229, 25, 43, 0.25)';
        ctx.fill();
      }
      ctx.beginPath();
      ctx.arc(rightX, topY, 9, 0, Math.PI * 2);
      ctx.fillStyle = isOpt ? '#E5192B' : '#3A2024';
      ctx.fill();
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  return (
    <div className="relative h-full w-full rounded-3xl bg-[#111114] border border-white/10 overflow-hidden flex flex-col justify-between p-5 sm:p-6">
      {/* Top Interactive Switch — Clear in 1 second for any client */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-full bg-[#1B1B20] p-1 border border-white/10">
          <button
            type="button"
            onClick={() => setOptimized(false)}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
              !optimized
                ? 'bg-white text-[#0A0A0B]'
                : 'text-white/60 hover:text-white'
            }`}
          >
            <AlertCircle className="h-3.5 w-3.5" />
            {locale === 'pt' ? 'Processo manual' : 'Manual workflow'}
          </button>
          <button
            type="button"
            onClick={() => setOptimized(true)}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
              optimized
                ? 'bg-[#E5192B] text-white'
                : 'text-white/60 hover:text-white'
            }`}
          >
            <Zap className="h-3.5 w-3.5" />
            {locale === 'pt' ? 'Rota Deveras (Y)' : 'Deveras Route (Y)'}
          </button>
        </div>

        <button
          type="button"
          onClick={injectDemandSurge}
          className="inline-flex items-center gap-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 px-3 py-1.5 text-xs font-medium text-white/80 hover:text-white transition-colors cursor-pointer"
        >
          <Plus className="h-3.5 w-3.5 text-[#E5192B]" />
          {locale === 'pt' ? 'Simular pico de pedidos' : 'Simulate demand surge'}
          {surgeCount > 0 && (
            <span className="ml-1 text-[10px] text-[#E5192B] font-bold">+{surgeCount}</span>
          )}
        </button>
      </div>

      {/* Live Y-Bifurcation Canvas */}
      <div className="relative flex-1 min-h-[300px] sm:min-h-[340px] my-1">
        <canvas ref={canvasRef} className="h-full w-full block" />

        {/* Crystal-clear floating branch labels */}
        <div
          className={`pointer-events-none absolute left-3 sm:left-5 top-4 transition-opacity duration-300 ${
            !optimized ? 'opacity-100' : 'opacity-40'
          }`}
        >
          <span className="block text-[11px] font-semibold uppercase tracking-wider text-white/70">
            {locale === 'pt' ? 'Rota comum' : 'Default path'}
          </span>
          <span className="block text-xs text-white/50">
            {locale === 'pt' ? 'Planilhas · Fila · Retrabalho' : 'Spreadsheets · Queues · Rework'}
          </span>
        </div>

        <div
          className={`pointer-events-none absolute right-3 sm:right-5 top-4 text-right transition-opacity duration-300 ${
            optimized ? 'opacity-100' : 'opacity-40'
          }`}
        >
          <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#E5192B]">
            {locale === 'pt' ? 'Nova rota (Y)' : 'New route (Y)'}
          </span>
          <span className="block text-xs text-white/80">
            {locale === 'pt' ? 'Sistema · Automação · Controle' : 'Software · Automation · Control'}
          </span>
        </div>
      </div>

      {/* Bottom Business-Value Readout (Plain Portuguese, Zero Math Jargon!) */}
      <div className="relative z-10 grid grid-cols-3 gap-3 pt-4 border-t border-white/10">
        <div>
          <span className="block text-[11px] text-white/45">
            {locale === 'pt' ? 'Fluxo operacional' : 'Operational flow'}
          </span>
          <span
            className={`mt-0.5 block font-display text-sm sm:text-base font-bold ${
              optimized ? 'text-white' : 'text-white/60'
            }`}
          >
            {optimized
              ? locale === 'pt'
                ? 'Contínuo'
                : 'Continuous'
              : locale === 'pt'
              ? 'Travado'
              : 'Bottlenecked'}
          </span>
        </div>
        <div>
          <span className="block text-[11px] text-white/45">
            {locale === 'pt' ? 'Trabalho manual' : 'Manual effort'}
          </span>
          <span
            className={`mt-0.5 block font-display text-sm sm:text-base font-bold ${
              optimized ? 'text-[#E5192B]' : 'text-white/60'
            }`}
          >
            {optimized
              ? locale === 'pt'
                ? 'Reduzido'
                : 'Minimized'
              : locale === 'pt'
              ? 'Alto'
              : 'High'}
          </span>
        </div>
        <div>
          <span className="block text-[11px] text-white/45">
            {locale === 'pt' ? 'Previsibilidade' : 'Predictability'}
          </span>
          <span
            className={`mt-0.5 block font-display text-sm sm:text-base font-bold ${
              optimized ? 'text-white' : 'text-white/60'
            }`}
          >
            {optimized
              ? locale === 'pt'
                ? 'Total'
                : 'High'
              : locale === 'pt'
              ? 'Baixa'
              : 'Low'}
          </span>
        </div>
      </div>
    </div>
  );
};

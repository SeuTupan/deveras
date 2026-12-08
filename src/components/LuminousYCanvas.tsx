import React, { useEffect, useRef } from 'react';

export type FieldMode = 'bifurcation' | 'forecast' | 'flow';

interface LuminousYCanvasProps {
  mode: FieldMode;
  deverasActive: boolean;
  paused: boolean;
}

interface Packet {
  t: number;
  speed: number;
  lane: number;
  length: number;
  alpha: number;
  queueSlot: number;
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * Dopamine-Max Smooth-Morphing System Optimization Engine (60fps High-DPI)
 * - Cleanly aligned geometric splines (zero random floating/broken strokes)
 * - Mode-specific metrics (never repeating 34%/94% across all modes)
 * - Dramatic color & energy transformation when Deveras activates:
 *   Amber sluggish bottleneck -> Ignition shockwave + Crimson/White/Emerald synchronized velocity
 * - Forecast mode visibly CRASHES ABOVE "LIMITE DE CAPACIDADE" in Antes and stabilizes safely in Com Deveras.
 */
export const LuminousYCanvas: React.FC<LuminousYCanvasProps> = ({
  mode,
  deverasActive,
  paused,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const modeRef = useRef<FieldMode>(mode);
  const activeRef = useRef<boolean>(deverasActive);
  const pausedRef = useRef<boolean>(paused);
  const pulseTriggerRef = useRef<number>(0);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    if (deverasActive && !activeRef.current) {
      // Trigger a satisfying dopamine ignition ring on transition to Com Deveras!
      pulseTriggerRef.current = 1;
    }
    activeRef.current = deverasActive;
  }, [deverasActive]);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const packets: Packet[] = [];
    for (let i = 0; i < 96; i++) {
      packets.push({
        t: i / 96,
        speed: 0.0028 + (i % 5) * 0.00055,
        lane: ((i % 5) - 2) * 0.45, // Cleanly quantized lanes, zero messy scatter
        length: 0.045 + (i % 4) * 0.012,
        alpha: 0.55 + (i % 3) * 0.18,
        queueSlot: i % 3,
      });
    }

    let w = 1280;
    let h = 800;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = Math.max(rect.width, 320);
      h = Math.max(rect.height, 400);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const cubic = (
      t: number,
      p0: [number, number],
      p1: [number, number],
      p2: [number, number],
      p3: [number, number]
    ): [number, number] => {
      const u = 1 - t;
      return [
        u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
        u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1],
      ];
    };

    const sampleBifurcation = (
      t: number,
      opt: number,
      lane: number,
      cx: number,
      baseY: number,
      splitY: number,
      topY: number,
      leftX: number,
      rightX: number
    ): [number, number] => {
      const ct = Math.min(Math.max(t, 0), 1);
      if (ct < 0.42) {
        const lt = ct / 0.42;
        const spread = lerp(12, 5, opt);
        return [cx + lane * spread, baseY + (splitY - baseY) * lt];
      }
      const lt = (ct - 0.42) / 0.58;
      // Left manual path (tightly aligned to spline)
      const [lx, ly] = cubic(
        lt,
        [cx, splitY],
        [cx, splitY - (splitY - topY) * 0.46],
        [leftX + (cx - leftX) * 0.35, topY + (splitY - topY) * 0.32],
        [leftX, topY + 28]
      );
      // Right Deveras Y path (tightly aligned to spline)
      const [rx, ry] = cubic(
        lt,
        [cx, splitY],
        [cx, splitY - (splitY - topY) * 0.52],
        [rightX - (rightX - cx) * 0.35, topY + (splitY - topY) * 0.28],
        [rightX, topY]
      );
      const ribbonOffset = lane * lerp(9, 4.5, opt);
      return [lerp(lx + ribbonOffset, rx + ribbonOffset, opt), lerp(ly, ry, opt)];
    };

    let rafId = 0;
    let time = 0;
    let optFactor = activeRef.current ? 1 : 0;
    let shockwave = 0;

    const render = () => {
      rafId = requestAnimationFrame(render);
      const targetOpt = activeRef.current ? 1 : 0;
      optFactor += (targetOpt - optFactor) * (reducedMotion ? 1 : 0.065);

      if (pulseTriggerRef.current > 0) {
        shockwave = 0.01;
        pulseTriggerRef.current = 0;
      }
      if (shockwave > 0) {
        shockwave += 0.025;
        if (shockwave >= 1) shockwave = 0;
      }

      if (!pausedRef.current && !reducedMotion) {
        time += 0.016;
      }

      // Dynamic background atmosphere: muted charcoal-amber in Antes -> rich energized obsidian-crimson in Com Deveras
      ctx.fillStyle = '#09090C';
      ctx.fillRect(0, 0, w, h);

      const isDesktop = w >= 960;
      const cx = isDesktop ? w * 0.67 : w * 0.54;
      const baseY = h * 0.9;
      const splitY = h * 0.54;
      const topY = h * 0.22;
      const leftX = isDesktop ? w * 0.47 : w * 0.2;
      const rightX = isDesktop ? w * 0.87 : w * 0.86;
      const activeMode = modeRef.current;

      // Full-stage color wash transformation — 100% pure Obsidian + Luminous Crimson (zero green tint)
      const glowX = lerp(leftX + 30, rightX - 20, optFactor);
      const glowY = lerp(splitY, topY + 50, optFactor);
      const glow = ctx.createRadialGradient(glowX, glowY, 15, cx, splitY, w * 0.56);
      glow.addColorStop(
        0,
        `rgba(${Math.round(lerp(180, 235, optFactor))}, ${Math.round(lerp(120, 25, optFactor))}, ${Math.round(lerp(40, 52, optFactor))}, ${lerp(0.11, 0.34, optFactor)})`
      );
      glow.addColorStop(
        0.5,
        `rgba(160, 12, 28, ${lerp(0.02, 0.12, optFactor)})`
      );
      glow.addColorStop(1, 'rgba(9, 9, 12, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      // Dopamine shockwave ring expanding from Y vertex when Deveras activates
      if (shockwave > 0 && !reducedMotion) {
        const sr = shockwave * 260;
        ctx.beginPath();
        ctx.arc(cx, splitY, sr, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 59, 78, ${(1 - shockwave) * 0.65})`;
        ctx.lineWidth = (1 - shockwave) * 3;
        ctx.stroke();
      }

      if (activeMode === 'bifurcation') {
        // Precision compass rings
        ctx.strokeStyle = `rgba(255, 255, 255, ${lerp(0.035, 0.075, optFactor)})`;
        ctx.lineWidth = 1;
        for (const r of [72, 144, 216]) {
          ctx.beginPath();
          ctx.arc(cx, splitY, r, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Left manual track
        ctx.beginPath();
        ctx.moveTo(cx, splitY);
        ctx.bezierCurveTo(
          cx,
          splitY - (splitY - topY) * 0.46,
          leftX + (cx - leftX) * 0.35,
          topY + (splitY - topY) * 0.32,
          leftX,
          topY + 28
        );
        ctx.strokeStyle = `rgba(245, 158, 11, ${lerp(0.55, 0.12, optFactor)})`;
        ctx.lineWidth = lerp(2.2, 1, optFactor);
        ctx.setLineDash([4, 5]);
        ctx.stroke();
        ctx.setLineDash([]);

        // Main trunk
        ctx.beginPath();
        ctx.moveTo(cx, baseY);
        ctx.lineTo(cx, splitY);
        ctx.strokeStyle = `rgba(255, 255, 255, ${lerp(0.24, 0.45, optFactor)})`;
        ctx.lineWidth = 2;
        ctx.stroke();

        // Right glowing Y ribbon bundle
        for (let k = -2; k <= 2; k++) {
          const offset = k * 4;
          ctx.beginPath();
          ctx.moveTo(cx + offset * 0.2, splitY);
          ctx.bezierCurveTo(
            cx + offset * 0.2,
            splitY - (splitY - topY) * 0.52,
            rightX - (rightX - cx) * 0.35 + offset,
            topY + (splitY - topY) * 0.28,
            rightX + offset * 0.2,
            topY
          );
          const alpha =
            k === 0
              ? lerp(0.14, 1, optFactor)
              : lerp(0.02, 0.26 - Math.abs(k) * 0.07, optFactor);
          ctx.strokeStyle = `rgba(255, 42, 65, ${alpha})`;
          ctx.lineWidth = k === 0 ? lerp(1.2, 3, optFactor) : 1;
          ctx.stroke();
        }

        // Cleanly aligned comet trails
        ctx.lineCap = 'round';
        for (let i = 0; i < packets.length; i++) {
          const p = packets[i];
          if (!pausedRef.current && !reducedMotion) {
            const badSpeed = p.t > 0.45 && p.t < 0.78 ? 0.22 : 0.52;
            const goodSpeed = p.t > 0.42 ? 2.05 : 1.15;
            p.t = (p.t + p.speed * lerp(badSpeed, goodSpeed, optFactor)) % 1;
          }
          const tHead = p.t;
          const tailLen = p.length * lerp(0.45, p.t > 0.42 ? 1.65 : 0.9, optFactor);
          const tTail = Math.max(0, p.t - tailLen);
          const [hx, hy] = sampleBifurcation(
            tHead,
            optFactor,
            p.lane,
            cx,
            baseY,
            splitY,
            topY,
            leftX,
            rightX
          );
          const [tx, ty] = sampleBifurcation(
            tTail,
            optFactor,
            p.lane,
            cx,
            baseY,
            splitY,
            topY,
            leftX,
            rightX
          );

          const grad = ctx.createLinearGradient(tx, ty, hx, hy);
          if (p.t > 0.4) {
            const r = Math.round(lerp(245, 255, optFactor));
            const g = Math.round(lerp(158, 45, optFactor));
            const b = Math.round(lerp(11, 68, optFactor));
            grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0)`);
            grad.addColorStop(0.65, `rgba(${r}, ${g}, ${b}, ${p.alpha})`);
            grad.addColorStop(1, `rgba(255, 255, 255, ${p.alpha})`);
          } else {
            grad.addColorStop(0, 'rgba(255, 255, 255, 0)');
            grad.addColorStop(1, `rgba(255, 255, 255, ${p.alpha * 0.55})`);
          }

          ctx.strokeStyle = grad;
          ctx.lineWidth = lerp(1.6, 2.4, optFactor);
          ctx.beginPath();
          ctx.moveTo(tx, ty);
          ctx.lineTo(hx, hy);
          ctx.stroke();
        }

        // Crisp Core & Beacon Nodes
        ctx.beginPath();
        ctx.arc(cx, splitY, 6, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();

        if (optFactor > 0.3) {
          ctx.beginPath();
          ctx.arc(rightX, topY, 14 + Math.sin(time * 3) * 3, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(255, 59, 78, ${optFactor * 0.65})`;
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.arc(rightX, topY, 6.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 59, 78, ${lerp(0.25, 1, optFactor)})`;
        ctx.fill();
      } else if (activeMode === 'flow') {
        const startX = isDesktop ? w * 0.45 : w * 0.14;
        const endX = isDesktop ? w * 0.9 : w * 0.88;
        const laneYs = [h * 0.38, h * 0.53, h * 0.68];

        laneYs.forEach((ly, idx) => {
          ctx.beginPath();
          ctx.moveTo(startX, ly);
          ctx.lineTo(endX, ly);
          ctx.strokeStyle =
            idx === 0
              ? `rgba(${Math.round(lerp(245, 255, optFactor))}, ${Math.round(lerp(158, 59, optFactor))}, ${Math.round(lerp(11, 78, optFactor))}, ${lerp(0.65, 0.5, optFactor)})`
              : `rgba(255, 59, 78, ${lerp(0.12, 0.5, optFactor)})`;
          ctx.lineWidth = 1.8;
          ctx.stroke();

          if (isDesktop) {
            ctx.font = '500 10px "JetBrains Mono", monospace';
            ctx.fillStyle = 'rgba(255,255,255,0.5)';
            ctx.textAlign = 'right';
            ctx.fillText(`FILA 0${idx + 1}`, startX - 12, ly + 4);
          }
        });

        ctx.lineCap = 'round';
        for (let i = 0; i < packets.length; i++) {
          const p = packets[i];
          if (!pausedRef.current && !reducedMotion) {
            const jammed = i % 5 !== 0 && p.t > 0.25 && p.t < 0.72;
            const spd = lerp(jammed ? 0.18 : 0.45, 1.85, optFactor);
            p.t = (p.t + p.speed * spd) % 1;
          }
          const badLaneIdx = i % 5 === 0 ? 1 : 0;
          const goodLaneIdx = p.queueSlot;
          const py = lerp(laneYs[badLaneIdx], laneYs[goodLaneIdx], optFactor);
          const px = lerp(startX, endX, p.t);
          const tailX = Math.max(startX, px - lerp(10, 48, optFactor));

          const r = Math.round(lerp(245, 255, optFactor));
          const g = Math.round(lerp(158, 59, optFactor));
          const b = Math.round(lerp(11, 78, optFactor));
          const grad = ctx.createLinearGradient(tailX, py, px, py);
          grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0)`);
          grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, ${p.alpha})`);

          ctx.strokeStyle = grad;
          ctx.lineWidth = 3.2;
          ctx.beginPath();
          ctx.moveTo(tailX, py);
          ctx.lineTo(px, py);
          ctx.stroke();
        }
      } else {
        // REAL DEMAND VS. CAPACITY FORECAST — Antes visibly CRASHES ABOVE ceilingY!
        const x0 = isDesktop ? w * 0.45 : w * 0.14;
        const x1 = isDesktop ? w * 0.9 : w * 0.88;
        const ceilingY = h * 0.44;
        const baseLineY = h * 0.74;

        // Subtle danger zone shading above capacity ceiling when optFactor is low
        if (optFactor < 0.85) {
          ctx.fillStyle = `rgba(245, 158, 11, ${(1 - optFactor) * 0.1})`;
          ctx.fillRect(x0, ceilingY - 95, x1 - x0, 95);
        }

        // Capacity ceiling line
        ctx.beginPath();
        ctx.moveTo(x0, ceilingY);
        ctx.lineTo(x1, ceilingY);
        ctx.strokeStyle = optFactor > 0.5 ? 'rgba(255, 255, 255, 0.35)' : 'rgba(245, 158, 11, 0.85)';
        ctx.setLineDash([5, 5]);
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.setLineDash([]);

        if (isDesktop) {
          ctx.font = '600 10px "JetBrains Mono", monospace';
          ctx.fillStyle = optFactor > 0.5 ? 'rgba(255, 255, 255, 0.75)' : '#F59E0B';
          ctx.textAlign = 'right';
          ctx.fillText(
            optFactor > 0.5 ? 'LIMITE DE CAPACIDADE · MARGEM SEGURA' : 'LIMITE DE CAPACIDADE · SOBRECARGA!',
            x1,
            ceilingY - 10
          );
        }

        // Demand curve: in Antes, crashes 78px ABOVE ceilingY! In Com Deveras, stays smoothly below ceilingY!
        ctx.beginPath();
        const steps = 56;
        for (let s = 0; s <= steps; s++) {
          const u = s / steps;
          const x = lerp(x0, x1, u);
          const badPeak =
            baseLineY -
            (baseLineY - ceilingY + 78) * Math.exp(-Math.pow((u - 0.5) / 0.22, 2)) -
            Math.sin(u * 18 + time * 2.4) * 18 -
            35;
          const goodCurve =
            baseLineY -
            (baseLineY - ceilingY - 38) * Math.exp(-Math.pow((u - 0.54) / 0.38, 2)) -
            Math.sin(u * 5 + time * 0.8) * 4 -
            28;
          const y = lerp(badPeak, goodCurve, optFactor);
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgb(${Math.round(lerp(245, 255, optFactor))}, ${Math.round(lerp(158, 59, optFactor))}, ${Math.round(lerp(11, 78, optFactor))})`;
        ctx.lineWidth = 3;
        ctx.stroke();

        ctx.lineTo(x1, baseLineY);
        ctx.lineTo(x0, baseLineY);
        ctx.closePath();
        const fillGrad = ctx.createLinearGradient(0, ceilingY - 80, 0, baseLineY);
        fillGrad.addColorStop(
          0,
          `rgba(${Math.round(lerp(245, 225, optFactor))}, ${Math.round(lerp(158, 29, optFactor))}, ${Math.round(lerp(11, 46, optFactor))}, 0.34)`
        );
        fillGrad.addColorStop(1, 'rgba(9, 9, 12, 0)');
        ctx.fillStyle = fillGrad;
        ctx.fill();
      }

      // MODE-SPECIFIC IN-YOUR-FACE DOPAMINE HUD ON CANVAS (Desktop)
      if (isDesktop) {
        const hudX = w * 0.89;
        const hudY = h * 0.17;

        let bigText = '';
        let subLabel = '';
        if (activeMode === 'bifurcation') {
          bigText = `${Math.round(lerp(34, 94, optFactor))}%`;
          subLabel =
            optFactor > 0.5 ? 'EFICIÊNCIA · OPERAÇÃO OTIMIZADA' : 'EFICIÊNCIA · GARGALO MANUAL';
        } else if (activeMode === 'flow') {
          bigText = `${Math.round(lerp(48, 11, optFactor))} min`;
          subLabel =
            optFactor > 0.5 ? 'ESPERA MÉDIA · FILAS EQUILIBRADAS' : 'ESPERA MÉDIA · FILA TRAVADA';
        } else {
          bigText = `${Math.round(lerp(38, 98, optFactor))}%`;
          subLabel =
            optFactor > 0.5 ? 'PREVISIBILIDADE · MARGEM SEGURA' : 'PREVISIBILIDADE · RISCO DE COLAPSO';
        }

        ctx.textAlign = 'right';
        ctx.font = '800 48px "Manrope", sans-serif';
        ctx.fillStyle = optFactor > 0.5 ? '#FFFFFF' : '#F59E0B';
        ctx.fillText(bigText, hudX, hudY);

        ctx.font = '600 10px "JetBrains Mono", monospace';
        ctx.fillStyle = optFactor > 0.5 ? '#FF3B4E' : '#F59E0B';
        ctx.fillText(subLabel, hudX, hudY + 18);
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className="h-full w-full block" aria-hidden="true" />;
};

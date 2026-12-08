import React, { useState } from 'react';
import { ArrowUpRight, Clock, Users, Sparkles } from 'lucide-react';
import type { Locale } from '../data/content';

interface EfficiencyCalculatorProps {
  locale: Locale;
}

export const EfficiencyCalculator: React.FC<EfficiencyCalculatorProps> = ({ locale }) => {
  const [hoursPerWeek, setHoursPerWeek] = useState(8);
  const [teamSize, setTeamSize] = useState(5);
  const [bottleneckType, setBottleneckType] = useState<'manual' | 'integration' | 'optimization'>('manual');

  const annualHoursLost = hoursPerWeek * teamSize * 48;
  const recoverableHours = Math.round(annualHoursLost * 0.65);
  const workWeeksSaved = Math.max(1, Math.round(recoverableHours / 40));

  const formattedRecoverable = new Intl.NumberFormat(locale === 'pt' ? 'pt-BR' : 'en-US').format(
    recoverableHours
  );
  const formattedLost = new Intl.NumberFormat(locale === 'pt' ? 'pt-BR' : 'en-US').format(
    annualHoursLost
  );
  const formattedRemaining = new Intl.NumberFormat(locale === 'pt' ? 'pt-BR' : 'en-US').format(
    annualHoursLost - recoverableHours
  );

  const recommendedService =
    bottleneckType === 'manual'
      ? locale === 'pt'
        ? 'Software sob medida'
        : 'Custom software'
      : bottleneckType === 'integration'
      ? locale === 'pt'
        ? 'Automação de processos'
        : 'Process automation'
      : locale === 'pt'
      ? 'Otimização de operações'
      : 'Operations optimization';

  const waMessage =
    locale === 'pt'
      ? `Olá Carlos! Simulei no seu site: minha equipe (${teamSize} pessoas) gasta cerca de ${hoursPerWeek}h/semana em retrabalho manual (~${formattedRecoverable}h/ano recuperáveis). Gostaria de conversar sobre ${recommendedService}.`
      : `Hi Carlos! I ran your calculator: my team (${teamSize} people) spends ~${hoursPerWeek}h/week on manual work (~${formattedRecoverable}h/year recoverable). I'd like to discuss ${recommendedService}.`;

  const waHref = `https://wa.me/5598981087884?text=${encodeURIComponent(waMessage)}`;

  return (
    <section id="calculadora" className="bg-[#09090C] text-white py-24 sm:py-28 relative overflow-hidden">
      <div
        className="pointer-events-none absolute -top-40 right-0 h-[480px] w-[480px] rounded-full opacity-15 blur-[120px]"
        style={{ background: 'radial-gradient(circle, #E11D2E 0%, transparent 70%)' }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Interactive Controls */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] border border-white/10 px-3.5 py-1.5 text-xs font-semibold text-[#FF3B4E]">
              <Sparkles strokeWidth={1.75} className="h-3.5 w-3.5" />
              {locale === 'pt' ? 'Simulador de eficiência' : 'Efficiency calculator'}
            </span>

            <h2 className="mt-4 text-3xl sm:text-5xl font-bold tracking-[-0.02em] leading-[1.12]">
              {locale === 'pt'
                ? 'Quanto tempo sua equipe perde hoje no manual?'
                : 'How much time is your team losing to manual work?'}
            </h2>
            <p className="mt-4 text-[15px] sm:text-base text-[#A1A1AA] leading-[1.55] max-w-[54ch]">
              {locale === 'pt'
                ? 'Ajuste os controles abaixo para estimar o tempo recuperado ao trocar planilhas e retrabalho por um sistema sob medida.'
                : 'Adjust the sliders below to estimate recoverable hours when replacing spreadsheets with tailored software.'}
            </p>

            <div className="mt-7 flex flex-wrap gap-2">
              {[
                { id: 'manual' as const, pt: 'Planilhas e retrabalho', en: 'Spreadsheets & rework' },
                { id: 'integration' as const, pt: 'Sistemas desconectados', en: 'Disconnected tools' },
                { id: 'optimization' as const, pt: 'Filas, escalas ou rotas', en: 'Queues & scheduling' },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setBottleneckType(item.id)}
                  className={`press-scale rounded-full px-4 py-2 text-xs font-semibold border cursor-pointer ${
                    bottleneckType === item.id
                      ? 'bg-[#E11D2E] border-[#FF3B4E] text-white'
                      : 'bg-white/[0.04] border-white/10 text-[#D4D4D8] hover:border-white/25'
                  }`}
                >
                  {locale === 'pt' ? item.pt : item.en}
                </button>
              ))}
            </div>

            <div className="mt-7 space-y-5">
              <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-5">
                <div className="flex items-center justify-between text-sm">
                  <label htmlFor="hours-slider" className="inline-flex items-center gap-2 text-white/90 font-medium">
                    <Clock strokeWidth={1.75} className="h-4 w-4 text-[#FF3B4E]" />
                    {locale === 'pt' ? 'Horas manuais por pessoa / semana' : 'Manual hours per person / week'}
                  </label>
                  <span className="font-display tabular-nums text-xl font-bold text-white">
                    {hoursPerWeek}h
                  </span>
                </div>
                <input
                  id="hours-slider"
                  type="range"
                  min={2}
                  max={25}
                  value={hoursPerWeek}
                  onChange={(e) => setHoursPerWeek(Number(e.target.value))}
                  className="mt-4 w-full accent-[#E11D2E] cursor-pointer"
                />
              </div>

              <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-5">
                <div className="flex items-center justify-between text-sm">
                  <label htmlFor="team-slider" className="inline-flex items-center gap-2 text-white/90 font-medium">
                    <Users strokeWidth={1.75} className="h-4 w-4 text-[#FF3B4E]" />
                    {locale === 'pt' ? 'Pessoas envolvidas na rotina' : 'Team members in this workflow'}
                  </label>
                  <span className="font-display tabular-nums text-xl font-bold text-white">
                    {teamSize}
                  </span>
                </div>
                <input
                  id="team-slider"
                  type="range"
                  min={1}
                  max={30}
                  value={teamSize}
                  onChange={(e) => setTeamSize(Number(e.target.value))}
                  className="mt-4 w-full accent-[#E11D2E] cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Right: Result Card */}
          <div className="lg:col-span-6">
            <div className="rounded-[28px] surface-elevated-dark p-7 sm:p-10">
              <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[#FF3B4E]">
                {locale === 'pt' ? 'Estimativa conservadora de ganho anual' : 'Conservative annual recovery'}
              </span>

              <div className="mt-3 flex items-baseline gap-3">
                <span className="font-display tabular-nums text-5xl sm:text-7xl font-extrabold tracking-[-0.03em] text-white">
                  {formattedRecoverable}
                </span>
                <span className="text-base sm:text-lg font-medium text-[#A1A1AA]">
                  {locale === 'pt' ? 'horas / ano' : 'hours / year'}
                </span>
              </div>

              <p className="mt-2.5 text-sm text-[#D4D4D8] leading-[1.55] tabular-nums">
                {locale === 'pt'
                  ? `Equivalente a ~${workWeeksSaved} semanas inteiras de trabalho devolvidas para a sua equipe focar no que gera receita.`
                  : `Equivalent to ~${workWeeksSaved} full work weeks returned to your team for high-value work.`}
              </p>

              <div className="mt-8 space-y-3.5 pt-6 border-t border-white/10">
                <div>
                  <div className="flex justify-between text-xs text-[#A1A1AA] mb-1.5 tabular-nums">
                    <span>{locale === 'pt' ? 'Rotina atual (manual)' : 'Current manual workload'}</span>
                    <span>{formattedLost}h / ano</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                    <div className="h-full w-full rounded-full bg-white/35" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs font-semibold text-white mb-1.5 tabular-nums">
                    <span className="text-[#FF3B4E]">
                      {locale === 'pt' ? 'Com rota Deveras (Y)' : 'With Deveras Route (Y)'}
                    </span>
                    <span>{formattedRemaining}h / ano</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                    <div className="h-full w-[35%] rounded-full bg-[#E11D2E]" />
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="block text-[11px] uppercase tracking-[0.06em] text-[#A1A1AA]">
                    {locale === 'pt' ? 'Caminho recomendado' : 'Recommended path'}
                  </span>
                  <span className="font-display font-bold text-lg text-white">
                    {recommendedService}
                  </span>
                </div>

                <a
                  href={waHref}
                  target="_blank"
                  rel="noreferrer"
                  className="press-scale inline-flex items-center justify-center gap-2 rounded-full bg-[#E11D2E] hover:bg-[#C81424] text-white pl-6 pr-5 py-3.5 text-sm font-semibold"
                >
                  <span>{locale === 'pt' ? 'Enviar diagnóstico' : 'Send diagnosis'}</span>
                  <ArrowUpRight strokeWidth={1.75} className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

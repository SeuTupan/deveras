import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'motion/react';
import { ArrowRight, CheckCircle2, AlertTriangle, Shield, Activity, Truck } from 'lucide-react';
import type { Locale } from '../data/content';

interface InteractiveCaseStageProps {
  locale: Locale;
}

const CASES = {
  pt: {
    eyebrow: 'Sistemas reais em produção',
    title: 'O que construímos e como isso gera valor na sua empresa',
    subtitle:
      'Cada projeto abaixo foi construído para uma operação crítica real. Explore as telas interativas para ver como essa mesma engenharia resolve gargalos no seu negócio.',
    items: [
      {
        id: 'argus',
        num: '01',
        title: 'Projeto ARGUS',
        org: 'Ministério Público Estadual',
        tag: 'Plataforma Corporativa',
        headline: 'Centralização total de dados, auditoria e fluxo de trabalho.',
        impact:
          'Desenvolvimento completo de ponta a ponta (interface, backend, banco de dados relacional e CI/CD) para sustentar investigações com rastreabilidade e escala.',
        forYourCompany:
          'Na sua empresa: substitui planilhas soltas e retrabalho por um sistema interno único, rápido e com histórico completo de cada cliente ou pedido.',
        type: 'argus' as const,
      },
      {
        id: 'hu-ufma',
        num: '02',
        title: 'Gestão de Leitos de UTI',
        org: 'Hospital Universitário · HU-UFMA',
        tag: 'Previsão de Capacidade',
        headline: 'Antecipar picos de demanda antes que a operação trave.',
        impact:
          'Modelos de simulação integrados a uma interface web de apoio à decisão para gestores avaliarem cenários de ocupação hospitalar sob alta incerteza.',
        forYourCompany:
          'Na sua empresa: permite prever gargalos de estoque, atendimento ou equipe com dias de antecedência — tomando decisões baseadas em cenário real.',
        type: 'uti' as const,
      },
      {
        id: 'itaqui',
        num: '03',
        title: 'Fluxo de Veículos Portuários',
        org: 'Porto do Itaqui',
        tag: 'Logística & Filas',
        headline: 'Eliminar retenções e aumentar o giro com a mesma estrutura.',
        impact:
          'Simulação de eventos discretos em SimPy, modelagem de banco de dados e prototipação de interface para otimizar o trânsito de veículos nos pátios.',
        forYourCompany:
          'Na sua empresa: reduz tempo de espera, equilibra filas e escalas de atendimento e faz a operação entregar mais sem precisar dobrar a equipe.',
        type: 'itaqui' as const,
      },
    ],
  },
  en: {
    eyebrow: 'Real systems in production',
    title: 'What we built — and how it creates value in your business',
    subtitle:
      'Each engagement below solved a critical real-world bottleneck. Explore the live interactive interfaces to see how the same engineering applies to your company.',
    items: [
      {
        id: 'argus',
        num: '01',
        title: 'Project ARGUS',
        org: 'State Public Prosecutor Office',
        tag: 'Enterprise Platform',
        headline: 'Unified operational data, audit trails, and scalable infrastructure.',
        impact:
          'Full-stack engineering (UI, backend APIs, relational databases, and CI/CD) built to support high-stakes investigations with reliability.',
        forYourCompany:
          'For your business: replaces scattered spreadsheets with one fast internal platform tracking every order, owner, and document.',
        type: 'argus' as const,
      },
      {
        id: 'hu-ufma',
        num: '02',
        title: 'ICU Bed Management',
        org: 'University Hospital · HU-UFMA',
        tag: 'Capacity Forecasting',
        headline: 'Anticipate demand spikes before your operation stalls.',
        impact:
          'Simulation models connected to a clear decision-support web interface so hospital managers test allocation policies safely under uncertainty.',
        forYourCompany:
          'For your business: forecast inventory, staffing, or service bottlenecks days ahead — replacing guesswork with tested scenarios.',
        type: 'uti' as const,
      },
      {
        id: 'itaqui',
        num: '03',
        title: 'Port Vehicle Flow',
        org: 'Port of Itaqui',
        tag: 'Logistics & Queues',
        headline: 'Clear queues and increase throughput with existing capacity.',
        impact:
          'Discrete-event simulation in SimPy, database design, and UI prototyping to streamline vehicle transit and yard scheduling.',
        forYourCompany:
          'For your business: cuts wait times, balances team workloads, and increases output without doubling headcount.',
        type: 'itaqui' as const,
      },
    ],
  },
};

const ARGUS_MODULES = [
  {
    id: 'ingest',
    label: 'Entrada unificada',
    status: 'Ativo',
    metric: '100% rastreável',
    rows: [
      { id: 'REQ-4821', stage: 'Validado automaticamente', owner: 'Integração API', ok: true },
      { id: 'REQ-4822', stage: 'Vínculos cruzados', owner: 'Motor ARGUS', ok: true },
      { id: 'REQ-4823', stage: 'Pronto para despacho', owner: 'Auditoria', ok: true },
    ],
  },
  {
    id: 'audit',
    label: 'Auditoria & Histórico',
    status: 'Verificado',
    metric: 'Zero perda de dados',
    rows: [
      { id: 'LOG-991', stage: 'Alteração registrada', owner: 'Banco Relacional', ok: true },
      { id: 'LOG-992', stage: 'Permissão validada', owner: 'Controle de Acesso', ok: true },
      { id: 'LOG-993', stage: 'Backup sincronizado', owner: 'Infraestrutura', ok: true },
    ],
  },
  {
    id: 'deploy',
    label: 'Entrega Contínua',
    status: 'Estável',
    metric: 'Deploy automatizado',
    rows: [
      { id: 'REL-2.4', stage: 'Testes aprovados', owner: 'Pipeline CI/CD', ok: true },
      { id: 'REL-2.4', stage: 'Publicação sem queda', owner: 'Produção', ok: true },
      { id: 'REL-2.4', stage: 'Monitoramento ativo', owner: 'DevOps', ok: true },
    ],
  },
];

export const InteractiveCaseStage: React.FC<InteractiveCaseStageProps> = ({ locale }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [argusTab, setArgusTab] = useState('ingest');
  const [utiBalanced, setUtiBalanced] = useState(true);
  const [itaquiBalanced, setItaquiBalanced] = useState(true);

  const [userTouchedSim, setUserTouchedSim] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (window.innerWidth < 1024) return;
    const idx = Math.min(2, Math.floor(latest * 3));
    if (idx !== activeIdx) setActiveIdx(idx);
  });

  useEffect(() => {
    if (userTouchedSim) return;
    const timer = window.setInterval(() => {
      setUtiBalanced((v) => !v);
      setItaquiBalanced((v) => !v);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [userTouchedSim]);

  const data = CASES[locale];
  const activeCase = data.items[activeIdx];
  const activeArgus = ARGUS_MODULES.find((m) => m.id === argusTab) ?? ARGUS_MODULES[0];

  return (
    <section
      ref={sectionRef}
      id="projetos"
      className="relative bg-[#F5F5F7] text-[#09090C] lg:h-[225vh]"
    >
      <div className="lg:sticky lg:top-0 lg:h-screen lg:flex lg:items-center py-20 lg:py-0">
        <div className="mx-auto max-w-7xl w-full px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#B81422]">
              {data.eyebrow}
            </p>
            <h2 className="mt-2.5 text-3xl sm:text-5xl font-bold tracking-[-0.02em] leading-[1.12]">
              {data.title}
            </h2>
          </div>
          <p className="max-w-[50ch] text-[15px] sm:text-base text-[#4A4A54] leading-[1.55]">
            {data.subtitle}
          </p>
        </div>

        {/* Case Selector Tabs */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {data.items.map((item, idx) => {
            const selected = idx === activeIdx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`press-scale group text-left rounded-[22px] p-5 cursor-pointer ${
                  selected
                    ? 'bg-[#09090C] text-white shadow-[0_12px_30px_rgba(9,9,12,0.16)]'
                    : 'surface-elevated text-[#09090C] hover:bg-white'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className={selected ? 'text-[#FF3B4E]' : 'text-[#B81422]'}>
                    {item.num} · {item.tag}
                  </span>
                  <ArrowRight
                    strokeWidth={1.75}
                    className={`h-4 w-4 transition-transform duration-150 ${
                      selected ? 'text-[#FF3B4E]' : 'text-black/30 group-hover:translate-x-1'
                    }`}
                  />
                </div>
                <p className="mt-2.5 font-display text-lg sm:text-xl font-bold tracking-[-0.02em] leading-[1.2]">
                  {item.title}
                </p>
                <p className={`mt-1 text-xs ${selected ? 'text-[#A1A1AA]' : 'text-[#4A4A54]'}`}>
                  {item.org}
                </p>
              </button>
            );
          })}
        </div>

        {/* Split Interactive Case Dossier + Realistic Production UI Preview */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeCase.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
          >
            {/* Left: Business Applicability & Value */}
            <div className="lg:col-span-5 rounded-[28px] surface-elevated p-7 sm:p-8 flex flex-col justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[#B81422]">
                  {activeCase.org}
                </span>
                <h3 className="mt-2 text-2xl sm:text-3xl font-bold tracking-[-0.02em] leading-[1.18]">
                  {activeCase.headline}
                </h3>
                <p className="mt-3.5 text-[15px] text-[#4A4A54] leading-[1.55]">
                  {activeCase.impact}
                </p>
              </div>

              <div className="mt-7 rounded-2xl bg-[#09090C] text-white p-5">
                <span className="block text-[11px] font-semibold uppercase tracking-[0.06em] text-[#FF3B4E]">
                  {locale === 'pt' ? 'Aplicação direta no seu negócio' : 'Direct value for your business'}
                </span>
                <p className="mt-2 text-sm text-[#E4E4E7] leading-[1.55]">
                  {activeCase.forYourCompany}
                </p>
              </div>
            </div>

            {/* Right: Realistic Operational Product Simulation */}
            <div className="lg:col-span-7 rounded-[28px] surface-elevated-dark text-white p-6 sm:p-8 flex flex-col justify-between">
              {activeCase.type === 'argus' && (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold text-white">
                      <Shield strokeWidth={1.75} className="h-4 w-4 text-[#FF3B4E]" />
                      ARGUS · {locale === 'pt' ? 'Painel Operacional' : 'Operational Console'}
                    </span>
                    <div className="flex gap-1.5">
                      {ARGUS_MODULES.map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => setArgusTab(m.id)}
                          className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold cursor-pointer transition-colors duration-150 ${
                            argusTab === m.id
                              ? 'bg-[#E11D2E] text-white'
                              : 'bg-white/[0.06] text-[#A1A1AA] hover:text-white'
                          }`}
                        >
                          {m.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Realistic live records table */}
                  <div className="my-5 space-y-2.5">
                    {activeArgus.rows.map((row) => (
                      <div
                        key={row.id + row.stage}
                        className="rounded-xl bg-white/[0.04] border border-white/[0.08] px-4 py-3.5 flex items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3">
                          <CheckCircle2 className="h-4 w-4 text-[#FF3B4E] shrink-0" />
                          <div>
                            <p className="text-sm font-semibold text-white">{row.stage}</p>
                            <p className="text-xs text-[#A1A1AA]">{row.owner}</p>
                          </div>
                        </div>
                        <span className="font-mono text-[11px] text-white/60 bg-white/[0.06] px-2.5 py-1 rounded-md">
                          {row.id}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs">
                    <span className="text-[#A1A1AA]">
                      {locale === 'pt' ? 'Status do módulo:' : 'Module status:'}{' '}
                      <strong className="text-white">{activeArgus.status}</strong>
                    </span>
                    <span className="font-semibold text-[#FF3B4E]">{activeArgus.metric}</span>
                  </div>
                </>
              )}

              {activeCase.type === 'uti' && (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold text-white">
                      <Activity strokeWidth={1.75} className="h-4 w-4 text-[#FF3B4E]" />
                      HU-UFMA · {locale === 'pt' ? 'Previsão de Capacidade (7 dias)' : '7-Day Capacity Forecast'}
                    </span>

                    <div className="inline-flex rounded-full bg-white/[0.06] p-0.5 border border-white/10 text-[11px] font-semibold">
                      <button
                        type="button"
                        onClick={() => {
                          setUserTouchedSim(true);
                          setUtiBalanced(false);
                        }}
                        className={`px-3 py-1 rounded-full cursor-pointer transition-colors duration-150 ${
                          !utiBalanced ? 'bg-white text-[#09090C]' : 'text-[#A1A1AA] hover:text-white'
                        }`}
                      >
                        {locale === 'pt' ? 'Sem previsão' : 'Without forecast'}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setUserTouchedSim(true);
                          setUtiBalanced(true);
                        }}
                        className={`px-3 py-1 rounded-full cursor-pointer transition-colors duration-150 ${
                          utiBalanced ? 'bg-[#E11D2E] text-white' : 'text-[#A1A1AA] hover:text-white'
                        }`}
                      >
                        {locale === 'pt' ? 'Com modelo Deveras' : 'With Deveras model'}
                      </button>
                    </div>
                  </div>

                  {/* Smooth Executive Forecast Curve */}
                  <div className="my-4">
                    <svg viewBox="0 0 600 175" className="w-full h-44" aria-hidden="true">
                      <defs>
                        <linearGradient id="utiFill" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor={utiBalanced ? '#E11D2E' : '#FFFFFF'} stopOpacity="0.32" />
                          <stop offset="100%" stopColor={utiBalanced ? '#E11D2E' : '#FFFFFF'} stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      {/* Critical capacity ceiling line */}
                      <line x1="24" y1="36" x2="576" y2="36" stroke="#FF3B4E" strokeOpacity="0.45" strokeDasharray="5 5" />
                      <text x="572" y="28" textAnchor="end" fill="#FF3B4E" fontSize="10" fontFamily="JetBrains Mono">
                        LIMITE CRÍTICO (95%)
                      </text>

                      {/* Smooth curve that visibly flattens peak when Deveras is active */}
                      <path
                        d={
                          utiBalanced
                            ? 'M24 128 C 110 120, 180 96, 280 86 C 380 78, 460 88, 576 92 L576 165 L24 165 Z'
                            : 'M24 128 C 110 112, 190 42, 290 22 C 380 14, 460 54, 576 74 L576 165 L24 165 Z'
                        }
                        fill="url(#utiFill)"
                        className="transition-all duration-500"
                      />
                      <path
                        d={
                          utiBalanced
                            ? 'M24 128 C 110 120, 180 96, 280 86 C 380 78, 460 88, 576 92'
                            : 'M24 128 C 110 112, 190 42, 290 22 C 380 14, 460 54, 576 74'
                        }
                        fill="none"
                        stroke={utiBalanced ? '#FF3B4E' : '#FFFFFF'}
                        strokeWidth="2.8"
                        className="transition-all duration-500"
                      />
                    </svg>
                  </div>

                  {/* Clear Status Banner */}
                  <div className="rounded-xl bg-white/[0.04] border border-white/10 p-4 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      {utiBalanced ? (
                        <CheckCircle2 className="h-5 w-5 text-[#FF3B4E] shrink-0" />
                      ) : (
                        <AlertTriangle className="h-5 w-5 text-amber-400 shrink-0" />
                      )}
                      <div>
                        <p className="text-sm font-semibold text-white">
                          {utiBalanced
                            ? locale === 'pt'
                              ? 'Capacidade controlada — pico absorvido com antecedência'
                              : 'Controlled capacity — peak absorbed ahead of time'
                            : locale === 'pt'
                            ? 'Alerta: saturação iminente sem plano de realocação'
                            : 'Alert: overload spike without reallocation plan'}
                        </p>
                        <p className="text-xs text-[#A1A1AA]">
                          {locale === 'pt'
                            ? 'Simulação automática alterna antes/depois (você também pode clicar acima).'
                            : 'Auto-cycles before/after (or toggle manually above).'}
                        </p>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {activeCase.type === 'itaqui' && (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold text-white">
                      <Truck strokeWidth={1.75} className="h-4 w-4 text-[#FF3B4E]" />
                      Porto do Itaqui · {locale === 'pt' ? 'Monitor de Fluxo em Pátio' : 'Yard Flow Monitor'}
                    </span>

                    <div className="inline-flex rounded-full bg-white/[0.06] p-0.5 border border-white/10 text-[11px] font-semibold">
                      <button
                        type="button"
                        onClick={() => {
                          setUserTouchedSim(true);
                          setItaquiBalanced(false);
                        }}
                        className={`px-3 py-1 rounded-full cursor-pointer transition-colors duration-150 ${
                          !itaquiBalanced ? 'bg-white text-[#09090C]' : 'text-[#A1A1AA] hover:text-white'
                        }`}
                      >
                        {locale === 'pt' ? 'Fluxo travado' : 'Congested'}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setUserTouchedSim(true);
                          setItaquiBalanced(true);
                        }}
                        className={`px-3 py-1 rounded-full cursor-pointer transition-colors duration-150 ${
                          itaquiBalanced ? 'bg-[#E11D2E] text-white' : 'text-[#A1A1AA] hover:text-white'
                        }`}
                      >
                        {locale === 'pt' ? 'Com otimização' : 'Optimized'}
                      </button>
                    </div>
                  </div>

                  {/* 3-Lane Live Terminal Dispatch Bars */}
                  <div className="my-5 space-y-3.5">
                    {[
                      { name: 'Portaria / Triagem', loadBad: 92, loadGood: 44 },
                      { name: 'Pátio de Espera', loadBad: 88, loadGood: 32 },
                      { name: 'Docas de Carregamento', loadBad: 41, loadGood: 84 },
                    ].map((lane) => {
                      const val = itaquiBalanced ? lane.loadGood : lane.loadBad;
                      const isOverloaded = !itaquiBalanced && lane.loadBad > 80;
                      return (
                        <div key={lane.name} className="rounded-xl bg-white/[0.04] border border-white/[0.08] p-3.5">
                          <div className="flex justify-between text-xs mb-2">
                            <span className="font-medium text-white">{lane.name}</span>
                            <span
                              className={`font-mono tabular-nums font-semibold ${
                                isOverloaded ? 'text-amber-400' : 'text-[#FF3B4E]'
                              }`}
                            >
                              {val}% {isOverloaded ? '· Fila' : '· Estável'}
                            </span>
                          </div>
                          <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-[width,background-color] duration-500 ease-out ${
                                isOverloaded ? 'bg-amber-400' : 'bg-[#E11D2E]'
                              }`}
                              style={{ width: `${val}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                    <span className="text-[#A1A1AA]">
                      {itaquiBalanced
                        ? locale === 'pt'
                          ? 'Docas operando com alto aproveitamento e pátio livre.'
                          : 'Berths running at high utilization with clear yard.'
                        : locale === 'pt'
                        ? 'Veículos retidos na entrada enquanto docas ficam ociosas.'
                        : 'Vehicles stuck at gate while berths sit idle.'}
                    </span>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

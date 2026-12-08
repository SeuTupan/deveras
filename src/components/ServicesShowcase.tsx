import React, { useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'motion/react';
import { ArrowUpRight, CheckCircle2, Zap, TrendingUp, GitBranch } from 'lucide-react';
import { LINKS, type Locale } from '../data/content';

interface ServicesShowcaseProps {
  locale: Locale;
}

const ITEMS = {
  pt: [
    {
      id: 'software',
      num: '01',
      title: 'Software sob medida',
      tagline: 'Substitua planilhas por um sistema único feito para sua rotina.',
      desc: 'Construímos plataformas web rápidas e seguras para sua equipe controlar pedidos, clientes, prazos, documentos e histórico sem depender de arquivos espalhados.',
      deliverables: ['Interface web sob medida', 'APIs & Banco de dados', 'Deploy & CI/CD'],
      previewTitle: 'Painel de Pedidos · Tempo Real',
      previewRows: [
        { k: 'Pedido #4092', v: 'Em produção · Prazo OK' },
        { k: 'Pedido #4093', v: 'Aprovado automaticamente' },
        { k: 'Histórico completo', v: 'Auditável por responsável' },
      ],
    },
    {
      id: 'automacao',
      num: '02',
      title: 'Automação de processos',
      tagline: 'Conecte ferramentas e elimine horas de digitação repetitiva.',
      desc: 'Integramos ERP, planilhas, e-mail e WhatsApp com regras claras e tratamento de exceções para a informação fluir sozinha — sem erro humano.',
      deliverables: ['Integrações via API', 'Gatilhos automáticos', 'Alertas de exceção'],
      previewTitle: 'Fluxo Automatizado · Zero Cópia Manual',
      previewRows: [
        { k: '1. Gatilho', v: 'Novo pedido recebido' },
        { k: '2. Regra', v: 'Validação + cadastro no sistema' },
        { k: '3. Disparo', v: 'Cliente e equipe notificados' },
      ],
    },
    {
      id: 'dados',
      num: '03',
      title: 'Análise de dados',
      tagline: 'Tenha números confiáveis para decidir sem achismo.',
      desc: 'Organizamos suas bases operacionais e criamos painéis objetivos para acompanhar SLA, gargalos, produtividade e custos em tempo real.',
      deliverables: ['Bases unificadas', 'Indicadores de SLA', 'Painéis executivos'],
      previewTitle: 'Indicadores Operacionais · Diretoria',
      previewRows: [
        { k: 'Entregas no prazo (SLA)', v: 'Monitorado ao vivo' },
        { k: 'Gargalos detectados', v: 'Destaque automático' },
        { k: 'Fonte única', v: 'Zero divergência de planilha' },
      ],
    },
    {
      id: 'otimizacao',
      num: '04',
      title: 'Otimização de operações',
      tagline: 'Reduza filas, custos e ociosidade com modelagem aplicada.',
      desc: 'Usamos simulação (SimPy e Monte Carlo) e pesquisa operacional para dimensionar escalas, estoque, filas e roteirização antes de investir no escuro.',
      deliverables: ['Modelagem matemática', 'Simulação de cenários', 'Apoio à decisão'],
      previewTitle: 'Motor de Alocação · Rota Y',
      previewRows: [
        { k: 'Cenários testados', v: 'Antes de alterar a operação' },
        { k: 'Escalas & Rotas', v: 'Balanceamento ótimo' },
        { k: 'Capacidade', v: 'Mais entrega com a mesma equipe' },
      ],
    },
  ],
  en: [
    {
      id: 'software',
      num: '01',
      title: 'Custom software',
      tagline: 'Replace spreadsheets with one fast system built for your workflow.',
      desc: 'We build tailored web platforms so your team tracks orders, clients, deadlines, and audit history in one reliable place.',
      deliverables: ['Tailored web UI', 'APIs & Database', 'Deploy & CI/CD'],
      previewTitle: 'Orders Workspace · Live',
      previewRows: [
        { k: 'Order #4092', v: 'In progress · On schedule' },
        { k: 'Order #4093', v: 'Auto-approved' },
        { k: 'Full audit trail', v: 'Tracked per owner' },
      ],
    },
    {
      id: 'automacao',
      num: '02',
      title: 'Process automation',
      tagline: 'Connect your tools and eliminate hours of repetitive data entry.',
      desc: 'We integrate ERPs, spreadsheets, email, and messaging with explicit rules and exception handling so work flows automatically.',
      deliverables: ['API Integrations', 'Event triggers', 'Exception alerts'],
      previewTitle: 'Automated Pipeline · Zero Manual Copy',
      previewRows: [
        { k: '1. Trigger', v: 'New request received' },
        { k: '2. Rule', v: 'Validated & synced to DB' },
        { k: '3. Notify', v: 'Team & client updated' },
      ],
    },
    {
      id: 'dados',
      num: '03',
      title: 'Data analysis',
      tagline: 'Reliable numbers for fast leadership decisions.',
      desc: 'We clean operational databases and build clear executive dashboards tracking SLAs, bottlenecks, and real throughput.',
      deliverables: ['Unified databases', 'SLA tracking', 'Executive dashboards'],
      previewTitle: 'Executive KPIs · Live',
      previewRows: [
        { k: 'On-time SLA', v: 'Tracked in real time' },
        { k: 'Bottlenecks', v: 'Flagged automatically' },
        { k: 'Single source', v: 'Zero spreadsheet drift' },
      ],
    },
    {
      id: 'otimizacao',
      num: '04',
      title: 'Operations optimization',
      tagline: 'Cut queues, waste, and idle time with applied modeling.',
      desc: 'We use SimPy & Monte Carlo simulation and operations research to optimize schedules, inventory, queues, and routing.',
      deliverables: ['Math modeling', 'Scenario simulation', 'Decision UI'],
      previewTitle: 'Allocation Engine · Route Y',
      previewRows: [
        { k: 'Scenarios tested', v: 'Before changing operations' },
        { k: 'Schedules & Routes', v: 'Balanced allocation' },
        { k: 'Capacity', v: 'Higher output, same team' },
      ],
    },
  ],
};

const PREVIEW_ICONS = [CheckCircle2, Zap, TrendingUp, GitBranch];

/**
 * Scroll-Driven Sticky Services Showcase:
 * On desktop, scrolling smoothly advances 01 -> 02 -> 03 -> 04 automatically,
 * while also allowing direct click/hover selection.
 */
export const ServicesShowcase: React.FC<ServicesShowcaseProps> = ({ locale }) => {
  const containerRef = useRef<HTMLElement | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const list = ITEMS[locale];
  const active = list[activeIdx];
  const ActiveIcon = PREVIEW_ICONS[activeIdx % PREVIEW_ICONS.length];

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (window.innerWidth < 1024) return;
    const idx = Math.min(list.length - 1, Math.floor(latest * list.length));
    if (idx !== activeIdx) setActiveIdx(idx);
  });

  return (
    <section
      ref={containerRef}
      id="servicos"
      className="relative bg-[#F5F5F7] text-[#09090C] lg:h-[260vh]"
    >
      <div className="lg:sticky lg:top-0 lg:h-screen lg:flex lg:items-center py-20 lg:py-0">
        <div className="mx-auto max-w-7xl w-full px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#B81422]">
              {locale === 'pt' ? 'Como destravamos sua operação' : 'How we unlock your operation'}
            </p>
            <h2 className="mt-2.5 text-3xl sm:text-5xl font-bold tracking-[-0.02em] leading-[1.12]">
              {locale === 'pt'
                ? 'Engenharia aplicada onde o gargalo custa mais caro.'
                : 'Applied engineering where bottlenecks cost the most.'}
            </h2>
          </div>

          <div className="mt-10 lg:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left: Scroll-Driven & Clickable Editorial List */}
            <div className="lg:col-span-6 divide-y divide-black/10 border-y border-black/10">
              {list.map((item, idx) => {
                const isSelected = idx === activeIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className="w-full text-left py-5 flex items-start gap-5 group cursor-pointer relative"
                  >
                    <span
                      className={`font-mono text-xs pt-1.5 transition-colors duration-150 ${
                        isSelected ? 'text-[#E11D2E] font-bold' : 'text-black/35 group-hover:text-black'
                      }`}
                    >
                      {item.num}
                    </span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-4">
                        <h3
                          className={`text-xl sm:text-[1.6rem] font-bold tracking-[-0.02em] transition-colors duration-150 ${
                            isSelected ? 'text-[#09090C]' : 'text-black/40 group-hover:text-[#09090C]'
                          }`}
                        >
                          {item.title}
                        </h3>
                        <span
                          className={`h-2 w-2 rounded-full transition-colors duration-150 ${
                            isSelected ? 'bg-[#E11D2E]' : 'bg-transparent'
                          }`}
                        />
                      </div>
                      <p
                        className={`mt-1 text-sm leading-[1.5] transition-colors duration-150 ${
                          isSelected ? 'text-[#4A4A54]' : 'text-black/35'
                        }`}
                      >
                        {item.tagline}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right: Live Architectural Dark Preview Canvas */}
            <div className="lg:col-span-6">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
                  transition={{ duration: 0.24, ease: 'easeOut' }}
                  className="rounded-[28px] surface-elevated-dark text-white p-7 sm:p-9"
                >
                  <div className="flex items-center justify-between gap-3 pb-5 border-b border-white/10">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#FF3B4E]">
                      <ActiveIcon strokeWidth={1.75} className="h-4 w-4" />
                      {active.previewTitle}
                    </span>
                    <span className="font-mono text-xs text-[#A1A1AA]">{active.num} / 04</span>
                  </div>

                  <p className="mt-5 text-[15px] text-[#D4D4D8] leading-[1.6]">{active.desc}</p>

                  <div className="mt-6 space-y-2.5">
                    {active.previewRows.map((row) => (
                      <div
                        key={row.k}
                        className="rounded-xl bg-white/[0.04] border border-white/[0.08] px-4 py-3 flex items-center justify-between gap-3 text-sm"
                      >
                        <span className="font-medium text-white">{row.k}</span>
                        <span className="text-xs font-semibold text-[#10B981]">{row.v}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-7 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-1.5">
                      {active.deliverables.map((d) => (
                        <span
                          key={d}
                          className="rounded-full bg-white/[0.07] px-3 py-1 text-[11px] font-medium text-white/80"
                        >
                          {d}
                        </span>
                      ))}
                    </div>

                    <a
                      href={LINKS.whatsapp}
                      target="_blank"
                      rel="noreferrer"
                      className="press-scale inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[#FF3B4E] transition-colors"
                    >
                      <span>{locale === 'pt' ? 'Conversar sobre isso' : 'Discuss this'}</span>
                      <ArrowUpRight strokeWidth={1.75} className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

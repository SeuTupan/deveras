import { useEffect, useState } from 'react';
import { MotionConfig, motion, AnimatePresence } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  Copy,
  GraduationCap,
  Mail,
  MessageCircle,
  Pause,
  Play,
  ShieldCheck,
  Clock,
  FileCode2,
} from 'lucide-react';
import { LINKS, type Locale } from './data/content';
import { DeverasLogo } from './components/DeverasLogo';
import { ConcaveCorner } from './components/ConcaveCorner';
import { LuminousYCanvas, type FieldMode } from './components/LuminousYCanvas';
import { FixedSectionRail } from './components/FixedSectionRail';
import { ServicesShowcase } from './components/ServicesShowcase';
import { InteractiveCaseStage } from './components/InteractiveCaseStage';

const PROBLEM_MODES: {
  id: FieldMode;
  pt: string;
  en: string;
  beforePt: string;
  afterPt: string;
  beforeEn: string;
  afterEn: string;
  m1LabelPt: string;
  m1Bad: string;
  m1Good: string;
  m2LabelPt: string;
  m2Bad: string;
  m2Good: string;
  m3LabelPt: string;
  m3Bad: string;
  m3Good: string;
}[] = [
  {
    id: 'bifurcation',
    pt: 'Planilhas e retrabalho',
    en: 'Manual rework',
    beforePt: 'Sem Deveras: pedidos e dados espalhados em planilhas travam a equipe.',
    afterPt: 'Com Deveras: sistema sob medida centraliza tudo e acelera a entrega.',
    beforeEn: 'Without Deveras: scattered spreadsheets stall the team.',
    afterEn: 'With Deveras: custom software unifies and accelerates delivery.',
    m1LabelPt: 'Eficiência',
    m1Bad: '34%',
    m1Good: '94%',
    m2LabelPt: 'Velocidade',
    m2Bad: '1,0×',
    m2Good: '2,8×',
    m3LabelPt: 'Retrabalho',
    m3Bad: 'Alto',
    m3Good: 'Zero',
  },
  {
    id: 'flow',
    pt: 'Atrasos e filas',
    en: 'Delays & queues',
    beforePt: 'Sem Deveras: gargalos invisíveis acumulam espera e custo operacional.',
    afterPt: 'Com Deveras: automação e otimização equilibram o fluxo de ponta a ponta.',
    beforeEn: 'Without Deveras: hidden bottlenecks pile up wait times.',
    afterEn: 'With Deveras: automation and routing balance flow end-to-end.',
    m1LabelPt: 'Espera',
    m1Bad: '48 min',
    m1Good: '11 min',
    m2LabelPt: 'Giro',
    m2Bad: '1,0×',
    m2Good: '3,1×',
    m3LabelPt: 'Filas',
    m3Bad: 'Críticas',
    m3Good: 'Livres',
  },
  {
    id: 'forecast',
    pt: 'Decisões no escuro',
    en: 'Blind decisions',
    beforePt: 'Sem Deveras: escalas e estoque estouram a capacidade sob pressão.',
    afterPt: 'Com Deveras: simulação e indicadores confiáveis antecipam cada pico.',
    beforeEn: 'Without Deveras: staffing and stock exceed capacity under pressure.',
    afterEn: 'With Deveras: simulation and clean KPIs anticipate every peak.',
    m1LabelPt: 'Previsão',
    m1Bad: '38%',
    m1Good: '98%',
    m2LabelPt: 'Risco',
    m2Bad: 'Alto',
    m2Good: 'Baixo',
    m3LabelPt: 'Capacidade',
    m3Bad: 'Estouro',
    m3Good: 'Segura',
  },
];

const PAIN_POINTS = {
  pt: [
    {
      num: '01',
      title: 'Operação espalhada em planilhas e WhatsApp',
      desc: 'Pedidos, prazos e responsáveis ficam soltos em arquivos paralelos. Quando algo atrasa, ninguém sabe exatamente onde travou.',
    },
    {
      num: '02',
      title: 'Equipe qualificada presa no trabalho repetitivo',
      desc: 'Horas inteiras toda semana copiando informações entre sistemas que não conversam — gerando erro humano e retrabalho silencioso.',
    },
    {
      num: '03',
      title: 'Decisões de escala e prazo sem visibilidade',
      desc: 'Sem dados confiáveis nem simulação de capacidade, cada pico de demanda vira corrida de emergência e custo fora de controle.',
    },
  ],
  en: [
    {
      num: '01',
      title: 'Operations scattered across spreadsheets',
      desc: 'Orders, owners, and deadlines live in disconnected files. When something slips, nobody can pinpoint where it stalled.',
    },
    {
      num: '02',
      title: 'Skilled teams stuck in repetitive entry',
      desc: 'Hours lost every week copying data across tools that do not talk — creating silent rework and avoidable errors.',
    },
    {
      num: '03',
      title: 'Capacity and scheduling decided blindly',
      desc: 'Without clean metrics or scenario simulation, every demand spike turns into firefighting and rising costs.',
    },
  ],
};

const GUARANTEES = {
  pt: [
    {
      icon: Clock,
      step: 'Etapa 01',
      title: 'Diagnóstico gratuito de 20 min',
      desc: 'Mapeamos seu gargalo principal e definimos se faz sentido construir um sistema, automatizar ou otimizar. Sem compromisso.',
    },
    {
      icon: ShieldCheck,
      step: 'Etapa 02',
      title: 'Escopo fechado e entregas semanais',
      desc: 'Você sabe exatamente o que será entregue, quanto custa e valida cada avanço com dados reais da sua equipe — sem caixa-preta.',
    },
    {
      icon: FileCode2,
      step: 'Etapa 03',
      title: 'Sistema no ar e código 100% seu',
      desc: 'Entrega em produção com documentação clara, arquitetura sustentável e orientação para o seu time operar com autonomia.',
    },
  ],
  en: [
    {
      icon: Clock,
      step: 'Step 01',
      title: 'Free 20-min technical diagnosis',
      desc: 'We map your main bottleneck and identify whether custom software, automation, or optimization delivers the fastest return.',
    },
    {
      icon: ShieldCheck,
      step: 'Step 02',
      title: 'Fixed scope & weekly milestones',
      desc: 'You know deliverables and cost upfront, validating every iteration against your team’s real data — zero black box.',
    },
    {
      icon: FileCode2,
      step: 'Step 03',
      title: 'Live in production, 100% yours',
      desc: 'Clean deployment with documentation, maintainable architecture, and full handoff so your team runs independently.',
    },
  ],
};

export function App() {
  const [locale, setLocale] = useState<Locale>('pt');
  const [fieldMode, setFieldMode] = useState<FieldMode>('bifurcation');
  const [deverasActive, setDeverasActive] = useState(true);
  const [manualOverride, setManualOverride] = useState(false);
  const [paused, setPaused] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Automatic living demonstration: cycles Without Deveras -> With Deveras automatically
  // so visitors watch the optimization happen live without needing to click (while still interactive!)
  useEffect(() => {
    if (paused || manualOverride) return;
    const interval = window.setInterval(() => {
      setDeverasActive((prev) => !prev);
    }, 3800);
    return () => window.clearInterval(interval);
  }, [paused, manualOverride]);

  const activeModeObj = PROBLEM_MODES.find((m) => m.id === fieldMode) ?? PROBLEM_MODES[0];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(LINKS.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      window.location.href = `mailto:${LINKS.email}`;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F5F5F7] text-[#09090C]">
        {/* Exact Minimal Fixed Vertical Section Index Rail (01 -> 04) */}
        <FixedSectionRail locale={locale} />

        {/* ============================================================
            STAGE 1 · HERO — AUTO-CYCLING OPTIMIZATION STORY + CONCAVE FRAME
        ============================================================ */}
        <div id="top" className="p-2 sm:p-3 bg-[#F5F5F7]">
          <section className="relative h-[calc(100svh-1rem)] sm:h-[calc(100svh-1.5rem)] min-h-[620px] max-h-[860px] w-full rounded-[26px] sm:rounded-[34px] bg-[#09090C] text-white overflow-hidden flex flex-col justify-between shadow-[0_24px_80px_rgba(9,9,12,0.14)]">
            <div className="absolute inset-0">
              <LuminousYCanvas mode={fieldMode} deverasActive={deverasActive} paused={paused} />
            </div>

            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(95deg, rgba(9,9,12,0.92) 0%, rgba(9,9,12,0.65) 45%, rgba(9,9,12,0.06) 80%, rgba(9,9,12,0.28) 100%)',
              }}
            />

            {/* TOP BAR */}
            <header className="relative z-20 flex items-start justify-between">
              <div className="px-6 pt-5 sm:px-10 sm:pt-7">
                <a href="#top" className="focus-visible:outline-2 focus-visible:outline-white rounded-lg">
                  <DeverasLogo variant="dark" size="md" />
                </a>
              </div>

              {/* Seamless Concave-Filleted Nav Dock */}
              <div className="relative flex items-start">
                <ConcaveCorner position="top-right" fill="#F5F5F7" size={28} />
                <div className="relative bg-[#F5F5F7] text-[#09090C] rounded-bl-[28px] pl-5 pr-4 sm:pl-7 sm:pr-6 py-3 flex items-center gap-5 sm:gap-6">
                  <nav
                    aria-label="Navegação principal"
                    className="hidden md:flex items-center gap-6 text-[13px] font-medium text-[#4A4A54]"
                  >
                    <a href="#servicos" className="hover:text-[#09090C] transition-colors duration-150">
                      {locale === 'pt' ? 'Soluções' : 'Solutions'}
                    </a>
                    <a href="#projetos" className="hover:text-[#09090C] transition-colors duration-150">
                      {locale === 'pt' ? 'Projetos' : 'Cases'}
                    </a>
                    <a href="#sobre" className="hover:text-[#09090C] transition-colors duration-150">
                      {locale === 'pt' ? 'Sobre' : 'About'}
                    </a>
                  </nav>

                  <div className="relative inline-flex rounded-full border border-black/10 bg-white p-0.5 text-[11px] font-semibold">
                    {(['pt', 'en'] as const).map((lang) => (
                      <button
                        key={lang}
                        type="button"
                        onClick={() => setLocale(lang)}
                        className={`relative z-10 px-2.5 py-0.5 rounded-full cursor-pointer transition-colors duration-150 ${
                          locale === lang ? 'text-white' : 'text-[#4A4A54] hover:text-[#09090C]'
                        }`}
                      >
                        {locale === lang && (
                          <motion.span
                            layoutId="locale-pill"
                            transition={{ type: 'spring', duration: 0.35, bounce: 0 }}
                            className="absolute inset-0 -z-10 rounded-full bg-[#09090C]"
                          />
                        )}
                        {lang.toUpperCase()}
                      </button>
                    ))}
                  </div>

                  <a
                    href={LINKS.whatsapp}
                    target="_blank"
                    rel="noreferrer"
                    className="press-scale inline-flex items-center gap-1.5 rounded-full bg-[#09090C] hover:bg-[#1E1E24] text-white pl-4 pr-3.5 py-2 text-xs font-semibold"
                  >
                    <span>{locale === 'pt' ? 'Falar com Carlos' : 'Talk to Carlos'}</span>
                    <ArrowUpRight strokeWidth={1.75} className="h-3.5 w-3.5" />
                  </a>

                  <ConcaveCorner
                    position="top-right"
                    fill="#F5F5F7"
                    size={28}
                    className="absolute right-0 -bottom-[28px]"
                  />
                </div>
              </div>
            </header>

            {/* CENTER EXECUTIVE VALUE PROPOSITION */}
            <div className="relative z-20 px-6 sm:px-10 lg:px-14 my-auto flex items-center justify-between gap-8">
              <div className="max-w-xl">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] border border-white/10 px-3 py-1 text-[11px] font-medium text-white/85">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FF3B4E]" />
                  <span>
                    {locale === 'pt'
                      ? 'Engenharia de Software & Otimização · Carlos Veras'
                      : 'Software Engineering & Optimization · Carlos Veras'}
                  </span>
                </div>

                <h1 className="mt-5 text-3xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-[-0.025em] leading-[1.08] text-white">
                  {locale === 'pt' ? (
                    <>
                      Engenharia sob medida para empresas que cresceram{' '}
                      <span className="text-[#FF3B4E]">além das planilhas.</span>
                    </>
                  ) : (
                    <>
                      Custom engineering for teams that outgrew{' '}
                      <span className="text-[#FF3B4E]">manual spreadsheets.</span>
                    </>
                  )}
                </h1>

                <p className="mt-4 max-w-[52ch] text-[15px] sm:text-base text-[#D4D4D8] leading-[1.55]">
                  {locale === 'pt'
                    ? 'Projeto sistemas internos, automações e modelos de otimização para sua operação ganhar velocidade, previsibilidade e controle real.'
                    : 'I design tailored web systems, automations, and optimization models so your operation runs with speed, clarity, and control.'}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={LINKS.whatsapp}
                    target="_blank"
                    rel="noreferrer"
                    className="press-scale inline-flex items-center gap-2 rounded-full bg-[#E11D2E] hover:bg-[#C81424] text-white pl-6 pr-5 py-3.5 text-sm font-semibold shadow-[0_8px_28px_rgba(225,29,46,0.32)]"
                  >
                    <span>
                      {locale === 'pt'
                        ? 'Agendar diagnóstico gratuito'
                        : 'Book free 20-min diagnosis'}
                    </span>
                    <ArrowUpRight strokeWidth={1.75} className="h-4 w-4" />
                  </a>
                  <a
                    href="#projetos"
                    className="press-scale inline-flex items-center gap-2 rounded-full bg-white/[0.07] hover:bg-white/[0.14] border border-white/15 text-white px-5 py-3.5 text-sm font-medium"
                  >
                    <span>{locale === 'pt' ? 'Ver projetos em operação' : 'See systems in production'}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* BOTTOM BAR: Left Seamless Concave Carlos Proof | Right Auto-Cycling Optimization Card */}
            <div className="relative z-20 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div className="relative flex items-end">
                <div className="relative bg-[#F5F5F7] text-[#09090C] rounded-tr-[28px] px-5 sm:px-6 py-3.5 flex items-center gap-4">
                  <ConcaveCorner
                    position="bottom-left"
                    fill="#F5F5F7"
                    size={28}
                    className="absolute left-0 -top-[28px]"
                  />
                  <img
                    src="/carlos-veras.webp"
                    alt="Carlos Veras"
                    width={48}
                    height={48}
                    className="h-12 w-12 rounded-xl object-cover object-top outline-1 -outline-offset-1 outline-black/10 shrink-0"
                  />
                  <div className="pr-2">
                    <p className="font-display font-bold text-sm leading-[1.25]">
                      Carlos Veras · Mestrando UFF
                    </p>
                    <p className="text-xs text-[#4A4A54] mt-0.5">
                      {locale === 'pt'
                        ? 'Projetos no MPE (ARGUS) · HU-UFMA · Porto do Itaqui'
                        : 'Projects at MPE (ARGUS) · HU-UFMA · Port of Itaqui'}
                    </p>
                  </div>
                </div>
                <ConcaveCorner position="bottom-left" fill="#F5F5F7" size={28} />
              </div>

              {/* Bottom-Right Auto-Cycling Problem -> Optimization Card */}
              <div className="px-5 pb-4 sm:px-7 sm:pb-6 xl:pr-14">
                <div className="w-full sm:w-[370px] rounded-[20px] bg-white/[0.06] backdrop-blur-xl border border-white/12 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="inline-flex rounded-full bg-black/40 p-0.5 border border-white/10 text-[11px] font-semibold">
                      <button
                        type="button"
                        onClick={() => {
                          setManualOverride(true);
                          setDeverasActive(false);
                        }}
                        className={`px-2.5 py-1 rounded-full cursor-pointer transition-colors duration-150 ${
                          !deverasActive ? 'bg-white text-[#09090C]' : 'text-[#A1A1AA] hover:text-white'
                        }`}
                      >
                        {locale === 'pt' ? 'Antes' : 'Before'}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setManualOverride(true);
                          setDeverasActive(true);
                        }}
                        className={`px-2.5 py-1 rounded-full cursor-pointer transition-colors duration-150 ${
                          deverasActive ? 'bg-[#E11D2E] text-white' : 'text-[#A1A1AA] hover:text-white'
                        }`}
                      >
                        {locale === 'pt' ? 'Com Deveras' : 'With Deveras'}
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setManualOverride(false);
                        setPaused((p) => !p);
                      }}
                      aria-label={paused ? 'Retomar animação' : 'Pausar animação'}
                      className="press-scale inline-flex items-center justify-center h-7 w-7 rounded-full bg-white/10 hover:bg-white/20 text-white/85 cursor-pointer"
                    >
                      <AnimatePresence mode="popLayout" initial={false}>
                        <motion.span
                          key={paused ? 'play' : 'pause'}
                          initial={{ opacity: 0, scale: 0.25, filter: 'blur(4px)' }}
                          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                          exit={{ opacity: 0, scale: 0.25, filter: 'blur(4px)' }}
                          transition={{ type: 'spring', duration: 0.3, bounce: 0 }}
                          className="inline-flex"
                        >
                          {paused ? <Play className="h-3 w-3 translate-x-[0.5px]" /> : <Pause className="h-3 w-3" />}
                        </motion.span>
                      </AnimatePresence>
                    </button>
                  </div>

                  {/* Mode-Specific Live System Telemetry with Emerald Dopamine Emphasis */}
                  <div
                    className={`mt-3 grid grid-cols-3 gap-2 rounded-xl border p-2.5 transition-colors duration-300 ${
                      deverasActive
                        ? 'bg-[#E11D2E]/15 border-[#FF3B4E]/35'
                        : 'bg-black/35 border-amber-500/25'
                    }`}
                  >
                    <div>
                      <span className="block text-[10px] text-[#A1A1AA]">
                        {activeModeObj.m1LabelPt}
                      </span>
                      <span
                        className={`font-display tabular-nums text-sm font-bold transition-colors duration-200 ${
                          deverasActive ? 'text-[#10B981]' : 'text-amber-400'
                        }`}
                      >
                        {deverasActive ? activeModeObj.m1Good : activeModeObj.m1Bad}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[10px] text-[#A1A1AA]">
                        {activeModeObj.m2LabelPt}
                      </span>
                      <span className="font-display tabular-nums text-sm font-bold text-white">
                        {deverasActive ? activeModeObj.m2Good : activeModeObj.m2Bad}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[10px] text-[#A1A1AA]">
                        {activeModeObj.m3LabelPt}
                      </span>
                      <span
                        className={`font-display text-sm font-bold ${
                          deverasActive ? 'text-[#10B981]' : 'text-amber-400'
                        }`}
                      >
                        {deverasActive ? activeModeObj.m3Good : activeModeObj.m3Bad}
                      </span>
                    </div>
                  </div>

                  <p className="mt-2.5 text-[11px] text-[#D4D4D8] leading-[1.45] min-h-[2.6em]">
                    {deverasActive
                      ? locale === 'pt'
                        ? activeModeObj.afterPt
                        : activeModeObj.afterEn
                      : locale === 'pt'
                      ? activeModeObj.beforePt
                      : activeModeObj.beforeEn}
                  </p>

                  {/* Real User Problem Selector */}
                  <div className="mt-2.5 flex gap-1">
                    {PROBLEM_MODES.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => {
                          setFieldMode(m.id);
                          setDeverasActive(true);
                        }}
                        className={`relative flex-1 rounded-lg py-1.5 px-1.5 text-[10.5px] font-medium cursor-pointer transition-colors duration-150 ${
                          fieldMode === m.id ? 'text-white' : 'text-[#A1A1AA] hover:text-white'
                        }`}
                      >
                        {fieldMode === m.id && (
                          <motion.span
                            layoutId="hero-problem-pill"
                            transition={{ type: 'spring', duration: 0.35, bounce: 0 }}
                            className="absolute inset-0 rounded-lg bg-[#E11D2E]"
                          />
                        )}
                        <span className="relative z-10">{locale === 'pt' ? m.pt : m.en}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* ============================================================
            STAGE 2 · PAIN MIRROR -> THE Y TURNING POINT
        ============================================================ */}
        <section id="problema" className="bg-white text-[#09090C] py-20 sm:py-28 border-b border-black/[0.06]">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
              <div className="lg:col-span-7">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#B81422]">
                  {locale === 'pt' ? 'O custo invisível do improviso' : 'The hidden cost of manual work'}
                </p>
                <h2 className="mt-2.5 text-3xl sm:text-5xl font-bold tracking-[-0.02em] leading-[1.12]">
                  {locale === 'pt'
                    ? 'Crescer usando as mesmas planilhas só multiplica o retrabalho.'
                    : 'Scaling on the same spreadsheets only multiplies the rework.'}
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-[15px] sm:text-base text-[#4A4A54] leading-[1.55] max-w-[50ch]">
                  {locale === 'pt'
                    ? 'O símbolo Y da Deveras representa o momento de virada: em vez de contratar mais gente para apagar incêndio, você abre uma nova rota com software e otimização sob medida.'
                    : 'The Deveras Y mark represents the turning point: instead of hiring more people to firefight, you open a new route with tailored software and optimization.'}
                </p>
              </div>
            </div>

            <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
              {PAIN_POINTS[locale].map((p, idx) => (
                <motion.div
                  key={p.num}
                  initial={{ opacity: 0, y: 18, filter: 'blur(4px)' }}
                  whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.08, ease: 'easeOut' }}
                  className="rounded-3xl bg-[#F5F5F7] p-7 border border-black/[0.06] flex flex-col justify-between"
                >
                  <span className="font-mono text-xs font-semibold text-[#B81422]">{p.num}</span>
                  <div className="mt-6">
                    <h3 className="text-xl font-bold tracking-[-0.015em] leading-[1.25] text-[#09090C]">
                      {p.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#4A4A54] leading-[1.55]">{p.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            STAGE 3 · ASYMMETRIC EDITORIAL SERVICES SHOWCASE
        ============================================================ */}
        <ServicesShowcase locale={locale} />

        {/* ============================================================
            STAGE 4 · REAL SYSTEMS IN PRODUCTION & BUSINESS APPLICABILITY
        ============================================================ */}
        <InteractiveCaseStage locale={locale} />

        {/* ============================================================
            STAGE 5 · PROCESS & RISK REVERSAL
        ============================================================ */}
        <section id="metodo" className="bg-white text-[#09090C] py-20 sm:py-28 border-t border-black/[0.06]">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#B81422]">
                {locale === 'pt' ? 'Como funciona na prática' : 'How it works'}
              </p>
              <h2 className="mt-2.5 text-3xl sm:text-5xl font-bold tracking-[-0.02em] leading-[1.12]">
                {locale === 'pt'
                  ? 'Método claro, escopo fechado e zero surpresa.'
                  : 'Clear method, fixed scope, zero surprises.'}
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
              {GUARANTEES[locale].map((g, idx) => {
                const Icon = g.icon;
                return (
                  <motion.div
                    key={g.step}
                    initial={{ opacity: 0, y: 18, filter: 'blur(4px)' }}
                    whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: idx * 0.08, ease: 'easeOut' }}
                    className="rounded-3xl bg-[#F5F5F7] p-7 border border-black/[0.06]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-[#B81422]">
                        {g.step}
                      </span>
                      <Icon strokeWidth={1.75} className="h-5 w-5 text-black/40" />
                    </div>
                    <h3 className="mt-5 text-xl font-bold tracking-[-0.015em] leading-[1.25]">
                      {g.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#4A4A54] leading-[1.55]">{g.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ============================================================
            STAGE 6 · THE ENGINEER BEHIND THE WORK
        ============================================================ */}
        <section id="sobre" className="bg-[#09090C] text-white py-24 sm:py-28 border-t border-white/10">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="rounded-[32px] surface-elevated-dark p-3">
                <img
                  src="/carlos-veras.webp"
                  alt="Carlos Eduardo Veras Gomes"
                  className="w-full aspect-[4/4.2] rounded-[20px] object-cover object-top outline-1 -outline-offset-1 outline-white/10"
                />
                <div className="px-3 pt-3.5 pb-1 flex items-center justify-between text-xs text-[#A1A1AA]">
                  <span className="font-medium text-white">Carlos Eduardo Veras Gomes</span>
                  <span className="font-mono text-[#FF3B4E]">DEVERAS</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#FF3B4E]">
                {locale === 'pt' ? 'Quem constrói seu projeto' : 'Who builds your project'}
              </p>
              <h2 className="mt-2.5 text-3xl sm:text-5xl font-bold tracking-[-0.02em] leading-[1.12]">
                {locale === 'pt'
                  ? 'Você fala direto com o engenheiro, do diagnóstico à entrega.'
                  : 'You work directly with the engineer, from diagnosis to launch.'}
              </h2>
              <p className="mt-5 text-[15px] sm:text-base text-[#D4D4D8] leading-[1.6] max-w-[58ch]">
                {locale === 'pt'
                  ? 'Sou Carlos Veras — Bacharel em Ciência da Computação pela UFMA e Mestrando em Ciência da Computação pela UFF. Uno engenharia de software completa com pesquisa operacional aplicada para construir sistemas que realmente resolvem gargalos no dia a dia.'
                  : "I'm Carlos Veras — B.Sc. in Computer Science (UFMA) and M.Sc. candidate in Computer Science (UFF). I combine full-cycle software engineering with applied operations research to ship systems that actually fix operational bottlenecks."}
              </p>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 flex items-start gap-3">
                  <GraduationCap strokeWidth={1.75} className="h-5 w-5 text-[#FF3B4E] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-display font-semibold text-sm text-white">
                      {locale === 'pt'
                        ? 'Mestrado em Ciência da Computação · UFF'
                        : 'M.Sc. in Computer Science · UFF'}
                    </p>
                    <p className="text-xs text-[#A1A1AA] mt-0.5">
                      {locale === 'pt' ? '2026 · Em andamento' : '2026 · In progress'}
                    </p>
                  </div>
                </div>
                <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 flex items-start gap-3">
                  <GraduationCap strokeWidth={1.75} className="h-5 w-5 text-[#A1A1AA] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-display font-semibold text-sm text-white">
                      {locale === 'pt'
                        ? 'Bacharelado em Ciência da Computação · UFMA'
                        : 'B.Sc. in Computer Science · UFMA'}
                    </p>
                    <p className="text-xs text-[#A1A1AA] mt-0.5">
                      {locale === 'pt' ? '2022–2025 · Concluído' : '2022–2025 · Completed'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-6 text-sm font-medium">
                <a
                  href={LINKS.lattes}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-white/85 hover:text-[#FF3B4E] transition-colors duration-150"
                >
                  Currículo Lattes <ArrowUpRight strokeWidth={1.75} className="h-4 w-4" />
                </a>
                <a
                  href={LINKS.orcid}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-white/85 hover:text-[#FF3B4E] transition-colors duration-150 whitespace-nowrap"
                >
                  ORCID 0009-0007-0273-4373 <ArrowUpRight strokeWidth={1.75} className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            STAGE 7 · HIGH-CONVERSION CLOSING CTA & CLEAN FOOTER
        ============================================================ */}
        <footer id="contato" className="bg-[#09090C] text-white border-t border-white/10">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 pt-20 pb-12">
            <div className="rounded-[32px] bg-gradient-to-br from-[#C81625] via-[#A9101E] to-[#7D0B16] p-8 sm:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-white/85">
                  {locale === 'pt' ? 'Próximo passo · Sem compromisso' : 'Next step · No obligation'}
                </p>
                <h2 className="mt-2.5 text-3xl sm:text-5xl font-bold tracking-[-0.02em] leading-[1.1]">
                  {locale === 'pt'
                    ? '20 minutos para mapear o principal gargalo da sua operação.'
                    : '20 minutes to map the biggest bottleneck in your operation.'}
                </h2>
                <p className="mt-3 text-[15px] sm:text-base text-white/90 leading-[1.55] max-w-[54ch]">
                  {locale === 'pt'
                    ? 'Envie uma mensagem curta sobre o que hoje consome tempo manual na sua equipe. Respondo pessoalmente.'
                    : 'Send a short note about what drains manual effort today. I reply personally.'}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
                <a
                  href={LINKS.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="press-scale inline-flex items-center justify-center gap-2 rounded-full bg-[#09090C] hover:bg-black text-white pl-7 pr-6 py-4 text-sm font-semibold"
                >
                  <MessageCircle strokeWidth={1.75} className="h-4 w-4" />
                  <span>
                    {locale === 'pt' ? 'Conversar no WhatsApp' : 'Message on WhatsApp'}
                  </span>
                  <ArrowUpRight strokeWidth={1.75} className="h-4 w-4" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="press-scale inline-flex items-center justify-center gap-2 rounded-full bg-white text-[#09090C] hover:bg-white/90 px-7 py-4 text-sm font-semibold cursor-pointer"
                >
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={copiedEmail ? 'check' : 'copy'}
                      initial={{ opacity: 0, scale: 0.25, filter: 'blur(4px)' }}
                      animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                      exit={{ opacity: 0, scale: 0.25, filter: 'blur(4px)' }}
                      transition={{ type: 'spring', duration: 0.3, bounce: 0 }}
                      className="inline-flex"
                    >
                      {copiedEmail ? (
                        <Check strokeWidth={2} className="h-4 w-4 text-[#B81422]" />
                      ) : (
                        <Copy strokeWidth={1.75} className="h-4 w-4 text-black/55" />
                      )}
                    </motion.span>
                  </AnimatePresence>
                  <span>
                    {copiedEmail
                      ? locale === 'pt'
                        ? 'E-mail copiado'
                        : 'Email copied'
                      : LINKS.email}
                  </span>
                </button>
              </div>
            </div>

            {/* Clean Footer Directory */}
            <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <DeverasLogo variant="dark" size="sm" />
                <span className="hidden sm:inline-block h-4 w-px bg-white/15" />
                <span className="text-xs text-[#A1A1AA]">
                  {locale === 'pt'
                    ? 'Para o que é deveras importante: o seu negócio.'
                    : 'For what truly matters: your business.'}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-5 text-xs text-[#A1A1AA]">
                <a
                  href={LINKS.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors duration-150"
                >
                  {LINKS.whatsappDisplay}
                </a>
                <a
                  href={`mailto:${LINKS.email}`}
                  className="inline-flex items-center gap-1 hover:text-white transition-colors duration-150"
                >
                  <Mail strokeWidth={1.75} className="h-3.5 w-3.5" />
                  {LINKS.email}
                </a>
                <a
                  href={LINKS.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors duration-150"
                >
                  {LINKS.instagramHandle}
                </a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}

export default App;

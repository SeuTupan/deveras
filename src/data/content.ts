export type Locale = 'pt' | 'en';

export interface ProjectCase {
  id: string;
  index: string;
  title: string;
  organization: string;
  domain: string;
  subtitle: string;
  problem: string;
  model: string;
  delivery: string;
  tags: string[];
  serviceAnchor: string;
  diagramType: 'argus' | 'uti' | 'itaqui';
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  summary: string;
  deliverables: string[];
  idealFor: string;
}

export interface ContentDictionary {
  nav: {
    cases: string;
    lab: string;
    services: string;
    about: string;
    cta: string;
  };
  hero: {
    eyebrow: string;
    headlineStart: string;
    headlineAccent: string;
    headlineEnd: string;
    subhead: string;
    primaryCta: string;
    secondaryCta: string;
    canvasLabel: string;
    canvasEquation: string;
    pauseLabel: string;
    playLabel: string;
    portraitCaption: string;
    portraitRole: string;
    proofLabel: string;
    proofItems: string[];
  };
  manifesto: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    bioLead: string;
    bioBody: string;
    educationTitle: string;
    education: { period: string; status: string; degree: string; institution: string }[];
    whyYTitle: string;
    whyYBody: string;
    principles: { index: string; title: string; body: string }[];
  };
  cases: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    labels: { problem: string; model: string; delivery: string };
    items: ProjectCase[];
  };
  lab: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    instructions: string;
    originLabel: string;
    targetLabel: string;
    costLabel: string;
    hopsLabel: string;
    blockedLabel: string;
    noRoute: string;
    resetBtn: string;
    scenarios: { id: string; label: string; blockedEdges: string[] }[];
    legendOptimal: string;
    legendBlocked: string;
    legendHint: string;
  };
  services: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    idealLabel: string;
    items: ServiceItem[];
    methodEyebrow: string;
    methodTitle: string;
    steps: { index: string; title: string; body: string }[];
  };
  contact: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    whatsappBtn: string;
    copyEmailBtn: string;
    copiedLabel: string;
    directTitle: string;
    academicTitle: string;
    tagline: string;
    colophon: string;
  };
}

export const LINKS = {
  whatsapp: 'https://wa.me/5598981087884?text=Ol%C3%A1%20Carlos%2C%20vim%20pelo%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar%20sobre%20um%20projeto.',
  whatsappDisplay: '(98) 98108-7884',
  email: 'profissional@deveras.org',
  instagram: 'https://www.instagram.com/deveras.solucoe/',
  instagramHandle: '@deveras.solucoe',
  lattes: 'https://lattes.cnpq.br/8358565663445853',
  orcid: 'https://orcid.org/0009-0007-0273-4373',
  originalSite: 'https://deveras.org/',
};

export const CONTENT: Record<Locale, ContentDictionary> = {
  pt: {
    nav: {
      cases: 'Projetos',
      lab: 'Lab de Rotas',
      services: 'Serviços',
      about: 'Sobre',
      cta: 'Iniciar conversa',
    },
    hero: {
      eyebrow: 'ENGENHARIA DE SOFTWARE · PESQUISA OPERACIONAL',
      headlineStart: 'Menos trabalho manual. Uma ',
      headlineAccent: 'rota ótima',
      headlineEnd: ' para sua operação.',
      subhead:
        'Sou Carlos Veras, engenheiro de computação e fundador da Deveras. Uno desenvolvimento de sistemas sob medida com modelagem matemática para transformar gargalos operacionais em software verificável.',
      primaryCta: 'Conversar sobre um projeto',
      secondaryCta: 'Ver casos em produção',
      canvasLabel: 'BIFURCAÇÃO Y · CAMINHO ÓTIMO',
      canvasEquation: 'min Σ c(e)  s.a.  fluxo(G)',
      pauseLabel: 'Pausar 3D',
      playLabel: 'Retomar 3D',
      portraitCaption: 'Carlos Veras',
      portraitRole: 'Eng. de Software · Mestrando UFF',
      proofLabel: 'SISTEMAS E PESQUISA APLICADA EM',
      proofItems: [
        'Ministério Público Estadual (ARGUS)',
        'Hospital Universitário (HU-UFMA)',
        'Porto do Itaqui',
        'UFF · UFMA',
      ],
    },
    manifesto: {
      eyebrow: '01 // SOBRE & MÉTODO',
      title: 'Código é a última etapa. Antes, vem ',
      titleAccent: 'enxergar o modelo.',
      bioLead:
        'A maioria dos sistemas falha porque automatiza um processo mal delimitado. Meu trabalho começa antes do editor: entender restrições, medir o gargalo e desenhar a arquitetura certa.',
      bioBody:
        'Atuo conectando duas pontas que raramente caminham juntas no dia a dia das empresas: engenharia de software completa (interfaces, APIs, bancos de dados, arquitetura e CI/CD) e pesquisa operacional (modelagem matemática, simulação de eventos discretos e otimização em grafos).',
      educationTitle: 'FORMAÇÃO ACADÊMICA',
      education: [
        {
          period: '2026',
          status: 'Em andamento',
          degree: 'Mestrado em Ciência da Computação',
          institution: 'Universidade Federal Fluminense (UFF)',
        },
        {
          period: '2022–2025',
          status: 'Concluído',
          degree: 'Bacharelado em Ciência da Computação',
          institution: 'Universidade Federal do Maranhão (UFMA)',
        },
      ],
      whyYTitle: 'Por que o símbolo Y?',
      whyYBody:
        'Na teoria dos grafos e na otimização, o Y marca uma bifurcação: quando a rota padrão acumula filas e custo manual, modelar as restrições abre um novo ramo — mais curto, previsível e sustentado por dados.',
      principles: [
        {
          index: 'P.01',
          title: 'Matemática fora do papel',
          body: 'Modelos de simulação e otimização não existem para ficar em artigo: servem para testar cenários antes de comprometer equipe, estoque ou orçamento.',
        },
        {
          index: 'P.02',
          title: 'Menos tela, mais controle',
          body: 'Software bem projetado reduz cliques, planilhas paralelas e retrabalho. Cada tela precisa responder a uma decisão real da operação.',
        },
      ],
    },
    cases: {
      eyebrow: '02 // PESQUISA & DESENVOLVIMENTO',
      title: 'Casos reais onde ',
      titleAccent: 'método vira sistema.',
      subtitle:
        'Do setor público e saúde hospitalar à logística portuária — projetos reais com restrições rígidas, modelagem formal e entrega técnica.',
      labels: {
        problem: 'Contexto & Gargalo',
        model: 'Modelo & Engenharia',
        delivery: 'Entrega',
      },
      items: [
        {
          id: 'argus',
          index: '01',
          title: 'Projeto ARGUS',
          organization: 'Ministério Público Estadual (MPE)',
          domain: 'Inteligência Computacional · Software',
          subtitle: 'Da interface à infraestrutura.',
          problem:
            'Apoiar investigações complexas exige sistemas confiáveis, rastreáveis e capazes de sustentar volume e evolução contínua sem fragilidade operacional.',
          model:
            'Atuação full-stack cobrindo backend, frontend, modelagem de bancos de dados, decisões de arquitetura para escalabilidade e pipelines de DevOps e CI/CD.',
          delivery:
            'Plataforma de inteligência computacional estruturada ponta a ponta, pronta para manutenção contínua e operação institucional.',
          tags: ['Full-Stack', 'Arquitetura', 'Bancos de Dados', 'DevOps & CI/CD'],
          serviceAnchor: '#servicos',
          diagramType: 'argus',
        },
        {
          id: 'hu-ufma',
          index: '02',
          title: 'Alocação de Leitos de UTI',
          organization: 'Hospital Universitário da UFMA (HU-UFMA)',
          domain: 'Saúde · Pesquisa Operacional',
          subtitle: 'Modelar decisões com cuidado.',
          problem:
            'A gestão de leitos de terapia intensiva opera sob alta incerteza de chegada, tempo de permanência e restrições clínicas críticas.',
          model:
            'Formulação de modelos matemáticos combinados com simulação de Monte Carlo para avaliar cenários sob incerteza sem expor a operação real a riscos.',
          delivery:
            'Interface web de apoio à decisão traduzindo simulações estatísticas em leitura clara para a equipe de gestão hospitalar.',
          tags: ['Modelagem Matemática', 'Monte Carlo', 'Apoio à Decisão', 'Web UI'],
          serviceAnchor: '#servicos',
          diagramType: 'uti',
        },
        {
          id: 'porto-itaqui',
          index: '03',
          title: 'Fluxo de Veículos Portuários',
          organization: 'Porto do Itaqui',
          domain: 'Logística · Simulação de Eventos Discretos',
          subtitle: 'Enxergar o fluxo por inteiro.',
          problem:
            'Operações portuárias concentram múltiplos pontos de fila, janelas de carga e restrições de pátio onde pequenos desvios propagam atrasos em cadeia.',
          model:
            'Modelagem matemática e simulação de eventos discretos em SimPy para mapear o fluxo completo de veículos e testar políticas de otimização.',
          delivery:
            'Simulador operacional acompanhado de documentação técnica, diagramação de banco de dados, casos de uso e prototipação de interface.',
          tags: ['SimPy', 'Eventos Discretos', 'Otimização', 'Prototipação & BD'],
          serviceAnchor: '#servicos',
          diagramType: 'itaqui',
        },
      ],
    },
    lab: {
      eyebrow: '03 // DEVERAS LAB · DEMONSTRAÇÃO INTERATIVA',
      title: 'Uma operação. ',
      titleAccent: 'Muitos caminhos.',
      subtitle:
        'Teste ao vivo o raciocínio por trás da otimização em grafos. Clique em qualquer aresta para simular um bloqueio ou gargalo e veja o algoritmo recalcular a rota ótima instantaneamente.',
      instructions: 'Clique nos nós para mudar Origem/Destino · Clique nas arestas para bloquear/liberar',
      originLabel: 'Origem',
      targetLabel: 'Destino',
      costLabel: 'Custo mínimo',
      hopsLabel: 'Saltos na rota',
      blockedLabel: 'Arestas bloqueadas',
      noRoute: 'Sem rota viável — libere uma aresta',
      resetBtn: 'Restaurar grafo',
      scenarios: [
        { id: 'normal', label: 'Operação nominal', blockedEdges: [] },
        { id: 'bottleneck', label: 'Gargalo central (C–E)', blockedEdges: ['C-E', 'B-E'] },
        { id: 'detour', label: 'Pico norte (A–B / D–G)', blockedEdges: ['A-B', 'D-G'] },
      ],
      legendOptimal: 'Rota ótima ativa (Dijkstra)',
      legendBlocked: 'Gargalo bloqueado',
      legendHint: 'Unidades fictícias de tempo/custo para demonstração',
    },
    services: {
      eyebrow: '04 // SERVIÇOS & ENGENHARIA',
      title: 'Como posso ajudar ',
      titleAccent: 'sua equipe.',
      subtitle:
        'Atuação direta com PMEs, equipes técnicas e instituições que precisam sair de planilhas frágeis e processos manuais para sistemas sob medida.',
      idealLabel: 'Indicado quando:',
      items: [
        {
          id: 'software',
          index: '01',
          title: 'Software sob medida',
          summary:
            'Sistemas web internos e plataformas completas desenhadas exatamente para a rotina da sua operação — acompanhando pedidos, responsáveis, histórico e documentos.',
          deliverables: ['Frontend & Backend', 'APIs e Banco de Dados', 'Deploy e CI/CD'],
          idealFor: 'Sua equipe depende de planilhas soltas ou ferramentas genéricas que não refletem o processo real.',
        },
        {
          id: 'automacao',
          index: '02',
          title: 'Automação de processos',
          summary:
            'Integração entre ferramentas já usadas pela empresa, fluxos orientados a eventos e tratamento claro de exceções para eliminar digitação repetitiva.',
          deliverables: ['Integrações via API', 'Regras e Gatilhos', 'Alertas e Logs'],
          idealFor: 'Informações precisam ser copiadas manualmente entre sistemas, e-mails, WhatsApp e planilhas.',
        },
        {
          id: 'dados',
          index: '03',
          title: 'Análise de dados',
          summary:
            'Organização de registros operacionais, modelagem de bases confiáveis e painéis objetivos focados em SLA, gargalos e decisões do dia a dia.',
          deliverables: ['Pipelines de Dados', 'KPIs e SLAs', 'Painéis de Decisão'],
          idealFor: 'Os dados até existem, mas ninguém confia nos números nem consegue cruzar prazos e gargalos.',
        },
        {
          id: 'otimizacao',
          index: '04',
          title: 'Otimização de operações',
          summary:
            'Modelos matemáticos e simulações (SimPy / Monte Carlo) para dimensionar equipes, escalas, filas, estoque e roteirização antes de investir no escuro.',
          deliverables: ['Modelagem Matemática', 'Simulação de Cenários', 'Interface de Apoio'],
          idealFor: 'Pequenos ganhos de alocação, fila ou rota representam impacto direto em custo e prazo.',
        },
      ],
      methodEyebrow: 'COMO FUNCIONA NA PRÁTICA',
      methodTitle: 'Três etapas claras, sem caixa-preta.',
      steps: [
        {
          index: '01',
          title: 'Entender e delimitar',
          body: 'Mapeamos o fluxo atual, onde está o esforço manual e quais restrições importam. Você recebe escopo fechado antes de qualquer linha de código.',
        },
        {
          index: '02',
          title: 'Construir e validar',
          body: 'Entregas incrementais testadas com dados reais da sua equipe — ajustando modelo e interface enquanto ainda é barato mudar.',
        },
        {
          index: '03',
          title: 'Entregar e orientar',
          body: 'Sistema em produção com documentação clara, código sustentável e acompanhamento para o time operar com autonomia.',
        },
      ],
    },
    contact: {
      eyebrow: '05 // CONTATO',
      title: 'Tem um gargalo real? Vamos traçar ',
      titleAccent: 'uma nova rota.',
      subtitle:
        'Me conte em poucas linhas qual processo hoje consome tempo manual ou precisa de modelagem. Respondo pessoalmente — sem intermediários.',
      whatsappBtn: 'Conversar no WhatsApp',
      copyEmailBtn: 'Copiar e-mail',
      copiedLabel: 'E-mail copiado!',
      directTitle: 'CANAIS DIRETOS',
      academicTitle: 'PESQUISA & REDES',
      tagline: 'Para o que é deveras importante: o seu negócio.',
      colophon: 'Carlos Eduardo Veras Gomes · Deveras · Engenharia de Software & Pesquisa Aplicada',
    },
  },
  en: {
    nav: {
      cases: 'Work',
      lab: 'Route Lab',
      services: 'Services',
      about: 'About',
      cta: 'Start a conversation',
    },
    hero: {
      eyebrow: 'SOFTWARE ENGINEERING · OPERATIONS RESEARCH',
      headlineStart: 'Less manual busywork. An ',
      headlineAccent: 'optimal route',
      headlineEnd: ' for your operation.',
      subhead:
        "I'm Carlos Veras, computer engineer and founder of Deveras. I combine custom software engineering with applied mathematical modeling to turn operational bottlenecks into verifiable systems.",
      primaryCta: 'Discuss a project',
      secondaryCta: 'Explore real cases',
      canvasLabel: 'Y BIFURCATION · OPTIMAL PATH',
      canvasEquation: 'min Σ c(e)  s.t.  flow(G)',
      pauseLabel: 'Pause 3D',
      playLabel: 'Resume 3D',
      portraitCaption: 'Carlos Veras',
      portraitRole: 'Software Eng. · M.Sc. Candidate UFF',
      proofLabel: 'SYSTEMS & APPLIED RESEARCH AT',
      proofItems: [
        'State Public Prosecutor (ARGUS)',
        'University Hospital (HU-UFMA)',
        'Port of Itaqui',
        'UFF · UFMA',
      ],
    },
    manifesto: {
      eyebrow: '01 // ABOUT & METHOD',
      title: 'Code is the final step. First comes ',
      titleAccent: 'seeing the model.',
      bioLead:
        'Most software projects fail because they automate an undefined process. My work starts before the IDE: mapping constraints, isolating the bottleneck, and designing the right architecture.',
      bioBody:
        'I bridge two disciplines that rarely sit at the same table: full-cycle software engineering (interfaces, APIs, databases, architecture, CI/CD) and operations research (mathematical modeling, discrete-event simulation, and graph optimization).',
      educationTitle: 'ACADEMIC BACKGROUND',
      education: [
        {
          period: '2026',
          status: 'In progress',
          degree: 'M.Sc. in Computer Science',
          institution: 'Universidade Federal Fluminense (UFF)',
        },
        {
          period: '2022–2025',
          status: 'Completed',
          degree: 'B.Sc. in Computer Science',
          institution: 'Universidade Federal do Maranhão (UFMA)',
        },
      ],
      whyYTitle: 'Why the Y mark?',
      whyYBody:
        'In graph theory and optimization, a Y represents a bifurcation: when the default path accumulates queues and manual overhead, modeling the constraints opens a new branch — shorter, predictable, and backed by data.',
      principles: [
        {
          index: 'P.01',
          title: 'Mathematics off the whiteboard',
          body: 'Simulation and optimization models are built to test real operational scenarios before committing budget, headcount, or inventory.',
        },
        {
          index: 'P.02',
          title: 'Fewer screens, clearer control',
          body: 'Good engineering removes clicks, shadow spreadsheets, and rework. Every view must serve a concrete operational decision.',
        },
      ],
    },
    cases: {
      eyebrow: '02 // RESEARCH & ENGINEERING',
      title: 'Real cases where ',
      titleAccent: 'method becomes software.',
      subtitle:
        'From public-sector intelligence and ICU healthcare to port logistics — real engagements with strict constraints, formal modeling, and production delivery.',
      labels: {
        problem: 'Context & Bottleneck',
        model: 'Modeling & Engineering',
        delivery: 'Outcome',
      },
      items: [
        {
          id: 'argus',
          index: '01',
          title: 'Project ARGUS',
          organization: 'State Public Prosecutor Office (MPE)',
          domain: 'Computational Intelligence · Software',
          subtitle: 'From interface to infrastructure.',
          problem:
            'Supporting complex investigations demands reliable, auditable systems capable of scaling cleanly without brittle operational dependencies.',
          model:
            'Full-stack engineering across backend, frontend, relational database design, scalability architecture, DevOps, and CI/CD pipelines.',
          delivery:
            'End-to-end computational intelligence platform engineered for maintainability and institutional reliability.',
          tags: ['Full-Stack', 'Architecture', 'Databases', 'DevOps & CI/CD'],
          serviceAnchor: '#servicos',
          diagramType: 'argus',
        },
        {
          id: 'hu-ufma',
          index: '02',
          title: 'ICU Bed Allocation',
          organization: 'UFMA University Hospital (HU-UFMA)',
          domain: 'Healthcare · Operations Research',
          subtitle: 'Modeling high-stakes decisions.',
          problem:
            'Intensive care bed allocation operates under severe arrival uncertainty, variable lengths of stay, and critical clinical constraints.',
          model:
            'Mathematical optimization models paired with Monte Carlo simulation to evaluate allocation policies safely under uncertainty.',
          delivery:
            'Web decision-support interface translating statistical simulations into clear operational guidance for hospital managers.',
          tags: ['Math Modeling', 'Monte Carlo', 'Decision Support', 'Web UI'],
          serviceAnchor: '#servicos',
          diagramType: 'uti',
        },
        {
          id: 'porto-itaqui',
          index: '03',
          title: 'Port Vehicle Flow',
          organization: 'Port of Itaqui',
          domain: 'Logistics · Discrete-Event Simulation',
          subtitle: 'Seeing the entire flow.',
          problem:
            'Port operations concentrate multi-stage queues, loading windows, and yard constraints where minor delays cascade across the terminal.',
          model:
            'Mathematical modeling and discrete-event simulation in SimPy to capture full vehicle throughput and test routing policies.',
          delivery:
            'Operational simulation paired with technical documentation, database diagramming, use-case specs, and UI prototyping.',
          tags: ['SimPy', 'Discrete Events', 'Optimization', 'Prototyping & DB'],
          serviceAnchor: '#servicos',
          diagramType: 'itaqui',
        },
      ],
    },
    lab: {
      eyebrow: '03 // DEVERAS LAB · INTERACTIVE DEMO',
      title: 'One operation. ',
      titleAccent: 'Many paths.',
      subtitle:
        'Experience graph optimization live. Click any edge to simulate a bottleneck or outage and watch Dijkstra recompute the optimal route in real time.',
      instructions: 'Click nodes to change Origin/Target · Click any edge to block/unblock',
      originLabel: 'Origin',
      targetLabel: 'Target',
      costLabel: 'Minimum cost',
      hopsLabel: 'Route hops',
      blockedLabel: 'Blocked edges',
      noRoute: 'No feasible route — unblock an edge',
      resetBtn: 'Reset graph',
      scenarios: [
        { id: 'normal', label: 'Nominal flow', blockedEdges: [] },
        { id: 'bottleneck', label: 'Central bottleneck (C–E)', blockedEdges: ['C-E', 'B-E'] },
        { id: 'detour', label: 'North peak (A–B / D–G)', blockedEdges: ['A-B', 'D-G'] },
      ],
      legendOptimal: 'Active optimal route (Dijkstra)',
      legendBlocked: 'Blocked bottleneck',
      legendHint: 'Fictional time/cost units for interactive demonstration',
    },
    services: {
      eyebrow: '04 // SERVICES & ENGINEERING',
      title: 'How I can help ',
      titleAccent: 'your team.',
      subtitle:
        'Direct partnership with SMBs, engineering leaders, and institutions moving away from fragile spreadsheets toward tailored software.',
      idealLabel: 'Best fit when:',
      items: [
        {
          id: 'software',
          index: '01',
          title: 'Custom Software',
          summary:
            'Internal web systems and tailored platforms built around your real workflow — tracking requests, owners, audit history, and documents.',
          deliverables: ['Frontend & Backend', 'APIs & Databases', 'Deploy & CI/CD'],
          idealFor: 'Your team relies on scattered spreadsheets or generic tools that fight your actual process.',
        },
        {
          id: 'automacao',
          index: '02',
          title: 'Process Automation',
          summary:
            'Rule-based integrations connecting your existing stack, event-triggered workflows, and explicit exception handling to cut repetitive entry.',
          deliverables: ['API Integrations', 'Event Workflows', 'Alerts & Audit Logs'],
          idealFor: 'Data is copied manually between systems, emails, messaging apps, and spreadsheets.',
        },
        {
          id: 'dados',
          index: '03',
          title: 'Data Analysis',
          summary:
            'Structured operational databases, reliable pipelines, and clear KPI dashboards focused on SLAs, backlogs, and real bottlenecks.',
          deliverables: ['Data Pipelines', 'KPIs & SLAs', 'Decision Dashboards'],
          idealFor: 'Data exists across tools, but nobody trusts the numbers or can track deadlines cleanly.',
        },
        {
          id: 'otimizacao',
          index: '04',
          title: 'Operations Optimization',
          summary:
            'Mathematical models and simulations (SimPy / Monte Carlo) to optimize scheduling, queues, inventory, and routing before spending blindly.',
          deliverables: ['Math Modeling', 'Scenario Simulation', 'Decision UI'],
          idealFor: 'Small improvements in allocation, queues, or routing directly impact cost and lead time.',
        },
      ],
      methodEyebrow: 'HOW IT WORKS',
      methodTitle: 'Three clear steps, zero black box.',
      steps: [
        {
          index: '01',
          title: 'Understand & scope',
          body: 'We map the real workflow, manual friction, and constraints. You get a bounded scope before a single line of code is written.',
        },
        {
          index: '02',
          title: 'Build & validate',
          body: 'Incremental milestones tested against your team’s actual data — refining model and UI while changes are still inexpensive.',
        },
        {
          index: '03',
          title: 'Ship & hand over',
          body: 'Production deployment with clean documentation, maintainable code, and guidance so your team operates independently.',
        },
      ],
    },
    contact: {
      eyebrow: '05 // CONTACT',
      title: 'Facing a real bottleneck? Let’s chart ',
      titleAccent: 'a new route.',
      subtitle:
        'Send a brief note about the process consuming manual effort or needing formal modeling. I reply personally — no account managers.',
      whatsappBtn: 'Message on WhatsApp',
      copyEmailBtn: 'Copy email',
      copiedLabel: 'Email copied!',
      directTitle: 'DIRECT CHANNELS',
      academicTitle: 'RESEARCH & PROFILES',
      tagline: 'For what truly matters: your business.',
      colophon: 'Carlos Eduardo Veras Gomes · Deveras · Software Engineering & Applied Research',
    },
  },
};

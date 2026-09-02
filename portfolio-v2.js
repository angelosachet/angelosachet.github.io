/* ============================================================
   Portfolio v2.1 — Angelo Sachet
   Orb de rotas · terminal · i18n PT/EN · tema · GitHub real
   ============================================================ */
(() => {
'use strict';
const ICON = window.PF_ICONS || {};
const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* -------------------- data -------------------- */
const ROUTES_ON = true;                 // rollback switch: false = sphere without the request pulse
/* Positions are a uniform sphere (even coverage at any rotation); the id → position
   assignment was solved to keep route hops as short as the topology allows. */
const ORB_CHIPS = [
  { id: 'git',      name: 'Git',          size: 'lg', lat:  68, lon:    0 },
  { id: 'openai',   name: 'OpenAI API',   size: 'lg', lat:  52, lon:  138 },
  { id: 'github',   name: 'GitHub',       size: 'sm', lat:  40, lon:  -85 },
  { id: 'supabase', name: 'Supabase',     size: 'lg', lat:  30, lon:   53 },
  { id: 'redis',    name: 'Redis',        size: 'sm', lat:  21, lon: -170 },
  { id: 'php',      name: 'PHP',          size: 'sm', lat:  12, lon:  -32 },
  { id: 'node',     name: 'Node.js',      size: 'lg', lat:   4, lon:  105 },
  { id: 'docker',   name: 'Docker',       size: 'lg', lat:  -4, lon: -117 },
  { id: 'vue',      name: 'Vue.js',       size: 'sm', lat: -12, lon:   20 },
  { id: 'postgres', name: 'PostgreSQL',   size: 'lg', lat: -21, lon:  158 },
  { id: 'kotlin',   name: 'Kotlin',       size: 'sm', lat: -30, lon:  -65 },
  { id: 'react',    name: 'React',        size: 'lg', lat: -40, lon:   73 },
  { id: 'whatsapp', name: 'WhatsApp API', size: 'lg', lat: -52, lon: -150 },
  { id: 'nginx',    name: 'Nginx',        size: 'lg', lat: -68, lon:  -12 },
];
const ROUTES = [
  { id: 'inbound', path: ['whatsapp', 'nginx', 'node', 'openai', 'redis', 'postgres'] },
  { id: 'ui',      path: ['react', 'nginx', 'node', 'supabase'] },
  { id: 'deploy',  path: ['git', 'github', 'docker', 'nginx'] },
  { id: 'crm',     path: ['vue', 'nginx', 'php'] },
  { id: 'mobile',  path: ['kotlin', 'nginx', 'node', 'postgres'] },
];

const STACK = {
  backend: [
    { id: 'node', name: 'Node.js' }, { id: 'express', name: 'Express.js' },
    { id: 'docker', name: 'Docker' }, { id: 'postgres', name: 'PostgreSQL' },
    { id: 'redis', name: 'Redis' }, { id: 'supabase', name: 'Supabase' },
    { id: 'nginx', name: 'Nginx' },
  ],
  front: [
    { id: 'react', name: 'React' }, { id: 'vue', name: 'Vue.js' },
    { id: 'angular', name: 'AngularJS' }, { id: 'ionic', name: 'Ionic' },
  ],
  lang: [
    { id: 'js', name: 'JavaScript' }, { id: 'php', name: 'PHP' },
    { id: 'kotlin', name: 'Kotlin' }, { id: 'c', name: 'C' },
    { id: 'cpp', name: 'C++' }, { id: 'lua', name: 'Lua' },
  ],
  tools: [
    { id: 'git', name: 'Git' }, { id: 'postman', name: 'Postman' },
    { id: 'jest', name: 'Jest' }, { id: 'puppeteer', name: 'Puppeteer' },
    { id: 'ubuntu', name: 'Ubuntu' }, { id: 'arch', name: 'Arch Linux' },
  ],
};

/* what he ships — content that appears nowhere else on the page */
const TICKER = {
  pt: ['multi-tenancy', 'filas e workers', 'webhooks', 'websockets', 'open banking',
       'whatsapp business api', 'nf-e / sped', 'ci/cd idempotente', 'observabilidade',
       'rollback planejado', 'postgres em produção', 'deploy em vps'],
  en: ['multi-tenancy', 'queues & workers', 'webhooks', 'websockets', 'open banking',
       'whatsapp business api', 'nf-e / sped', 'idempotent ci/cd', 'observability',
       'planned rollbacks', 'postgres in production', 'vps deploys'],
};

const ROLES = [
  {
    when: 'ago 2025 — atual', whenEn: 'aug 2025 — now', type: 'CLT',
    role: 'Full Stack Developer', at: 'Fastalk Web',
    desc: 'Plataforma SaaS de atendimento e automação via WhatsApp construída do zero. Dono da arquitetura: escalabilidade, segurança, observabilidade — mais integrações com OpenAI, n8n e WhatsApp Business API.',
    descEn: 'WhatsApp support & automation SaaS built from scratch. Owned the architecture: scaling, security, observability — plus OpenAI, n8n and WhatsApp Business API integrations.',
    stack: ['Node.js', 'Express', 'React', 'PostgreSQL', 'Supabase', 'Docker', 'CI/CD', 'OpenAI'],
  },
  {
    when: 'ago 2025 — atual', whenEn: 'aug 2025 — now', type: 'CLT',
    role: 'Full Stack Developer', at: 'Pro Racing Simuladores',
    desc: 'Plataforma de gestão de simuladores de corrida — da concepção à produção, com features críticas de negócio e integrações REST.',
    descEn: 'Race-simulator management platform — from concept to production, with critical business features and REST integrations.',
    stack: ['PHP', 'Express.js', 'Node.js', 'PostgreSQL', 'REST'],
  },
  {
    when: 'ago 2024 — jul 2025', whenEn: 'aug 2024 — jul 2025', type: 'Freelance',
    role: 'Full Stack Developer', at: 'Blits.br',
    desc: 'Ride-hailing com foco em alta disponibilidade: APIs de corrida em tempo real, tarifas, Google Maps, push e WebSockets — otimizado para concorrência alta.',
    descEn: 'Ride-hailing with HA focus: real-time trip APIs, fares, Google Maps, push and WebSockets — tuned for high concurrency.',
    stack: ['Node.js', 'Express', 'PostgreSQL', 'WebSockets', 'Google Maps', 'Docker'],
  },
  {
    when: 'nov 2021 — ago 2025', whenEn: 'nov 2021 — aug 2025', type: 'PJ',
    role: 'Full Stack Developer', at: 'Colapp Networks',
    desc: 'Carteira digital com cashback integrada a APIs bancárias (Bradesco) e Open Banking. Front e back em produção desde o primeiro dia — com as normas de segurança que dinheiro exige.',
    descEn: 'Digital wallet with cashback wired into bank APIs (Bradesco) and Open Banking. Front & back in production from day one — with the security compliance money demands.',
    stack: ['Node.js', 'PHP', 'React', 'AngularJS', 'PostgreSQL', 'Open Banking'],
  },
];

/* uptime is computed, not typed — day precision, never ticks */
const UPTIME_T0 = Date.UTC(2021, 10, 1, 3);
function fmtUptime(lang) {
  const d = Math.max(0, Math.floor((Date.now() - UPTIME_T0) / 864e5));
  const y = Math.floor(d / 365.25);
  const rd = Math.floor(d - y * 365.25);
  return lang === 'pt'
    ? `${y}a ${rd}d · desde nov/2021`
    : `${y}y ${rd}d · since nov/2021`;
}

const TERM_SCRIPT = [
  { cmd: 'whoami', out: ['angelo sachet — fullstack · backend-first'] },
  { cmd: 'uptime', out: [() => fmtUptime('pt') + ' · zero medo de deploy'] },
  { cmd: 'cat stack.txt', out: ['node · express · postgres · docker · react'] },
  { cmd: 'curl -s api.angelo.dev/status', out: ['{ "status": "ok", "open_to_work": true }'] },
];
const TERM_SCRIPT_EN = [
  { cmd: 'whoami', out: ['angelo sachet — fullstack · backend-first'] },
  { cmd: 'uptime', out: [() => fmtUptime('en') + ' · zero deploy fear'] },
  { cmd: 'cat stack.txt', out: ['node · express · postgres · docker · react'] },
  { cmd: 'curl -s api.angelo.dev/status', out: ['{ "status": "ok", "open_to_work": true }'] },
];

/* -------------------- i18n -------------------- */
const I18N = {
  pt: {
    nav_about: 'sobre', nav_stack: 'stack', nav_work: 'trabalho', nav_contact: 'contato',
    nav_label: 'seções',
    skip: 'pular para o conteúdo',
    status_chip: '<b>Angelo Sachet</b> — aberto a propostas',
    hero_l1: 'Sistemas que', hero_l2: 'não caem,', hero_l3: 'APIs que escalam.',
    hero_sub: 'Backend, fullstack e infra. Construo plataformas SaaS reais — do esquema do banco ao deploy em produção, passando por IA, WhatsApp Business e Open Banking.',
    ro1k: 'uptime', ro1v: '<span id="uptime"></span>',
    ro2k: 'base', ro2v: 'Brasil · UTC−3 · remoto',
    ro3k: 'status', ro3v: '<span class="ok">●</span> disponível',
    cta_work: 'Ver trabalho',
    orb_aria: 'Diagrama animado: requisições percorrendo WhatsApp, Nginx, Node, OpenAI, Redis, PostgreSQL, Supabase, Docker e Git',
    orb_hint: 'arraste para girar',
    route_inbound: 'webhook whatsapp → nginx → node → openai → fila → postgres',
    route_ui: 'dashboard react → nginx → node → supabase',
    route_deploy: 'git push → actions → docker → nginx',
    route_crm: 'crm vue → nginx → php',
    route_mobile: 'app kotlin → nginx → node → postgres',
    about_h2: 'Backend é onde a<br/><em>verdade</em> mora.',
    about_aside: '// quatro anos em produção<br/>// fintech · mobilidade · saas · ia<br/>// full cycle quando precisa',
    about_lead: 'Eu construo o que sustenta o produto: <em>arquitetura, dados, integrações, observabilidade.</em> Quando o front pede, fecho o ciclo. Quando o servidor pede, abro o terminal.',
    k_focus: 'foco', k_also: 'também', k_domains: 'domínios', k_mode: 'modo',
    fact_focus: 'Backend e infra: <b>Node, Express, PostgreSQL, Docker</b>',
    fact_also: 'React, Vue, AngularJS, Ionic — fullstack quando o time precisa',
    fact_domains: '<b>Fintech</b>, mobilidade, SaaS, IA aplicada, automação',
    fact_mode: 'CLT, PJ ou freelance — remoto preferido',
    stack_h2: 'Ferramentas que uso<br/><em>de verdade.</em>',
    stack_aside: '// lista curada: só o que está em produção<br/>// em algum projeto meu agora',
    cat_backend: 'Backend & Infra', cat_front: 'Fullstack', cat_lang: 'Linguagens', cat_tools: 'Ferramentas',
    note_backend: 'em produção na <b>Fastalk</b> e <b>Pro Racing</b>',
    note_front: 'UIs de SaaS, carteira digital e apps híbridos',
    note_lang: 'JS/TS no dia a dia, PHP em legado vivo',
    note_tools: 'CI/CD com GitHub Actions, deploy em VPS',
    exp_h2: 'Onde estive<br/><em>construindo coisas.</em>',
    exp_aside: '// 4 empresas · dezenas de releases<br/>// zero deploy na sexta sem rollback',
    feat_tag: 'case 01 / saas em produção',
    feat_title: 'Fastalk — WhatsApp como canal <em>profissional</em>, com IA.',
    feat_p: 'SaaS multi-tenant que transforma o WhatsApp em canal completo de vendas e suporte: filas, distribuição automática, campanhas, relatórios — e um motor de IA chamado <b>EVA</b> que faz triagem inteligente de leads via OpenAI.',
    flow1_aria: 'Fluxo da arquitetura: WhatsApp, EVA IA, filas, time',
    flow1n: 'WhatsApp', flow1d: 'entrada',
    flow2n: 'EVA · IA', flow2d: 'triagem gpt',
    flow3n: 'Filas', flow3d: 'distribuição',
    flow4n: 'Time', flow4d: 'atendimento',
    fb1: '<b>Multi-tenancy</b> — isolamento por cliente, billing e operação 24/7 em produção.',
    fb2: '<b>Motor EVA</b> — GPT triando leads, classificando intenção e roteando filas.',
    fb3: '<b>Integrações</b> — WhatsApp Business API, n8n, webhooks, OpenAI.',
    fb4: '<b>CI/CD</b> — GitHub Actions + Docker + VPS, deploys idempotentes.',
    k_role: 'papel', k_stack: 'stack',
    feat_role: 'arquitetura, backend, infra, full cycle',
    feat2_tag: 'case 02 / erp sob medida',
    feat2_title: 'Fastalk CRM — de CRM genérico a <em>ERP brasileiro</em> sob medida.',
    feat2_p: 'Um Perfex CRM (PHP/CodeIgniter + MySQL) transformado em ERP completo — do orçamento à entrega, passando por compras, produção, estoque e fiscal — sem o custo e a rigidez de um ERP de mercado.',
    flow2_aria: 'Fluxo de compras: requisição, cotação, ordem de compra, recebimento, despesa',
    c2f1n: 'Requisição', c2f1d: 'necessidade',
    c2f2n: 'Cotação', c2f2d: 'fornecedores',
    c2f3n: 'Ordem de Compra', c2f3d: 'aprovação',
    c2f4n: 'Recebimento', c2f4d: 'estoque',
    c2f5n: 'Despesa', c2f5d: 'financeiro',
    c2b1: '<b>DRE gerencial</b> — ~22 telas: cascata, DFC, orçado vs. realizado, forecasts, travamento de períodos e log de auditoria.',
    c2b2: '<b>Fiscal</b> — emissão de NF-e integrada (sped-nfe), com alíquotas, CFOPs e CSTs.',
    c2b3: '<b>Estoque &amp; produção</b> — SKUs por tipo, BOM, múltiplos armazéns e ordens de venda, serviço e produção.',
    c2b4: '<b>Pagamentos</b> — Asaas, Pagar.me, Mercado Pago e Stripe como plugins; Bling para NF-e.',
    c2b5: '<b>Migrations redesenhadas</b> — ledger por migration, idempotente, para deploy simultâneo em 3 produções a partir de um repo.',
    c2b6: '<b>Frontend incremental</b> — Vue 3 + Tailwind convivendo com o legado jQuery/Bootstrap, sem big-bang rewrite.',
    feat2_role: 'arquitetura, backend, fiscal, full cycle',
    cs_k1: 'controllers', cs_k2: 'models', cs_k3: 'migrations', cs_k4: 'commits',
    gh_h2: 'Em código, medido<br/>em <em>commits.</em>',
    gh_aside: '// números do perfil público<br/>// github.com/angelosachet',
    gh_k1: 'repositórios', gh_k2: 'linguagens', gh_k3: 'anos em produção', gh_k4: 'stack principal',
    gh_static: 'estático', gh_live: '● live · api.github.com',
    gh_strip_cap: 'um quadrado por repositório público, cor pela data do último push: <i class="l3"></i> 30 dias <i class="l2"></i> 90 dias <i class="l1"></i> 1 ano',
    gh_strip_aria: 'repositórios públicos',
    cta_h2: 'Vamos <em>construir</em> algo?',
    cta_copy: 'copiar', cta_copied: 'copiado ✓',
    cta_email_btn: 'Mandar email', cta_repos: 'Repositórios',
    clock: '<b id="clock-time">--:--</b> em Brasília — costumo responder em até 24h',
    footer_made: 'feito à mão em HTML, CSS e JS',
    theme_light: 'claro', theme_dark: 'escuro',
    theme_light_aria: 'Mudar para o tema claro', theme_dark_aria: 'Mudar para o tema escuro',
    lang_aria: 'Switch to English',
  },
  en: {
    nav_about: 'about', nav_stack: 'stack', nav_work: 'work', nav_contact: 'contact',
    nav_label: 'sections',
    skip: 'skip to content',
    status_chip: '<b>Angelo Sachet</b> — open to work',
    hero_l1: 'Systems that', hero_l2: "don't fall,", hero_l3: 'APIs that scale.',
    hero_sub: 'Backend, fullstack and infra. I build real SaaS platforms — from DB schema to production deploys, through AI, WhatsApp Business and Open Banking.',
    ro1k: 'uptime', ro1v: '<span id="uptime"></span>',
    ro2k: 'base', ro2v: 'Brazil · UTC−3 · remote',
    ro3k: 'status', ro3v: '<span class="ok">●</span> available',
    cta_work: 'See work',
    orb_aria: 'Animated diagram: requests travelling through WhatsApp, Nginx, Node, OpenAI, Redis, PostgreSQL, Supabase, Docker and Git',
    orb_hint: 'drag to rotate',
    route_inbound: 'whatsapp webhook → nginx → node → openai → queue → postgres',
    route_ui: 'react dashboard → nginx → node → supabase',
    route_deploy: 'git push → actions → docker → nginx',
    route_crm: 'vue crm → nginx → php',
    route_mobile: 'kotlin app → nginx → node → postgres',
    about_h2: 'Backend is where<br/>the <em>truth</em> lives.',
    about_aside: '// four years in production<br/>// fintech · mobility · saas · ai<br/>// full cycle when needed',
    about_lead: 'I build what holds the product up: <em>architecture, data, integrations, observability.</em> When the front asks, I close the loop. When the server asks, I open the terminal.',
    k_focus: 'focus', k_also: 'also', k_domains: 'domains', k_mode: 'mode',
    fact_focus: 'Backend and infra: <b>Node, Express, PostgreSQL, Docker</b>',
    fact_also: 'React, Vue, AngularJS, Ionic — fullstack when the team needs',
    fact_domains: '<b>Fintech</b>, mobility, SaaS, applied AI, automation',
    fact_mode: 'Full-time, contract or freelance — remote preferred',
    stack_h2: 'Tools I use<br/><em>for real.</em>',
    stack_aside: '// curated list: only what is in production<br/>// on one of my projects right now',
    cat_backend: 'Backend & Infra', cat_front: 'Fullstack', cat_lang: 'Languages', cat_tools: 'Tools',
    note_backend: 'in production at <b>Fastalk</b> and <b>Pro Racing</b>',
    note_front: 'SaaS UIs, digital wallet and hybrid apps',
    note_lang: 'JS/TS daily, PHP on living legacy',
    note_tools: 'CI/CD with GitHub Actions, VPS deploys',
    exp_h2: 'Where I have been<br/><em>building things.</em>',
    exp_aside: '// 4 companies · dozens of releases<br/>// zero Friday deploys without rollback',
    feat_tag: 'case 01 / saas in production',
    feat_title: 'Fastalk — WhatsApp as a <em>professional</em> channel, with AI.',
    feat_p: 'Multi-tenant SaaS that turns WhatsApp into a full sales & support channel: queues, auto-distribution, campaigns, reports — and an AI engine called <b>EVA</b> that triages leads via OpenAI.',
    flow1_aria: 'Architecture flow: WhatsApp, EVA AI, queues, team',
    flow1n: 'WhatsApp', flow1d: 'inbound',
    flow2n: 'EVA · AI', flow2d: 'gpt triage',
    flow3n: 'Queues', flow3d: 'distribution',
    flow4n: 'Team', flow4d: 'support',
    fb1: '<b>Multi-tenancy</b> — per-client isolation, billing and 24/7 production operation.',
    fb2: '<b>EVA engine</b> — GPT triaging leads, classifying intent, routing queues.',
    fb3: '<b>Integrations</b> — WhatsApp Business API, n8n, webhooks, OpenAI.',
    fb4: '<b>CI/CD</b> — GitHub Actions + Docker + VPS, idempotent deploys.',
    k_role: 'role', k_stack: 'stack',
    feat_role: 'architecture, backend, infra, full cycle',
    feat2_tag: 'case 02 / custom erp',
    feat2_title: 'Fastalk CRM — from generic CRM to a <em>tailor-made Brazilian ERP</em>.',
    feat2_p: 'A Perfex CRM (PHP/CodeIgniter + MySQL) turned into a full ERP — quote to delivery, through purchasing, production, inventory and Brazilian tax — without the cost and rigidity of an off-the-shelf ERP.',
    flow2_aria: 'Purchasing flow: requisition, quotation, purchase order, receiving, expense',
    c2f1n: 'Requisition', c2f1d: 'need',
    c2f2n: 'Quotation', c2f2d: 'suppliers',
    c2f3n: 'Purchase Order', c2f3d: 'approval',
    c2f4n: 'Receiving', c2f4d: 'inventory',
    c2f5n: 'Expense', c2f5d: 'finance',
    c2b1: '<b>Management P&amp;L</b> — ~22 screens: waterfall statement, cash flow, budget vs. actual, forecasts, period locking and audit log.',
    c2b2: '<b>Tax layer</b> — integrated NF-e issuing (sped-nfe), with rates, CFOPs and CSTs.',
    c2b3: '<b>Inventory &amp; production</b> — typed SKUs, BOM, multiple warehouses and sales, service and production orders.',
    c2b4: '<b>Payments</b> — Asaas, Pagar.me, Mercado Pago and Stripe as plugins; Bling for NF-e.',
    c2b5: '<b>Migrations redesigned</b> — per-migration ledger, idempotent, enabling simultaneous deploys to 3 production sites from one repo.',
    c2b6: '<b>Incremental frontend</b> — Vue 3 + Tailwind living alongside legacy jQuery/Bootstrap, no big-bang rewrite.',
    feat2_role: 'architecture, backend, tax, full cycle',
    cs_k1: 'controllers', cs_k2: 'models', cs_k3: 'migrations', cs_k4: 'commits',
    gh_h2: 'In code, measured<br/>in <em>commits.</em>',
    gh_aside: '// public profile numbers<br/>// github.com/angelosachet',
    gh_k1: 'repositories', gh_k2: 'languages', gh_k3: 'years in production', gh_k4: 'core stack',
    gh_static: 'static', gh_live: '● live · api.github.com',
    gh_strip_cap: 'one square per public repository, coloured by last push: <i class="l3"></i> 30 days <i class="l2"></i> 90 days <i class="l1"></i> 1 year',
    gh_strip_aria: 'public repositories',
    cta_h2: "Let's <em>build</em> something?",
    cta_copy: 'copy', cta_copied: 'copied ✓',
    cta_email_btn: 'Send email', cta_repos: 'Repositories',
    clock: '<b id="clock-time">--:--</b> in Brasília — I usually reply within 24h',
    footer_made: 'hand-built in HTML, CSS and JS',
    theme_light: 'light', theme_dark: 'dark',
    theme_light_aria: 'Switch to light theme', theme_dark_aria: 'Switch to dark theme',
    lang_aria: 'Mudar para português',
  },
};
let LANG = 'pt';
try {
  LANG = localStorage.getItem('pf2.lang') || (/^en/i.test(navigator.language || '') ? 'en' : 'pt');
} catch (e) {}
let THEME = 'dark';

/* -------------------- orb (3D sphere · request routes) -------------------- */
function initOrb() {
  const wrap = document.getElementById('orb-wrap');
  const canvas = document.getElementById('orb-canvas');
  const chipLayer = document.getElementById('orb-chips');
  const hub = document.getElementById('orb-hub');
  const trace = document.getElementById('orb-trace');
  const lbl = trace ? trace.querySelector('.lbl') : null;
  const okEl = trace ? trace.querySelector('.ok') : null;
  if (!wrap || !canvas || !chipLayer) return;
  const ctx = canvas.getContext('2d');
  const html = document.documentElement;
  const dict = () => I18N[LANG] || {};

  // state
  let W = 0, H = 0, DPR = 1, R = 0;
  let rotY = -0.6, rotX = -0.22;
  let velY = 0, spin = 0;
  const BASE_SPEED = REDUCED ? 0 : 0.0022;
  let hovered = -1, hoverTraced = -1;
  let dragging = false, lastX = 0, lastY = 0;
  let downX = 0, downY = 0, downT = 0, downChip = null, tapTo = 0;
  let inView = true, ratio = 0;
  let born = -1, bootAt = -1, settleEnd = 0;
  const ASSEMBLE = 1400, HOP_MS = 520, IDLE_MS = 3400;
  let active = null, ri = 0, nextAt = Infinity, last = performance.now();
  const HUB = { sx: 0, sy: 0, s: 1 };

  // build chips at hand-placed lat/lon (x = cos·cos, y = sin, z = cos·sin)
  const D2R = Math.PI / 180;
  const points = ORB_CHIPS.map((c, i) => {
    const la = c.lat * D2R, lo = c.lon * D2R;
    const el = document.createElement('div');
    el.className = 'chip' + (c.size === 'sm' ? ' sm' : '');
    el.innerHTML = `<span class="tag mono">${c.name}</span>${ICON[c.id] || ''}`;
    el.addEventListener('mouseenter', () => { hovered = i; });
    el.addEventListener('mouseleave', () => { if (hovered === i) hovered = -1; });
    chipLayer.appendChild(el);
    return {
      x: Math.cos(la) * Math.cos(lo), y: Math.sin(la), z: Math.cos(la) * Math.sin(lo),
      el, lvl: '', to: 0, zi: '',
    };
  });

  // background mesh: 2 nearest neighbours per chip (short edges — reads as a lattice).
  // Routes are a separate layer drawn on top, so a hop may cross the sphere.
  const pairs = [];
  const seen = new Set();
  const addPair = (i, j) => {
    const key = i < j ? `${i}-${j}` : `${j}-${i}`;
    if (!seen.has(key)) { seen.add(key); pairs.push([i, j]); }
  };
  points.forEach((p, i) => {
    const dists = points.map((q, j) => ({ j, d: i === j ? 1e9 : (p.x-q.x)**2 + (p.y-q.y)**2 + (p.z-q.z)**2 }));
    dists.sort((a, b) => a.d - b.d);
    for (let k = 0; k < 2; k++) addPair(i, dists[k].j);
  });
  const IDX = Object.fromEntries(ORB_CHIPS.map((c, i) => [c.id, i]));
  const routes = ROUTES.map(r => ({ ...r, p: r.path.map(id => IDX[id]) }))
    .filter(r => r.p.every(i => i != null));

  // background particles on two shells
  const P_COUNT = 70;
  const parts = [];
  for (let i = 0; i < P_COUNT; i++) {
    const y = 1 - 2 * Math.random();
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const phi = Math.random() * Math.PI * 2;
    const shell = Math.random() < 0.6 ? 1.22 : 0.72;
    parts.push({
      x: Math.cos(phi) * r * shell, y: y * shell, z: Math.sin(phi) * r * shell,
      s: Math.random() < 0.12 ? 1.7 : 1, accent: Math.random() < 0.1,
    });
  }

  // theme cache — never getComputedStyle inside the frame loop
  let accent, accent0, isLight, partBase, partA0, partA1, edgeMul, headBlur;
  function readTheme() {
    const cs = getComputedStyle(html);
    accent = cs.getPropertyValue('--accent').trim() || '#7fbf6f';
    let hex = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(accent) ? accent.slice(1) : '7fbf6f';
    if (hex.length === 3) hex = hex.replace(/./g, ch => ch + ch);
    const n = parseInt(hex, 16);
    accent0 = `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},0)`;
    isLight = html.dataset.theme === 'light';
    partBase = isLight ? '21,22,15' : '242,244,238';
    partA0 = isLight ? .10 : .06;
    partA1 = isLight ? .26 : .22;
    edgeMul = isLight ? 1.35 : 1;
    headBlur = isLight ? 10 : 14;
  }
  readTheme();
  window.addEventListener('pf2:theme', readTheme);

  function resize() {
    const rect = wrap.getBoundingClientRect();
    W = rect.width; H = rect.height;
    DPR = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(W * DPR);
    canvas.height = Math.round(H * DPR);
    R = W * (W < 300 ? 0.44 : 0.40);
    HUB.sx = W / 2; HUB.sy = H / 2;
  }
  resize();
  window.addEventListener('resize', resize);

  // trace line (hint slot)
  let lastRoute = null, shownId = null, traceTo = 0, restoreTo = 0;
  function showTrace(id) {
    lastRoute = id;
    if (!lbl || shownId === id) return;
    shownId = id;
    clearTimeout(traceTo);
    trace.classList.add('swap');
    traceTo = setTimeout(() => {
      lbl.textContent = dict()['route_' + id] || '';
      if (okEl) okEl.hidden = false;
      trace.classList.remove('swap');
    }, 150);
  }
  function showHint() {
    if (!lbl) return;
    clearTimeout(traceTo);
    shownId = null;
    trace.classList.remove('swap');
    lbl.textContent = dict().orb_hint || '';
    if (okEl) okEl.hidden = true;
  }
  showHint();
  window.addEventListener('pf2:lang', () => {
    if (shownId) { if (lbl) lbl.textContent = dict()['route_' + shownId] || ''; }
    else showHint();
  });

  // lighting
  function setLit(i) {
    const p = points[i];
    p.el.classList.add('lit');
    clearTimeout(p.to);
    p.to = setTimeout(() => p.el.classList.remove('lit'), 900);
  }
  function hubAck() {
    if (!hub) return;
    hub.classList.remove('ack');
    void hub.offsetWidth; // restart the one-shot ring
    hub.classList.add('ack');
  }
  if (hub) hub.addEventListener('animationend', () => hub.classList.remove('ack'));

  // drag with inertia (+ tap on touch = hover for 2.5 s)
  wrap.addEventListener('pointerdown', e => {
    dragging = true; lastX = e.clientX; lastY = e.clientY;
    downX = e.clientX; downY = e.clientY; downT = performance.now();
    downChip = e.pointerType === 'mouse' ? null : e.target.closest('.chip');
    settleEnd = 0; // a drag ends the boot settle
    try { wrap.setPointerCapture(e.pointerId); } catch (err) {}
    wrap.classList.add('dragging');
    clearTimeout(restoreTo);
    showHint();
  });
  wrap.addEventListener('pointermove', e => {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX; lastY = e.clientY;
    velY = dx * 0.00035;
    rotY += dx * 0.005;
    rotX = Math.max(-0.9, Math.min(0.9, rotX - dy * 0.003));
  });
  const endDrag = e => {
    if (!dragging) return;
    dragging = false;
    wrap.classList.remove('dragging');
    clearTimeout(restoreTo);
    restoreTo = setTimeout(() => { if (!dragging && lastRoute) showTrace(lastRoute); }, 1200);
    if (e.type === 'pointerup' && downChip &&
        Math.hypot(e.clientX - downX, e.clientY - downY) < 6 && performance.now() - downT < 250) {
      const i = points.findIndex(p => p.el === downChip);
      if (i >= 0) {
        hovered = i;
        clearTimeout(tapTo);
        tapTo = setTimeout(() => { if (hovered === i) hovered = -1; }, 2500);
      }
    }
    downChip = null;
  };
  wrap.addEventListener('pointerup', endDrag);
  wrap.addEventListener('pointercancel', endDrag);

  // boot + visibility: assemble once booted AND ≥30 % in view
  function startAssembly() {
    if (born >= 0) return;
    born = performance.now() + 300;
    settleEnd = born + 1400;
    velY = REDUCED ? 0 : 0.026;
    if (!REDUCED) nextAt = born + 1600;
    html.classList.add('orb-on');
  }
  window.addEventListener('pf2:boot', e => {
    bootAt = e.detail && e.detail.at >= 0 ? e.detail.at : performance.now();
    if (inView && ratio >= .3) startAssembly();
  });
  const io = new IntersectionObserver(es => {
    es.forEach(e => {
      inView = e.isIntersecting; ratio = e.intersectionRatio;
      if (inView && ratio >= .3 && bootAt >= 0) startAssembly();
    });
  }, { threshold: [0.02, 0.3] });
  io.observe(wrap);

  const PERSP = 3.2; // perspective strength (in R units)
  let cy = 1, sy = 0, cx = 1, sx = 0; // rotation trig, refreshed once per frame
  const easeOutCubic = t => 1 - Math.pow(1 - t, 3);

  function project(p, Rn) {
    // rotate Y then X
    let x = p.x * cy + p.z * sy;
    let z = -p.x * sy + p.z * cy;
    const y = p.y * cx - z * sx;
    z = p.y * sx + z * cx;
    const s = PERSP / (PERSP - z); // z in [-1.3, 1.3]
    return { sx: W / 2 + x * Rn * s, sy: H / 2 + y * Rn * s, z, s };
  }

  function line(A, B) {
    ctx.beginPath();
    ctx.moveTo(A.sx, A.sy);
    ctx.lineTo(B.sx, B.sy);
    ctx.stroke();
  }

  function frame() {
    if (inView && !document.hidden) {
      const now = performance.now();
      const dt = Math.min(50, now - last);
      last = now;
      const ap = REDUCED ? 1 : born < 0 ? 0 : Math.max(0, Math.min(1, (now - born) / ASSEMBLE));
      const ease = 1 - Math.pow(1 - ap, 4);
      const held = born >= 0 && now < born; // 300 ms hold before assembly

      // rotation: boot settle with spin impulse, then idle spin (paused on hover)
      if (!dragging && !held) {
        velY *= 0.965;
        if (!REDUCED && now < settleEnd) {
          spin += velY;
          rotY = -0.6 + 0.4 * (1 - easeOutCubic(Math.min(1, (now - born) / 1400))) + spin;
        } else {
          const target = hovered >= 0 ? 0 : BASE_SPEED;
          rotY += target + velY;
        }
      }

      // route progression (one pulse at a time, frozen while hovered/dragging)
      if (ROUTES_ON && !REDUCED && ap >= 1) {
        if (!active && now >= nextAt && routes.length) {
          active = { r: routes[ri++ % routes.length], hop: 0, t: 0 };
          setLit(active.r.p[0]);
        }
        if (active) {
          if (hovered < 0 && !dragging) active.t += dt / HOP_MS;
          if (active.t >= 1) {
            active.t = 0; active.hop++;
            const P = active.r.p;
            if (active.hop < P.length) setLit(P[active.hop]);
            else { hubAck(); showTrace(active.r.id); active = null; nextAt = now + IDLE_MS; }
          }
        }
      }

      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      ctx.clearRect(0, 0, W, H);
      cy = Math.cos(rotY); sy = Math.sin(rotY);
      cx = Math.cos(rotX); sx = Math.sin(rotX);

      // particles bloom from the hub
      if (ease > 0) {
        const Rp = R * (0.3 + 0.7 * ease);
        for (const p of parts) {
          const pr = project(p, Rp);
          const a = Math.max(0, (pr.z + 1.3) / 2.6);
          ctx.beginPath();
          ctx.arc(pr.sx, pr.sy, p.s * (0.5 + a * 0.9), 0, Math.PI * 2);
          if (p.accent) {
            ctx.fillStyle = accent;
            ctx.globalAlpha = (0.25 + a * 0.55) * ease;
          } else {
            ctx.fillStyle = `rgba(${partBase},${((partA0 + a * partA1) * ease).toFixed(3)})`;
            ctx.globalAlpha = 1;
          }
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }

      // chip projections
      const Rc = R * (0.08 + 0.92 * ease);
      const proj = points.map(p => project(p, Rc));

      // static graph (fades in over the last 40 % of assembly)
      const edgeIn = REDUCED ? 1 : Math.max(0, (ap - .6) / .4);
      for (const [i, j] of pairs) {
        const A = proj[i], B = proj[j];
        const lit = hovered === i || hovered === j;
        if (!lit && edgeIn <= 0) continue;
        if (lit) {
          ctx.strokeStyle = accent;
          ctx.globalAlpha = 0.9;
          ctx.lineWidth = 1.2;
        } else {
          const depth = (A.z + B.z) / 2;
          const a = REDUCED ? 0.3 : Math.max(.05, (depth + 1) / 2 * 0.28) * edgeMul * edgeIn;
          ctx.strokeStyle = `rgba(${partBase},${a.toFixed(3)})`;
          ctx.globalAlpha = 1;
          ctx.lineWidth = 0.7;
        }
        line(A, B);
      }
      ctx.globalAlpha = 1;

      // reduced motion: the routes stay as a static diagram instead of a pulse
      if (ROUTES_ON && REDUCED) {
        ctx.strokeStyle = accent;
        ctx.globalAlpha = 0.22;
        ctx.lineWidth = 1;
        for (const r of routes) {
          ctx.beginPath();
          r.p.forEach((k, h) => { const q = proj[k]; h ? ctx.lineTo(q.sx, q.sy) : ctx.moveTo(q.sx, q.sy); });
          ctx.lineTo(HUB.sx, HUB.sy);
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
      }

      // hover: every route through the chip, trace shown once per hover
      if (hovered >= 0) {
        if (hoverTraced !== hovered) {
          hoverTraced = hovered;
          const r = active && active.r.p.includes(hovered)
            ? active.r : routes.find(x => x.p.includes(hovered));
          if (r) showTrace(r.id);
        }
        ctx.strokeStyle = accent;
        ctx.globalAlpha = 0.3;
        ctx.lineWidth = 1;
        for (const r of routes) {
          if (!r.p.includes(hovered)) continue;
          ctx.beginPath();
          r.p.forEach((k, h) => { const q = proj[k]; h ? ctx.lineTo(q.sx, q.sy) : ctx.moveTo(q.sx, q.sy); });
          ctx.lineTo(HUB.sx, HUB.sy);
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
      } else {
        hoverTraced = -1;
      }

      // active pulse: traversed hops, gradient segment, glowing head
      if (active) {
        const P = active.r.p;
        const end = h => h < P.length - 1 ? proj[P[h + 1]] : HUB;
        // trail: the most recent hop is brightest, older hops fade out
        ctx.strokeStyle = accent;
        ctx.lineWidth = 1.1;
        for (let h = 0; h < active.hop; h++) {
          ctx.globalAlpha = 0.34 * Math.pow(0.5, active.hop - 1 - h);
          line(proj[P[h]], end(h));
        }
        ctx.globalAlpha = 1;
        const A = proj[P[active.hop]], B = end(active.hop);
        const t = active.t;
        const te = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        const g = ctx.createLinearGradient(A.sx, A.sy, B.sx, B.sy);
        g.addColorStop(Math.max(0, te - .35), accent0);
        g.addColorStop(te, accent);
        g.addColorStop(Math.min(1, te + .01), accent0);
        ctx.strokeStyle = g;
        ctx.lineWidth = 1.6;
        line(A, B);
        const hx = A.sx + (B.sx - A.sx) * te;
        const hy = A.sy + (B.sy - A.sy) * te;
        ctx.shadowColor = accent;
        ctx.shadowBlur = headBlur;
        ctx.fillStyle = accent;
        ctx.beginPath();
        ctx.arc(hx, hy, 2.2 + 1.2 * ((A.s + B.s) / 2), 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      // place chips (blur quantized to classes, written only on change)
      const fadeIn = Math.min(1, ap * 1.6);
      const grow = 0.6 + 0.4 * ease;
      for (let i = 0; i < points.length; i++) {
        const pr = proj[i];
        const pt = points[i];
        const el = pt.el;
        const depthN = (pr.z + 1) / 2; // 0 back, 1 front
        const scale = (0.62 + pr.s * 0.30) * grow;
        el.style.transform = `translate(${pr.sx}px, ${pr.sy}px) translate(-50%,-50%) scale(${scale.toFixed(3)})`;
        el.style.opacity = ((0.38 + depthN * 0.62) * fadeIn).toFixed(3);
        const zi = String(Math.round(40 + pr.z * 30) + (hovered === i ? 60 : 0));
        if (zi !== pt.zi) { el.style.zIndex = zi; pt.zi = zi; }
        const lvl = depthN < .35 ? 'far' : depthN < .6 ? 'mid' : '';
        if (lvl !== pt.lvl) {
          el.classList.remove('far', 'mid');
          if (lvl) el.classList.add(lvl);
          pt.lvl = lvl;
        }
      }
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

/* -------------------- hero: fit the italic line to its column -------------------- */
function fitLines() {
  document.querySelectorAll('[data-fit]').forEach(el => {
    const parent = el.parentElement;
    if (!parent) return;
    const avail = parent.clientWidth;
    if (!avail) return;
    const ratio = parseFloat(getComputedStyle(el).getPropertyValue('--fit-max')) || 1;
    const max = ratio * parseFloat(getComputedStyle(parent).fontSize);
    el.style.fontSize = '100px';
    const natural = el.getBoundingClientRect().width;
    if (!natural) { el.style.fontSize = ''; return; }
    const size = Math.min(max, 100 * avail / natural);
    el.style.fontSize = size.toFixed(2) + 'px';
    const w = el.getBoundingClientRect().width;
    if (w > avail) el.style.fontSize = (size * avail / w - 0.1).toFixed(2) + 'px';
  });
}

/* -------------------- terminal -------------------- */
function initTerm() {
  const body = document.getElementById('term-body');
  if (!body) return;
  let gen = 0;
  let started = false;
  const sleep = ms => new Promise(r => setTimeout(r, ms));

  async function run() {
    const my = ++gen;
    const alive = () => my === gen;
    const script = LANG === 'pt' ? TERM_SCRIPT : TERM_SCRIPT_EN;
    body.innerHTML = '';
    const caret = document.createElement('span');
    caret.className = 'caret';

    for (const step of script) {
      if (!alive()) return;
      const ln = document.createElement('span');
      ln.className = 'ln';
      ln.innerHTML = '<span class="prompt">$ </span>';
      body.appendChild(ln);
      ln.appendChild(caret);

      if (REDUCED) {
        ln.insertBefore(document.createTextNode(step.cmd), caret);
      } else {
        for (const ch of step.cmd) {
          if (!alive()) return;
          ln.insertBefore(document.createTextNode(ch), caret);
          await sleep(34 + Math.random() * 42);
        }
        await sleep(300);
        if (!alive()) return;
      }
      for (const o of step.out) {
        const lo = document.createElement('span');
        lo.className = 'ln out';
        lo.textContent = typeof o === 'function' ? o() : o;
        body.appendChild(lo);
      }
      body.appendChild(caret);
      if (!REDUCED) { await sleep(650); if (!alive()) return; }
    }
    // idle prompt
    const idle = document.createElement('span');
    idle.className = 'ln';
    idle.innerHTML = '<span class="prompt">$ </span>';
    body.appendChild(idle);
    idle.appendChild(caret);
  }

  const io = new IntersectionObserver(es => {
    es.forEach(e => {
      if (e.isIntersecting && !started) { started = true; run(); }
    });
  }, { threshold: 0.6 });
  io.observe(body);

  // language switch: `clear`, then re-run — the session continues, it does not reset
  window.addEventListener('pf2:lang', async () => {
    if (!started) return;
    const my = ++gen;
    if (REDUCED) { run(); return; }
    const caret = document.createElement('span');
    caret.className = 'caret';
    const ln = document.createElement('span');
    ln.className = 'ln';
    ln.innerHTML = '<span class="prompt">$ </span>';
    body.appendChild(ln);
    ln.appendChild(caret);
    for (const ch of 'clear') {
      if (my !== gen) return;
      ln.insertBefore(document.createTextNode(ch), caret);
      await sleep(42);
    }
    await sleep(250);
    if (my !== gen) return;
    run();
  });
}

/* -------------------- architecture flows: run once on entry -------------------- */
function initFlows() {
  const flows = document.querySelectorAll('.flow');
  if (!flows.length || REDUCED) return;
  flows.forEach(f => f.classList.add('armed'));
  const timers = new Map();
  const fire = f => {
    if (!f.classList.contains('armed')) return;
    f.classList.remove('armed');
    f.classList.add('run');
    io.unobserve(f);
  };
  const io = new IntersectionObserver(es => es.forEach(e => {
    const f = e.target;
    if (e.intersectionRatio >= .5) fire(f);
    else if (e.isIntersecting && !timers.has(f)) timers.set(f, setTimeout(() => fire(f), 2500));
    else if (!e.isIntersecting && timers.has(f)) { clearTimeout(timers.get(f)); timers.delete(f); }
  }), { threshold: [.15, .5] });
  flows.forEach(f => io.observe(f));
}

/* -------------------- render helpers -------------------- */
function renderStack() {
  const map = { backend: 'stack-backend', front: 'stack-front', lang: 'stack-lang', tools: 'stack-tools' };
  for (const [key, listId] of Object.entries(map)) {
    const ul = document.getElementById(listId);
    if (!ul) continue;
    ul.innerHTML = STACK[key].map(it =>
      `<li><span class="ico">${ICON[it.id] || ''}</span><span>${it.name}</span></li>`
    ).join('');
  }
}

function renderRoles() {
  const wrap = document.getElementById('roles');
  if (!wrap) return;
  wrap.innerHTML = ROLES.map(r => {
    const when = LANG === 'pt' ? r.when : r.whenEn;
    const m = when.match(/\d{4}/);
    const year = m ? m[0] : '';
    const rest = when.replace(/\s?\d{4}/, '').replace(/(atual|now)/, '<i>$1</i>');
    return `
    <article class="role">
      <div class="yr"><span class="y">${year}</span><small class="mono">${rest}</small><small class="mono">${r.type}</small></div>
      <div class="body">
        <h3>${r.at}<span class="pos">${r.role}</span></h3>
        <p>${LANG === 'pt' ? r.desc : r.descEn}</p>
      </div>
      <div class="stack-line mono">${r.stack.join(', ')}</div>
    </article>`;
  }).join('');
}

function renderTicker() {
  const track = document.getElementById('ticker-track');
  if (!track) return;
  const seq = (TICKER[LANG] || TICKER.pt).map(n => `<b>${n}</b><span class="sep">/</span>`).join('');
  track.innerHTML = `<div class="seq">${seq}</div><div class="seq" aria-hidden="true">${seq}</div>`;
}

/* -------------------- i18n + theme -------------------- */
function syncToggleLabels() {
  const d = I18N[LANG];
  const themeLabel = document.getElementById('theme-label');
  const themeBtn = document.getElementById('theme-toggle');
  const langLabel = document.getElementById('lang-label');
  const langBtn = document.getElementById('lang-toggle');
  // the toggle names the state you get, not the state you are in
  if (themeLabel) themeLabel.textContent = THEME === 'dark' ? d.theme_light : d.theme_dark;
  if (themeBtn) themeBtn.setAttribute('aria-label', THEME === 'dark' ? d.theme_light_aria : d.theme_dark_aria);
  if (langLabel) langLabel.textContent = LANG === 'pt' ? 'pt → en' : 'en → pt';
  if (langBtn) langBtn.setAttribute('aria-label', d.lang_aria);
}

function applyLang() {
  const dict = I18N[LANG];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const v = dict[el.dataset.i18n];
    if (v != null) el.innerHTML = v;
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => {
    const v = dict[el.dataset.i18nAria];
    if (v != null) el.setAttribute('aria-label', v);
  });
  document.documentElement.setAttribute('lang', LANG === 'pt' ? 'pt-BR' : 'en');
  const u = document.getElementById('uptime');
  if (u) u.textContent = fmtUptime(LANG);
  syncToggleLabels();
  renderRoles();
  renderTicker();
  tickClock();
  window.dispatchEvent(new Event('pf2:lang'));
}

function initToggles() {
  const themeBtn = document.getElementById('theme-toggle');
  const html = document.documentElement;
  // the inline head script already picked the theme (localStorage → prefers-color-scheme)
  THEME = html.dataset.theme === 'light' ? 'light' : 'dark';
  applyTheme();

  // one cross-fade answers the click, instead of a half-transitioned body
  const swap = fn => {
    if (REDUCED || !document.startViewTransition) { fn(); return; }
    try { document.startViewTransition(fn); } catch (e) { fn(); }
  };

  function applyTheme() {
    html.setAttribute('data-theme', THEME);
    const meta = document.getElementById('theme-color');
    if (meta) meta.setAttribute('content', THEME === 'dark' ? '#0a0d0b' : '#f2efe6');
    syncToggleLabels();
    window.dispatchEvent(new Event('pf2:theme'));
  }

  themeBtn?.addEventListener('click', () => {
    swap(() => {
      THEME = THEME === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('pf2.theme', THEME); } catch (e) {}
      applyTheme();
    });
  });

  document.getElementById('lang-toggle')?.addEventListener('click', () => {
    swap(() => {
      LANG = LANG === 'pt' ? 'en' : 'pt';
      try { localStorage.setItem('pf2.lang', LANG); } catch (e) {}
      applyLang();
    });
  });
}

/* -------------------- counters -------------------- */
function countTo(el, target, dur) {
  const from = parseInt(el.textContent, 10) || 0;
  if (REDUCED || from === target) { el.textContent = String(target); return; }
  const t0 = performance.now();
  (function step(t) {
    const p = Math.min(1, (t - t0) / dur);
    el.textContent = String(Math.round(from + (target - from) * (1 - Math.pow(1 - p, 3))));
    if (p < 1) requestAnimationFrame(step);
  })(t0);
}

function initCounters() {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    io.unobserve(el);
    el.dataset.seen = '1';
    countTo(el, parseInt(el.dataset.target, 10) || 0, 1500);
  }), { threshold: 0.4 });
  document.querySelectorAll('.counter').forEach(el => io.observe(el));
}

/* -------------------- github: real numbers, cached, or nothing -------------------- */
async function initGithub() {
  const repoEl = document.getElementById('gh-repos');
  const langEl = document.getElementById('gh-langs');
  const ul = document.getElementById('repofield');
  const cap = document.getElementById('repofield-cap');
  let own = null;

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function retarget(el, target) {
    if (!el || !(target >= 0)) return;
    el.dataset.target = String(target);
    if (el.dataset.seen) countTo(el, target, 600);
  }

  const legend = () => { if (cap) { cap.classList.remove('hot'); cap.innerHTML = I18N[LANG].gh_strip_cap; } };

  // one square per public repo, coloured by last push — real data or hidden
  function paintStrip() {
    if (!ul || !own || !own.length) return;
    const now = Date.now();
    ul.innerHTML = own.map(r => {
      const d = Math.max(0, Math.round((now - new Date(r.pushed_at)) / 864e5));
      const lvl = d < 30 ? 'l3' : d < 90 ? 'l2' : d < 365 ? 'l1' : '';
      const when = LANG === 'pt' ? `último push há ${d} dias` : `last push ${d} days ago`;
      return `<li><a class="${lvl}" href="${esc(r.html_url)}" target="_blank" rel="noopener" data-name="${esc(r.name)}" data-when="${when}" aria-label="${esc(r.name)}, ${when}"></a></li>`;
    }).join('');
    ul.hidden = false;
    if (cap) cap.hidden = false;
    legend();
  }

  // hovering a cell turns the caption into that repo's readout (no floating tooltip
  // to overflow the viewport; the name is in aria-label for touch and screen readers)
  if (ul) {
    const show = e => {
      const a = e.target.closest('a[data-name]');
      if (!a || !cap) return;
      cap.classList.add('hot');
      cap.innerHTML = `<b>${a.dataset.name}</b> — ${a.dataset.when}`;
    };
    ul.addEventListener('pointerover', show);
    ul.addEventListener('focusin', show);
    ul.addEventListener('pointerleave', legend);
    ul.addEventListener('focusout', legend);
  }

  function render(user, repos) {
    retarget(repoEl, user.public_repos);
    const langs = new Set(repos.map(r => r.language).filter(Boolean));
    if (langs.size) retarget(langEl, langs.size);
    document.querySelectorAll('.gh-cell .src[data-live]').forEach(el => {
      el.dataset.i18n = 'gh_live';           // survives a language toggle
      el.innerHTML = I18N[LANG].gh_live;
      el.classList.add('live');
      el.closest('.gh-cell')?.classList.add('live');
    });
    own = repos.filter(r => !r.fork).sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at));
    paintStrip();
  }

  window.addEventListener('pf2:lang', paintStrip);

  // cache for 6 h so a shared link never falls back on a rate-limited day
  try {
    const c = JSON.parse(localStorage.getItem('pf2.gh') || 'null');
    if (c && Date.now() - c.t < 216e5 && c.user && c.repos) { render(c.user, c.repos); return; }
  } catch (e) {}

  try {
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), 4500);
    const [uRes, rRes] = await Promise.all([
      fetch('https://api.github.com/users/angelosachet', { signal: ctl.signal }),
      fetch('https://api.github.com/users/angelosachet/repos?per_page=100', { signal: ctl.signal }),
    ]);
    clearTimeout(t);
    if (!uRes.ok || !rRes.ok) throw new Error('rate');
    const user = await uRes.json();
    const repos = await rRes.json();
    if (!Array.isArray(repos)) throw new Error('shape');
    const slim = {
      t: Date.now(),
      user: { public_repos: user.public_repos },
      repos: repos.map(r => ({ name: r.name, html_url: r.html_url, pushed_at: r.pushed_at, fork: r.fork, language: r.language })),
    };
    try { localStorage.setItem('pf2.gh', JSON.stringify(slim)); } catch (e) {}
    render(slim.user, slim.repos);
  } catch (e) { /* static fallbacks stay, strip stays hidden */ }
}

/* -------------------- rail -------------------- */
function initRail() {
  const links = document.querySelectorAll('.rail a[data-sect]');
  if (!links.length) return;
  const sects = [...links].map(a => document.getElementById(a.dataset.sect)).filter(Boolean);
  const io = new IntersectionObserver(es => {
    es.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(a => a.classList.toggle('active', a.dataset.sect === e.target.id));
    });
  }, { rootMargin: '-40% 0px -50% 0px' });
  sects.forEach(s => io.observe(s));
}

/* -------------------- clock + copy -------------------- */
function tickClock() {
  const el = document.getElementById('clock-time');
  if (!el) return;
  try {
    el.textContent = new Intl.DateTimeFormat(LANG === 'pt' ? 'pt-BR' : 'en-US', {
      hour: '2-digit', minute: '2-digit', timeZone: 'America/Sao_Paulo', hour12: false,
    }).format(new Date());
  } catch (e) { el.textContent = new Date().toTimeString().slice(0, 5); }
}

function initCopy() {
  const btn = document.getElementById('copy-email');
  if (!btn) return;
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('sachetangelo@gmail.com');
      btn.classList.add('ok');
      btn.textContent = I18N[LANG].cta_copied;
      setTimeout(() => {
        btn.classList.remove('ok');
        btn.textContent = I18N[LANG].cta_copy;
      }, 1800);
    } catch (e) {}
  });
}

/* -------------------- boot: the one orchestrated moment -------------------- */
function boot() {
  const go = () => {
    fitLines();
    requestAnimationFrame(() => {
      const at = performance.now();
      const html = document.documentElement;
      html.classList.add('booted');
      if (REDUCED) html.classList.add('orb-on');
      window.dispatchEvent(new CustomEvent('pf2:boot', { detail: { at } }));
    });
  };
  if (REDUCED) { go(); return; }
  Promise.race([
    document.fonts ? document.fonts.ready : Promise.resolve(),
    new Promise(r => setTimeout(r, 700)),
  ]).then(go, go);
}

/* -------------------- start -------------------- */
document.addEventListener('DOMContentLoaded', () => {
  renderStack();
  initToggles();
  window.addEventListener('pf2:lang', fitLines);
  let fitRaf;
  window.addEventListener('resize', () => {
    cancelAnimationFrame(fitRaf);
    fitRaf = requestAnimationFrame(fitLines);
  });
  applyLang();
  initOrb();
  initTerm();
  initFlows();
  initCounters();
  initGithub();
  initRail();
  initCopy();
  tickClock();
  setInterval(tickClock, 30000);
  boot();
});
})();

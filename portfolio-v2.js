/* ============================================================
   Portfolio v2 — Angelo Sachet
   Orb 3D · terminal · i18n · theme · GitHub live stats
   ============================================================ */
(() => {
'use strict';
const ICON = window.PF_ICONS || {};
const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* -------------------- data -------------------- */
const ORB_CHIPS = [
  { id: 'node',     name: 'Node.js',     size: 'lg' },
  { id: 'react',    name: 'React',       size: 'lg' },
  { id: 'docker',   name: 'Docker',      size: 'lg' },
  { id: 'postgres', name: 'PostgreSQL',  size: 'lg' },
  { id: 'openai',   name: 'OpenAI API',  size: 'lg' },
  { id: 'whatsapp', name: 'WhatsApp API',size: 'lg' },
  { id: 'supabase', name: 'Supabase',    size: 'lg' },
  { id: 'git',      name: 'Git',         size: 'lg' },
  { id: 'express',  name: 'Express.js',  size: 'sm' },
  { id: 'js',       name: 'JavaScript',  size: 'sm' },
  { id: 'nginx',    name: 'Nginx',       size: 'sm' },
  { id: 'redis',    name: 'Redis',       size: 'sm' },
  { id: 'vue',      name: 'Vue.js',      size: 'sm' },
  { id: 'php',      name: 'PHP',         size: 'sm' },
  { id: 'github',   name: 'GitHub',      size: 'sm' },
  { id: 'kotlin',   name: 'Kotlin',      size: 'sm' },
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
    when: 'nov 2021 — ago 2025', whenEn: 'nov 2021 — aug 2025', type: 'PJ · Autônomo',
    role: 'Full Stack Developer', at: 'Colapp Networks',
    desc: 'Carteira digital com cashback integrada a APIs bancárias (Bradesco) e Open Banking. Front e back em produção desde o primeiro dia — com as normas de segurança que dinheiro exige.',
    descEn: 'Digital wallet with cashback wired into bank APIs (Bradesco) and Open Banking. Front & back in production from day one — with the security compliance money demands.',
    stack: ['Node.js', 'PHP', 'React', 'AngularJS', 'PostgreSQL', 'Open Banking'],
  },
];

const TERM_SCRIPT = [
  { cmd: 'whoami', out: ['angelo sachet — fullstack · backend-first'] },
  { cmd: 'uptime', out: ['4+ anos em produção · zero medo de deploy'] },
  { cmd: 'cat stack.txt', out: ['node · express · postgres · docker · react'] },
  { cmd: 'curl -s api.angelo.dev/status', out: ['{ "status": "ok", "open_to_work": true }'] },
];
const TERM_SCRIPT_EN = [
  { cmd: 'whoami', out: ['angelo sachet — fullstack · backend-first'] },
  { cmd: 'uptime', out: ['4+ years in production · zero deploy fear'] },
  { cmd: 'cat stack.txt', out: ['node · express · postgres · docker · react'] },
  { cmd: 'curl -s api.angelo.dev/status', out: ['{ "status": "ok", "open_to_work": true }'] },
];

/* -------------------- i18n -------------------- */
const I18N = {
  pt: {
    nav_about: 'sobre', nav_stack: 'stack', nav_work: 'trabalho', nav_contact: 'contato',
    status_chip: 'aberto a propostas',
    hero_l1: 'Sistemas que', hero_l2: 'não caem,', hero_l3: 'APIs que escalam.',
    hero_sub: 'Backend, fullstack e infra. Construo plataformas SaaS reais — do esquema do banco ao deploy em produção, passando por IA, WhatsApp Business e Open Banking.',
    ro1k: 'uptime', ro1v: '4+ anos em produção',
    ro2k: 'base', ro2v: 'Brasil · UTC−3 · remoto',
    ro3k: 'status', ro3v: '<span class="ok">●</span> disponível',
    cta_work: 'Ver trabalho',
    about_h2: 'Backend é onde a<br/><em>verdade</em> mora.',
    about_aside: '// quatro anos em produção<br/>// fintech · mobilidade · saas · ia<br/>// full cycle quando precisa',
    about_lead: 'Eu construo o que sustenta o produto: <em>arquitetura, dados, integrações, observabilidade.</em> Quando o front pede, fecho o ciclo. Quando o servidor pede, abro o terminal.',
    fact_focus: 'Backend & Infra · <b>Node, Express, PostgreSQL, Docker</b>',
    fact_also: 'React, Vue, AngularJS, Ionic — fullstack quando o time precisa',
    fact_domains: '<b>Fintech</b>, mobilidade, SaaS, IA aplicada, automação',
    fact_mode: 'CLT · PJ · Freelance — remoto preferido',
    k_focus: 'foco', k_also: 'também', k_domains: 'domínios', k_mode: 'modo',
    stack_h2: 'Ferramentas que uso<br/><em>de verdade.</em>',
    stack_aside: '// lista curada: só o que está em produção<br/>// em algum projeto meu agora',
    cat_backend: 'Backend & Infra', cat_front: 'Fullstack', cat_lang: 'Linguagens', cat_tools: 'Ferramentas',
    note_backend: 'em produção na <b>Fastalk</b> e <b>Pro Racing</b>',
    note_front: 'UIs de SaaS, carteira digital e apps híbridos',
    note_lang: 'JS/TS no dia a dia · PHP em legado vivo',
    note_tools: 'CI/CD com GitHub Actions · deploy em VPS',
    exp_h2: 'Onde estive<br/><em>construindo coisas.</em>',
    exp_aside: '// 4 empresas · dezenas de releases<br/>// zero deploy na sexta sem rollback',
    feat_tag: 'case 01 · saas em produção',
    feat_title: 'Fastalk — WhatsApp como canal <em>profissional</em>, com IA.',
    feat_p: 'SaaS multi-tenant que transforma o WhatsApp em canal completo de vendas e suporte: filas, distribuição automática, campanhas, relatórios — e um motor de IA chamado <b>EVA</b> que faz triagem inteligente de leads via OpenAI.',
    flow1n: 'WhatsApp', flow1d: 'entrada',
    flow2n: 'EVA · IA', flow2d: 'triagem gpt',
    flow3n: 'Filas', flow3d: 'distribuição',
    flow4n: 'Time', flow4d: 'atendimento',
    fb1: '<b>Multi-tenancy</b> — isolamento por cliente, billing e operação 24/7 em produção.',
    fb2: '<b>Motor EVA</b> — GPT triando leads, classificando intenção e roteando filas.',
    fb3: '<b>Integrações</b> — WhatsApp Business API, n8n, webhooks, OpenAI.',
    fb4: '<b>CI/CD</b> — GitHub Actions + Docker + VPS, deploys idempotentes.',
    feat_role: 'papel · arquitetura, backend, infra, full cycle',
    feat2_tag: 'case 02 · erp sob medida',
    feat2_title: 'Fastalk CRM — de CRM genérico a <em>ERP brasileiro</em> sob medida.',
    feat2_p: 'Um Perfex CRM (PHP/CodeIgniter + MySQL) transformado em ERP completo — do orçamento à entrega, passando por compras, produção, estoque e fiscal — sem o custo e a rigidez de um ERP de mercado.',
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
    feat2_role: 'papel · arquitetura, backend, fiscal, full cycle',
    cs_k1: 'controllers', cs_k2: 'models', cs_k3: 'migrations', cs_k4: 'commits',
    gh_h2: 'Em código, medido<br/>em <em>commits.</em>',
    gh_aside: '// números do perfil público<br/>// github.com/angelosachet',
    gh_k1: 'repositórios', gh_k2: 'linguagens', gh_k3: 'anos em produção', gh_k4: 'stack principal',
    gh_static: 'estático', gh_live: '● live · api.github.com',
    cta_label: '05 / contato',
    cta_h2: 'Vamos <em>construir</em> algo?',
    cta_copy: 'copiar', cta_copied: 'copiado ✓',
    cta_email_btn: 'Mandar email', cta_repos: 'Repositórios',
    clock: 'horário local · <b id="clock-time">--:--</b> BRT — costumo responder em <24h',
    footer_made: 'projetado e construído à mão — HTML, CSS, JS',
  },
  en: {
    nav_about: 'about', nav_stack: 'stack', nav_work: 'work', nav_contact: 'contact',
    status_chip: 'open to work',
    hero_l1: 'Systems that', hero_l2: "don't fall,", hero_l3: 'APIs that scale.',
    hero_sub: 'Backend, fullstack and infra. I build real SaaS platforms — from DB schema to production deploys, through AI, WhatsApp Business and Open Banking.',
    ro1k: 'uptime', ro1v: '4+ years in production',
    ro2k: 'base', ro2v: 'Brazil · UTC−3 · remote',
    ro3k: 'status', ro3v: '<span class="ok">●</span> available',
    cta_work: 'See work',
    about_h2: 'Backend is where<br/>the <em>truth</em> lives.',
    about_aside: '// four years in production<br/>// fintech · mobility · saas · ai<br/>// full cycle when needed',
    about_lead: 'I build what holds the product up: <em>architecture, data, integrations, observability.</em> When the front asks, I close the loop. When the server asks, I open the terminal.',
    fact_focus: 'Backend & Infra · <b>Node, Express, PostgreSQL, Docker</b>',
    fact_also: 'React, Vue, AngularJS, Ionic — fullstack when the team needs',
    fact_domains: '<b>Fintech</b>, mobility, SaaS, applied AI, automation',
    fact_mode: 'Full-time · Contract · Freelance — remote preferred',
    k_focus: 'focus', k_also: 'also', k_domains: 'domains', k_mode: 'mode',
    stack_h2: 'Tools I use<br/><em>for real.</em>',
    stack_aside: '// curated list: only what is in production<br/>// on one of my projects right now',
    cat_backend: 'Backend & Infra', cat_front: 'Fullstack', cat_lang: 'Languages', cat_tools: 'Tools',
    note_backend: 'in production at <b>Fastalk</b> and <b>Pro Racing</b>',
    note_front: 'SaaS UIs, digital wallet and hybrid apps',
    note_lang: 'JS/TS daily · PHP on living legacy',
    note_tools: 'CI/CD with GitHub Actions · VPS deploys',
    exp_h2: 'Where I have been<br/><em>building things.</em>',
    exp_aside: '// 4 companies · dozens of releases<br/>// zero Friday deploys without rollback',
    feat_tag: 'case 01 · saas in production',
    feat_title: 'Fastalk — WhatsApp as a <em>professional</em> channel, with AI.',
    feat_p: 'Multi-tenant SaaS that turns WhatsApp into a full sales & support channel: queues, auto-distribution, campaigns, reports — and an AI engine called <b>EVA</b> that triages leads via OpenAI.',
    flow1n: 'WhatsApp', flow1d: 'inbound',
    flow2n: 'EVA · AI', flow2d: 'gpt triage',
    flow3n: 'Queues', flow3d: 'distribution',
    flow4n: 'Team', flow4d: 'support',
    fb1: '<b>Multi-tenancy</b> — per-client isolation, billing and 24/7 production operation.',
    fb2: '<b>EVA engine</b> — GPT triaging leads, classifying intent, routing queues.',
    fb3: '<b>Integrations</b> — WhatsApp Business API, n8n, webhooks, OpenAI.',
    fb4: '<b>CI/CD</b> — GitHub Actions + Docker + VPS, idempotent deploys.',
    feat_role: 'role · architecture, backend, infra, full cycle',
    feat2_tag: 'case 02 · custom erp',
    feat2_title: 'Fastalk CRM — from generic CRM to a <em>tailor-made Brazilian ERP</em>.',
    feat2_p: 'A Perfex CRM (PHP/CodeIgniter + MySQL) turned into a full ERP — quote to delivery, through purchasing, production, inventory and Brazilian tax — without the cost and rigidity of an off-the-shelf ERP.',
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
    feat2_role: 'role · architecture, backend, tax, full cycle',
    cs_k1: 'controllers', cs_k2: 'models', cs_k3: 'migrations', cs_k4: 'commits',
    gh_h2: 'In code, measured<br/>in <em>commits.</em>',
    gh_aside: '// public profile numbers<br/>// github.com/angelosachet',
    gh_k1: 'repositories', gh_k2: 'languages', gh_k3: 'years in production', gh_k4: 'core stack',
    gh_static: 'static', gh_live: '● live · api.github.com',
    cta_label: '05 / contact',
    cta_h2: "Let's <em>build</em> something?",
    cta_copy: 'copy', cta_copied: 'copied ✓',
    cta_email_btn: 'Send email', cta_repos: 'Repositories',
    clock: 'local time · <b id="clock-time">--:--</b> BRT — I usually reply within 24h',
    footer_made: 'designed & built by hand — HTML, CSS, JS',
  },
};
let LANG = 'pt';
try { LANG = localStorage.getItem('pf2.lang') || 'pt'; } catch (e) {}

/* -------------------- orb (3D sphere) -------------------- */
function initOrb() {
  const wrap = document.getElementById('orb-wrap');
  const canvas = document.getElementById('orb-canvas');
  const chipLayer = document.getElementById('orb-chips');
  const hub = document.getElementById('orb-hub');
  if (!wrap || !canvas || !chipLayer) return;
  const ctx = canvas.getContext('2d');

  // build chips on a fibonacci sphere
  const N = ORB_CHIPS.length;
  const GA = Math.PI * (3 - Math.sqrt(5));
  const points = ORB_CHIPS.map((c, i) => {
    const y = 1 - 2 * (i + 0.5) / N;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const phi = i * GA;
    const el = document.createElement('div');
    el.className = 'chip' + (c.size === 'sm' ? ' sm' : '');
    el.innerHTML = `<span class="tag mono">${c.name}</span>${ICON[c.id] || ''}`;
    el.addEventListener('mouseenter', () => { hovered = i; });
    el.addEventListener('mouseleave', () => { if (hovered === i) hovered = -1; });
    chipLayer.appendChild(el);
    return { x: Math.cos(phi) * r, y, z: Math.sin(phi) * r, el };
  });

  // neighbor connections (2 nearest per chip, deduped)
  const pairs = [];
  const seen = new Set();
  points.forEach((p, i) => {
    const dists = points.map((q, j) => ({ j, d: i === j ? 1e9 : (p.x-q.x)**2 + (p.y-q.y)**2 + (p.z-q.z)**2 }));
    dists.sort((a, b) => a.d - b.d);
    for (let k = 0; k < 2; k++) {
      const j = dists[k].j;
      const key = i < j ? `${i}-${j}` : `${j}-${i}`;
      if (!seen.has(key)) { seen.add(key); pairs.push([i, j]); }
    }
  });

  // background particles on two shells
  const P_COUNT = 110;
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

  // state
  let W = 0, H = 0, DPR = 1, R = 0;
  let rotY = -0.6, rotX = -0.22;
  let velY = 0;
  const BASE_SPEED = REDUCED ? 0 : 0.0022;
  let hovered = -1;
  let dragging = false, lastX = 0, lastY = 0;
  let inView = true;

  function resize() {
    const rect = wrap.getBoundingClientRect();
    W = rect.width; H = rect.height;
    DPR = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(W * DPR);
    canvas.height = Math.round(H * DPR);
    R = W * 0.40;
  }
  resize();
  window.addEventListener('resize', resize);

  // drag with inertia
  wrap.addEventListener('pointerdown', e => {
    dragging = true; lastX = e.clientX; lastY = e.clientY;
    wrap.setPointerCapture(e.pointerId);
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
  const endDrag = () => { dragging = false; };
  wrap.addEventListener('pointerup', endDrag);
  wrap.addEventListener('pointercancel', endDrag);

  // pause when offscreen
  const io = new IntersectionObserver(es => { es.forEach(e => { inView = e.isIntersecting; }); }, { threshold: 0.02 });
  io.observe(wrap);

  const PERSP = 3.2; // perspective strength (in R units)

  function project(p) {
    // rotate Y then X
    const cy = Math.cos(rotY), sy = Math.sin(rotY);
    const cx = Math.cos(rotX), sx = Math.sin(rotX);
    let x = p.x * cy + p.z * sy;
    let z = -p.x * sy + p.z * cy;
    let y = p.y * cx - z * sx;
    z = p.y * sx + z * cx;
    const s = PERSP / (PERSP - z); // z in [-1.3, 1.3]
    return { sx: W / 2 + x * R * s, sy: H / 2 + y * R * s, z, s };
  }

  function frame() {
    if (inView && !document.hidden) {
      if (!dragging) {
        velY *= 0.965;
        const target = hovered >= 0 ? 0 : BASE_SPEED;
        rotY += target + velY;
      }

      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      ctx.clearRect(0, 0, W, H);

      const style = getComputedStyle(document.documentElement);
      const accent = style.getPropertyValue('--accent').trim() || '#7fbf6f';
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      const lineBase = isLight ? '0,0,0' : '255,255,255';

      // particles
      for (const p of parts) {
        const pr = project(p);
        const a = Math.max(0, (pr.z + 1.3) / 2.6);
        ctx.beginPath();
        ctx.arc(pr.sx, pr.sy, p.s * (0.5 + a * 0.9), 0, Math.PI * 2);
        ctx.fillStyle = p.accent
          ? accent + ''
          : `rgba(${lineBase},${(0.06 + a * 0.22).toFixed(3)})`;
        if (p.accent) ctx.globalAlpha = 0.25 + a * 0.55; else ctx.globalAlpha = 1;
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      // chip projections
      const proj = points.map(project);

      // connection lines
      for (const [i, j] of pairs) {
        const A = proj[i], B = proj[j];
        const depth = (A.z + B.z) / 2;
        const a = Math.max(0.05, (depth + 1) / 2 * 0.32);
        const lit = hovered === i || hovered === j;
        ctx.beginPath();
        ctx.moveTo(A.sx, A.sy);
        ctx.lineTo(B.sx, B.sy);
        if (lit) {
          ctx.strokeStyle = accent;
          ctx.globalAlpha = 0.9;
          ctx.lineWidth = 1.2;
        } else {
          ctx.strokeStyle = `rgba(${lineBase},${a.toFixed(3)})`;
          ctx.globalAlpha = 1;
          ctx.lineWidth = 0.7;
        }
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      // hub z-order: chips in front half overlap hub
      if (hub) hub.style.zIndex = 50;

      // place chips
      for (let i = 0; i < points.length; i++) {
        const pr = proj[i];
        const el = points[i].el;
        const depthN = (pr.z + 1) / 2; // 0 back, 1 front
        const scale = 0.62 + pr.s * 0.30;
        el.style.transform = `translate(${pr.sx}px, ${pr.sy}px) translate(-50%,-50%) scale(${scale.toFixed(3)})`;
        el.style.zIndex = String(Math.round(40 + pr.z * 30) + (hovered === i ? 60 : 0));
        el.style.opacity = (0.38 + depthN * 0.62).toFixed(3);
        const blur = (1 - depthN) * 1.7;
        el.style.filter = blur > 0.15 && hovered !== i ? `blur(${blur.toFixed(2)}px)` : '';
      }
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

/* -------------------- terminal -------------------- */
function initTerm() {
  const body = document.getElementById('term-body');
  if (!body) return;
  let stop = false;
  let started = false;

  async function run() {
    const script = LANG === 'pt' ? TERM_SCRIPT : TERM_SCRIPT_EN;
    body.innerHTML = '';
    const caret = document.createElement('span');
    caret.className = 'caret';

    for (const step of script) {
      if (stop) return;
      const ln = document.createElement('span');
      ln.className = 'ln';
      ln.innerHTML = `<span class="prompt">$ </span>`;
      body.appendChild(ln);
      ln.appendChild(caret);

      if (REDUCED) {
        ln.insertBefore(document.createTextNode(step.cmd), caret);
      } else {
        for (const ch of step.cmd) {
          if (stop) return;
          ln.insertBefore(document.createTextNode(ch), caret);
          await sleep(34 + Math.random() * 42);
        }
        await sleep(300);
      }
      for (const o of step.out) {
        const lo = document.createElement('span');
        lo.className = 'ln out';
        lo.textContent = o;
        body.appendChild(lo);
      }
      body.appendChild(caret);
      if (!REDUCED) await sleep(650);
    }
    // idle prompt
    const idle = document.createElement('span');
    idle.className = 'ln';
    idle.innerHTML = `<span class="prompt">$ </span>`;
    body.appendChild(idle);
    idle.appendChild(caret);
  }

  const sleep = ms => new Promise(r => setTimeout(r, ms));

  const io = new IntersectionObserver(es => {
    es.forEach(e => {
      if (e.isIntersecting && !started) { started = true; run(); }
    });
  }, { threshold: 0.35 });
  io.observe(body);

  // re-run typing when language flips (if already started)
  window.addEventListener('pf2:lang', () => {
    if (!started) return;
    stop = true;
    setTimeout(() => { stop = false; run(); }, 60);
  });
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
  wrap.innerHTML = ROLES.map(r => `
    <div class="role">
      <div class="node-dot"></div>
      <div class="when mono">
        <span class="dur">${LANG === 'pt' ? r.when : r.whenEn}</span>
        <span class="type">${r.type}</span>
      </div>
      <div class="body">
        <h3>${r.role} <span class="at">— ${r.at}</span></h3>
        <p>${LANG === 'pt' ? r.desc : r.descEn}</p>
      </div>
      <div class="pills-col">${r.stack.map(s => `<span>${s}</span>`).join('')}</div>
    </div>
  `).join('');
}

function renderTicker() {
  const track = document.getElementById('ticker-track');
  if (!track) return;
  const names = [...STACK.backend, ...STACK.front, ...STACK.lang, ...STACK.tools].map(x => x.name);
  const seq = names.map(n => `<b>${n}</b><span class="sep">◆</span>`).join('');
  track.innerHTML = `<div class="seq">${seq}</div><div class="seq" aria-hidden="true">${seq}</div>`;
}

function renderDotfield() {
  const df = document.getElementById('dotfield');
  if (!df) return;
  let html = '';
  for (let i = 0; i < 208; i++) {
    const r = Math.random();
    const cls = r > 0.92 ? 'l3' : r > 0.78 ? 'l2' : r > 0.55 ? 'l1' : '';
    html += `<i class="${cls}"></i>`;
  }
  df.innerHTML = html;
}

/* -------------------- i18n + theme -------------------- */
function applyLang() {
  const dict = I18N[LANG];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const v = dict[el.dataset.i18n];
    if (v != null) el.innerHTML = v;
  });
  document.documentElement.setAttribute('lang', LANG === 'pt' ? 'pt-BR' : 'en');
  const lb = document.getElementById('lang-label');
  if (lb) lb.textContent = LANG === 'pt' ? 'PT → EN' : 'EN → PT';
  renderRoles();
  tickClock();
  window.dispatchEvent(new Event('pf2:lang'));
}

function initToggles() {
  const themeBtn = document.getElementById('theme-toggle');
  const themeLabel = document.getElementById('theme-label');
  let theme = 'dark';
  try { theme = localStorage.getItem('pf2.theme') || 'dark'; } catch (e) {}
  document.documentElement.setAttribute('data-theme', theme);
  if (themeLabel) themeLabel.textContent = theme.toUpperCase();

  themeBtn?.addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', theme);
    if (themeLabel) themeLabel.textContent = theme.toUpperCase();
    try { localStorage.setItem('pf2.theme', theme); } catch (e) {}
  });

  document.getElementById('lang-toggle')?.addEventListener('click', () => {
    LANG = LANG === 'pt' ? 'en' : 'pt';
    try { localStorage.setItem('pf2.lang', LANG); } catch (e) {}
    applyLang();
  });
}

/* -------------------- github live stats -------------------- */
async function initGithub() {
  const repoEl = document.getElementById('gh-repos');
  const langEl = document.getElementById('gh-langs');
  const srcEls = document.querySelectorAll('.gh-cell .src[data-live]');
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
    const langs = new Set(repos.map(r => r.language).filter(Boolean));
    if (repoEl && typeof user.public_repos === 'number') repoEl.dataset.target = String(user.public_repos);
    if (langEl && langs.size > 0) langEl.dataset.target = String(langs.size);
    srcEls.forEach(el => { el.textContent = I18N[LANG].gh_live; el.classList.add('live'); });
  } catch (e) { /* fallback to static */ }
  initCounters();
}

/* -------------------- counters -------------------- */
function initCounters() {
  const els = document.querySelectorAll('.counter');
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      io.unobserve(el);
      const target = parseInt(el.dataset.target, 10) || 0;
      if (REDUCED) { el.textContent = String(target); return; }
      const dur = 1500;
      const t0 = performance.now();
      (function step(t) {
        const p = Math.min(1, (t - t0) / dur);
        el.textContent = String(Math.round(target * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(step);
      })(t0);
    });
  }, { threshold: 0.4 });
  els.forEach(el => io.observe(el));
}

/* -------------------- cursor -------------------- */
function initCursor() {
  if (window.matchMedia('(hover: none)').matches || window.innerWidth <= 760) return;
  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  if (!dot || !ring) return;
  let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
  window.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.transform = `translate(${mx}px,${my}px) translate(-50%,-50%)`;
  }, { passive: true });
  (function loop() {
    rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16;
    ring.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%)`;
    requestAnimationFrame(loop);
  })();
  document.addEventListener('mouseover', e => {
    if (e.target.closest('a, button, .chip')) document.body.classList.add('cursor-active');
    else document.body.classList.remove('cursor-active');
  });
}

/* -------------------- rail + reveals -------------------- */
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

function initReveal() {
  if (REDUCED) return;
  const els = document.querySelectorAll('.sect-head, .role, .stack-cat, .gh-cell, .featured-card, .about-grid > *, .term, .fnode');
  els.forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${(i % 4) * 60}ms`;
  });
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.06, rootMargin: '0px 0px -6% 0px' });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
}

/* -------------------- clock + copy -------------------- */
function tickClock() {
  const el = document.getElementById('clock-time');
  if (!el) return;
  try {
    el.textContent = new Intl.DateTimeFormat(LANG === 'pt' ? 'pt-BR' : 'en-US', {
      hour: '2-digit', minute: '2-digit', timeZone: 'America/Sao_Paulo',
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

/* -------------------- boot -------------------- */
document.addEventListener('DOMContentLoaded', () => {
  renderStack();
  renderTicker();
  renderDotfield();
  initToggles();
  applyLang();
  initOrb();
  initTerm();
  initGithub();
  initCursor();
  initRail();
  initReveal();
  initCopy();
  tickClock();
  setInterval(tickClock, 30000);
});
})();

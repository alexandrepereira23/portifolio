const projects = {
  cliniara: {
    kicker: '01 / SISTEMA CLÍNICO', title: 'Cliniara.',
    summary: 'Gestão clínica fullstack pensada para integridade de regras, sigilo de dados e rastreabilidade ponta a ponta.',
    challenge: 'Modelar a rotina real entre recepção, corpo clínico, gestão e auditoria — garantindo disponibilidade médica sem sobreposição, ciclo completo de 8 status da consulta e sigilo rigoroso de prontuários.',
    solution: 'Construí backend em Java 17 e Spring Boot com autenticação JWT, RBAC em 5 perfis, auditoria LGPD via AOP, integração protegida de CEP e apoio clínico supervisionado com Claude para médicos. No frontend em React 19 e TypeScript, implementei dashboards por perfil, 413 testes automatizados (unitários, Testcontainers e E2E Playwright) e deploy em VPS com Docker, Caddy e CI/CD.',
    stack: 'Java 17 · Spring Boot · React 19 · TypeScript · MySQL · Docker · Claude API',
    url: 'https://github.com/alexandrepereira23/cliniara'
  },
  radar: {
    kicker: '02 / DESCOBERTA DE VAGAS', title: 'Radar de Vagas.',
    summary: 'Catálogo local de vagas de tecnologia no Brasil com origem rastreável, datas honestas e filtros rápidos.',
    challenge: 'Acompanhar oportunidades espalhadas em comunidades, murais de empresas e portais consome tempo e costuma gerar duplicatas, datas infladas e perda de histórico sobre o que já foi visto.',
    solution: 'Estruturei um monólito modular em Java 25 e Spring Boot com conectores desacoplados (GitHub Issues, Greenhouse, Ashby, Gupy, Adzuna, Jooble e Lever), agrupamento conservador multi-fonte, sanitização de conteúdo e persistência em PostgreSQL com Flyway. A interface em Angular 21 oferece filtros combináveis no servidor, diagnóstico de saúde das fontes e marcação persistente de candidaturas e vagas ocultas.',
    stack: 'Java 25 · Spring Boot · Angular 21 · TypeScript · PostgreSQL · Flyway · Docker',
    url: 'https://github.com/alexandrepereira23/radar-vagas'
  },
  dealbot: {
    kicker: '03 / MONITOR DE OFERTAS', title: 'Dealbot.',
    summary: 'Monitoramento contínuo de promoções no Telegram com extração determinística, deduplicação e painel em tempo real.',
    challenge: 'Acompanhar dezenas de canais de promoções manualmente gera ruído, ofertas repetidas em múltiplos canais e perda de descontos relâmpago ou cupons válidos.',
    solution: 'Desenvolvi um coletor resiliente em Python (Telethon) com fila durável em SQLite WAL, extração determinística de preços em centavos e cupons sem depender de IA, motor de filtros em duas camadas e conversão assíncrona de mídias para WebP. A API em Node.js/Express com PostgreSQL (Supabase) alimenta um painel autenticado em Next.js e React com polling inteligente, cópia rápida de cupons e gestão de regras.',
    stack: 'Python · Telethon · Node.js · Express · Next.js · React · PostgreSQL (Supabase) · SQLite · Docker',
    url: 'https://github.com/alexandrepereira23/dealbot'
  }
};

const dialog = document.querySelector('.case-dialog');
const closeButton = document.querySelector('.dialog-close');
let trigger = null;

document.querySelectorAll('[data-case]').forEach(button => {
  button.addEventListener('click', () => {
    const project = projects[button.dataset.case];
    if (!project) return;
    trigger = button;
    dialog.querySelector('.dialog-kicker').textContent = project.kicker;
    dialog.querySelector('#case-title').textContent = project.title;
    dialog.querySelector('.dialog-summary').textContent = project.summary;
    dialog.querySelector('.dialog-challenge').textContent = project.challenge;
    dialog.querySelector('.dialog-solution').textContent = project.solution;
    dialog.querySelector('.dialog-stack').textContent = project.stack;
    dialog.querySelector('.dialog-github').href = project.url;
    dialog.showModal();
    document.body.classList.add('dialog-open');
    closeButton.focus();
  });
});

closeButton.addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
dialog.addEventListener('close', () => { document.body.classList.remove('dialog-open'); trigger?.focus(); });

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const skillMarks = {
  'Java': ['J', '#e77860'], 'Spring Boot': ['S', '#90c994'], 'Node.js': ['N', '#9bcf8c'],
  'NestJS': ['N', '#ea7d8a'], 'Next.js': ['N', '#d7dcdf'], 'Python': ['Py', '#e8c878'],
  'Groovy': ['G', '#9ac8dc'], 'C': ['C', '#91addd'], 'C++': ['C++', '#8cace8'],
  'React': ['R', '#86cdeb'], 'Angular': ['A', '#ed9296'], 'TypeScript': ['TS', '#8db3ed'],
  'JavaScript': ['JS', '#e6cf81'], 'Tailwind CSS': ['Tw', '#83d1d7'],
  'PostgreSQL': ['PG', '#8dacdf'], 'MySQL': ['My', '#e2ad78'],
  'SQL Server': ['SQL', '#e59191'], 'Docker': ['D', '#85b6ea']
};

document.querySelectorAll('.tools-row').forEach((row, rowIndex) => {
  const list = row.querySelector('.tools-terms');
  list.classList.add('skill-carousel-set');
  list.querySelectorAll('li').forEach(item => {
    const name = item.textContent.trim();
    const [mark, color] = skillMarks[name] || [name.slice(0, 2), '#a6bcff'];
    const icon = document.createElement('span');
    icon.className = 'skill-mark';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = mark;
    item.textContent = '';
    item.className = 'skill-card';
    item.style.setProperty('--skill-color', color);
    item.append(icon, document.createTextNode(name));
  });

  const viewport = document.createElement('div');
  viewport.className = 'skill-carousel';
  viewport.tabIndex = 0;
  viewport.setAttribute('aria-label', `Carrossel de ${row.querySelector('h3').textContent}`);
  const track = document.createElement('div');
  track.className = 'skill-carousel-track';
  list.replaceWith(viewport);
  track.append(list);
  viewport.append(track);

  const setWidth = list.getBoundingClientRect().width;
  const minHalfWidth = Math.max(viewport.clientWidth, window.innerWidth, 1440);
  const copiesPerHalf = setWidth > 0 ? Math.max(1, Math.ceil(minHalfWidth / setWidth)) : 1;
  for (let i = 1; i < copiesPerHalf * 2; i += 1) {
    const clone = list.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    clone.inert = true;
    track.append(clone);
  }
  const pxPerSecond = [38, 34, 36][rowIndex] || 36;
  const halfWidth = setWidth * copiesPerHalf;
  track.style.setProperty('--duration', `${Math.max(18, Math.round(halfWidth / pxPerSecond))}s`);

  viewport.addEventListener('pointerdown', () => {
    if (!reducedMotion) setCarouselPaused(true);
  });
});

const carouselSection = document.querySelector('.tools-section');
const carouselToggle = document.querySelector('.carousel-toggle');
function setCarouselPaused(paused) {
  carouselSection.classList.toggle('carousel-paused', paused);
  carouselToggle.setAttribute('aria-pressed', String(paused));
  carouselToggle.textContent = paused ? 'Retomar movimento' : 'Pausar movimento';
}
carouselToggle.addEventListener('click', () => setCarouselPaused(!carouselSection.classList.contains('carousel-paused')));

if (!reducedMotion && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
  document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
} else {
  document.querySelectorAll('.reveal').forEach(element => element.classList.add('visible'));
}

const progress = document.querySelector('.page-progress');
let scheduled = false;
window.addEventListener('scroll', () => {
  if (scheduled) return;
  scheduled = true;
  requestAnimationFrame(() => {
    const range = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${range > 0 ? scrollY / range : 0})`;
    scheduled = false;
  });
}, { passive: true });

# Portfólio — Alexandre Henrique

Portfólio pessoal construído com **visual editorial** e **movimento elegante**, apresentando minha trajetória, repertório técnico e projetos reais de sistemas fullstack, automação e inteligência artificial aplicada.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES2023-F7DF1E?style=flat-square&logo=javascript&logoColor=172027)
![Deploy Vercel](https://img.shields.io/badge/Deploy-Vercel-172027?style=flat-square&logo=vercel&logoColor=white)

---

## Proposta Visual e Engenharia

O site foi desenvolvido em **HTML, CSS e JavaScript puros** — sem frameworks, sem bundler e sem dependências de build — priorizando carregamento instantâneo, tipografia expressiva e micro-interações cuidadas:

- **Direção editorial:** contraste entre *Instrument Serif* (itálicos e destaque) e *DM Sans*, paleta clara em papel (`#f3f4f1`) com capítulos escuros (`#1b2730`) e acento azul cobalto (`#2c59ed`).
- **Movimento intencional:**
  - Composição geométrica transparente no hero (`hero-art`) com anéis concêntricos, monograma `A/H` e órbita contínua.
  - Barra superior de progresso de leitura sincronizada com `requestAnimationFrame`.
  - Entrada progressiva de seções via `IntersectionObserver`.
  - Carrosséis bidirecionais contínuos na seção **Ferramentas com que trabalho**, com preenchimento dinâmico da trilha (sem lacunas), pausa no hover/toque e botão de controle acessível.
  - Molduras editoriais harmonizadas para as capturas reais dos sistemas, com leve inclinação alternada e alinhamento suave no hover.
- **Acessibilidade:** navegação por teclado, link de pulo para o conteúdo, modal nativo `<dialog>` com retorno de foco e respeito integral a `prefers-reduced-motion: reduce`.

---

## Projetos em Destaque

| Projeto | Descrição | Stack Principal | Repositório |
| :--- | :--- | :--- | :--- |
| **Cliniara** | Plataforma fullstack de gestão clínica com RBAC em 5 perfis, ciclo completo de consultas, auditoria LGPD via AOP e apoio clínico com IA. | Java 17 · Spring Boot · React 19 · TypeScript · MySQL · Docker · Claude API | [alexandrepereira23/cliniara](https://github.com/alexandrepereira23/cliniara) |
| **Radar de Vagas** | Agregador fullstack de vagas de tecnologia no Brasil com catálogo local em PostgreSQL, múltiplos conectores, filtros combináveis e acompanhamento de candidaturas. | Java 25 · Spring Boot · Angular 21 · TypeScript · PostgreSQL · Flyway · Docker | [alexandrepereira23/radar-vagas](https://github.com/alexandrepereira23/radar-vagas) |
| **Dealbot** | Monitor em tempo real de promoções no Telegram com extração determinística de preços e cupons, fila durável em SQLite WAL e painel web autoatualizável. | Python · Telethon · Node.js · Express · Next.js · React · PostgreSQL (Supabase) · Docker | [alexandrepereira23/dealbot](https://github.com/alexandrepereira23/dealbot) |

---

## Estrutura do Projeto

```text
.
├── index.html          # Estrutura semântica, conteúdo editorial e modal <dialog>
├── styles.css          # Sistema visual, tipografia, responsividade e animações CSS
├── app.js              # Estudos de caso dos modais, carrosséis contínuos, reveal e progresso
├── images/             # Capturas reais dos projetos em destaque
│   ├── cliniara.png
│   ├── radar-vagas.png
│   └── dealbot.png
├── .gitignore
└── README.md
```

---

## Como Executar Localmente

Não há dependências para instalar nem etapa de compilação. Você pode abrir `index.html` diretamente no navegador ou subir um servidor estático local:

```bash
# Com Python 3
python -m http.server 8000
```

Depois acesse `http://localhost:8000`.

---

## Deploy na Vercel

Por ser um site estático sem build step, o deploy na **Vercel** é zero-config:

1. Importe o repositório `alexandrepereira23/portif-lio-` no painel da Vercel.
2. Mantenha **Framework Preset** como `Other`, **Build Command** vazio e **Output Directory** na raiz (`.`).
3. Clique em **Deploy** — cada novo `git push` na branch `main` atualizará o site automaticamente.

---

## Contato

- **GitHub:** [@alexandrepereira23](https://github.com/alexandrepereira23)
- **LinkedIn:** [Alexandre Henrique](https://www.linkedin.com/in/alexandre-henrique-pires/)
- **E-mail:** [alexandrehenriqueepe@gmail.com](mailto:alexandrehenriqueepe@gmail.com)

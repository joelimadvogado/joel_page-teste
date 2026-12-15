# AGENTS.md

Diretrizes gerais para agentes trabalhando no repositório **Joel Lima Advocacia**.

## Propósito e Contexto

Site institucional do escritório **Joel Lima Advocacia**, especializado em **Direito Civil e Previdenciário**.

A proposta do projeto é combinar **alta performance**, **estética sóbria e institucional** e **foco em conversão/contato**, transmitindo autoridade jurídica com uma experiência responsiva (_mobile-first_) e acessível. Entre os elementos centrais da proposta estão a apresentação visual da marca (como o _Puzzle Hero_), a exposição de conteúdos informativos (como destaques do Instagram `@joellimaadvocacia` e artigos) e canais diretos de atendimento (formulário e WhatsApp).

## Stack e Arquitetura

- **Base tecnológica**: Next.js (App Router), React, TypeScript e Tailwind CSS.
- **Organização por responsabilidades**:
  - `src/app/` — Rotas, layouts, metadados/SEO e Server Actions.
  - `src/components/` — Componentes reutilizáveis de interface e formulários.
  - `src/content/` — Conteúdo estruturado (`siteData.ts`, `blogData.ts` e artigos MDX em `src/content/blog/*.mdx`), separados da camada visual.
  - `src/lib/` — Utilitários compartilhados.
  - `public/` — Ativos estáticos e imagens.
  - `tests/` — Testes automatizados (Vitest).

## Convenções e Padrões

- **Escopo estrito para agentes**: Não faça refatorações fora dos arquivos solicitados e não altere contratos de Server Actions, rotas ou dados públicos sem autorização explícita.
- **Identidade visual**: Manter a paleta sóbria e corporativa do escritório (tons de verde e azul definidos nos tokens de tema em `src/app/globals.css`). Evitar cores fora da identidade institucional (como tons de roxo).
- **Conteúdo centralizado**: Manter informações institucionais, contatos, links e textos editoriais nos módulos de `src/content/` em vez de duplicá-los em componentes.
- **Server Components e Performance**:
  - Priorizar Server Components por padrão; restringir `"use client"` a componentes que realmente dependam de estado, efeitos ou APIs do navegador.
  - Evitar bibliotecas pesadas de animação no carregamento inicial e não ocultar elementos críticos (LCP) com `opacity: 0` antes da hidratação; preferir animações CSS leves com suporte a `prefers-reduced-motion: reduce`.
  - Evitar `priority`/preload em imagens ocultas por breakpoint e usar listeners de scroll com `{ passive: true }`.
- **TypeScript, ESLint e Formatação**:
  - Respeitar a tipagem estrita (`strict: true`), evitar `any` explícito, não deixar importações sem uso, escapar aspas em texto JSX (`&ldquo;`/`&rdquo;` ou `&quot;`) e usar o alias `@/*` para importações internas a partir de `src/*`.
  - Seguir a configuração oficial do ESLint para Next.js (`eslint.config.mjs`) integrada ao Prettier (`.prettierrc`, `.prettierignore` e `eslint-config-prettier`).
- **Hooks, CI e Fluxo de Trabalho**:
  - Trabalhar em branch separada da `main` e integrar alterações via Pull Request.
  - Commits passam pelo hook de `pre-commit` com Husky (`.husky/pre-commit`) e `lint-staged` (`package.json`), executando ESLint e Prettier nos arquivos em stage.
  - Pull requests disparam o workflow do GitHub Actions (`.github/workflows/lint-and-format.yml`) rodando Prettier, ESLint e `npm test` em paralelo.
- **Formulários, Anti-Spam e Conformidade (OAB / LGPD)**:
  - Validar todas as entradas no servidor com Zod (com `.trim()` e limites máximos `.max()`), honeypot anti-bot e rate limiting, sem registrar dados pessoais (PII) em logs.
  - Não expor links crus `wa.me/...` diretamente no HTML estático; utilizar a pré-triagem validada no servidor (`WhatsAppTriage`) para prevenir coleta por scrapers.
  - Respeitar o Provimento nº 205/2021 da OAB: manter linguagem sóbria, técnica e estritamente informativa (sem promessa de resultado ou tom mercantilista) e preservar a identificação profissional (`OAB/PE`).
- **Acessibilidade e Idioma**: Preservar foco visível (`:focus-visible`), semântica acessível e manter todo conteúdo voltado ao usuário, metadados e mensagens em **português do Brasil**.

## Comandos e Verificação

- `npm run dev` — Servidor de desenvolvimento.
- `npm run lint` — Verificação de lint (ESLint).
- `npm run format` — Formatação automática com Prettier.
- `npm run format:check` — Verificação de formatação sem alterar arquivos.
- `npm run typecheck` — Verificação rápida de tipos TypeScript (`tsc --noEmit`).
- `npm run build` — Build de produção e validação de tipos/rotas (requer acesso à rede quando `next/font/google` busca fontes externas).
- `npm run start` — Execução em modo de produção.
- `npm test` — Executa o build de produção e os testes automatizados com Vitest (`vitest.config.mts` e `tests/`), iniciando e encerrando o servidor automaticamente.
- `npm run test:e2e` — Executa os testes E2E e de acessibilidade (`Playwright` + `@axe-core/playwright` em `tests/e2e/`).
- `npm run knip` — Detecta arquivos, exports e dependências sem uso no projeto.
- `npm run analyze` — Gera mapa visual dos bundles com `@next/bundle-analyzer`.

Antes de concluir alterações de código, valide com `npm run format:check`, `npm run lint` e `npm test` (ou `npm run build`).

### Auditoria de Navegador e Performance

- Ao medir performance (ex.: Lighthouse), execute sempre sobre o build de produção (`npm run build` + `npm run start`), nunca em `npm run dev`, e encerre o servidor ao terminar para liberar a porta.
- Caso o MCP `chrome-devtools` apresente bloqueio ou travamento na sessão, utilize o Lighthouse CLI com Google Chrome em modo headless (`--headless=new --no-sandbox --disable-setuid-sandbox --disable-dev-shm-usage` em ambiente de container).

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

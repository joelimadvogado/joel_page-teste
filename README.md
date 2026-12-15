# Joel Lima Advocacia — Site Institucional

Site institucional do escritório **Joel Lima Advocacia** (`OAB/PE 57.976`), especializado em **Direito Previdenciário e Direito Civil**, com sede em Floresta-PE e atendimento consultivo digital.

O projeto resolve a presença digital do escritório unindo apresentação institucional, artigos informativos em MDX, vídeos educativos sob demanda (sem cookies de terceiros no carregamento inicial) e canais de atendimento protegidos contra coleta de dados e spam.

## Execução Rápida

```bash
npm install
cp .env.example .env.local   # opcional para habilitar envio real via Resend
npm run dev                  # http://localhost:3000
```

## Variáveis de Ambiente (`.env.example`)

| Variável             | Obrigatória | Finalidade                                                                 |
| :------------------- | :---------: | :------------------------------------------------------------------------- |
| `RESEND_API_KEY`     |  Produção   | Chave da API do [Resend](https://resend.com) para envio real do formulário |
| `CONTACT_TO_EMAIL`   |     Não     | E-mail de destino dos contatos (padrão em `SITE_DATA.contacts.email`)      |
| `CONTACT_FROM_EMAIL` |  Produção   | Remetente verificado no domínio do Resend                                  |
| `WHATSAPP_NUMBER`    |     Não     | Número E.164 usado apenas no servidor após pré-triagem anti-bot            |

## Como Publicar um Novo Artigo no Blog

1. Crie um arquivo `.mdx` em `src/content/blog/meu-novo-artigo.mdx`.
2. Adicione o frontmatter (`title`, `excerpt`, `date`, `publishedAt`, `readTime`, `category`) seguindo os exemplos existentes na pasta.
3. Escreva o conteúdo em Markdown padrão (sem promessas de resultado, conforme o Provimento nº 205/2021 da OAB).
4. Valide com `npm run format:check && npm run lint && npm test` — o sitemap e a geração estática incluem o artigo automaticamente.

## Scripts Disponíveis

- `npm run dev` — Servidor de desenvolvimento (`http://localhost:3000`)
- `npm run typecheck` — Verificação estrita de tipos TypeScript
- `npm run lint` — Verificação de código com ESLint
- `npm run format` / `npm run format:check` — Formatação e verificação com Prettier
- `npm run knip` — Auditoria de código morto, exports e dependências não usadas
- `npm run build` / `npm run start` — Build e servidor de produção
- `npm run analyze` — Analisador de tamanho de bundles (`@next/bundle-analyzer`)
- `npm test` — Build de produção + suíte unitária e smoke HTTP (Vitest)
- `npm run test:e2e` — Testes E2E e acessibilidade WCAG (`Playwright` + `axe-core`)

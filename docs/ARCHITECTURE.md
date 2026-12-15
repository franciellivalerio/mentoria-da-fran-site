# Arquitetura

## Visão geral

O projeto é uma aplicação web pública renderizada com TanStack Start. Sete rotas de conteúdo recebem HTML gerado no build e servido pela CDN; `/contato` continua com renderização no servidor porque os parâmetros da URL selecionam formulários diferentes. O navegador hidrata a aplicação React e executa interações exclusivamente no cliente. Não existe API de negócio, banco, autenticação ou camada administrativa neste repositório.

Fluxo simplificado:

```text
Visitante
  -> Netlify CDN/runtime
  -> HTML estático para conteúdo ou servidor TanStack Start para `/contato` (`src/server.ts`)
  -> árvore de rotas gerada (`src/routeTree.gen.ts`)
  -> página React (`src/routes/*`)
  -> interações locais
       -> Gmail Web (contato geral)
       -> WhatsApp App/Web (interesse em mentoria)
```

## Tecnologias e responsabilidades

| Tecnologia | Uso atual |
| --- | --- |
| React 19 | Composição e interação da interface. |
| TanStack Start | SSR, entrada de servidor e middleware. |
| TanStack Router | Rotas tipadas baseadas em arquivos, metadados e query parameters. |
| TypeScript | Configuração estrita em `tsconfig.json`. |
| Vite | Desenvolvimento e build. |
| Tailwind CSS 4 | Layout e estilos utilitários. |
| Radix UI | Accordion e Label acessíveis. |
| Sonner | Feedback visual de validação e abertura de aplicativos externos. |
| Netlify | Hospedagem, CDN e bundle SSR. |

## Organização de diretórios

```text
public/
  favicon.svg|ico             favicon de marca e fallback
  apple-touch-icon.png        ícone para atalhos em dispositivos Apple
  fonts/MonteCarlo-Fran.ttf    fonte local reduzida da assinatura
  og-image.png|svg            card social
  fran-linkedin-profile.jpg   foto pública da Fran no destaque do LinkedIn da home
  robots.txt                  regras para crawlers

src/
  components/site/            layout e visuais reutilizáveis do site
  components/ui/              primitivas pequenas de interface
  lib/                        utilitários e tratamento de erros
  routes/                     rotas públicas baseadas em arquivos
  router.tsx                  criação do router
  routeTree.gen.ts            árvore gerada; não editar manualmente
  server.ts                   wrapper do servidor SSR
  start.ts                    middlewares do TanStack Start
  styles.css                  tokens e design system global
```

Arquivos de configuração relevantes: `vite.config.ts`, `netlify.toml`, `tsconfig.json`, `package.json`, `components.json` e `bunfig.toml`.

## Roteamento e composição

- Cada página fica em `src/routes` e declara seus metadados com `head`.
- `src/routes/__root.tsx` fornece HTML raiz, CSS, fontes, metadados sociais globais, página 404 e error boundary.
- `NavigationFeedback.tsx` observa o carregamento do roteador e mostra livro, barra animada e texto em navegações que passam de 120 ms; a animação respeita redução de movimento.
- O `Toaster` é carregado apenas nas rotas de contato e Mentoria Social, que usam notificações.
- `src/components/site/SiteLayout.tsx` fornece header, navegação responsiva, alternância de tema, footer, `PageIntro` e `CtaBand`.
- `src/components/site/SocialMentorshipForm.tsx` contém o formulário específico da Mentoria Social; `src/lib/contact.ts` compartilha a disponibilidade e o deep link de WhatsApp com o formulário convencional.
- `src/components/site/LegalDocument.tsx` padroniza documentos legais e sua navegação interna.
- `CareerStrategyMapVisual.tsx` e `TransformationMapVisual.tsx` são elementos editoriais da home.

## Frontend e fluxo de estado

O estado é local e efêmero:

- React `useState` controla menu, tema, mensagens de validação e checkboxes “não possuo”;
- formulários são lidos com `FormData` somente no submit;
- parâmetros `assunto` e `plano` definem o fluxo e a pré-seleção em `/contato`;
- o plano social selecionado em `/mentoria-social` é estado local; dados do formulário são lidos no envio para compor a mensagem de WhatsApp;
- `localStorage` guarda apenas `mentoria-theme`;
- links usam pré-carregamento por intenção (hover ou início do toque), sem baixar todas as páginas no carregamento inicial;
- não há store global de negócio nem cache de API em uso.

O cliente de TanStack Query, sem consultas no site, foi removido do contexto global para reduzir o JavaScript inicial.

## Backend e runtime

Não há backend de negócio. A camada de servidor existe apenas para renderização e resiliência:

- `src/server.ts` delega para `@tanstack/react-start/server-entry`;
- respostas JSON genéricas de erro 500 engolidas pelo h3 são convertidas em uma página HTML;
- `src/lib/error-capture.ts` preserva temporariamente o erro original e a cadeia de causas para logging;
- `src/start.ts` instala middleware de erro e CSRF para eventuais `serverFn`;
- não há `serverFn`, endpoint próprio ou processamento de dados do usuário implementado hoje.

## Segurança

- TypeScript estrito e validação explícita dos query parameters de contato;
- `noopener,noreferrer` ao abrir Gmail e WhatsApp;
- `encodeURIComponent` para assunto, corpo de e-mail e mensagem de WhatsApp;
- middleware CSRF preparado para `serverFn`;
- ausência deliberada de credenciais e persistência de leads;
- `VITE_*` deve ser tratado como público;
- `.env` é ignorado pelo Git.

Não há autenticação porque não existe área privada neste projeto.

## Estilos e tema

`src/styles.css` centraliza:

- paleta da marca e tokens semânticos;
- modo claro e escuro;
- tipografia;
- folha de fontes Google carregada sem bloquear a primeira pintura, com texto alternativo durante o download; a MonteCarlo local contém somente os caracteres usados na assinatura;
- sombras e raios;
- utilitários `surface`, `nav-glass`, `glass-card`, `primary-button`, `secondary-button`, `hero-glow`, `reading-copy`, `section-title`, `card-title` e `eyebrow`;
- no celular, os cards mantêm gradientes e bordas sem `backdrop-filter`, reduzindo repinturas durante a rolagem;
- prevenção global de overflow horizontal.

O script inicial em `src/routes/__root.tsx` aplica a preferência de tema antes do conteúdo. O ícone do alternador é escolhido por CSS a partir da classe `.dark`, evitando uma troca de ícone durante a hidratação e em cada navegação.

A navegação sticky evita `backdrop-filter` por decisão explícita: o comentário no arquivo registra que Chromium produzia uma linha/artefato de composição abaixo do header.

## Build e deploy

- `vite.config.ts` usa `@lovable.dev/vite-tanstack-config` e o adaptador oficial `@netlify/vite-plugin-tanstack-start`;
- o prerender gera HTML para `/`, `/faq`, `/mentoria`, `/mentoria-social`, `/planos`, `/privacidade` e `/regras-e-condicoes`; `/contato` permanece dinâmico por causa de `assunto` e `plano`;
- o alvo Nitro/Cloudflare padrão do wrapper está desabilitado para evitar adaptadores duplicados;
- `netlify.toml` executa `bun run build` e publica `dist/client`;
- o bundle SSR é preparado pelo plugin da Netlify para `/contato` e como fallback; a rota de função usa `prefer_static: true` para priorizar os arquivos prerenderizados;
- o fluxo operacional registrado no histórico usa a branch `develop` e deploy contínuo da Netlify.

## SEO e compartilhamento

- cada rota declara título, description e Open Graph básicos;
- o root declara imagem social global 1200×630, metadados X/Twitter e URL pública;
- `public/robots.txt` permite Googlebot, Bingbot, Twitterbot, Facebook crawler e demais agentes;
- a imagem social e o favicon usam a MonteCarlo para coincidir com a assinatura da marca;
- o favicon SVG é a opção principal, com fallback ICO e ícone Apple; URLs versionadas renovam o cache dos navegadores.

## Verificação disponível

Não há suíte automatizada de testes. As verificações codificadas são:

```powershell
bun run lint
bun run typecheck
bun run build
```

Testes responsivos e dos redirecionamentos externos são atualmente manuais, conforme `AGENTS.md`.

## Decisões arquiteturais que não devem ser alteradas acidentalmente

1. O painel de gestão permanece fora deste repositório.
2. Formulários públicos não persistem leads.
3. `src/routeTree.gen.ts` é sempre gerado.
4. Tokens visuais permanecem centralizados em `src/styles.css`.
5. Contato geral e interesse em mentoria são fluxos diferentes.
6. A Netlify é o alvo atual; a configuração Cloudflare anterior foi substituída.
7. Nenhum segredo deve ser exposto em variáveis `VITE_*`.


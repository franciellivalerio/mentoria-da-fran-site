# Inventário de funcionalidades

## Implementadas

### Estrutura pública

- navegação responsiva com menu mobile;
- pré-carregamento dos links por intenção e aviso com livro e barra animada nas transições mais lentas;
- header sticky e footer com links institucionais e legais;
- link para o perfil público da Fran no LinkedIn no rodapé de todas as páginas;
- páginas públicas para home, mentoria, planos, FAQ, contato, privacidade e regras;
- página de Mentoria Social com propósito, público, desenvolvimento, dois planos, jornada, formulário e FAQ;
- página 404 e error boundary no cliente;
- fallback HTML para erros catastróficos de SSR.

Fontes: `src/components/site/SiteLayout.tsx`, `src/routes` e `src/server.ts`.

### Home institucional

- hero com proposta de valor e CTAs equivalentes em tamanho;
- mapa de transformação em quatro etapas;
- trajetória profissional com mapa visual de evolução;
- credenciais técnicas, de carreira e institucionais;
- oito frentes de atuação;
- resumo dos formatos sem exibir preço, com CTA para planos e valores;
- títulos de seção destacados fora dos cards para facilitar a leitura da trajetória, áreas de atuação, planos, Mentoria Social, método e benefícios;
- resumo da metodologia e benefícios;
- destaque visual com foto e resumo do perfil público da Fran no LinkedIn antes da seção de trajetória, além de um link na própria trajetória.

Fonte: `src/routes/index.tsx`, `CareerStrategyMapVisual.tsx` e `TransformationMapVisual.tsx`.

### Página da mentoria

- diagnóstico, plano de ação e acompanhamento;
- apresentação das modalidades convencional e social, com duração, planos, valores resumidos e links para os detalhes de cada uma;
- nos cards de modalidades, “Mentoria convencional” e “Mentoria Social” são os títulos; as frases explicativas aparecem como subtítulos;
- formato online, atividades entre sessões e público indicado;
- CTAs para interesse na mentoria convencional e para conhecer a Mentoria Social.

Fonte: `src/routes/mentoria.tsx`.

### Planos e valores

- três planos com valores e benefícios;
- destaque para o acompanhamento mensal;
- botões alinhados ao final dos cards;
- CTA que abre o formulário de mentoria e pré-seleciona o plano correspondente.

Fonte: `src/routes/planos.tsx`.

### Mentoria Social

- Sessão Avulsa Social (R$ 49,90) e Acompanhamento Mensal Social (R$ 179,90), ambos com encontros de 30 minutos;
- acesso pela navegação, home, página de planos e rodapé;
- formulário próprio com seleção automática do plano, múltiplos interesses e disponibilidade compartilhada com o formulário convencional;
- LinkedIn obrigatório ou declaração “Não possuo LinkedIn”, seguindo o formulário convencional;
- WhatsApp com mensagem específica e identificação de origem; nenhum dado é armazenado pelo site.

Fonte: `src/routes/mentoria-social.tsx`, `src/components/site/SocialMentorshipForm.tsx` e `src/lib/contact.ts`.

### Contato geral

- formulário reduzido a nome e mensagem;
- validação de obrigatoriedade;
- avisos inline e toast;
- composição de e-mail no Gmail;
- link para conhecer o perfil da Fran no LinkedIn;
- aviso de não armazenamento.

Fonte: `GeneralContactPage` em `src/routes/contato.tsx`.

### Início da mentoria

- fluxo separado por `?assunto=mentoria`;
- nome e e-mail;
- profissão e LinkedIn com opção “não possuo”;
- múltiplos interesses;
- disponibilidade entre segunda e quinta, às 19h, 20h ou 21h;
- escolha obrigatória de plano;
- valores dos planos exibidos na escolha e na mensagem preparada para WhatsApp;
- objetivo opcional;
- aceite obrigatório dos documentos legais;
- mensagens de validação específicas;
- mensagem de WhatsApp estruturada em blocos e emojis;
- redirecionamento diferente para WhatsApp App e WhatsApp Web;
- codificação compatível com acentos, emojis e quebras de linha.

Fonte: `MentorshipContactPage` em `src/routes/contato.tsx`.

### Conteúdo e conformidade

- FAQ em accordion acessível;
- Regras e Condições com navegação interna;
- Política de Privacidade e Proteção de Dados;
- referências para fontes legais oficiais;
- canal de contato para direitos de titulares.

Fontes: `src/routes/faq.tsx`, `src/routes/regras-e-condicoes.tsx`, `src/routes/privacidade.tsx` e `LegalDocument.tsx`.

### Design e acessibilidade

- design tokens centralizados;
- modos claro e escuro;
- preferência de tema persistida;
- script inicial para reduzir flash de tema;
- ícone do alternador de tema sincronizado por CSS desde a primeira pintura;
- tipografia editorial da marca;
- títulos principais de seção e de planos com escala própria; rótulos pequenos permanecem como apoio à leitura;
- glassmorphism discreto;
- layout responsivo e prevenção de scroll horizontal;
- labels, fieldsets, legends e estados de foco;
- contraste semântico distinto por tema.

Fonte: `src/styles.css`, `src/routes/__root.tsx` e componentes de UI.

### SEO e compartilhamento

- title e description por rota;
- Open Graph;
- X/Twitter large image card;
- imagem social de marca;
- favicon próprio da Mentoria da Fran em SVG, ICO e formato para atalhos Apple;
- robots.txt permissivo para crawlers principais.

Fontes: `src/routes/__root.tsx`, metadados das rotas e `public`.

### Entrega e qualidade

- prerender das sete rotas de conteúdo e SSR para contato na Netlify;
- scripts de lint, typecheck, build, preview e deploy;
- TypeScript estrito;
- proteção CSRF preparada para server functions;
- captura e normalização de erros SSR.

Fontes: `package.json`, `vite.config.ts`, `netlify.toml`, `src/start.ts` e `src/server.ts`.

## Parcialmente implementadas ou limitadas por desenho

### Envio de contato

O site prepara Gmail e WhatsApp, mas não envia mensagens, não confirma entrega e não guarda protocolo. Isso é intencional no escopo atual, porém significa dependência de login, disponibilidade e comportamento das plataformas externas.

### Observabilidade

Há captura de erros e hooks opcionais para o preview Lovable, mas não existe monitoramento de produção dedicado.

### Operação descrita nos documentos legais

Agendamento, pagamento, contratos, histórico de sessões e armazenamento de documentos são descritos como parte da operação da mentoria, mas não estão implementados como software neste repositório.

### Metadados sociais

A configuração está implementada, mas a atualização do preview depende do cache de plataformas externas. O X já exigiu uma URL versionada da imagem para recarregar o card.

## Planejadas

Não há funcionalidade futura aprovada e registrada no código ou histórico atual deste repositório.

O sistema privado de gestão mencionado no contexto permanece intencionalmente fora do escopo e não deve ser tratado como funcionalidade planejada deste site público.

## Descontinuadas ou substituídas

- **Deploy Cloudflare:** substituído pela Netlify; a configuração atual desabilita o alvo Cloudflare padrão.
- **Contato geral por WhatsApp:** substituído pelo fluxo de Gmail; WhatsApp permanece apenas para interesse em mentoria.
- **CareerCompassVisual:** componente histórico substituído por `CareerStrategyMapVisual` e não existe mais no estado atual.
- **Bodoni Moda nos títulos:** testada e substituída por Prata.
- **Fonte social aproximada:** substituída pela MonteCarlo exata e hospedada localmente.

Essas substituições são sustentadas pelo histórico Git registrado em `docs/CHANGELOG.md`.


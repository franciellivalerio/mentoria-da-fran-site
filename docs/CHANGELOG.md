# Changelog

Este histórico usa apenas datas e commits disponíveis no Git. Não há tags ou versões semânticas; por isso as mudanças são agrupadas por data, sem números de versão inventados.

## 15 de dezembro de 2026 — títulos das modalidades

- os cards da página `/mentoria` passam a destacar “Mentoria convencional” e “Mentoria Social” como títulos, com as frases de apresentação em subtítulos.

## 15 de dezembro de 2026 — hierarquia dos títulos

- títulos principais de seção e nomes de planos recebem maior tamanho e peso visual nas páginas públicas;
- a página da mentoria passa a ter títulos explícitos para o método e para as informações práticas, mantendo os rótulos menores como subtítulos.

## 15 de dezembro de 2026 — modalidades na página da mentoria

- a página `/mentoria` passa a apresentar tanto a mentoria convencional quanto a Mentoria Social, com formatos, valores resumidos e caminhos próprios para os detalhes;
- o texto de duração e de acompanhamento distingue a sessão avulsa dos planos contínuos.
- a descrição de público na página da mentoria passa a abranger diferentes etapas e objetivos profissionais, sem restringir a modalidade a alguns cenários de carreira.

## 15 de dezembro de 2026 — perfil profissional da Fran

- link público para o LinkedIn da Fran na trajetória da home, na página de contato geral e no rodapé de todas as páginas.
- o link da abertura foi substituído por um destaque com foto e resumo do perfil, posicionado antes de “Minha trajetória”.

## 2 de dezembro de 2026 — estabilidade visual do tema

- o botão claro/escuro deixa de renderizar inicialmente o ícone errado durante a hidratação;
- metadado `color-scheme` informa ao navegador que ambos os temas são suportados.

## 2 de dezembro de 2026 — transições entre páginas

- links passam a antecipar o carregamento da próxima rota ao hover ou início do toque;
- navegações que demoram mais de 120 ms mostram um aviso acessível de “Abrindo página...” com livro e barra animada.

## 2 de dezembro de 2026 — desempenho de carregamento

- fontes do Google e assinatura local passam a mostrar texto alternativo imediatamente durante o download;
- a folha de fontes Google deixa de bloquear a primeira pintura;
- fonte MonteCarlo do site reduzida de 393.456 para 8.636 bytes, mantendo somente os caracteres usados em “Fran”;
- removido o cliente TanStack Query sem consultas no site;
- notificações Sonner carregadas somente nas rotas com formulários.
- efeitos de desfoque dos cards desativados no celular para reduzir o custo de pintura durante a rolagem.
- sete rotas públicas de conteúdo passaram a ser geradas como HTML estático para a CDN; `/contato` continua em SSR por depender dos parâmetros da URL.

## 27 de novembro de 2026 — Mentoria Social

- remoção do campo de profissão ou área de interesse da Mentoria Social e alinhamento dos campos LinkedIn e momento profissional;
- títulos principais da home ampliados e posicionados acima dos cards para tornar a divisão entre seções mais clara;
- remoção do rodapé técnico de origem, modalidade e plano da mensagem de WhatsApp da Mentoria Social;
- campo LinkedIn obrigatório no formulário social, com opção “Não possuo LinkedIn”;
- remoção do campo de número de WhatsApp do formulário social e da mensagem preparada;
- valores dos planos convencionais exibidos no formulário e na mensagem preparada para WhatsApp;
- nova página `/mentoria-social` com planos sociais, jornada, FAQ e formulário próprio;
- mensagem de WhatsApp identifica modalidade, plano e origem; disponibilidade e destino compartilhados com o formulário convencional;
- novos acessos pela home, navegação, página de planos e rodapé;
- regras e condições ampliadas para a modalidade social, sem alterar os planos convencionais.

## 26 de outubro de 2026 — identidade da aba do navegador

- substituição do favicon padrão do template pelo monograma “F” da Mentoria da Fran;
- inclusão de favicon SVG, fallback ICO, ícone para atalhos Apple e versionamento das URLs para renovação de cache.
- atualização do valor da sessão avulsa de R$ 69,90 para R$ 99,90.
- atualização do escopo da sessão avulsa para 30 minutos, diagnóstico, uma análise de LinkedIn ou currículo e orientações básicas.
- reposicionamento da sessão avulsa como porta de entrada para conhecer a mentoria e incentivar a continuidade do acompanhamento.

## 2 de outubro de 2026 — documentação estrutural

- criação da documentação permanente em `docs`;
- inventário de arquitetura, regras, integrações, persistência e funcionalidades;
- registro de limitações, divergências e processo de manutenção;
- alinhamento de `AGENTS.md`, `README.md` e `.env.example` com o código atual.

## 28 de setembro de 2026

### Planos e jornada de conversão

- `9c69543` — adiciona resumo de planos na home, renomeia navegação para “Planos e Valores”, inclui plano no formulário e na mensagem de WhatsApp e pré-seleciona o plano a partir da página de valores.

### Compartilhamento social

- `3cd0f98` — reforça metadados do X e versiona a URL da imagem para renovar cache;
- `719955d` — passa a usar a MonteCarlo exata na imagem social e hospeda a fonte localmente;
- `59d1793` — adiciona imagem social de marca.

### Tipografia e identidade

- `e8e3c01` — substitui a fonte de títulos por Prata;
- `27fabe9` — teste anterior com Bodoni Moda, posteriormente substituído;
- `b7cf452` — alinha textos auxiliares e organiza tags de experiência.

### Contato e conteúdo

- `e0d6d67` — simplifica aviso do contato geral;
- `b508c95` — abre contato geral no compositor do Gmail;
- `8fdc3b1` — atualiza o fluxo da mentoria e separa contato por e-mail;
- `a3fa113` — refina credenciais profissionais e fluxos de contato.

### Layout e responsividade

- `f1e9805` — corrige overflow horizontal no mobile e alinha seções da home;
- `cc6faa0` — move o mapa de transformação para abaixo do conteúdo principal do hero;
- `f7a141a` — melhora o contraste dos títulos dos marcos.

### Hospedagem

- `a762f05` — configura deploy contínuo na Netlify.

## 27 de setembro de 2026

- `baf1823` — amplia e refina layout e estilos; adiciona Política de Privacidade e Regras e Condições;
- `51f1903` — atualiza FAQ, home, contato, planos, mentoria e componentes visuais.

## 20 de setembro de 2026

- `c72a189` — atualiza destinos de contato e refina interface e conteúdo;
- `43fa68e` — cria o site público da Mentoria da Fran e estabelece a separação do sistema privado.

## Informações que não puderam ser determinadas

- Não existem releases ou tags que permitam associar as mudanças a versões formais.
- O Git registra quando o código foi commitado, não necessariamente quando cada decisão de negócio foi tomada ou quando cada deploy ficou disponível ao público.
- Não há evidência no repositório de revisão jurídica formal dos documentos legais.


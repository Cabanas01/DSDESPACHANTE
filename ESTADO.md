# Estado do trabalho

## Rastreamento de navegação — 2026-10-25

Integrado Vercel Web Analytics globalmente no layout (`@vercel/analytics/react`). O rastreamento registra pageviews e navegação por rota sem criar dados pessoais no código. Deploy `dpl_AMazodC4GhTA6qisTxP7XHodP6kZ` está READY com o commit `3b377f7`. A consulta da API confirmou que Web Analytics ainda está desativado no projeto; é necessário ativá-lo uma vez no painel da Vercel para começar a coletar e visualizar os dados pelo iPhone.

## SEO local — Guarujá

Home com título/descrição locais, Open Graph/Twitter e JSON-LD LocalBusiness com endereço comercial, telefone, CNPJ, canais e catálogo dos oito serviços. Catálogo e detalhes de cursos agora têm metadados próprios, OG/Twitter e JSON-LD Course com preço e fornecedor; área administrativa marcada como noindex. Texto local em Sobre e Contato. Sem coordenadas, horários ou avaliações inventadas. TypeScript, 16 regressões, build e 2 testes do HTML gerado aprovados. Acesso a Search Console/GA4/Perfil da Empresa ainda não confirmado; Windsor.ai e Ahrefs sugeridos, sem instalação ou contratação pelo agente.

## Busca de cursos e dados comerciais fornecidos pelo usuário

Catálogo com pesquisa por nome/descrição/categoria/identificador, normalização de acentos, contagem anunciada, filtros selecionáveis de 44 px e ação para limpar busca vazia. Endereço atualizado para Alameda das Tulipas, 214, loja 1, Santo Antônio; CEP 11432-250. Rodapé com razão social e CNPJ informados pelo usuário; Facebook corrigido. Serviços ampliados para oito, incluindo CNH, multas/recursos, suspensão/cassação e indicação de condutor. Dados societários adicionais e condições de parcelamento não publicados. TypeScript, 16 testes e build aprovados. Novo teste de navegador em tests/catalog.browser.cjs passou em 390 e 1440 px. Publicação em andamento.

## Navegação por seção — 2026-10-25

Corrigido destaque que permanecia em Início durante toda a rolagem: agora acompanha Serviços, Sobre e Contato na home; Cursos permanece ativo no catálogo e detalhe. Atualizações agrupadas por requestAnimationFrame, listener passivo e limpeza ao sair da home. TypeScript, 16 testes e build passaram. Edge headless validou quatro seções em 390 e 1440 px e detalhe de curso; publicação em andamento.

## Identidade atual — amarelo/dourado da fachada

Pedido do usuário substitui a preferência anterior por marrom: amarelo/dourado predominante com preto e branco. Cabeçalho amarelo, cursos amarelos com texto preto, cards com faixa dourada e áreas escuras neutras. Mobile segue prioritário. Também corrigidos links de serviço (44 px), CTAs do hero (48 px) e menu horizontal com rolagem interna. Build, TypeScript e 16 testes aprovados. Navegador local: 360/390/768/1440 px sem overflow; menu 667×375 cabe na viewport e CTA acessível. Publicação desta revisão em andamento.

## Prioridade permanente: mobile primeiro

Pedido confirmado pelo usuário: priorizar celular, mantendo desktop. Nova revisão separa o carro do texto abaixo de 640 px e apresenta a imagem dos cursos em painel próprio, sem escurecimento excessivo. Typecheck, 16 testes e build aprovados. Edge headless: imagens visíveis carregadas e sem overflow em 360, 390 e 768 px; hero renderizado e sem overflow em 1440 px. Screenshot mobile inspecionado. Publicação desta revisão em andamento.

Atualização do ciclo de menu: validação funcional em navegador concluída via Playwright com Edge headless; build aprovado. Correção pronta para publicação. A falha anterior da ferramenta CUA foi contornada com navegador automatizado local.

## Ciclo UX/UI — 2026-10-25

Correção local do contraste do menu móvel; Escape fecha o painel e retorna o foco ao botão. Typecheck e 16 testes existentes passaram. Validação visual, build e publicação desta correção pendentes.

## Implementado localmente

- A raiz `/` agora apresenta a página institucional.
- A antiga composição de cursos foi transferida para `/cursos`.
- Detalhes de curso em `/cursos/[id]`, catálogo, valores e URLs Bludata permanecem inalterados.
- Cabeçalho, rodapé, contato por WhatsApp, serviços, chamada de cursos e movimento reduzido foram implementados.
- Links externos de atendimento e redes sociais foram protegidos para abertura em nova guia.
- O retorno de detalhe de curso foi corrigido para `/cursos#cursos`; os canônicos de `/` e `/cursos` foram separados.
- O sitemap passou a relacionar as 28 páginas de detalhes de cursos, além de `/` e `/cursos`.
- O cabeçalho destaca Início ou Cursos de acordo com a rota e informa o estado atual por `aria-current`.
- As 28 rotas de detalhes são pré-geradas; IDs inválidos retornam HTTP 404 e detalhes válidos têm metadados canônicos próprios.
- CTAs institucionais usam mensagem genérica de atendimento; CTAs de cursos preservam a mensagem de origem dos cursos.
- Endereço, telefone/WhatsApp e e-mail da DS foram confirmados na página oficial atual e incluídos no contato e no rodapé institucional.

## Evidência inicial

- Commit de origem: `ba59398`.
- Stack: Next.js 15, React 19, Tailwind e TypeScript.
- Cursos: 28 itens em `src/lib/courses.ts`, com links Bludata e WhatsApp.
- Rotas existentes: `/`, `/cursos/[id]` e `/admin/marketing-copy`.
- Branch de trabalho: `feat/ds-institutional-site` (derivada de `ba59398`).

## Próxima ação

### Task de melhoria visual — 2026-10-25

Concluída. A home institucional recebeu uma composição visual com imagem no hero, imagem institucional na seção Sobre, cards de serviços mais destacados e CTA para o Instagram oficial `@dsdespachante_`. O catálogo e os detalhes de cursos permanecem sem alterações. Typecheck, build e 16 testes de regressão passaram. O deployment de produção da Vercel foi marcado como READY no commit `2292b92179cd0235481c1aaef9dd75bd7db59c34`; `/`, `/cursos` e `/cursos/mopp-atualizacao` responderam HTTP 200 no domínio principal.

### Task de imagens reais — 2026-10-25

Concluída. A imagem de caminhão foi substituída por uma imagem de carro de passeio na orla de Guarujá. Também foram adicionadas imagens específicas de documentação veicular e estudo de trânsito, aplicadas nas seções Sobre e Cursos, e o cabeçalho foi ajustado para o padrão escuro da referência enviada. Typecheck, build e 16 testes passaram. O deployment de produção `dpl_A4yTpreo3q8wrfytADANjo839viC` está READY e a home confirma os três novos assets.

### Proposta visual detalhada — 2026-10-25

Em andamento. A home foi aproximada da proposta enviada com ordem de serviços, faixa “Como funciona” em quatro etapas e imagem de atendimento humano na seção Sobre. Typecheck, build e 16 testes passaram; falta publicar esta atualização.

Prévia hospedada e publicação permanecem pendentes: não há configuração de hospedagem no repositório. O domínio atual respondeu `Server: Vercel`, confirmando que ele já é servido pela plataforma. A conexão Vercel disponível retornou a conta incorreta (`dinheirodegraca013@gmail.com`) e não possui projeto identificado como DS Despachante (apenas `nexusteste`), que não será reutilizado. A tela de login foi aberta para a conta informada pelo usuário (`GuiTabanas3@gmail.com`); a próxima ação é autenticar essa conta e localizar o projeto correto. A versão local passou em testes, tipos, build e fluxo de retorno ao catálogo em servidor de produção local.

Checagem final: a tela da Vercel permanece no login, sem sessão autenticada. Nenhuma prévia hospedada, publicação, alteração de DNS ou produção foi realizada.

Foi solicitado código de verificação para `Guicabanas13@gmail.com`; a Vercel continua aguardando seu preenchimento. Sem essa etapa não é possível identificar nem acessar o projeto hospedado.

Após o login, a Vercel exibiu o modal obrigatório de decisão sobre 2FA. A criação da prévia está aguardando o usuário escolher configurar 2FA ou dispensar essa recomendação; essa decisão não foi tomada pelo agente.

O commit local `78a67cd` foi criado com a identidade fornecida pelo usuário e permanece isolado na branch `feat/ds-institutional-site`. O push direto foi recusado porque o terminal está autenticado em outra conta GitHub; a conexão GitHub integrada também não tem permissão de escrita neste repositório.

Prévia local disponível nesta sessão em `http://localhost:9015/`; ela não é pública e depende do processo local em execução.

A navegação por teclado inclui atalho para pular o cabeçalho e chegar diretamente ao conteúdo principal.

A validação mais recente em 390 × 844 confirmou o menu móvel acessível, seus destinos institucionais e a rota `/cursos` na versão de produção local.

Foram incluídos estados globais de carregamento, erro recuperável e página 404; no servidor de produção local, `/` retornou HTTP 200 e uma rota inexistente retornou HTTP 404.

Os 28 links de checkout Bludata do catálogo foram consultados somente em leitura e responderam HTTP 200.

No navegador de produção local, o filtro “Atualização”, o detalhe `mopp-atualizacao`, os links de inscrição e o retorno para `/cursos#cursos` foram validados.

O script de lint legada do Next.js requer configuração interativa e não foi considerado aprovado; a migração para ESLint CLI permanece fora desta alteração por exigir dependência e regras novas.

A Vercel foi autenticada na conta `cabanas01`, o aviso de 2FA foi dispensado a pedido do usuário e o projeto `dsdespachante` foi confirmado. A produção continua inalterada; a prévia depende apenas de autorização de escrita no GitHub para publicar a branch remota.

Alternativa verificada: a Vercel CLI local não possui sessão (`loggedIn: false`) nem projeto vinculado. Ela não será usada para enviar uma prévia sem autenticação explícita; produção, domínio e DNS seguem inalterados.

A credencial Git local da conta incorreta `dinheirodegraca013-spec` foi removida de forma direcionada. O Git Credential Manager agora não lista contas GitHub; a próxima ação é concluir o login interativo de `Cabanas01` e então publicar a branch de prévia. O conector GitHub do Codex permanece indisponível nesta sessão (erro `Unknown tool`).

Tentativas de login/push iniciadas pelo Git Credential Manager ficaram presas sem abrir interface de autenticação; os processos pendentes foram encerrados, sem alterar arquivos, commits, domínio, DNS ou produção. O login deve ser concluído em um terminal visível pelo usuário com `git credential-manager github login --username Cabanas01 --browser`.

## Atualização SEO — 2026-12-21

- Página `recurso-de-bafometro` revisada com base no CTB e na Resolução CONTRAN nº 1.031/2026, em vigor desde agosto de 2026; removida a referência à Resolução nº 432/2013 revogada.
- Conteúdo explica o escopo da avaliação administrativa, documentos, enquadramento e prazos, sem garantir resultado. Nenhuma alteração foi feita em cursos, preços ou checkouts.
- Implementação na branch `codex/seo-bafometro-atualizacao-contran`, commit `009f329`; integração em `main` pendente de PR e CI.

## SEO local — transferência de veículo (2026-12-21)

- [x] Reforçar a orientação comercial com débitos/restrições, TDV, documentos, vistoria e prazo legal, sem apresentar a DS como órgão público nem prometer prazo/resultado.
- [x] Vincular os passos ao serviço oficial do Detran-SP e cobrir o texto renderizado em teste.
- [x] Confirmar preservação dos 28 cursos e checkouts; typecheck e build aprovados; testes 23/23.
- Integração proposta na branch `codex/seo-transferencia-guaruja`; PR e CI ainda pendentes.


## SEO de licenciamento — 2026-12-21
A página de licenciamento explica o caráter anual do procedimento, a consulta de débitos e multas, a confirmação dos pagamentos antes do CRLV-e e direciona para o serviço oficial do Detran-SP. Não fixa preços ou prazos voláteis, nem promete emissão/liberação pela DS. Integrada na `main` pelo PR #7; rota pública verificada com HTTP 200 e conteúdo atualizado.

## Recurso de multas — 2026-12-21
A página descreve a sequência de notificação, recurso à JARI e eventual recurso ao CETRAN, diferencia o órgão autuador e remete ao serviço oficial do Detran-SP. Inclui prazo de 30 dias para o CETRAN conforme a página oficial e evita promessa de cancelamento. PR #8 integrado; a rota pública foi verificada com o texto novo e a fonte oficial.

## Consulta de IPVA e débitos — 2026-12-21
A página explica a consulta oficial de IPVA, multas, licenciamento e restrições no Detran-SP, inclusive o fluxo de acesso Gov.br para veículo registrado em CNPJ. Calendário e valores variáveis remetem à Secretaria da Fazenda; não foram inventados preços nem prazos. PR #9 integrado em `main` (commit `4a6b405`); depois da propagação, a rota pública confirmou o texto e a fonte oficial.

## Documentação e CRLV-e — 2026-12-21
A página agora explica emissão digital, confirmação de débitos/pagamentos, canais oficiais e acesso para veículo de empresa; aponta ao Detran-SP e relaciona licenciamento, IPVA e transferência. PR #10 integrado em `main` no commit `f8879f3`; rota pública e conteúdo atualizado confirmados após a propagação.

## Defesa de CNH suspensa — 2026-12-21
A página orienta a consultar processo, prazo e etapas no Detran-SP, e diferencia defesa inicial de recurso à JARI. Os prazos são atribuídos ao portal oficial e condicionados à notificação; sem promessa de resultado. A validação cobre conteúdo renderizado, tipos e testes antes do envio para `main`.

## Defesa em processo de cassação — 2026-12-21
A página explica a diferença entre cassação e suspensão, resume as hipóteses do art. 263 e o processo administrativo com defesa do art. 265, e encaminha aos passos e prazos indicados pelo Detran-SP. A redação não afirma que toda autuação causa cassação nem garante resultado.

## Recurso de bafômetro — revisão de conteúdo (2026-12-21)
A página diferencia as infrações dos arts. 165 e 165-A, orienta a conferir auto/notificação, órgão, fase e prazo, e explica que o pré-teste não pode fundamentar sozinho a autuação segundo a Resolução CONTRAN nº 1.031/2026. Texto não presume nulidade nem promete resultado. PR #14 integrado à main; typecheck, build e 26/26 testes aprovados. Produção confirmou HTTP 200 e os novos marcadores de conteúdo após a propagação.

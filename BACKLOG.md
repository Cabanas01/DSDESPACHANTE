# Backlog

- [x] Implementar SEO local na home: título, descrição, compartilhamento e LocalBusiness com dados informados.
- [x] Validar dados estruturados e canônico no HTML gerado.
- [ ] Medir consultas, impressões, cliques e desempenho local quando Search Console/Perfil da Empresa estiverem conectados.
- [x] Integrar Vercel Web Analytics para acompanhar pageviews por rota no painel móvel da Vercel.

- [x] Incluir busca por curso, normalização de acentos, contagem, estado vazio recuperável e filtros de 44 px.
- [x] Aplicar endereço comercial, CNPJ, razão social, Facebook e serviços informados pelo usuário.
- [x] Validar busca, filtro, detalhe e retorno no navegador mobile e desktop.

- [x] Fazer destaque do menu acompanhar seção visível no celular e desktop, preservando estado ativo dos cursos.

- [x] Aplicar preferência atual: dourado/amarelo predominante, preto e branco de apoio, baseada na fachada enviada.
- [x] Ampliar serviços para 44 px e CTAs da abertura para 48 px.
- [x] Garantir rolagem interna do menu em celular horizontal.

- [x] Priorizar permanentemente celular e validar desktop como complemento.
- [x] Corrigir corte do carro no hero móvel e tornar imagem de cursos visível em painel próprio.

- [x] Validar contraste computado, Escape e foco do menu móvel via navegador real (Edge headless).
- [x] Build da correção e verificação de overflow em 390 e 1440 px.

- [x] Corrigir herança de texto branco no menu móvel e implementar Escape com retorno de foco.
- [ ] Validar visualmente e publicar a correção do menu móvel.

- [x] Migrar catálogo atual para `/cursos`.
- [x] Criar home institucional e navegação.
- [x] Implementar responsividade, acessibilidade, animações e SEO básico.
- [x] Executar typecheck, build e validação visual local em desktop.
- [x] Isolar o desenvolvimento em branch local `feat/ds-institutional-site`.
- [x] Criar commit local `78a67cd` na branch `feat/ds-institutional-site`.
- [x] Revisar navegação e acesso aos cursos em viewport móvel (390 × 844), incluindo abertura do menu e rota `/cursos`.
- [x] Incluir estados de carregamento, erro recuperável e 404 para as rotas da aplicação.
- [x] Verificar, sem transação, a disponibilidade dos 28 destinos de checkout preservados.
- [x] Validar em navegador os filtros, detalhe e retorno ao catálogo de cursos.
- [ ] Preparar prévia — projeto correto `dsdespachante` localizado e conta `cabanas01` autenticada. A Vercel está liberada, mas falta permissão de escrita no GitHub para enviar a branch de preview.
- [ ] Migrar o lint interativo legado do Next.js para ESLint CLI — pendente de decisão para adicionar dependência e regras ao repositório.

## Task de melhoria visual — 2026-10-25

- [x] Atualizar composição visual do hero com imagem principal e painel complementar.
- [x] Melhorar cards de serviços e seção Sobre com imagem real da identidade existente.
- [x] Adicionar chamada para o Instagram oficial `@dsdespachante_`.
- [x] Corrigir URL do Instagram no rodapé e nos CTAs.
- [x] Preservar a área `/cursos` e seus 28 cursos.
- [x] Validar typecheck, build e regressão automatizada.
- [x] Publicar a revisão em produção e verificar o domínio.

## Task de imagens reais — 2026-10-25

- [x] Remover a imagem inadequada de caminhão do hero.
- [x] Criar imagem de carro na orla de Guarujá para a abertura.
- [x] Criar imagem de documentação e chave de carro para a seção Sobre.
- [x] Criar imagem de estudo de trânsito para a chamada de Cursos.
- [x] Validar typecheck, build e regressão de cursos.
- [x] Publicar esta nova revisão em produção.
- [x] Ajustar o cabeçalho para o padrão escuro sobre o hero da referência visual.
- [x] Aproximar a home da proposta visual com faixa “Como funciona” e imagem de atendimento.
- [ ] Publicar esta atualização da proposta visual.

## Dados pendentes (não usar como conteúdo)

- Horário de atendimento e telefone adicional, caso existam.
- Serviços efetivamente oferecidos, além da lista inicial de referência.

## SEO local — atualização normativa (2026-12-21)

- [x] Atualizar referência e conteúdo da página de recurso de bafômetro à Resolução CONTRAN nº 1.031/2026.
- [x] Preservar cursos, valores, inscrições e checkouts.
- [x] Validar typecheck, build e testes automatizados antes da integração.

## SEO local — transferência veicular (2026-12-21)

- [x] Expandir a página de transferência com requisitos atuais, rotas TDV/regular, documentos e prazo legal aplicável.
- [x] Validar a referência Detran-SP atualizada em 24/11/2026 e CTB, art. 233.
- [x] Preservar cursos, preços, inscrições e checkouts; rodar typecheck, build e testes automatizados.

- [x] Expandir a orientação de licenciamento com requisitos atuais e fonte oficial do Detran-SP, sem fixar valores ou prometer liberação.
- [x] Confirmar publicação da página de licenciamento após merge (HTTP 200; conteúdo e fonte oficial presentes). Acompanhar impressões/cliques pelo Search Console quando houver acesso.
- [x] Atualizar a página de recursos com as fases JARI/CETRAN e fonte oficial do Detran-SP; validar prazos, órgãos e ausência de garantias.
- [x] Confirmar a publicação da atualização de recursos após o PR #8 (texto JARI/CETRAN e link oficial visíveis no domínio). Medir impressões/cliques pelo Search Console quando houver acesso.
- [x] Expandir a orientação de IPVA com consulta oficial de débitos/restrições, acesso Gov.br e referência a calendário variável; sem publicar valores ou datas não confirmados.
- [x] Confirmar a publicação da atualização de IPVA após merge (texto Gov.br/CNPJ, orientação de calendário variável e fonte oficial visíveis). Medir impressões/cliques pelo Search Console quando houver acesso.
- [x] Expandir orientação de CRLV-e com canais oficiais, condição de pagamento confirmado e links internos para serviços relacionados; validar texto compilado.
- [x] Confirmar em produção a atualização de CRLV-e, fonte oficial e links relacionados após o PR #10.
- [x] Aprofundar a página de cassação com os fundamentos dos arts. 263 e 265 do CTB e o fluxo atual de defesa do Detran-SP.
- [x] Manter a página distinta da suspensão, testar o conteúdo renderizado e preservar cursos e checkouts.

- [x] Diferenciar arts. 165 e 165-A e explicar, com ressalvas, o papel do pré-teste na Resolução CONTRAN nº 1.031/2026; cobrir no teste do HTML gerado.

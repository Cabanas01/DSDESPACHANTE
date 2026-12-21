import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync('.next/server/app/index.html', 'utf8');

test('home publicada no build tem título e URL canônica locais', () => {
  assert.match(html, /<title>Despachante em Guarujá \| DS Despachante<\/title>/);
  assert.match(html, /rel="canonical" href="https:\/\/dsdespachanteguaruja.com.br\/?"/);
  assert.match(html, /property="og:image"/);
  assert.match(html, /<h1[^>]*>Despachante em Guarujá\.<br\s*\/><span[^>]*>Documentação sem complicação\.<\/span><\/h1>/);
  assert.match(html, /name="description" content="Despachante em Guarujá para transferência/);
  assert.match(html, /property="og:title" content="Despachante em Guarujá \| DS Despachante"/);
  assert.match(html, /property="og:description" content="Despachante em Guarujá para transferência/);
});

test('página de recursos mantém título, descrição e Open Graph alinhados', () => {
  const serviceHtml = readFileSync('.next/server/app/servicos/multas-e-recursos.html', 'utf8');
  assert.match(serviceHtml, /<title>Recurso de multa e assessoria de trânsito no Guarujá \| DS Despachante<\/title>/);
  assert.match(serviceHtml, /<h1[^>]*>Recurso de multa e assessoria de trânsito no Guarujá<\/h1>/);
  assert.match(serviceHtml, /property="og:title" content="Recurso de multa e assessoria de trânsito no Guarujá \| DS Despachante"/);
  assert.match(serviceHtml, /name="description" content="A DS Despachante orienta sobre defesa prévia e recursos administrativos de multas de trânsito/);
  assert.match(serviceHtml, /property="og:description" content="A DS Despachante orienta sobre defesa prévia e recursos administrativos de multas de trânsito/);
  assert.match(serviceHtml, /<title>Recurso de multa e assessoria de trânsito no Guarujá \| DS Despachante<\/title>/);
  assert.match(serviceHtml, /Notificação de Penalidade/);
  assert.match(serviceHtml, /não é necessário pagar a multa nem ter apresentado Defesa Prévia/);
  assert.match(serviceHtml, /recurso ao CETRAN/);
  assert.match(serviceHtml, /prazo de 30 dias contado da publicação ou notificação da decisão da JARI/);
  assert.match(serviceHtml, /não assegura resultado favorável/);
  assert.match(serviceHtml, /servicos\.sp\.gov\.br\/fcarta\/D80D8FE0-0B98-43E5-8453-C89F09CB0E84/);
  assert.match(serviceHtml, /href="\/servicos\/recurso-de-bafometro"/);
});

test('página de transferência explica requisitos e aponta para o Detran-SP', () => {
  const transfer = readFileSync('.next/server/app/servicos/transferencia-de-veiculo.html', 'utf8');
  assert.match(transfer, /Transferência de veículo no Guarujá/);
  assert.match(transfer, /Transferência Digital de Veículos/);
  assert.match(transfer, /art\. 233 do CTB prevê 30 dias/);
  assert.match(transfer, /servicos\.sp\.gov\.br\/fcarta\/859FFA63-4EEB-472A-843B-F9595D5AAA32/);
});

test('página de licenciamento explica condições do CRLV-e e aponta para o Detran-SP', () => {
  const licensing = readFileSync('.next/server/app/servicos/licenciamento.html', 'utf8');
  assert.match(licensing, /licenciamento anual é necessário para que o veículo possa circular/);
  assert.match(licensing, /débitos ou multas vinculados ao veículo/);
  assert.match(licensing, /confirmação dos pagamentos exigidos/);
  assert.match(licensing, /CRLV-e nos canais digitais oficiais/);
  assert.match(licensing, /servicos\.sp\.gov\.br\/fcarta\/1DD2C9F8-815F-49D4-9D47-F09885256ECE/);
});

test('página de documentação explica acesso ao CRLV-e e liga a serviços relacionados', () => {
  const crlv = readFileSync('.next/server/app/servicos/documentacao-e-crlv-e.html', 'utf8');
  assert.match(crlv, /Documentação veicular e CRLV-e no Guarujá/);
  assert.match(crlv, /documento digital de registro e licenciamento do veículo/);
  assert.match(crlv, /Após a confirmação dos pagamentos exigidos/);
  assert.match(crlv, /aplicativo CNH do Brasil/);
  assert.match(crlv, /veículo estiver registrado em nome de empresa/);
  assert.match(crlv, /impresso em papel A4/);
  assert.match(crlv, /servicos\.sp\.gov\.br\/fcarta\/1DD2C9F8-815F-49D4-9D47-F09885256ECE/);
  assert.match(crlv, /href="\/servicos\/licenciamento"/);
  assert.match(crlv, /href="\/servicos\/ipva-e-debitos"/);
});

test('página de IPVA explica consulta de débitos e encaminha a fonte oficial', () => {
  const ipva = readFileSync('.next/server/app/servicos/ipva-e-debitos.html', 'utf8');
  assert.match(ipva, /Consulta de IPVA e débitos veiculares no Guarujá/);
  assert.match(ipva, /situação do IPVA, multas, licenciamento e possíveis impedimentos/);
  assert.match(ipva, /O acesso exige conta Gov\.br/);
  assert.match(ipva, /registrado em nome de uma empresa/);
  assert.match(ipva, /placa e pelo RENAVAM/);
  assert.match(ipva, /calendário, valores e opções de pagamento do IPVA/);
  assert.match(ipva, /servicos\.sp\.gov\.br\/fcarta\/D787374E-5730-497F-8D3C-B9BD6BE2F4F8/);
  assert.match(ipva, /href="\/servicos\/licenciamento"/);
  assert.match(ipva, /href="\/servicos\/transferencia-de-veiculo"/);
});

test('páginas prioritárias de bafômetro e CNH têm conteúdo próprio e ligações internas', () => {
  const readService = (slug) => readFileSync(`.next/server/app/servicos/${slug}.html`, 'utf8');
  const breathalyzer = readService('recurso-de-bafometro');
  assert.match(breathalyzer, /<title>Recurso de bafômetro e Lei Seca no Guarujá \| DS Despachante<\/title>/);
  assert.match(breathalyzer, /art\. 165 do CTB trata de dirigir sob influência/);
  assert.match(breathalyzer, /art\. 165-A trata da recusa/);
  assert.match(breathalyzer, /caráter indicativo e, sozinho, não pode fundamentar a autuação/);
  assert.match(breathalyzer, /A recusa é uma infração autônoma/);
  assert.match(breathalyzer, /Resolução CONTRAN nº 1\.031\/2026/);
  assert.match(breathalyzer, /resolucao10312026\.pdf/);
  assert.match(breathalyzer, /href="\/servicos\/multas-e-recursos"/);

  const suspended = readService('cnh-suspensa');
  const revoked = readService('cassacao-cnh');
  assert.match(suspended, /<title>CNH suspensa: defesa administrativa no Guarujá \| DS Despachante<\/title>/);
  assert.match(suspended, /data-limite indicada/);
  assert.match(suspended, /apresentada por escrito/);
  assert.match(suspended, /servicos\.sp\.gov\.br\/fcarta\/9D0B9FCE-574B-4D4E-A38C-EB1BA36C7087/);
  assert.match(revoked, /<title>Cassação da CNH: defesa administrativa no Guarujá \| DS Despachante<\/title>/);
  assert.match(revoked, /art\. 263 do Código de Trânsito Brasileiro/);
  assert.match(revoked, /durante período de suspensão/);
  assert.match(revoked, /art\. 265 do CTB/);
  assert.match(revoked, /data-limite indicada na notificação/);
  assert.match(revoked, /servicos\.sp\.gov\.br\/fcarta\/9D0B9FCE-574B-4D4E-A38C-EB1BA36C7087/);
  assert.notEqual(suspended, revoked);
});

test('página geral de CNH orienta a consulta oficial e liga às páginas específicas', () => {
  const hub = readFileSync('.next/server/app/servicos/suspensao-e-cassacao.html', 'utf8');
  assert.match(hub, /Suspensão e cassação da CNH: entenda os processos no Guarujá/);
  assert.match(hub, /processo foi instaurado pelo Detran-SP/);
  assert.match(hub, /servicos\.sp\.gov\.br\/fcarta\/FBD4C02D-F04E-4C81-BE82-4F7B69E33D1D/);
  assert.match(hub, /href="\/servicos\/cnh-suspensa"/);
  assert.match(hub, /href="\/servicos\/cassacao-cnh"/);
});

test('JSON-LD renderizado identifica empresa, contato e endereço comercial', () => {
  const scripts = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
  const business = scripts.map(match => JSON.parse(match[1])).find(data => data['@type'] === 'LocalBusiness');
  assert.ok(business);
  assert.equal(business.address.addressLocality, 'Guarujá');
  assert.equal(business.address.streetAddress, 'Alameda das Tulipas, 214, loja 1');
  assert.equal(business.address.postalCode, '11432-250');
  assert.equal(business.telephone, '+5513991932590');
  assert.equal(business.taxID, '45.996.258/0002-09');
  assert.equal(business.hasOfferCatalog.itemListElement.length, 11);
  assert.ok(business.hasOfferCatalog.itemListElement.some(({ itemOffered }) => itemOffered.name === "Recurso de bafômetro e Lei Seca"));
  assert.equal(business.aggregateRating, undefined);
  assert.equal(business.openingHours, undefined);
  assert.match(html, /Santo Antônio/);
});

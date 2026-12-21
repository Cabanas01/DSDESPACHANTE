const site = new URL("https://dsdespachanteguaruja.com.br");
const timeoutMs = 15_000;
const requiredContent = new Map([
  ["/servicos/ipva-e-debitos", ["O acesso exige conta Gov.br.", "Secretaria da Fazenda de São Paulo"]],
  ["/servicos/documentacao-e-crlv-e", ["documento digital de registro e licenciamento", "canais oficiais do Detran-SP ou da Senatran"]],
]);

function normalizeUrl(value) {
  const url = new URL(value);
  url.search = "";
  url.hash = "";
  if (url.pathname !== "/") url.pathname = url.pathname.replace(/\/+$/, "");
  return url.href;
}

const sitemapResponse = await fetch(new URL("/sitemap.xml", site), {
  signal: AbortSignal.timeout(timeoutMs),
  cache: "no-store",
});
if (!sitemapResponse.ok) throw new Error(`Sitemap respondeu HTTP ${sitemapResponse.status}`);

const xml = await sitemapResponse.text();
const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, value]) =>
  new URL(value.replaceAll("&amp;", "&")),
);
if (urls.length === 0) throw new Error("Sitemap não contém URLs <loc>.");

const outsideSite = urls.filter((url) => url.origin !== site.origin);
if (outsideSite.length > 0) {
  throw new Error(`Sitemap contém URL fora do domínio: ${outsideSite.map(String).join(", ")}`);
}

let nextIndex = 0;
const failures = [];
async function checkWorker() {
  while (nextIndex < urls.length) {
    const url = urls[nextIndex++];
    const checkUrl = new URL(url);
    checkUrl.searchParams.set("seo-audit", Date.now().toString());

    try {
      const response = await fetch(checkUrl, {
        signal: AbortSignal.timeout(timeoutMs),
        cache: "no-store",
        redirect: "follow",
      });
      const html = await response.text();
      const title = html.match(/<title(?:\s[^>]*)?>([\s\S]*?)<\/title>/i)?.[1]?.trim();
      const canonical = html.match(/<link\b(?=[^>]*\brel=["']canonical["'])(?=[^>]*\bhref=["']([^"']+)["'])[^>]*>/i)?.[1];
      const robotsMeta = html.match(/<meta\b(?=[^>]*\bname=["']robots["'])(?=[^>]*\bcontent=["']([^"']+)["'])[^>]*>/i)?.[1];
      const canonicalMatches = canonical && normalizeUrl(new URL(canonical, url)) === normalizeUrl(url);
      const blockedByHeader = /\bnoindex\b/i.test(response.headers.get("x-robots-tag") ?? "");
      const blockedByMeta = /\bnoindex\b/i.test(robotsMeta ?? "");
      const reasons = [];

      if (!response.ok) reasons.push(`HTTP ${response.status}`);
      if (!title) reasons.push("title ausente");
      if (!canonical) reasons.push("canonical ausente");
      else if (!canonicalMatches) reasons.push(`canonical aponta para ${canonical}`);
      if (blockedByHeader || blockedByMeta) reasons.push("noindex detectado");
      for (const marker of requiredContent.get(url.pathname) ?? []) {
        if (!html.includes(marker)) reasons.push(`marcador de conteúdo esperado ausente: ${marker}`);
      }
      if (reasons.length > 0) failures.push(`${url.pathname}: ${reasons.join("; ")}`);
    } catch (error) {
      failures.push(`${url.pathname}: ${error.message}`);
    }
  }
}

await Promise.all(Array.from({ length: Math.min(6, urls.length) }, checkWorker));
console.log(`URLs verificadas: ${urls.length}`);
if (failures.length > 0) {
  for (const failure of failures) console.error(`::error::${failure}`);
  process.exitCode = 1;
} else {
  console.log("Todas respondem sem erros, têm título/canonical e não declaram noindex.");
}

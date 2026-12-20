import assert from "node:assert/strict";

// Run against `next start` so this checks actual HTTP output, without client JS.
const base = process.env.SEO_TEST_URL || "http://localhost:3000";
const configuredOrigin = new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://www.bloomchat.in");
if (configuredOrigin.hostname === "bloomchat.in") {
  configuredOrigin.hostname = "www.bloomchat.in";
  configuredOrigin.protocol = "https:";
  configuredOrigin.port = "";
}
const origin = configuredOrigin.origin;
const indexable = process.env.SEO_INDEXABLE !== "false" && (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production");
const paths = ["/", "/random-stranger-chat", "/dating", "/creators", "/privacy", "/terms"];
const titles = new Set();
const descriptions = new Set();
const verification = "4KQbFOe3WW3oQfD__BIg6wMnCMK7kJQsVa2f-RtTf00";
const absolute = (path) => new URL(path, origin).href;

function tags(html, name) {
  return [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, "g"))].map(([tag]) =>
    Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map(([, key, value]) => [key, value])));
}

for (const path of paths) {
  const response = await fetch(new URL(path, base));
  assert.equal(response.status, 200, path);
  assert.equal(response.redirected, false, `${path}: public SEO URLs must not redirect`);
  const html = await response.text();
  const title = html.match(/<title>(.*?)<\/title>/s)?.[1];
  assert.ok(title && !titles.has(title), `${path}: missing or duplicate title`);
  titles.add(title);
  const meta = tags(html, "meta");
  const content = (key) => meta.find((tag) => tag.name === key || tag.property === key)?.content;
  const description = content("description");
  assert.ok(description && !descriptions.has(description), `${path}: missing or duplicate description`);
  descriptions.add(description);
  const canonical = tags(html, "link").filter((tag) => tag.rel === "canonical");
  assert.equal(canonical.length, 1, `${path}: canonical count`);
  assert.equal(new URL(canonical[0].href).href, absolute(path), `${path}: canonical URL`);
  assert.equal(new URL(content("og:url")).href, absolute(path), `${path}: og:url`);
  assert.ok(content("og:image")?.startsWith(origin), `${path}: absolute preview image`);
  assert.equal(content("twitter:card"), "summary_large_image", path);
  assert.equal(content("google-site-verification"), verification, path);
  assert.equal(content("robots")?.includes("noindex"), !indexable, `${path}: indexability`);
  assert.equal((html.match(/<h1\b/g) || []).length, 1, `${path}: single H1 in server HTML`);
  assert.ok(html.includes('<main'), `${path}: main landmark`);
  const schemas = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map(([, value]) => JSON.parse(value));
  if (!['/privacy', '/terms'].includes(path)) {
    const graph = schemas.flatMap((schema) => schema["@graph"] || [schema]);
    assert.ok(graph.some((item) => item["@type"] === "WebPage" && item.url === absolute(path)), `${path}: page schema`);
    assert.ok(graph.some((item) => item["@type"] === (path === '/' ? 'WebSite' : 'BreadcrumbList')), `${path}: navigation schema`);
  }
  for (const feature of paths.slice(1, 4)) {
    assert.ok(html.includes(`href="${feature}"`), `${path}: crawlable link to ${feature}`);
  }
  console.log(`PASS ${path}: server HTML, metadata, canonical, headings, schema and links`);
}

const robotsResponse = await fetch(new URL("/robots.txt", base));
assert.equal(robotsResponse.status, 200);
const robots = await robotsResponse.text();
assert.ok(robots.includes(indexable ? `Sitemap: ${absolute('/sitemap.xml')}` : 'Disallow: /'));
if (!indexable) assert.ok(!robots.includes('Allow: /'), 'Preview must not allow the root path');
const sitemapResponse = await fetch(new URL("/sitemap.xml", base));
assert.equal(sitemapResponse.status, 200);
const sitemap = await sitemapResponse.text();
const locations = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, value]) => value);
assert.deepEqual(locations.sort(), (indexable ? paths.map(absolute) : []).sort());
assert.ok(!sitemap.includes('/api/'));
const image = await fetch(new URL("/opengraph-image", base));
assert.equal(image.status, 200);
assert.ok(image.headers.get('content-type')?.includes('image/png'));
const png = Buffer.from(await image.arrayBuffer());
assert.equal(png.readUInt32BE(16), 1200);
assert.equal(png.readUInt32BE(20), 630);
const api = await fetch(new URL("/api/health", base));
assert.ok(api.headers.get('x-robots-tag')?.includes('noindex'));
const missing = await fetch(new URL('/seo-check-missing-page', base));
assert.equal(missing.status, 404, 'Unknown routes must return real 404 responses');
console.log('PASS robots.txt, sitemap URLs, 1200×630 PNG, API noindex header and real 404');

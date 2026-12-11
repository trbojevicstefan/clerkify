import { readFile, readdir } from 'node:fs/promises';
import { relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'parse5';
import sax from 'sax';
import { canonicalPageUrl, isNoindexPage, isSitemapPage, SITE_ORIGIN } from '../src/lib/seo-policy.mjs';

const dist = resolve(process.argv[2] ?? fileURLToPath(new URL('../dist', import.meta.url)));
const sitemapIndex = `${SITE_ORIGIN}/sitemap-index.xml`;
const sitemapNamespace = 'http://www.sitemaps.org/schemas/sitemap/0.9';
const failures = new Set();
const warnings = new Set();
const fail = (location, message) => failures.add(`${location}: ${message}`);

function parseUrl(value, base, location) {
  try {
    return new URL(value, base);
  } catch {
    fail(location, `invalid URL: ${value}`);
  }
}

function filePath(url) {
  return decodeURIComponent(url.pathname).replace(/^\//, '');
}

function* elements(node) {
  if (node.tagName) yield node;
  for (const child of node.childNodes ?? []) yield* elements(child);
}

function attribute(node, name) {
  return node.attrs.find((entry) => entry.name === name && !entry.prefix)?.value;
}

function textContent(node) {
  return node.value ?? (node.childNodes ?? []).map(textContent).join('');
}

function exactlyOne(values, location, field) {
  if (values.length !== 1 || !values[0]?.trim()) {
    fail(location, `expected one nonempty ${field}; found ${values.length}`);
    return;
  }
  return values[0].trim();
}

function expectValue(values, expected, location, field) {
  const actual = exactlyOne(values, location, field);
  if (actual !== undefined && actual !== expected) {
    fail(location, `${field} is "${actual}"; expected "${expected}"`);
  }
}

function readSitemapLocs(xml, location, rootName, entryName) {
  const parser = sax.parser(true, { xmlns: true });
  const stack = [];
  const locs = [];
  let entryLocs;
  let text;
  parser.onopentag = (tag) => {
    if (stack.length === 0 && (tag.local !== rootName || tag.uri !== sitemapNamespace)) {
      fail(location, `expected an XML <${rootName}> in the sitemap namespace`);
    }
    stack.push(tag);
    if (stack.length === 2 && tag.local === entryName && tag.uri === sitemapNamespace) {
      entryLocs = [];
    }
    if (stack.length === 3 && entryLocs && tag.local === 'loc' && tag.uri === sitemapNamespace) {
      text = '';
    }
  };
  parser.ontext = parser.oncdata = (value) => {
    if (text !== undefined) text += value;
  };
  parser.onclosetag = () => {
    if (stack.length === 3 && text !== undefined) {
      entryLocs.push(text.trim());
      text = undefined;
    }
    if (stack.length === 2 && entryLocs) {
      const loc = exactlyOne(entryLocs, location, `<loc> inside <${entryName}>`);
      if (loc) locs.push(loc);
      entryLocs = undefined;
    }
    stack.pop();
  };
  try {
    parser.write(xml).close();
  } catch (error) {
    fail(location, `invalid XML: ${error.message}`);
  }
  if (!locs.length) fail(location, 'no sitemap entries');
  return locs;
}

function uniqueValue(seen, value, location, field) {
  if (!value) return;
  const key = value.toLowerCase().replace(/\s+/g, ' ');
  if (seen.has(key)) fail(location, `${field} is also used by ${seen.get(key)}`);
  else seen.set(key, location);
}

function collectSchemas(nodes, location) {
  const schemas = [];
  for (const node of nodes) {
    if (node.tagName !== 'script' || attribute(node, 'type') !== 'application/ld+json') continue;
    try {
      const data = JSON.parse(textContent(node));
      for (const schema of [data].flat()) {
        if (!schema || typeof schema !== 'object' || Array.isArray(schema)) {
          fail(location, 'JSON-LD must contain a schema object');
        } else {
          schemas.push(schema, ...([schema['@graph']].flat().filter(Boolean)));
        }
      }
    } catch (error) {
      fail(location, `invalid JSON-LD: ${error.message}`);
    }
  }
  return schemas;
}

async function main() {
  const entries = await readdir(dist, { recursive: true, withFileTypes: true }).catch((error) => {
    if (error.code === 'ENOENT') throw new Error(`Build directory missing: ${dist}. Run npm run build first.`);
    throw error;
  });
  const files = new Set(entries.filter((entry) => entry.isFile()).map((entry) =>
    relative(dist, resolve(entry.parentPath, entry.name)).split(sep).join('/'),
  ));
  const read = async (path) => {
    if (files.has(path)) return readFile(resolve(dist, path), 'utf8');
    fail(path, 'missing from the build');
    return '';
  };

  // Astro directory output represents public pages as path/index.html.
  const pages = new Map();
  for (const path of [...files].sort()) {
    if (!path.endsWith('.html')) continue;
    const url = canonicalPageUrl(`/${path}`);
    if (pages.has(url)) fail(path, `duplicate generated page for ${url}`);
    const nodes = [...elements(parse(await read(path)))];
    const head = [...elements(nodes.find((node) => node.tagName === 'head'))];
    pages.set(url, { path, nodes, head, links: new Set() });
  }

  const robots = await read('robots.txt');
  const sitemapDirectives = [...robots.matchAll(/^\s*Sitemap:\s*(\S+)/gim)].map((match) => match[1]);
  if (!sitemapDirectives.includes(sitemapIndex)) fail('robots.txt', `missing Sitemap: ${sitemapIndex}`);

  const listed = new Set();
  const indexEntries = readSitemapLocs(await read('sitemap-index.xml'), 'sitemap-index.xml', 'sitemapindex', 'sitemap');
  for (const entry of new Set(indexEntries)) {
    const url = parseUrl(entry, undefined, sitemapIndex);
    if (!url || url.origin !== SITE_ORIGIN || !url.pathname.endsWith('.xml') || url.search || url.hash) {
      fail(sitemapIndex, `invalid child sitemap: ${entry}`);
      continue;
    }
    const xml = await read(filePath(url));
    for (const loc of readSitemapLocs(xml, entry, 'urlset', 'url')) {
      if (listed.has(loc)) fail(entry, `duplicate sitemap URL: ${loc}`);
      listed.add(loc);
      if (!parseUrl(loc, undefined, entry) || !isSitemapPage(loc) || !pages.has(loc)) {
        fail(entry, `not a generated indexable canonical: ${loc}`);
      }
    }
  }
  if (new Set(indexEntries).size !== indexEntries.length) fail(sitemapIndex, 'duplicate child sitemap URL');

  for (const path of ['favicon.ico', 'insights/rss.xml', 'llms.txt']) {
    if (!files.has(path)) fail(path, 'missing from the build');
  }

  const titles = new Map();
  const descriptions = new Map();
  let indexable = 0;
  let breadcrumbs = 0;
  for (const [url, page] of pages) {
    const { path, nodes, head, links } = page;
    const metadata = (field) => head.filter((node) => node.tagName === 'meta'
      && (attribute(node, 'name') ?? attribute(node, 'property'))?.toLowerCase() === field)
      .map((node) => attribute(node, 'content'));
    const tagLinks = (rel) => head.filter((node) => node.tagName === 'link'
      && attribute(node, 'rel')?.toLowerCase().split(/\s+/).includes(rel))
      .map((node) => attribute(node, 'href'));

    const excluded = isNoindexPage(new URL(url).pathname);
    const noindex = ['robots', 'googlebot'].flatMap(metadata).some((value) =>
      value?.toLowerCase().split(/[\s,]+/).some((token) => token === 'noindex' || token === 'none'),
    );
    expectValue(tagLinks('canonical'), url, path, 'canonical');
    if (noindex !== excluded) fail(path, excluded ? 'excluded page is missing noindex' : 'public page declares noindex');

    const schemas = collectSchemas(nodes, path);
    const trails = schemas.filter((schema) => schema['@type'] === 'BreadcrumbList');
    if (trails.length > 1) fail(path, 'multiple BreadcrumbList objects');
    for (const trail of trails) {
      breadcrumbs++;
      const items = trail.itemListElement;
      if (!Array.isArray(items) || items.length < 2) {
        fail(path, 'BreadcrumbList needs at least two items');
        continue;
      }
      for (const [index, item] of items.entries()) {
        if (item?.['@type'] !== 'ListItem' || item.position !== index + 1
          || typeof item.name !== 'string' || !item.name.trim() || !pages.has(item.item)) {
          fail(path, `invalid BreadcrumbList item at position ${index + 1}`);
        }
      }
      if (items.at(-1)?.item !== url) fail(path, `final breadcrumb must be ${url}`);
    }

    if (excluded) continue;
    indexable++;
    if (!listed.has(url)) fail(path, `missing sitemap entry: ${url}`);
    const title = exactlyOne(head.filter((node) => node.tagName === 'title').map(textContent), path, 'title');
    const description = exactlyOne(metadata('description'), path, 'meta description');
    uniqueValue(titles, title, path, 'title');
    uniqueValue(descriptions, description, path, 'meta description');
    if (title?.length > 65) warnings.add(`${path}: title exceeds 65 characters`);
    if (description?.length > 165) warnings.add(`${path}: description exceeds 165 characters`);
    expectValue(metadata('og:url'), url, path, 'og:url');

    const socialImage = exactlyOne(metadata('og:image'), path, 'og:image');
    if (socialImage) {
      const image = parseUrl(socialImage, undefined, path);
      if (image && (image.origin !== SITE_ORIGIN || !files.has(filePath(image)))) {
        fail(path, `missing local Open Graph image: ${socialImage}`);
      }
    }

    for (const node of nodes) {
      const href = node.tagName === 'a' ? attribute(node, 'href') : undefined;
      const src = ['img', 'source'].includes(node.tagName) ? attribute(node, 'src') : undefined;
      const srcset = ['img', 'source'].includes(node.tagName) ? attribute(node, 'srcset') : undefined;
      const images = srcset && !srcset.trimStart().startsWith('data:')
        ? srcset.split(',').map((candidate) => candidate.trim().split(/\s+/)[0]).filter(Boolean)
        : [];
      for (const value of [href, src, ...images].filter(Boolean)) {
        const target = parseUrl(value, url, path);
        if (!target || target.origin !== SITE_ORIGIN) continue;
        const canonical = canonicalPageUrl(target.pathname);
        if (href === value && pages.has(canonical)) {
          links.add(canonical);
          if (target.hash && !pages.get(canonical).nodes.some((item) =>
            attribute(item, 'id') === decodeURIComponent(target.hash.slice(1)))) {
            fail(path, `broken internal anchor: ${value}`);
          }
        } else if (!files.has(filePath(target))) {
          fail(path, `missing internal link or asset: ${value}`);
        }
      }
    }
  }

  const home = `${SITE_ORIGIN}/`;
  const reachable = new Set([home]);
  const queue = [home];
  for (const page of queue) {
    for (const target of pages.get(page)?.links ?? []) {
      if (reachable.has(target)) continue;
      reachable.add(target);
      queue.push(target);
    }
  }
  for (const url of listed) {
    if (!reachable.has(url)) fail(url, 'no internal link path from the homepage');
  }

  for (const warning of warnings) console.warn(`Warning: ${warning}`);
  for (const failure of failures) console.error(`Error: ${failure}`);
  if (failures.size) {
    console.error(`SEO checks failed with ${failures.size} error(s).`);
    process.exitCode = 1;
  } else {
    console.log(`SEO checks passed: ${indexable} indexable URLs, ${listed.size} sitemap entries, ${breadcrumbs} breadcrumb trails.`);
  }
}

main().catch((error) => {
  console.error(`SEO checks failed: ${error.message}`);
  process.exitCode = 1;
});

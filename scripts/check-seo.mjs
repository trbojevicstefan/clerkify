import { readFile, readdir, writeFile } from 'node:fs/promises';
import { relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'parse5';
import sax from 'sax';
import { canonicalPageUrl, isNoindexPage, isSitemapPage, SITE_ORIGIN } from '../src/lib/seo-policy.mjs';

import { isEditorialDate } from '../src/lib/editorial-date.mjs';
import { successStoryVideos, videoObject, videoSitemapNamespace, videoSitemapPath } from '../src/data/success-story-videos.mjs';

const args = process.argv.slice(2);
const inventoryFlag = args.indexOf('--inventory');
const inventoryOutput = inventoryFlag === -1 ? undefined : args.splice(inventoryFlag, 2)[1];
if (inventoryFlag !== -1 && !inventoryOutput) throw new Error('--inventory requires an output filename');
const dist = resolve(args[0] ?? fileURLToPath(new URL('../dist', import.meta.url)));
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

function readXmlFields(xml, location, rootName, namespace, entryPath, fieldNames, namespaces = {}) {
  const nameOf = (tag) => tag.uri === namespace ? tag.local :
    namespaces[tag.uri] && `${namespaces[tag.uri]}:${tag.local}`;
  const parser = sax.parser(true, { xmlns: true });
  const stack = [];
  const entries = [];
  let entry;
  let field;
  parser.onopentag = (tag) => {
    if (stack.length === 0 && (tag.local !== rootName || tag.uri !== namespace)) {
      fail(location, `expected XML root <${rootName}>`);
    }
    stack.push(tag);
    if (stack.length === entryPath.length && stack.every((item, i) =>
      nameOf(item) === entryPath[i])) {
      entry = {};
    }
    const key = nameOf(tag);
    if (entry && stack.length === entryPath.length + 1 && fieldNames.includes(key)) {
      field = { key, value: '', attributes: tag.attributes };
    }
  };
  parser.ontext = parser.oncdata = (value) => {
    if (field) field.value += value;
  };
  parser.onclosetag = () => {
    if (stack.length === entryPath.length + 1 && field) {
      (entry[field.key] ??= []).push(field);
      field = undefined;
    }
    if (stack.length === entryPath.length && entry) {
      entries.push(entry);
      entry = undefined;
    }
    stack.pop();
  };
  try {
    parser.write(xml).close();
  } catch (error) {
    fail(location, `invalid XML: ${error.message}`);
  }
  if (!entries.length) fail(location, 'no XML entries');
  return entries;
}

function fieldValues(entry, key) {
  return (entry[key] ?? []).map((field) => field.value.trim());
}

function sitemapEntries(xml, location, root, entry) {
  return readXmlFields(xml, location, root, sitemapNamespace, [root, entry], ['loc', 'lastmod']);
}

function checkVideoSitemap(xml, pages, files, listed) {
  const fields = {
    'video:thumbnail_loc': (video) => video.thumbnailUrl,
    'video:title': (video) => video.name,
    'video:description': (video) => video.description,
    'video:content_loc': (video) => video.contentUrl,
    'video:duration': (video) => String(video.durationSeconds),
    'video:publication_date': (video) => video.uploadDate,
  };
  const namespaces = { [videoSitemapNamespace]: 'video' };
  const rows = readXmlFields(xml, videoSitemapPath, 'urlset', sitemapNamespace, ['urlset', 'url'],
    ['loc', 'video:video'], namespaces);
  const cuts = readXmlFields(xml, videoSitemapPath, 'urlset', sitemapNamespace, ['urlset', 'url', 'video:video'],
    Object.keys(fields), namespaces);
  if (rows.length !== successStoryVideos.length) fail(videoSitemapPath, 'unexpected number of watch-page URLs');
  let cutIndex = 0;
  for (const [index, { url, videos }] of successStoryVideos.entries()) {
    const row = rows[index] ?? {};
    expectValue(fieldValues(row, 'loc'), url, videoSitemapPath, 'watch-page URL');
    if (fieldValues(row, 'video:video').length !== videos.length) fail(url, 'video sitemap entry count differs');
    if (!listed.has(url)) fail(url, 'video watch page is missing from the main sitemap');

    const page = pages.get(url);
    const schemas = page ? collectSchemas(page.head, page.path).filter((item) => item['@type'] === 'VideoObject') : [];
    if (schemas.length !== videos.length) fail(url, 'unexpected number of VideoObject schemas');
    for (const video of videos) {
      const cut = cuts[cutIndex++] ?? {};
      for (const [field, value] of Object.entries(fields)) {
        expectValue(fieldValues(cut, field), value(video), url, field);
      }
      const expected = videoObject(video, url);
      const schema = schemas.find((item) => item['@id'] === expected['@id']);
      for (const [key, value] of Object.entries(expected)) {
        if (JSON.stringify(schema?.[key]) !== JSON.stringify(value)) fail(url, `unexpected VideoObject ${key} for ${video.playerId}`);
      }
      const thumbnail = new URL(video.thumbnailUrl);
      const player = page?.nodes.find((node) => node.tagName === 'video' && attribute(node, 'id') === video.playerId);
      if (!player || attribute(player, 'poster') !== thumbnail.pathname || !files.has(filePath(thumbnail))) {
        fail(url, `missing player or thumbnail for ${video.playerId}`);
      }
    }
  }
  if (cuts.length !== cutIndex) fail(videoSitemapPath, 'unexpected number of video entries');
  return cuts.length;
}

function checkRss(xml, articles) {
  const path = 'insights/rss.xml';
  const channels = readXmlFields(xml, path, 'rss', '', ['rss', 'channel'], ['title', 'link', 'description']);
  if (channels.length !== 1) fail(path, 'expected exactly one RSS channel');
  if (channels[0]) {
    expectValue(fieldValues(channels[0], 'link'), `${SITE_ORIGIN}/insights/`, path, 'RSS channel link');
    for (const field of ['title', 'description']) exactlyOne(fieldValues(channels[0], field), path, `RSS channel ${field}`);
  }
  const items = readXmlFields(xml, path, 'rss', '', ['rss', 'channel', 'item'],
    ['title', 'link', 'guid', 'pubDate', 'description']);
  const links = new Set();
  const guids = new Set();
  for (const item of items) {
    const link = exactlyOne(fieldValues(item, 'link'), path, 'RSS item link');
    const guid = exactlyOne(fieldValues(item, 'guid'), path, 'RSS item GUID');
    const date = exactlyOne(fieldValues(item, 'pubDate'), path, 'RSS item pubDate');
    for (const field of ['title', 'description']) exactlyOne(fieldValues(item, field), path, `RSS item ${field}`);
    if (!link || !guid || !date) continue;
    if (links.has(link)) fail(path, `duplicate RSS link: ${link}`);
    if (guids.has(guid)) fail(path, `duplicate RSS GUID: ${guid}`);
    links.add(link);
    guids.add(guid);
    if (guid !== link || item.guid[0].attributes.isPermaLink?.value !== 'true') {
      fail(path, `RSS GUID must be the item permalink: ${link}`);
    }
    const published = articles.get(link);
    if (!published) fail(path, `RSS link is not a canonical Insight: ${link}`);
    else {
      const parsed = new Date(date);
      if (Number.isNaN(parsed.getTime()) || parsed.toUTCString() !== date || parsed.toISOString().slice(0, 10) !== published) {
        fail(path, `RSS pubDate does not match publication date: ${link}`);
      }
    }
  }
  for (const url of articles.keys()) {
    if (!links.has(url)) fail(path, `missing RSS item: ${url}`);
  }
  return items.length;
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
    const main = nodes.find((node) => node.tagName === 'main');
    pages.set(url, { path, nodes, head, mainNodes: new Set(main ? elements(main) : []), links: new Set(), contextualLinks: new Set() });
  }

  const robots = await read('robots.txt');
  const sitemapDirectives = [...robots.matchAll(/^\s*Sitemap:\s*(\S+)/gim)].map((match) => match[1]);
  if (!sitemapDirectives.includes(sitemapIndex)) fail('robots.txt', `missing Sitemap: ${sitemapIndex}`);

  if (!sitemapDirectives.includes(`${SITE_ORIGIN}/${videoSitemapPath}`)) {
    fail('robots.txt', `missing Sitemap: ${SITE_ORIGIN}/${videoSitemapPath}`);
  }

  const listed = new Map();
  const indexEntries = sitemapEntries(await read('sitemap-index.xml'), 'sitemap-index.xml', 'sitemapindex', 'sitemap')
    .map((entry) => exactlyOne(fieldValues(entry, 'loc'), sitemapIndex, 'child sitemap location')).filter(Boolean);
  for (const entry of new Set(indexEntries)) {
    const url = parseUrl(entry, undefined, sitemapIndex);
    if (!url || url.origin !== SITE_ORIGIN || !url.pathname.endsWith('.xml') || url.search || url.hash) {
      fail(sitemapIndex, `invalid child sitemap: ${entry}`);
      continue;
    }
    const xml = await read(filePath(url));
    for (const item of sitemapEntries(xml, entry, 'urlset', 'url')) {
      const loc = exactlyOne(fieldValues(item, 'loc'), entry, 'page location');
      if (!loc) continue;
      if (listed.has(loc)) fail(entry, `duplicate sitemap URL: ${loc}`);
      const dates = fieldValues(item, 'lastmod');
      // The sitemap serializer may emit the verified date as UTC midnight.
      const lastmod = dates[0]?.replace(/T00:00:00(?:\.000)?Z$/, '');
      if (dates.length > 1 || (dates.length && !isEditorialDate(lastmod))) fail(loc, 'invalid sitemap lastmod');
      listed.set(loc, lastmod);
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
  const articles = new Map();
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
    const pathname = new URL(url).pathname;
    const isArticle = /^\/insights\/[^/]+\/$/.test(pathname);
    expectValue(metadata('og:type'), isArticle ? 'article' : 'website', path, 'og:type');
    if (pathname === '/insights/') {
      const feeds = head.filter((node) => node.tagName === 'link' && attribute(node, 'rel') === 'alternate'
        && attribute(node, 'type') === 'application/rss+xml').map((node) => attribute(node, 'href'));
      expectValue(feeds, `${SITE_ORIGIN}/insights/rss.xml`, path, 'RSS autodiscovery URL');
    }
    const article = schemas.find((schema) => schema['@type'] === 'Article');
    if (isArticle) {
      if (!article || !isEditorialDate(article.datePublished)) fail(path, 'missing valid Article datePublished');
      else {
        articles.set(url, article.datePublished);
        expectValue(metadata('article:published_time'), article.datePublished, path, 'article:published_time');
        expectValue(metadata('article:section'), article.articleSection, path, 'article:section');
        if (article.dateModified !== undefined) {
          if (!isEditorialDate(article.dateModified) || article.dateModified <= article.datePublished) {
            fail(path, 'dateModified must be later than datePublished');
          }
          expectValue(metadata('article:modified_time'), article.dateModified, path, 'article:modified_time');
        } else if (metadata('article:modified_time').length) {
          fail(path, 'article:modified_time without a verified revision');
        }
      }
      if (trails.length !== 1) fail(path, 'expected one Insight BreadcrumbList');
      const coverPath = `images/insights/${pathname.split('/')[2]}.webp`;
      if (files.has(coverPath)) {
        expectValue(metadata('og:image'), `${SITE_ORIGIN}/${coverPath}`, path, 'Insight cover');
        expectValue(metadata('og:image:width'), '1600', path, 'Insight cover width');
        expectValue(metadata('og:image:height'), '900', path, 'Insight cover height');
      }
      if (article) {
        expectValue(metadata('og:image'), article.image, path, 'Article sharing image');
        expectValue(metadata('twitter:image'), article.image, path, 'X sharing image');
        exactlyOne(metadata('og:image:alt'), path, 'og:image:alt');
      }
    }
    if (listed.get(url) !== article?.dateModified) fail(path, 'sitemap lastmod differs from verified Article dateModified');

    page.metadata = {
      canonical: tagLinks('canonical')[0], title, description, ogUrl: metadata('og:url')[0],
      robots: metadata('robots')[0] ?? 'index, follow', schema: schemas.map((item) => item['@type']).filter(Boolean),
    };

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
          if (page.mainNodes.has(node)) page.contextualLinks.add(canonical);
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
  const depth = new Map([[home, 0]]);
  const incoming = new Map([...listed.keys()].map((url) => [url, new Set()]));
  const contextualIncoming = new Map([...listed.keys()].map((url) => [url, new Set()]));
  for (const [from, page] of pages) {
    if (!listed.has(from)) continue;
    for (const to of page.links) if (to !== from) incoming.get(to)?.add(from);
    for (const to of page.contextualLinks) if (to !== from) contextualIncoming.get(to)?.add(from);
  }
  const queue = [home];
  for (const page of queue) {
    for (const target of pages.get(page)?.links ?? []) {
      if (!listed.has(target) || depth.has(target)) continue;
      depth.set(target, depth.get(page) + 1);
      queue.push(target);
    }
  }
  for (const url of listed.keys()) {
    if (!depth.has(url)) fail(url, 'no internal link path from the homepage');
  }

  const videoCount = checkVideoSitemap(await read(videoSitemapPath), pages, files, listed);
  const rssCount = checkRss(await read('insights/rss.xml'), articles);
  const llms = await read('llms.txt');
  for (const [, value] of llms.matchAll(/\]\((https?:\/\/[^)]+)\)/g)) {
    const url = parseUrl(value, undefined, 'llms.txt');
    if (url?.origin === SITE_ORIGIN && !listed.has(url.href) && !files.has(filePath(url))) {
      fail('llms.txt', `missing canonical page or asset: ${value}`);
    }
  }
  if (!failures.size && inventoryOutput) {
    const inventory = [...listed.keys()].sort().map((url) => {
      const page = pages.get(url);
      const pathname = new URL(url).pathname;
      return {
        url, family: pathname.split('/')[1] || 'home', path: page.path, ...page.metadata,
        lastmod: listed.get(url) ?? null, depthFromHome: depth.get(url),
        inboundCount: incoming.get(url).size, inboundFrom: [...incoming.get(url)].sort(),
        contextualInboundCount: contextualIncoming.get(url).size, contextualInboundFrom: [...contextualIncoming.get(url)].sort(),
      };
    });
    await writeFile(inventoryOutput, `${JSON.stringify(inventory, null, 2)}\n`);
  }

  for (const warning of warnings) console.warn(`Warning: ${warning}`);
  for (const failure of failures) console.error(`Error: ${failure}`);
  if (failures.size) {
    console.error(`SEO checks failed with ${failures.size} error(s).`);
    process.exitCode = 1;
  } else {
    console.log(`SEO checks passed: ${indexable} indexable URLs, ${listed.size} sitemap entries, ${breadcrumbs} breadcrumb trails, ${rssCount} RSS items, ${videoCount} video entries.`);
  }
}

main().catch((error) => {
  console.error(`SEO checks failed: ${error.message}`);
  process.exitCode = 1;
});

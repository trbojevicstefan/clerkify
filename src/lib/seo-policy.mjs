export const SITE_ORIGIN = 'https://clerkify.io';

/** @param {string} path */
export function canonicalPageUrl(path) {
  const { pathname } = new URL(path, SITE_ORIGIN);
  const route = pathname
    .replace(/\/index\.html\/?$/, '/')
    .replace(/^\/(404|500)\.html$/, '/$1')
    .replace(/\/+$/, '');
  return `${SITE_ORIGIN}${route}/`;
}

/** @param {string} pathname */
export function isNoindexPage(pathname) {
  return /^\/(?:404|500)(?:\/|\.html)?$/.test(pathname) || /^\/dev(?:\/|$)/.test(pathname);
}

/** @param {string} href */
export function isSitemapPage(href) {
  const { pathname } = new URL(href);
  return href === canonicalPageUrl(pathname) && !isNoindexPage(pathname);
}

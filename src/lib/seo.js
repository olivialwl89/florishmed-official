export const SITE_URL = 'https://florishmedchina.com';
export const HOME_TITLE = 'FlorishMed China | China Hospital Navigation for International Visitors';
export const HOME_DESCRIPTION = 'FlorishMed China helps international visitors, expats, and global patients understand hospital options, appointment routes, payment methods, and practical access to medical care in China.';
export function canonicalUrl(pathname) {
  const clean = pathname.replace(/\/index\.html$/, '/').replace(/\/+$/, '');
  return new URL(clean ? clean + '/' : '/', SITE_URL).href;
}
// Empty draft topics are excluded from indexing until real content is added.
export function isPublishedArticle(post) {
  return typeof post.content === 'string' && post.content.replace(/<[^>]*>/g, '').trim().length > 0;
}

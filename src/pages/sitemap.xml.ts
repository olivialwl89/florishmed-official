import { blogPosts } from '../data/blogData.js';
import { canonicalUrl, isPublishedArticle } from '../lib/seo.js';
export const prerender = true;
export function GET() {
  const paths = ['/', '/blog/', '/contact/', ...blogPosts.filter(isPublishedArticle).map(post => '/blog/' + post.slug + '/')];
  const escape = (value: string) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
  const xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + paths.map(path => '  <url><loc>' + escape(canonicalUrl(path)) + '</loc></url>').join('\n') + '\n</urlset>\n';
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}

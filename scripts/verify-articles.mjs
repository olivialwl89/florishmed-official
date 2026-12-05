import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import { blogPosts } from '../src/data/blogData.js';
import { canonicalUrl } from '../src/lib/seo.js';
const list = await fs.readFile(new URL('../dist/blog/index.html', import.meta.url), 'utf8');
const results=[];
for(const post of blogPosts) {
 const html=await fs.readFile(new URL('../dist/blog/'+post.slug+'/index.html',import.meta.url),'utf8');
 const text=post.content.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
 assert(text.split(' ').length>300,'Article must have substantive content: '+post.slug);
 assert(post.sources.length>=4);
 assert(!html.includes('src="undefined"'));
 assert(html.includes('Official sources and further reading'));
 assert(html.includes('Scope of this guide'));
 assert(html.includes('content="index, follow"'));
 assert.equal((html.match(/<h1[ >]/g)||[]).length,1);
 const data=JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
 assert.equal(data['@type'],'BlogPosting');assert.equal(data.headline,post.title);
 assert.equal(data.mainEntityOfPage,canonicalUrl('/blog/'+post.slug+'/'));
 assert.equal(data.citation.length,post.sources.length);
 assert(list.includes('href="/blog/'+post.slug+'/"'));
 for(const source of post.sources){assert(source.url.startsWith('https://'));assert(html.includes(source.url.replaceAll('&','&amp;'))||html.includes(source.url));}
 results.push({slug:post.slug,words:text.split(' ').length,sources:post.sources.length});
}
console.log(JSON.stringify(results,null,2));

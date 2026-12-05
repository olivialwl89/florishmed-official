import { blogPosts } from '../src/data/blogData.js';
for (const url of ['https://florishmedchina.com/robots.txt','https://florishmedchina.com/sitemap.xml','https://www.florishmedchina.com/blog/?seo_check=1','http://florishmedchina.com/contact/?seo_check=1', ...['/','/blog/','/contact/',...blogPosts.map(p=>'/blog/'+p.slug+'/')].map(p=>'https://florishmedchina.com'+p)]) {
 const r=await fetch(url,{redirect:'manual'});const body=await r.text();
 console.log(JSON.stringify({url,status:r.status,location:r.headers.get('location'),xRobots:r.headers.get('x-robots-tag'),contentType:r.headers.get('content-type'),title:body.match(/<title>(.*?)<\/title>/)?.[1],canonical:body.match(/<link[^>]+rel="canonical"[^>]*>/)?.[0],description:body.match(/<meta[^>]+name="description"[^>]*>/)?.[0],robots:body.match(/<meta[^>]+name="robots"[^>]*>/)?.[0],h1Count:(body.match(/<h1[ >]/g)||[]).length,...(url.endsWith('.txt')||url.endsWith('.xml')?{body}: {})}));
}

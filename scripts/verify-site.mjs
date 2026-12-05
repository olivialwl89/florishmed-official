import {readFile,readdir,stat} from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {blogPosts} from '../src/data/blogData.js';
import {cities} from '../src/data/cities.js';
const base=path.resolve('dist');
const walk=async(dir)=>{const result=[];for(const ent of await readdir(dir,{withFileTypes:true})){const p=path.join(dir,ent.name);if(ent.isDirectory())result.push(...await walk(p));else result.push(p);}return result;};
const files=await walk(base);
const htmlFiles=files.filter(p=>p.endsWith('.html'));
const decode=s=>s.replaceAll('&amp;','&').replaceAll('&quot;','"').replaceAll('&#39;',"'");
const attrs=tag=>Object.fromEntries(Array.from(tag.matchAll(/([\w:-]+)\s*=\s*["']([^"']*)["']/g),m=>[m[1],decode(m[2])]));
const docs=new Map();
for(const file of htmlFiles){const html=await readFile(file,'utf8');docs.set(file,{html,ids:new Set(Array.from(html.matchAll(/\bid="([^"]+)"/g),m=>m[1]))});}
let checkedLinks=0;
for(const [file,{html}] of docs){
 const relative=path.relative(base,file).replaceAll('\\','/');
 const url=relative==='index.html'?'/':relative==='404.html'?'/404.html':'/'+relative.replace(/index\.html$/,'');
 assert.match(html,/<html lang="en">/,relative+': English language');
 assert.equal((html.match(/<h1[\s>]/g)||[]).length,1,relative+': exactly one H1');
 assert.match(html,/<title>[^<]+FlorishMed China<\/title>/,relative+': title');
 assert.match(html,/<meta name="description" content="[^"]+"/,relative+': description');
 if(relative!=='404.html')assert(html.includes('https://florishmedchina.com'+url),relative+': canonical URL');
 assert(!/Legal Staff|ObraSalud|Placeholder guide|Artículos|Volver al|trusted by thousands|placehold\.co/i.test(html),relative+': old templates');
 for(const tag of html.match(/<(?:a|img|script|link)\b[^>]*>/g)||[]){
  const a=attrs(tag),raw=a.href||a.src;
  if(tag.startsWith('<img')){assert(a.alt?.trim(),relative+': image alt');assert(a.width&&a.height,relative+': image size');}
  if(!raw || /^(?:mailto:|tel:|https?:|data:)/.test(raw))continue;
  const u=new URL(raw,'https://florishmedchina.com'+url);
  const target=path.join(base,decodeURIComponent(u.pathname));
  const resolved=u.pathname.endsWith('/')?path.join(target,'index.html'):path.extname(target)?target:path.join(target,'index.html');
  assert((await stat(resolved).catch(()=>null))?.isFile(),relative+': missing '+raw);
  if(u.hash){const doc=docs.get(resolved);assert(doc?.ids.has(decodeURIComponent(u.hash.slice(1))),relative+': missing fragment '+raw);}
  checkedLinks++;
 }
}
const required=['/','/services/','/cities/','/blog/','/about/','/faq/','/contact/','/privacy-policy/','/terms-of-service/','/medical-disclaimer/',...cities.map(c=>'/cities/'+c.slug+'/'),...blogPosts.map(p=>'/blog/'+p.slug+'/')];
const sitemap=await readFile(path.join(base,'sitemap.xml'),'utf8');
for(const route of required){assert(sitemap.includes('<loc>https://florishmedchina.com'+route+'</loc>'),'sitemap '+route);}
for(const post of blogPosts){assert(post.sections.length>=4,post.slug+': full article');assert(post.sources.length>=2,post.slug+': primary references');const count=[post.intro,...post.sections.flatMap(s=>[s.text||'',...(s.items||[])])].join(' ').split(/\s+/).length;assert(count>=200,post.slug+': substantive body');}
const contact=await readFile(path.join(base,'contact/index.html'),'utf8');
assert.match(contact,/mailto:hello@florishmedchina.com/);
assert.match(contact,/required[^>]*name="consent"|name="consent"[^>]*required/);
assert.match(contact,/not been sent yet/);
assert.match(contact,/maxlength="1500"/);
const home=await readFile(path.join(base,'index.html'),'utf8');
for(const id of ['services','about','faq'])assert(docs.get(path.join(base,'index.html')).ids.has(id),'legacy anchor '+id);
assert.equal((home.match(/<details class="faq-item"/g)||[]).length,9);
assert(!home.includes('images.unsplash.com'),'hero uses original code-native artwork');
assert(!contact.includes('localStorage'),'no storage of inquiry answers');
const css=await readFile(path.resolve('src/styles/global.css'),'utf8');
const luminance=hex=>{const rgb=hex.match(/../g).map(x=>parseInt(x,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);return rgb[0]*.2126+rgb[1]*.7152+rgb[2]*.0722;};
for(const [text,bg] of [['123653','ffffff'],['64748b','ffffff'],['5d6d82','f2f7fb'],['367da5','ffffff'],['dce8f0','123653']]){const a=luminance(text),b=luminance(bg);assert((Math.max(a,b)+.05)/(Math.min(a,b)+.05)>=4.5,'AA contrast '+text+'/'+bg);}
assert(css.includes('.process-list')&&!css.includes('.steps{'),'no DaisyUI steps collision');
console.log(JSON.stringify({pages:htmlFiles.length,internalLinksAndAssets:checkedLinks,sitemapRoutes:required.length,completedArticles:blogPosts.length,cities:cities.length,status:'passed'},null,2));

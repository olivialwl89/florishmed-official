import type { APIRoute } from 'astro';
import { blogPosts } from '../data/blogData.js';
import { cities } from '../data/cities.js';
export const GET:APIRoute=()=>{const routes=['/','/services/','/cities/','/blog/','/about/','/faq/','/contact/','/privacy-policy/','/terms-of-service/','/medical-disclaimer/',...cities.map(c=>'/cities/'+c.slug+'/'),...blogPosts.map(p=>'/blog/'+p.slug+'/')];return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+routes.map(p=>'<url><loc>https://florishmedchina.com'+p+'</loc></url>').join('')+'</urlset>',{headers:{'Content-Type':'application/xml; charset=utf-8'}});};

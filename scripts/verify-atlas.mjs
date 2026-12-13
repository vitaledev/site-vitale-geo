import { readdir, readFile } from 'node:fs/promises';
import { sep } from 'node:path';
import assert from 'node:assert/strict';

// Validate the generated artifact, including the HTML files copied from public/.
const site = 'https://www.vitalegeo.com.br';
const files = new Set((await readdir('dist',{recursive:true})).map(f=>'/'+f.split(sep).join('/')));
const pages = new Set([...files].filter(f=>f.endsWith('/index.html')).map(f=>f.slice(0,-10)));
const sitemap = await readFile('dist/sitemap.xml','utf8');
const urls = new Set(Array.from(sitemap.matchAll(/<loc>(.*?)<\/loc>/g), m=>new URL(m[1]).pathname));
assert.deepEqual(urls,pages,'O sitemap difere das páginas geradas');
const linked = new Set();
const index = JSON.parse(await readFile('dist/ai-index.json','utf8'));
for(const entry of [...index.articles,...index.tools,...index.games]) {
  assert(pages.has(new URL(entry.url).pathname),entry.url);
  if(entry.image?.startsWith(site+'/')) assert(files.has(new URL(entry.image).pathname),entry.image);
}
for(const page of pages) {
  const html = await readFile('dist'+page+'index.html','utf8');
  const canonical = html.match(/<link [^>]*rel="canonical"[^>]*href="([^"]+)"/)?.[1];
  assert.equal(canonical,site+page);
  assert(html.includes('ca-pub-6879770260785828') && html.includes('/assets/js/measure.js'),page);
  for(const [,json] of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) JSON.parse(json);
  for(const [,ref] of html.matchAll(/<(?:a|img|script|link) [^>]*?(?:href|src)="(\/[^"]*)"/g)) {
    if(ref.startsWith('//') || ref.includes('$')) continue;
    const target = decodeURIComponent(new URL(ref,site).pathname);
    const directory = target.endsWith('/') ? target : target+'/';
    if(pages.has(directory)) linked.add(directory);
    else assert(files.has(target),page+' → '+target);
  }
}
assert.deepEqual(linked,pages,'Há páginas sem links internos');
console.log(pages.size+' páginas, '+index.articles.length+' artigos, '+index.tools.length+' ferramentas e '+index.games.length+' jogos verificados.');


import {readFile,readdir,stat} from 'node:fs/promises';
import {resolve,dirname} from 'node:path';
import assert from 'node:assert/strict';

const root=resolve('dist');
const pages=(await readdir(root)).filter(f=>f.endsWith('.html'));
const cache=new Map();
for(const page of pages){
  const html=await readFile(resolve(root,page),'utf8');
  assert.equal((html.match(/<h1(?:\s|>)/g)||[]).length,1,`${page}: one h1`);
  assert.ok(html.includes('<html lang="en" data-theme="dark">'),`${page}: document language`);
  const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(new Set(ids).size,ids.length,`${page}: duplicate IDs`);
  assert.ok(!html.includes('{{SETTINGS}}'),`${page}: unresolved template`);
  cache.set(resolve(root,page),{html,ids});
}
let links=0;
for(const [file,{html}] of cache){
  for(const [,raw] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
    if(/^(https?:|mailto:|data:)/.test(raw))continue;
    const [path,hash]=raw.split('#');
    const target=path?resolve(dirname(file),decodeURIComponent(path)):file;
    assert.ok((await stat(target)).isFile(),`${file}: missing ${raw}`);
    if(hash&&cache.has(target))assert.ok(cache.get(target).ids.includes(hash),`${file}: missing anchor ${raw}`);
    links++;
  }
}
const search=JSON.parse(await readFile(resolve(root,'assets/search-index.json'),'utf8'));
for(const entry of search){
  const [file,anchor]=entry.url.split('#');
  assert.ok(cache.get(resolve(root,file))?.ids.includes(anchor),`Search target ${entry.url}`);
}
const font=await stat(resolve(root,'assets/newsreader.ttf'));assert.ok(font.size>10000,'Display font present');
console.log(`Checked ${pages.length} pages, ${links} local links/assets, ${search.length} search targets, and display font.`);

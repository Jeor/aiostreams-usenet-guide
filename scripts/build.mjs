import { mkdir, writeFile, cp } from 'node:fs/promises';
import { chapters } from '../src/content.mjs';
import { settings } from '../src/settings.mjs';

const out = new URL('../dist/', import.meta.url);
await mkdir(out, { recursive: true });
const esc = s => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const icon = (name) => `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${({search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',github:'<path d="M9 19c-4.5 1.3-4.5-2-6-2m12 5v-3.9c0-1.1.1-1.6-.5-2.2 3.3-.4 6.8-1.6 6.8-7.3 0-1.6-.6-2.9-1.5-3.9.2-.5.7-1.9-.1-3.8 0 0-1.2-.4-4 1.5a13.7 13.7 0 0 0-7.4 0C5.5.5 4.3.9 4.3.9c-.8 1.9-.3 3.3-.1 3.8A5.7 5.7 0 0 0 2.7 8.6c0 5.7 3.5 6.9 6.8 7.3-.5.5-.6 1.2-.5 2.2V22"/>',book:'<path d="M12 5C9 3 5 3 2 4v15c3-1 7-1 10 1 3-2 7-2 10-1V4c-3-1-7-1-10 1Zm0 0v15"/>'})[name]}</svg>`;
const settingsHtml = settings.map(([label, def, env, group, meaning, advice, trade]) => `<details class="setting" data-setting><summary><span><small>${esc(group)}</small><strong>${esc(label)}</strong></span><span class="default-value">${esc(def)}</span></summary><div class="setting-body"><p>${esc(meaning)}</p><p><strong>Starting point:</strong> ${esc(advice)}</p><p><strong>Tradeoff:</strong> ${esc(trade)}</p><code>${esc(env)}</code></div></details>`).join('');
const search = [];
for (const [i, chapter] of chapters.entries()) {
  const body = chapter.body.replace('{{SETTINGS}}', settingsHtml);
  const headings = [...body.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)];
  for (const [n, h] of headings.entries()) {
    const start = h.index;
    const end = headings[n + 1]?.index ?? body.length;
    const text = body.slice(start, end).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    search.push({ title: h[2], chapter: chapter.nav, url: `${chapter.id}.html#${h[1]}`, text });
  }
  const prev = chapters[i-1], next = chapters[i+1];
  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(chapter.nav)} · AIOStreams Usenet guide</title><meta name="description" content="${esc(chapter.description)}"><meta name="theme-color" content="#245c46"><meta property="og:title" content="${esc(chapter.title)}"><meta property="og:description" content="${esc(chapter.description)}"><meta property="og:type" content="article"><link rel="canonical" href="https://jeor.github.io/aiostreams-usenet-guide/${chapter.id === 'index' ? '' : chapter.id + '.html'}"><link rel="icon" href="assets/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="assets/styles.css"><link rel="preload" href="assets/newsreader.ttf" as="font" type="font/ttf" crossorigin><script type="module" src="assets/app.mjs"></script></head>
<body data-chapter="${chapter.id}"><a class="skip-link" href="#main">Skip to content</a>
<header class="site-header"><a class="brand" href="index.html"><span class="brand-icon">${icon('book')}</span><span>AIOStreams <span class="brand-separator">/</span> <span class="brand-subtitle">Usenet guide</span></span></a><div class="header-actions"><button class="search-trigger js-only" aria-label="Search the guide">${icon('search')}<span>Search the guide</span><kbd>/</kbd></button><a class="github-link" href="https://github.com/Jeor/aiostreams-usenet-guide" aria-label="View the guide on GitHub">${icon('github')}<span>GitHub</span></a><button class="menu-toggle js-only" aria-label="Open chapter menu" aria-controls="chapter-nav" aria-expanded="false">${icon('menu')}</button></div></header>
<div class="page-shell"><aside class="sidebar" id="chapter-nav"><p class="nav-title">The guide</p><nav aria-label="Chapters">${chapters.map((c,n)=>`<a href="${c.id}.html" ${c.id===chapter.id?'aria-current="page"':''}><span class="chapter-number">${String(n+1).padStart(2,'0')}</span><span>${c.nav}</span></a>`).join('')}</nav><div class="sidebar-note"><strong>A good first setup</strong><p>One provider.<br>One indexer.<br>A known-good release.</p><a href="index.html#your-checklist">Your setup checklist <span aria-hidden="true">&rarr;</span></a></div><a class="official-link" href="https://aiostreams.org/getting-started/">Official AIOStreams docs <span aria-hidden="true">↗</span></a></aside>
<main id="main" class="main-content ${chapter.id==='index'?'home':''}"><div class="reading-meta"><span>Chapter ${i+1} of ${chapters.length}</span><span>${chapter.time} read</span></div><h1>${chapter.title}</h1><p class="lead">${chapter.description}</p><article>${body}</article><nav class="chapter-pagination" aria-label="Previous and next chapters">${prev?`<a href="${prev.id}.html"><small>Previous</small><span>&larr; ${prev.nav}</span></a>`:'<span></span>'}${next?`<a href="${next.id}.html"><small>Next chapter</small><span>${next.nav} &rarr;</span></a>`:`<a href="index.html#your-checklist"><small>Back to your setup</small><span>Review the checklist &rarr;</span></a>`}</nav><footer><span>Made for the AIOStreams community.</span><a href="https://github.com/Jeor/aiostreams-usenet-guide/issues">Suggest a correction</a><span>Checked Nov 27, 2026</span></footer></main>
<aside class="toc"><p>On this page</p><nav aria-label="On this page">${headings.map(h=>`<a href="#${h[1]}">${h[2]}</a>`).join('')}</nav><div class="toc-bottom"><span class="status-dot" aria-hidden="true"></span> For AIOStreams v2.38.1</div></aside></div>
<dialog id="search-dialog" aria-labelledby="search-title"><div class="search-top"><h2 id="search-title">Search the guide</h2><button class="close-search" aria-label="Close search">Close <kbd>Esc</kbd></button></div><label class="sr-only" for="guide-search">Search all chapters</label><input id="guide-search" type="search" placeholder="Connections, pipeline, missing articles…" autocomplete="off"><p id="search-status" role="status">Type a setting or a question.</p><div id="search-results"></div></dialog>
</body></html>`;
  await writeFile(new URL(`${chapter.id}.html`,out),html);
}
await cp(new URL('../public/',import.meta.url),out,{recursive:true});
await mkdir(new URL('assets/',out),{recursive:true});
await cp(new URL('../src/math.mjs',import.meta.url),new URL('assets/math.mjs',out));
await writeFile(new URL('assets/search-index.json',out),JSON.stringify(search));
await writeFile(new URL('.nojekyll',out),'');
await writeFile(new URL('sitemap.xml',out),`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${chapters.map(c=>`<url><loc>https://jeor.github.io/aiostreams-usenet-guide/${c.id==='index'?'':c.id+'.html'}</loc></url>`).join('')}</urlset>`);
console.log(`Built ${chapters.length} chapters and ${settings.length} setting references.`);

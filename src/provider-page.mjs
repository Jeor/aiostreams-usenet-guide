import {providers, networks, providerSources, reviewed} from './providers.mjs';
import {evidenceLabels, roleLabels} from './provider-logic.mjs';
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const sources=ids=>ids.map(id=>`<a href="${esc(providerSources[id].url)}">${esc(providerSources[id].title)}</a>`).join(' · ');
const status=p=>p.links.some(l=>l.evidence==='conflict')?'conflict':p.links.every(l=>l.evidence==='operator')?'operator':'community';
const networkName=id=>networks.find(n=>n.id===id).name;

const chevron='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m8 5 7 7-7 7"/></svg>';
const networkRows=networks.map(network=>{
  const members=providers.filter(p=>p.links.some(l=>l.network===network.id));
  return `<details class="network-group" data-network-row="${network.id}" id="network-${network.id}"><summary><span class="network-station" aria-hidden="true"></span><span class="network-name">${esc(network.name)}${network.family?`<small>${esc(network.family)}</small>`:''}</span><span class="network-count">${members.length} ${members.length===1?'provider':'providers'}</span>${chevron}</summary><div class="network-content"><p>${esc(network.note)}</p><ul class="network-providers">${members.map(p=>{const l=p.links.find(l=>l.network===network.id);return `<li data-map-node data-provider-id="${p.id}"><a data-choose-provider="${p.id}" href="#provider-${p.id}"><span>${esc(p.name)}</span>${l.evidence==='conflict'?'<small>Sources differ</small>':l.role==='bundle'?'<small>Plan extra</small>':''}</a></li>`;}).join('')}</ul><p class="source-note">${sources(network.sources)}</p></div></details>`;
}).join('');
const providerDetails=providers.map(p=>`<details class="provider-entry" id="provider-${p.id}" data-provider="${p.id}"><summary><span><strong>${esc(p.name)}</strong><small>${[...new Set(p.links.map(l=>networkName(l.network)))].map(esc).join(' · ')}</small></span><span class="evidence-label ${status(p)}">${evidenceLabels[status(p)]}</span></summary><div class="provider-body">${p.notes.map(n=>`<p>${esc(n)}</p>`).join('')}<dl class="provider-connections">${p.links.map(l=>`<div><dt>${esc(networkName(l.network))}</dt><dd><span class="relationship-label">${roleLabels[l.role]} · ${evidenceLabels[l.evidence]}</span><p>${esc(l.note)}</p><p class="source-note">${sources(l.sources)}</p></dd></div>`).join('')}</dl><div class="provider-foot"><a href="${esc(p.url)}">Provider website ↗</a><a href="#provider-${p.id}" aria-label="Link to ${esc(p.name)}">Link to this provider</a><span>Reviewed ${reviewed}</span></div></div></details>`).join('');
const providerOptions='<option value="">Choose a provider</option>'+providers.map(p=>`<option value="${p.id}">${esc(p.name)}</option>`).join('');


export const providerMapChapter={
 id:'provider-map',nav:'Provider & backbone map',title:'Find a backup on another network.',time:'Reference',kind:'reference',
 description:'Choose your current provider, see its backbone, and compare backup options before adding another account.',
 body:`
 <h2 id="map">Choose your current provider</h2><p class="section-intro">Your provider is the brand you pay. Its backbone is the network behind the service. Two brands can use the same backbone.</p>
 <section class="network-lens" aria-label="Provider connection explorer">
   <div class="lens-selectors" id="compare">
     <label for="compare-first">Your provider<select id="compare-first" disabled>${providerOptions}</select></label>
     <label for="compare-second" id="comparison-field" hidden>Compare another provider <span>optional</span><select id="compare-second" disabled>${providerOptions}</select></label>
   </div>
   <div id="connection-board" class="connection-board">
     <div class="lens-empty"><div class="empty-route" aria-hidden="true"><span>Your provider</span><i></i><span>Its network</span><i></i><span>Other brands</span></div><h3>Different names can lead to the same network.</h3><p>Pick your provider to see its connections. Add another to check where they overlap.</p><button type="button" class="example-button js-only" id="show-example">See an example: Frugal + Blocknews ${chevron}</button></div>
   </div>
   <div id="provider-comparison" class="comparison-result" aria-live="polite" hidden></div>
   <div id="network-neighbors" class="network-neighbors" hidden></div>
   <div class="lens-footer"><a id="jump-backups" href="#backup-pairings" hidden>See suggested backups</a><span>Based on reported relationships</span><a href="#how-to-read">What the lines mean</a><button type="button" class="text-button js-only" id="reset-comparison" hidden>Start over</button></div>
   <noscript><p class="no-script-note">Enable JavaScript for the connection view, or use the complete backbone index and provider evidence below.</p></noscript>
 </section>
 <section id="backup-pairings" class="backup-pairings" aria-label="Suggested backup blocks" hidden></section>
 <div class="map-next-step"><div><strong>Using a metered block in AIOStreams?</strong><p>Put it in a separate, less-preferred priority group and enable Backup. It can then be used after primary providers fail to deliver.</p></div><a href="provider.html#backup-providers">Set up your providers ${chevron}</a></div>
 <h2 id="browse">Browse all backbones</h2>
 <p class="section-intro">Open a network to see its providers. Select a name to bring its connections into view.</p>
 <div class="index-search js-only"><label for="provider-query">Find a provider or network</label><input type="search" id="provider-query" placeholder="Search 65 providers…" autocomplete="off"><p id="provider-count" role="status">All ${networks.length} network labels</p></div>
 <div class="backbone-map">${networkRows}</div>
 <p id="map-empty" class="index-empty" hidden>No matches. Try another name or <button type="button" class="text-button" id="clear-index">clear the search</button>.</p>
 <p class="index-footnote">A provider may appear under several labels because of bundles or disputed mappings. These are not ${networks.length} independent archives.</p>
 <h2 id="provider-directory">Check sources & details</h2>
 <p class="section-intro">The connection view uses the same reviewed data as the details below.</p>
 <details class="reference-fold" id="all-provider-evidence"><summary><span><strong>Provider notes & sources</strong><small>Individual connections, plan extras, and disagreements</small></span>${chevron}</summary><div class="reference-body"><p class="small">“Provider stated” means an operator published the relationship. “Community mapped” means a map lists it without direct confirmation in this review. Mixed entries carry the more cautious label.</p><div class="provider-directory">${providerDetails}</div></div></details>
 <details class="reference-fold" id="how-to-read"><summary><span><strong>How to read the connections</strong><small>Backbones, ownership, and the limits of the map</small></span>${chevron}</summary><div class="reference-body">
 <dl class="definitions"><div><dt>Provider</dt><dd>The brand you buy an account from. It may run storage, resell access, or bundle several services.</dd></div><div><dt>Backbone</dt><dd>The infrastructure that stores and serves articles. Map labels are useful summaries; they cannot expose every private storage or upstream arrangement.</dd></div><div><dt>Owner / family</dt><dd>Corporate ownership is a different relationship. The Omicron family includes network labels shown separately here. Same family does not by itself prove identical coverage.</dd></div><div><dt>Plan-dependent extra</dt><dd>A bonus endpoint or separate account included with certain plans. Check activation, allowances and credentials in your account before counting it.</dd></div><div><dt>Sources differ</dt><dd>We found competing descriptions. Both are shown for context, not counted as two services you receive.</dd></div></dl>
 <p>A shared main network is a reason to expect substantial overlap. Different labels can still share some storage or feeds. Regional endpoints may improve speed or routing while drawing on the same archive. Compare actual completion and playback on your setup.</p>

 </div></details>
 <details class="reference-fold" id="data-notes"><summary><span><strong>Research notes & full source list</strong><small>Reviewed November 27, 2026 · downloadable data</small></span>${chevron}</summary><div class="reference-body">
 <ul><li><strong>Direct operator evidence:</strong> Netnews names Frugal, Blocknews and UsenetNow as retail channels. XS News identifies Abavia as its supplier. Selected UsenetPrime plans explicitly include XS News.</li><li><strong>Disputed classifications:</strong> NewsDemon and NewsgroupDirect describe their own infrastructure, while community maps still group them with UsenetExpress. PureUsenet and UsenetBucket also have differing Omicron / Base IP assignments.</li><li><strong>Bundles need care:</strong> NGD confirms several extra services in selected plans. Frugal confirms its bonus server, but the Abavia label comes from the community map. The Newshosting / Base IP extra is map-listed and was not confirmed for every plan.</li></ul>
 <p>The starting inventory came from Usenet World's table. We normalized names, added source evidence, and kept disagreements visible. Listings without direct confirmation remain <strong>Community mapped</strong>. Two community maps can reuse the same underlying research, so agreement is not treated as an independent audit.</p>
 <p>We do not infer upstreams from IP ownership alone, and we have not measured the percentage of shared articles. Prices, retention-day counters, connection limits, and active-sales status are outside this map's dataset.</p>
 <h3 id="map-sources">Sources & corrections</h3>
 <div class="resource-list">${Object.entries(providerSources).map(([id,s])=>`<a href="${esc(s.url)}"><strong>${esc(s.title)}</strong><span>${esc(s.note)}</span><small>${esc(s.kind)} · Reviewed ${s.reviewed}</small></a>`).join('')}</div>
 <p class="small">The <a href="https://reddit.com/r/usenet/comments/1udgt0l/new_to_usenet_heres_a_simple_place_to_start/">beginner Reddit thread supplied with this request</a> was blocked by a verification challenge during review and was not used to establish any relationship.</p>
 <p>Found a changed upstream or bundle? <a href="https://github.com/Jeor/aiostreams-usenet-guide/issues">Suggest a correction</a> with the provider, exact plan or endpoint, date, and a supporting source. The <a href="assets/providers-data.json" download>reviewed dataset is available as JSON</a>.</p>
 </div></details>`
};

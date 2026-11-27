import {providers,networks} from './providers.mjs';
import {filterProviders,compareProviders,connectionRows,suggestBackups} from './provider-logic.mjs';
const $=s=>document.querySelector(s);
const first=$('#compare-first'),second=$('#compare-second'),board=$('#connection-board'),output=$('#provider-comparison'),neighbors=$('#network-neighbors');
const initialBoard=board.innerHTML;
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const names=ids=>ids.map(id=>networks.find(n=>n.id===id).name).join(', ');
const provider=id=>providers.find(p=>p.id===id);
const edgeKind=l=>l.evidence==='conflict'?'conflict':l.role==='bundle'?'bundle':'main';
const edgeLabel=l=>l.evidence==='conflict'?'Sources differ':l.role==='bundle'?'Plan extra':'Main access';
function side(link,p,position){
  if(!p)return '';
  if(!link)return '<div class="route-side absent '+position+'"><span class="sr-only">'+esc(p.name)+': </span><span>No listed link</span></div>';
  return '<div class="route-side '+position+' '+edgeKind(link)+'"><span class="route-provider">'+esc(p.name)+'</span><span class="route-label">'+edgeLabel(link)+'</span><span class="route-wire" aria-hidden="true"></span></div>';
}
function revealBoard(){
  $('#map').scrollIntoView({block:'start',behavior:'instant'});
  first.focus({preventScroll:true});
}
function renderBackups(primary){
  const section=$('#backup-pairings');
  section.hidden=!primary;
  if(!primary)return;
  const plans=suggestBackups(primary.id);
  const row=plan=>'<li><div><strong>'+esc(plan.name)+'</strong><span>'+esc(names(plan.networks))+'</span><p>'+esc(plan.note)+'</p></div><div class="backup-actions"><button type="button" data-compare-provider="'+plan.provider+'" aria-label="Compare '+esc(primary.name)+' with '+esc(plan.name)+'">Compare</button><a href="'+esc(plan.url)+'">Block plans ↗</a></div></li>';
  section.innerHTML='<h3>Suggested backup blocks for '+esc(primary.name)+'</h3><p class="backup-intro">These options use a different listed network. We exclude your provider’s mapped extras and alternative assignments too.</p>'+(plans.length?'<ul class="backup-options">'+plans.slice(0,2).map(row).join('')+'</ul>':'<p>No non-overlapping option was found in this shortlist. Check your included accounts before adding another.</p>')+(plans.length>2?'<details class="more-backups"><summary>'+ (plans.length-2)+' more '+(plans.length===3?'option':'options')+'</summary><ul class="backup-options">'+plans.slice(2).map(row).join('')+'</ul></details>':'')+(plans.some(p=>p.uncertain)?'<p class="backup-caution">Your provider has disputed mappings. These suggestions avoid the reported alternatives, but confirm the relationship before buying.</p>':'')+'<details class="pairing-method"><summary>Why these pairings?</summary><p>This shortlist checks network overlap, not price or measured completion. Options are alphabetical, from four providers with published block plans. No shared label is a useful starting point, not proof of independent storage. A missing candidate may already be in your bundle.</p><p>Start with a trial or a small block and test a release that fails on your primary. Check current terms before buying. Plans reviewed November 27, 2026.</p><p>Plan sources: <a href="https://blocknews.net/faqs/">Blocknews</a> · <a href="https://usenet.farm/">Usenet.Farm</a> · <a href="https://www.usenetexpress.com/">UsenetExpress</a> · <a href="https://www.vipernews.com/">ViperNews</a>.</p></details>';
}
function render(){
  const a=provider(first.value),b=provider(second.value);
  renderBackups(a);
  $('#comparison-field').hidden=!a;
  second.disabled=!a;
  $('#jump-backups').hidden=!a;
  document.querySelector('.map-next-step').hidden=!a;
  $('#reset-comparison').hidden=!a&&!b;
  if(!a){board.innerHTML=initialBoard;output.hidden=true;neighbors.hidden=true;return;}
  const rows=connectionRows(a.id,b?.id);
  board.innerHTML='<div class="route-head '+(b?'':'single')+'"><span>'+esc(a.name)+'</span><span>Reported network</span>'+(b?'<span>'+esc(b.name)+'</span>':'')+'</div><div class="route-list-map">'+rows.map(r=>{
    const shared=r.left&&r.right&&edgeKind(r.left)==='main'&&edgeKind(r.right)==='main';
    return '<div class="connection-row '+(b?'':'single')+(shared?' shared':'')+'">'+side(r.left,a,'left')+'<div class="route-network"><span class="route-stop" aria-hidden="true"></span><strong>'+esc(r.network.name)+'</strong>'+(shared?'<small>Shared main network</small>':r.network.family?'<small>'+esc(r.network.family)+'</small>':'')+'</div>'+side(r.right,b,'right')+'</div>';
  }).join('')+'</div>';
  const result=compareProviders(a.id,b?.id);
  let title,description;
  if(!b){
    const main=a.links.filter(l=>l.role==='main'&&l.evidence!=='conflict');
    if(a.links.some(l=>l.evidence==='conflict')){title='The sources disagree on this provider.';description='The marked lines are competing descriptions of the same service. Ask the provider about current shared storage if that affects your backup choice.';}
    else if(!main.length){title='Your plan determines the connections.';description='This provider lists selectable or bundled services. Check which accounts and endpoints your plan actually includes.';}
    else {title=main.length===1?names(main.map(l=>l.network))+' is the listed main network.':'These are the listed main networks.';description=a.links.some(l=>l.role==='bundle')?'The extra connection depends on your plan. Check its activation and allowance before counting it.':'See the suggested backups below, or choose another provider above to compare.';}
  }else if(result.state==='same'){title='You selected the same provider twice.';description='Choose a different second provider to check its network connections.';}
  else if(result.uncertain){title='This pairing needs a closer look.';description='At least one provider has conflicting network assignments. These sources cannot establish whether the main archives are independent.';}
  else if(result.state==='conditional'){title='Check the networks included in your plan.';description='At least one entry lists selectable or bundled services without a single main network. Your specific accounts determine the overlap.';}
  else if(result.state==='shared'){title='These providers share a listed main network.';description=names(result.shared)+' serves both. A second brand on that network may add little as a fill provider.';}
  else if(result.state==='family'){title='Different labels within the same family.';description=result.families.join(', ')+' includes both. Common ownership does not prove identical storage or independent archives.';}
  else{title='Different main network labels are listed.';description='This can be a starting point for a backup. Test missing-article recovery; different labels alone do not guarantee better completion.';}
  let extra='';
  if(b&&result.possible?.length)extra+='<p class="result-caution">Possible overlap: '+esc(names(result.possible))+'. This involves a plan extra or a disputed classification.</p>';
  if(b&&result.bundled)extra+='<p class="result-caution">Plan extras are shown even when they may not be included or activated on your account.</p>';
  const selected=[...new Set([a.id,b?.id].filter(Boolean))].map(provider);
  output.innerHTML='<h3>'+esc(title)+'</h3><p>'+esc(description)+'</p>'+extra+'<div class="comparison-links">'+selected.map(p=>'<a href="#provider-'+p.id+'">'+esc(p.name)+' evidence</a>').join('')+'</div>';
  output.hidden=false;
  const main=a.links.filter(l=>l.role==='main'&&l.evidence!=='conflict').map(l=>l.network);
  const peers=providers.filter(p=>p.id!==a.id&&p.links.some(l=>main.includes(l.network)&&l.role==='main'&&l.evidence!=='conflict'));
  neighbors.hidden=!!b||!peers.length;
  neighbors.innerHTML=neighbors.hidden?'':'<details><summary>Other brands on the same listed main network</summary><div>'+peers.slice(0,4).map(p=>'<button type="button" data-compare-provider="'+p.id+'">'+esc(p.name)+'</button>').join('')+'</div></details>';
}
for(const field of [first,second]){field.disabled=field===second;field.addEventListener('change',()=>{
  if(field===first)second.value='';
  // A comparison selected first becomes the initial lookup, avoiding an empty result.
  if(!first.value&&second.value){first.value=second.value;second.value='';}
  render();
});}
document.addEventListener('click',event=>{
  const example=event.target.closest('#show-example');
  const choose=event.target.closest('[data-choose-provider]');
  const compare=event.target.closest('[data-compare-provider]');
  if(example){first.value='frugal-usenet';second.value='blocknews';render();}
  if(choose){event.preventDefault();first.value=choose.dataset.chooseProvider;second.value='';render();revealBoard();}
  if(compare){second.value=compare.dataset.compareProvider;render();revealBoard();}
});
$('#reset-comparison').addEventListener('click',()=>{first.value='';second.value='';render();first.focus();});
const query=$('#provider-query');
const groups=[...document.querySelectorAll('[data-network-row]')];
const priorOpen=new Map();
let wasSearching=false;
function updateIndex(){
  const searching=!!query.value.trim();
  if(searching&&!wasSearching)groups.forEach(g=>priorOpen.set(g.id,g.open));
  const ids=new Set(filterProviders(query.value).map(p=>p.id));
  let visible=0;
  for(const group of groups){
    let count=0;
    const nodes=group.querySelectorAll('[data-map-node]');
    for(const node of nodes){node.hidden=!ids.has(node.dataset.providerId);if(!node.hidden)count++;}
    group.querySelector('.network-count').textContent=(searching?count+' of ':'')+nodes.length+' '+(nodes.length===1?'provider':'providers');
    group.hidden=count===0;
    if(count)visible++;
    if(searching)group.open=count>0;else if(wasSearching)group.open=priorOpen.get(group.id)||false;
  }
  $('#provider-count').textContent=searching?ids.size+' '+(ids.size===1?'provider':'providers')+' across '+visible+' '+(visible===1?'label':'labels'):'All '+networks.length+' network labels';
  $('#map-empty').hidden=visible!==0;
  wasSearching=searching;
}
query.addEventListener('input',updateIndex);
$('#clear-index').addEventListener('click',()=>{query.value='';updateIndex();query.focus();});
render();

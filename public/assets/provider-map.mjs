import {providers,networks} from './providers.mjs';
import {filterProviders,matchingLinks,compareProviders} from './provider-logic.mjs';
const query=document.querySelector('#provider-query');
const network=document.querySelector('#network-filter');
const relationship=document.querySelector('#relationship-filter');
const entries=[...document.querySelectorAll('[data-provider]')];
const rows=[...document.querySelectorAll('[data-network-row]')];
function updateMap(){
  const matches=filterProviders(query.value,network.value,relationship.value);
  const ids=new Set(matches.map(p=>p.id));
  const visibleEdges=new Set(matches.flatMap(p=>matchingLinks(p,network.value,relationship.value).map(l=>`${p.id}:${l.network}`)));
  for(const entry of entries)entry.hidden=!ids.has(entry.dataset.provider);
  for(const row of rows){
    let count=0;
    for(const node of row.querySelectorAll('[data-map-node]')){
      const show=visibleEdges.has(`${node.dataset.providerId}:${node.dataset.network}`);
      node.hidden=!show;if(show)count++;
    }
    row.hidden=count===0;
  }
  document.querySelector('#provider-count').textContent=`${matches.length} of ${providers.length} providers shown`;
  document.querySelector('#map-empty').hidden=matches.length!==0;
}
for(const field of [query,network,relationship])field.addEventListener(field===query?'input':'change',updateMap);
document.querySelectorAll('.reset-map').forEach(button=>button.addEventListener('click',()=>{
  query.value='';network.value='';relationship.value='';updateMap();query.focus();
}));
document.addEventListener('reveal-provider',()=>{query.value='';network.value='';relationship.value='';updateMap();});
updateMap();

const first=document.querySelector('#compare-first'),second=document.querySelector('#compare-second');
const output=document.querySelector('#provider-comparison');
const names=ids=>ids.map(id=>networks.find(n=>n.id===id).name).join(', ');
function compare(){
  const result=compareProviders(first.value,second.value);
  output.replaceChildren();
  const heading=document.createElement('strong');
  const add=text=>{const p=document.createElement('p');p.textContent=text;output.append(p);};
  output.append(heading);
  if(result.state==='empty'){heading.textContent='Choose two providers to compare.';add('Each result uses the reviewed relationships above.');return;}
  if(result.state==='same'){heading.textContent='These are the same provider.';add('Choose a different second provider to compare networks.');return;}
  if(result.uncertain){heading.textContent='The sources do not settle this pairing.';add('At least one provider has conflicting network assignments. The map cannot establish whether their main archives are independent.');}
  else if(result.state==='conditional'){heading.textContent='The selected plans determine the overlap.';add('At least one entry lists selectable or bundled networks without a single main network. Check the servers included in your specific plan.');}
  else if(result.state==='shared'){heading.textContent='A shared main network is listed.';add(`${names(result.shared)} appears as main access for both. Expect substantial overlap; a second brand alone does not establish additional coverage.`);}
  else if(result.state==='family'){heading.textContent='Different network labels, same broader family.';add(`${result.families.join(', ')} includes both labels. Common ownership is not proof of identical storage or of independent archives.`);}
  else{heading.textContent='Different main network labels are listed.';add('That can be a useful starting point for a backup, but labels alone do not prove independent storage or better completion.');}
  if(result.possible.length)add(`Additional possible overlap: ${names(result.possible)}. These connections involve a bundle, an unresolved classification, or both.`);
  if(result.bundled)add('At least one provider has plan-dependent extras. Check the exact included accounts and endpoints; they are not assumed to be active here.');
  add('Open both provider entries for the source and date of each relationship. This is not a speed or completion test.');
  const links=document.createElement('div');links.className='comparison-links';
  for(const id of [first.value,second.value]){const p=providers.find(p=>p.id===id),a=document.createElement('a');a.href=`#provider-${id}`;a.textContent=`Read ${p.name} evidence`;links.append(a);}
  output.append(links);
}
for(const field of [first,second]){field.disabled=false;field.addEventListener('change',compare);}

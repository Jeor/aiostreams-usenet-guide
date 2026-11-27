import { connectionBudget, pipelineSlots } from './math.mjs';
document.documentElement.classList.add('js');

const menu = document.querySelector('.menu-toggle');
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close chapter menu' : 'Open chapter menu');
  document.querySelector('.sidebar').classList.toggle('is-open', open);
});

const dialog = document.querySelector('#search-dialog');
const searchInput = document.querySelector('#guide-search');
const searchStatus = document.querySelector('#search-status');
const searchResults = document.querySelector('#search-results');
let indexPromise;
function loadIndex() {
  if (!indexPromise) indexPromise = fetch(new URL('./search-index.json', import.meta.url)).then(r => {
    if (!r.ok) throw new Error('Search index unavailable');
    return r.json();
  }).catch(error => { indexPromise = undefined; throw error; });
  return indexPromise;
}
async function searchGuide() {
  const query = searchInput.value.trim().toLowerCase();
  searchResults.replaceChildren();
  if (!query) { searchStatus.textContent = 'Type a setting or a question.'; return; }
  searchStatus.textContent = 'Searching…';
  try {
    const index = await loadIndex();
    if (searchInput.value.trim().toLowerCase() !== query) return;
    const words = query.split(/\s+/);
    const results = index.filter(item => words.every(word => `${item.title} ${item.chapter} ${item.text}`.toLowerCase().includes(word)))
      .sort((a,b) => Number(b.title.toLowerCase().includes(query))-Number(a.title.toLowerCase().includes(query))).slice(0,12);
    searchStatus.textContent = results.length ? `${results.length} matching section${results.length===1?'':'s'}${results.length===12?' (first 12 shown)':''}.` : 'No matches. Try “connections”, “cache”, or “timeout”.';
    for (const result of results) {
      const a = document.createElement('a'); a.href = result.url;
      const title = document.createElement('strong'); title.textContent = result.title;
      const context = document.createElement('small'); context.textContent = result.chapter;
      a.append(title,context); searchResults.append(a);
    }
  } catch {
    searchStatus.textContent = 'Search could not load. Try again or use the chapter menu.';
  }
}
function openSearch() { if (!dialog.open) dialog.showModal(); searchInput.focus(); }
document.querySelector('.search-trigger').addEventListener('click', openSearch);
document.querySelector('.close-search').addEventListener('click', () => dialog.close());
searchInput.addEventListener('input', searchGuide);
searchResults.addEventListener('click', event => { if (event.target.closest('a')) dialog.close(); });
dialog.addEventListener('click', event => {
  if (event.target === dialog) { const box=dialog.getBoundingClientRect(); if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom) dialog.close(); }
});
document.addEventListener('keydown', event => {
  if (event.key==='/'&&!event.ctrlKey&&!event.metaKey&&!event.altKey&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)&&!document.activeElement.isContentEditable) { event.preventDefault(); openSearch(); }
  if (event.key==='Escape'&&menu.getAttribute('aria-expanded')==='true') { menu.click(); menu.focus(); }
});

const checklist=document.querySelector('[data-checklist]');
if(checklist){
  const key='aiostreams-guide-checklist-v1';
  let values=[]; let canSave=true;
  try { const saved=JSON.parse(localStorage.getItem(key)||'[]'); if(Array.isArray(saved)) values=saved; } catch { canSave=false; }
  const boxes=[...checklist.querySelectorAll('input')];
  boxes.forEach(input=>{input.checked=values.includes(input.value);});
  function update(save){
    const checked=boxes.filter(input=>input.checked).map(input=>input.value);
    if(save)try{localStorage.setItem(key,JSON.stringify(checked));}catch{canSave=false;}
    document.querySelector('#checklist-status').textContent=`${checked.length} of ${boxes.length} complete. ${canSave?'Saved in this browser.':'Progress works here, but browser storage is unavailable.'}`;
  }
  checklist.addEventListener('change',()=>update(true));update(false);
}

const budget=document.querySelector('[data-budget]');
if(budget){
  const inputs=[...budget.querySelectorAll('input')],output=document.querySelector('#budget-result');
  function update(){
    const values=inputs.map(input=>input.value.trim()===''?NaN:Number(input.value));
    const result=connectionBudget(...values);
    const hasError=Boolean(result.error)||result.available<=0;
    output.classList.toggle('error',hasError);output.replaceChildren();
    const title=document.createElement('strong'),detail=document.createElement('p');
    if(result.error){title.textContent='Check the numbers';detail.textContent=result.error;}
    else if(result.available<=0){title.textContent='No connections available';detail.textContent='Reduce the allocation in other apps or the spare allowance before assigning connections here.';}
    else{title.textContent=`${result.available} connection${result.available===1?'':'s'} available`;detail.textContent=`${values[0]} account limit − ${values[1]} elsewhere − ${values[2]} spare.`;}
    output.append(title,detail);
    if(!hasError){const points=document.createElement('p');points.textContent=`Try ${result.candidates.join(', ')}. Stop when extra connections stop helping.`;output.append(points);}
  }
  inputs.forEach(input=>input.addEventListener('input',update));update();
  inputs.forEach(input=>{input.disabled=false;});
}

const depth=document.querySelector('#pipeline-depth');
if(depth){
  function update(){
    const value=Number(depth.value);document.querySelector('#depth-value').value=String(value);
    document.querySelector('#pipeline-summary').textContent=`3 connections × depth ${value} = up to ${pipelineSlots(3,value)} outstanding requests.`;
    document.querySelectorAll('#pipeline-lanes>div').forEach(lane=>{lane.querySelectorAll('i').forEach(i=>i.remove());for(let j=0;j<value;j++)lane.append(document.createElement('i'));});
  }
  depth.addEventListener('input',update);update();depth.disabled=false;
}

const filter=document.querySelector('#settings-query');
if(filter){
  const items=[...document.querySelectorAll('[data-setting]')];
  function update(){
    const words=filter.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    let count=0;items.forEach(item=>{const text=item.textContent.toLowerCase();const match=words.every(w=>text.includes(w));item.hidden=!match;if(match)count++;});
    document.querySelector('#settings-count').textContent=`${count} of ${items.length} settings`;
    document.querySelector('#settings-empty').hidden=count>0;
  }
  filter.addEventListener('input',update);update();
}

// Native closed details should be readable in a printout, then return to their prior state.
let closedBeforePrint=[];
addEventListener('beforeprint',()=>{closedBeforePrint=[...document.querySelectorAll('details:not([open])')];closedBeforePrint.forEach(d=>d.open=true);});
addEventListener('afterprint',()=>{closedBeforePrint.forEach(d=>d.open=false);closedBeforePrint=[];});

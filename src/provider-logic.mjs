import {networks, providers} from './providers.mjs';
import {backupPlans} from './backup-plans.mjs';

export const evidenceLabels = {operator:'Provider stated', community:'Community mapped', conflict:'Sources differ'};
export const roleLabels = {main:'Main / mapped access', bundle:'Plan-dependent extra', alternative:'Alternative classification'};
const networkById = new Map(networks.map(n=>[n.id,n]));
export function suggestBackups(primaryId) {
  const primary=providers.find(p=>p.id===primaryId);
  if(!primary)return [];
  // Count every mapped connection, including unactivated bundles and disputed alternatives.
  const occupied=new Set(primary.links.map(l=>l.network));
  const families=new Set(primary.links.map(l=>networkById.get(l.network).family).filter(Boolean));
  return backupPlans.flatMap(plan=>{
    const candidate=providers.find(p=>p.id===plan.provider);
    if(!candidate||candidate.id===primary.id)return [];
    if(candidate.links.some(l=>occupied.has(l.network)||(networkById.get(l.network).family&&families.has(networkById.get(l.network).family))))return [];
    const main=candidate.links.filter(l=>l.role==='main'&&l.evidence==='operator');
    if(!main.length||candidate.links.some(l=>l.evidence==='conflict'))return [];
    return [{...plan,networks:main.map(l=>l.network),uncertain:primary.links.some(l=>l.evidence==='conflict')}];
  });
}
export function connectionRows(firstId, secondId='') {
  const first=providers.find(p=>p.id===firstId),second=providers.find(p=>p.id===secondId);
  if(!first)return [];
  const ids=new Set([...first.links,...(second?.links||[])].map(l=>l.network));
  return [...ids].map(id=>({network:networkById.get(id),left:first.links.find(l=>l.network===id)||null,right:second?.links.find(l=>l.network===id)||null}));
}
export function providerText(provider) {
  return [provider.name, provider.url, ...provider.notes, ...provider.links.flatMap(link=>{
    const network=networkById.get(link.network);
    return [network.name,...network.aliases,network.family||'',link.note];
  })].join(' ').toLowerCase();
}
export function matchingLinks(provider, network='', kind='') {
  return provider.links.filter(link=>(!network||link.network===network)&&(!kind||
    (kind==='bundle'&&link.role==='bundle')||(kind==='conflict'&&link.evidence==='conflict')||
    (kind==='operator'&&link.evidence==='operator')));
}
export function filterProviders(query='', network='', kind='') {
  const words=query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  return providers.filter(p=>words.every(word=>providerText(p).includes(word))&&matchingLinks(p,network,kind).length);
}
export function compareProviders(firstId, secondId) {
  const first=providers.find(p=>p.id===firstId), second=providers.find(p=>p.id===secondId);
  if(!first||!second) return {state:'empty',shared:[],families:[]};
  if(first.id===second.id) return {state:'same',shared:[],families:[]};
  // Alternatives stay visible as uncertainty; they never count as proven overlap.
  const firm=p=>p.links.filter(l=>l.role==='main'&&l.evidence!=='conflict');
  const a=firm(first),b=firm(second);
  const shared=a.filter(l=>b.some(r=>r.network===l.network)).map(l=>l.network);
  const families=[...new Set(a.flatMap(l=>{
    const family=networkById.get(l.network).family;
    return family&&b.some(r=>networkById.get(r.network).family===family)?[family]:[];
  }))];
  return {state:!a.length||!b.length?'conditional':shared.length?'shared':families.length?'family':'different',shared,families,
    uncertain:[first,second].some(p=>p.links.some(l=>l.evidence==='conflict')),
    bundled:[first,second].some(p=>p.links.some(l=>l.role==='bundle')),
    possible:[...new Set(first.links.filter(l=>second.links.some(r=>r.network===l.network)).map(l=>l.network))].filter(id=>!shared.includes(id))};
}

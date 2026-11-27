import {networks, providers} from './providers.mjs';

export const evidenceLabels = {operator:'Provider stated', community:'Community mapped', conflict:'Sources differ'};
export const roleLabels = {main:'Main / mapped access', bundle:'Plan-dependent extra', alternative:'Alternative classification'};
const networkById = new Map(networks.map(n=>[n.id,n]));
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

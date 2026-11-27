import test from 'node:test';
import assert from 'node:assert/strict';
import {providers, networks, providerSources} from '../src/providers.mjs';
import {filterProviders,compareProviders,connectionRows,suggestBackups} from '../src/provider-logic.mjs';
import {backupPlans} from '../src/backup-plans.mjs';

test('every relationship has a valid network and reviewable source',()=>{
  assert.equal(new Set(providers.map(p=>p.id)).size,providers.length);
  assert.equal(new Set(networks.map(n=>n.id)).size,networks.length);
  for(const p of providers){
    assert.ok(p.links.length,`${p.name} has relationships`);
    assert.equal(new Set(p.links.map(l=>l.network)).size,p.links.length,`${p.name} repeats a network`);
    assert.match(p.reviewed,/^\d{4}-\d{2}-\d{2}$/);
    assert.equal(new URL(p.url).protocol,'https:');
    for(const l of p.links){
      assert.ok(networks.some(n=>n.id===l.network));
      assert.ok(l.sources.length&&l.sources.every(id=>providerSources[id]),`${p.name} missing evidence`);
      assert.ok(['main','bundle','alternative'].includes(l.role));
      assert.ok(['operator','community','conflict'].includes(l.evidence));
      if(l.evidence==='operator')assert.ok(l.sources.some(id=>/^(Provider|Operator) disclosure$/.test(providerSources[id].kind)),`${p.name} operator claim needs direct evidence`);
      if(l.role==='alternative')assert.equal(l.evidence,'conflict');
    }
  }
});
test('lookup supports aliases, case, network filters and empty results',()=>{
  assert.ok(filterProviders('HIGHWINDS').some(p=>p.name==='Newshosting'));
  assert.deepEqual(filterProviders('Eweka').filter(p=>p.name==='Eweka').map(p=>p.id),['eweka']);
  assert.equal(filterProviders('no-such-provider-xyz').length,0);
  assert.ok(filterProviders('','netnews','operator').every(p=>p.links.some(l=>l.network==='netnews'&&l.evidence==='operator')));
  assert.ok(filterProviders('','farm','bundle').some(p=>p.name==='NewsgroupDirect'));
  assert.equal(filterProviders('Eweka','netnews').length,0);
});
test('shared main networks are separated from same ownership family',()=>{
  const shared=compareProviders('blocknews','usenetnow');
  assert.equal(shared.state,'shared');assert.deepEqual(shared.shared,['netnews']);
  const family=compareProviders('eweka','tweaknews');
  assert.equal(family.state,'family');assert.deepEqual(family.shared,[]);
  assert.equal(compareProviders('eweka','usenet-farm').state,'different');
});
test('disputed mappings never become proven shared main access',()=>{
  const r=compareProviders('newsdemon','usenetexpress');
  assert.equal(r.uncertain,true);assert.deepEqual(r.shared,[]);assert.ok(r.possible.includes('usenetexpress'));
  assert.equal(compareProviders('newsgroupdirect','usenetexpress').uncertain,true);
  assert.equal(compareProviders('pureusenet','tweaknews').uncertain,true);
});
test('bundled accounts are conditional and distinct from the main network',()=>{
  const r=compareProviders('usenetprime','xs-news');
  assert.equal(r.bundled,true);assert.deepEqual(r.shared,[]);assert.ok(r.possible.includes('abavia'));
  assert.equal(compareProviders('frugal-usenet','blocknews').state,'shared');
  assert.equal(compareProviders('usenetnews','usenet-farm').state,'conditional');
  assert.equal(compareProviders('eweka','eweka').state,'same');
  assert.equal(compareProviders('','eweka').state,'empty');
});
test('connection view merges shared networks without merging extras or alternatives',()=>{
  const rows=connectionRows('frugal-usenet','blocknews');
  assert.equal(rows.length,2);
  const main=rows.find(r=>r.network.id==='netnews');
  assert.equal(main.left.role,'main');assert.equal(main.right.role,'main');
  const extra=rows.find(r=>r.network.id==='abavia');
  assert.equal(extra.left.role,'bundle');assert.equal(extra.right,null);
  const disputed=connectionRows('newsdemon','usenetexpress');
  assert.equal(disputed.find(r=>r.network.id==='usenetexpress').left.evidence,'conflict');
  assert.equal(disputed.find(r=>r.network.id==='newsdemon').right,null);
  assert.equal(connectionRows('eweka').length,1);
  assert.deepEqual(connectionRows(''),[]);
});
test('backup suggestions exclude every known overlap, including bundles and disputed alternatives',()=>{
  for(const p of providers){
    const occupied=new Set(p.links.map(l=>l.network));
    for(const plan of suggestBackups(p.id)){
      assert.notEqual(plan.provider,p.id);
      assert.ok(plan.networks.every(id=>!occupied.has(id)),`${p.name} suggested an overlapping network`);
      assert.ok(providers.find(x=>x.id===plan.provider).links.every(l=>l.evidence==='operator'));
    }
  }
  assert.ok(!suggestBackups('frugal-usenet').some(p=>p.provider==='blocknews'));
  assert.ok(!suggestBackups('newsdemon').some(p=>p.provider==='usenetexpress'));
  assert.deepEqual(suggestBackups('newsgroupdirect').map(p=>p.provider),['blocknews']);
  assert.ok(suggestBackups('eweka').some(p=>p.provider==='usenet-farm'));
  assert.deepEqual(suggestBackups(''),[]);
  for(const plan of backupPlans){assert.equal(new URL(plan.source).protocol,'https:');assert.match(plan.reviewed,/^\d{4}-\d{2}-\d{2}$/);}
});

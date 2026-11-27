import test from 'node:test';
import assert from 'node:assert/strict';
import {connectionBudget, pipelineSlots} from '../src/math.mjs';

test('shared account allocations and spare capacity are subtracted',()=>{
  assert.deepEqual(connectionBudget(50,20,5),{available:25,candidates:[8,12,16,24]});
});
test('small accounts are never given test points above their remaining allowance',()=>{
  assert.deepEqual(connectionBudget(5,3,1),{available:1,candidates:[1]});
  for(let limit=1;limit<=100;limit++)for(let other=0;other<limit;other++){
    const result=connectionBudget(limit,other,0);
    assert.ok(result.candidates.every(n=>n>=1&&n<=result.available));
  }
});
test('fully allocated and overallocated accounts offer no test points',()=>{
  assert.deepEqual(connectionBudget(10,8,2),{available:0,candidates:[]});
  assert.deepEqual(connectionBudget(10,10,2),{available:-2,candidates:[]});
});
test('invalid and incomplete inputs do not produce plausible recommendations',()=>{
  for(const args of [[NaN,0,0],[0,0,0],[20,-1,0],[20,0,-1],[20,0.5,0],[Infinity,0,0],[10001,0,0]]) assert.ok(connectionBudget(...args).error);
});
test('pipeline illustration counts request slots without changing socket count',()=>{
  assert.equal(pipelineSlots(3,1),3);assert.equal(pipelineSlots(3,8),24);assert.equal(pipelineSlots(8,4),32);
});
test('pipeline illustration rejects unsupported depths',()=>{
  for(const depth of [0,21,NaN,1.5])assert.throws(()=>pipelineSlots(3,depth),RangeError);
});

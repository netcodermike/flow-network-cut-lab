import assert from 'node:assert/strict';
import { maxFlow } from './app.mjs';
import {test} from 'node:test';
assert.equal(maxFlow([7,4,3,4,5]).total, 9);
assert.equal(maxFlow([0,0,5,8,8]).total, 0);
for (const capacities of [[7,4,3,4,5],[2,8,0,9,4],[6,2,5,1,10],[6,4,3,0,1]]) {
  const result = maxFlow(capacities);
  assert.equal(result.total, result.cut.reduce((sum, index) => sum + capacities[index], 0));
  const [sa,sb,ab,at,bt] = result.flows;
  assert.equal(sa, ab + at);
  assert.equal(sb + ab, bt);
  assert.ok(result.flows.every((flow, i) => flow >= 0 && flow <= capacities[i]));
}

test('an augmentation trace exhibits the maximum flow', () => {
  const {augmentations,total}=maxFlow([7,4,3,4,5]);
  assert.deepEqual(augmentations,[
    {path:[0,1,3],increment:4,total:4},
    {path:[0,2,3],increment:4,total:8},
    {path:[0,1,2,3],increment:1,total:9},
  ]);
  assert.equal(augmentations.at(-1).total,total);
  assert.deepEqual(maxFlow([0,0,5,8,8]).augmentations,[]);
});

test('invalid capacities fail before entering the residual algorithm', () => {
  for (const capacities of [[-3,2,1,3,3],[1,2,3],[1,2,3,4,NaN],[1,2,3,4,.5],[Number.MAX_SAFE_INTEGER,1,0,0,0]]) {
    assert.throws(()=>maxFlow(capacities),RangeError);
  }
});

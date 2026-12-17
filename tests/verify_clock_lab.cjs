"use strict";
const assert=require("node:assert/strict"),M=require("../assets/js/clock-math.js");
let count=0;
for(let p=3;p<=10001;p+=2){
 const candidates=M.samples(p,M.bound(p)),result=M.classify(p);
 const ref=[];for(let n=3;n*n<=p;n+=2)if(p%n===0)ref.push(n);
 assert.deepEqual(result.divisors,ref);assert.equal(result.prime,ref.length===0);
 for(const q of candidates){
  assert.ok(q.residue%2===0);assert.ok(Math.abs(q.residue)<q.b);
  assert.equal(q.hit,p%q.b===0);
  assert.ok(Math.abs(q.w-M.wave(p,q.z))<1e-10);
  assert.ok(Math.abs(q.w-M.band(q.b,q.residue))<1e-12);
  if(p+2*q.b<=M.LIMIT)assert.equal(M.clock(p+2*q.b,q.b).residue,q.residue);
  count++;
 }
}
for(const b of [3,5,7,11,13,99,999]){
 const values=Array.from({length:b},(_,i)=>M.clock(3+2*i,b).residue);
 assert.equal(new Set(values).size,b);
 assert.equal(values.filter(r=>r===0).length,1);
}
assert.deepEqual(M.periods([3,5]),{steps:15,p:30,fine:900});
for(const p of [7,907,1807,2707])assert.deepEqual(M.signature(p,[3,5]),[3,7,7]);
assert.equal(M.classify(907).prime,true);assert.deepEqual(M.classify(1807).divisors,[13]);
assert.equal(M.clock(3,7).w,M.clock(11,7).w);
assert.equal(M.classify(3).count,0);
assert.equal(M.csv(907,29).split("\n").length,15);
assert.equal(M.clock(7,7).nontrivial,false);
console.log("5000 impares verificados; "+count+" relojes contrastados; periodicidad, firmas y espectro recíproco correctos.");

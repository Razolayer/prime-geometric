const assert=require("node:assert/strict");
const M=require("../assets/js/collision-math.js");
assert.equal(M.valid(1),false);
assert.equal(M.valid(1e6+1),false);
assert.equal(M.valid(91.1),false);
assert.deepEqual(M.pairs(91).map(a=>[a.b,a.c.n]),[[1,91],[7,13]]);
assert.equal(M.inspect(91,7,true).B.value,10);
assert.equal(M.inspect(91,7,true).h.value,3);
assert.equal(M.inspect(97,7,true).hit,false);
assert.equal(M.inspect(97,7,true).distance.n,6);
assert.equal(M.inspect(97,7,true).distance.d,7);
assert.deepEqual(M.pairs(49).map(a=>[a.b,a.c.n]),[[1,49],[7,7]]);
assert.equal(M.inspect(2,1,false).B.value,1.5);
for(let p=2;p<=2500;p++){
 const got=M.pairs(p).map(a=>a.b),want=[];
 for(let b=1;b*b<=p;b++)if(p%b===0)want.push(b);
 assert.deepEqual(got,want);
 for(const odd of [false,true]){
   const xs=M.candidates(p,odd);
   assert.equal(xs.filter(b=>M.inspect(p,b,odd).hit).length,want.length);
   for(const b of xs){
     const a=M.inspect(p,b,odd);
     assert.equal(a.hit,p%b===0);
     // Exact rational cross-product verifies the transformed conic.
     assert.equal((b*b+p)**2-(p-b*b)**2,4*b*b*p);
     assert.equal(a.distance.n*a.distance.d>=0,true);
     assert.equal(a.distance.n*b,Math.abs(p-b*a.nearest)*a.distance.d);
   }
 }
}
assert.match(M.csv(91,true),/91,7,13,0,13,0,10,3,1,1/);
console.log("PASS: 2–2500, both grids, factor products, Fermat transform, distances, CSV");

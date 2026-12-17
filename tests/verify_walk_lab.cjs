const assert=require("node:assert/strict");
const M=require("../assets/js/walk-math.js");
const reference=p=>{for(let n=3;n*n<=p;n+=2)if(p%n===0)return "compuesto";return "primo";};
assert.equal(M.valid(2),false);assert.equal(M.valid(100001),false);assert.equal(M.valid(100),false);
const p907=M.model(907);assert.equal(p907.unitMoves,137);assert.equal(p907.groupMoves,26);assert.equal(p907.familyPoints,15);assert.equal(p907.verdict,"primo");
assert.deepEqual(M.walk(31).map(a=>[a.n,a.B,a.x,a.y]),[[5,6,35,2],[3,6,27,6],[3,7,33,8],[1,7,13,12]]);
assert.equal(M.model(91).verdict,"compuesto");assert.equal(M.model(49).unit.length,1);assert.equal(M.model(3).familyPoints,0);
for(let p=3;p<=10001;p+=2){
 const model=M.model(p),{unit,group,family}=model;
 assert.equal(model.verdict,reference(p),String(p));
 assert.equal(M.result(group),model.verdict);assert.equal(M.result(family),model.verdict);
 let pos=0;
 for(const a of group){pos+=a.units;assert.deepEqual([a.x,a.y,a.n,a.B,a.d],[unit[pos].x,unit[pos].y,unit[pos].n,unit[pos].B,unit[pos].d]);}
 assert.equal(pos,unit.length-1);
 const upper=group.filter(a=>a.n>1&&a.d>=0);
 assert.deepEqual(family.filter(a=>a.n>1).map(a=>[a.n,a.B,a.x,a.y]),upper.map(a=>[a.n,a.B,a.x,a.y]));
 for(const a of family){assert.equal(a.x,a.n*(a.n+a.y));assert.equal(4*a.x,4*a.B*a.B-a.y*a.y);if(a.n>1){assert.equal(a.B,M.crossingB(p,a.n));assert.ok(a.d>=0&&a.d<2*a.n);}}
 assert.deepEqual([family.at(-1).n,family.at(-1).B,family.at(-1).x],[unit.at(-1).n,unit.at(-1).B,unit.at(-1).x]);
}
console.log("PASS: 5000 odd integers, original / grouped / direct, exact endpoint equivalence, 907 counts.");

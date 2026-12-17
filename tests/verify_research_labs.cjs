const assert=require('node:assert/strict'),M=require('../assets/js/research-math.js');
let checks=0;
for(let n=1;n<=300;n++){assert.equal(M.count(n)-M.count(n-1),M.divisors(n).reduce((a,[x,y])=>a+(x===y?1:2),0));checks++}
for(const odd of [false,true]){const p=M.impacts(721,odd),i=p.findIndex(a=>a.a===7&&a.b===103);assert(i>=0);assert.equal(p[i].N,721);assert(!M.impacts(720,odd).some(a=>a.a===7&&a.b===103));assert(p.every((a,i)=>i===0||p[i-1].q<a.q));checks+=4;}
for(let N=3;N<=300;N++){const {r,D,identity}=M.signature(N),f=M.factors(N);assert.equal(r[0].A,1);assert.equal(r[0].B,1);assert.equal(D,f.length===1?f[0][0]:1);assert.equal(D,identity);checks+=4;}
for(let P=3;P<=35;P++){assert.equal(M.fact(P-1)%BigInt(P)===BigInt(P-1),M.prime(P));assert.equal(BigInt(P*P-1)%BigInt(P),BigInt(P-1));checks+=2}
for(let n=2;n<=100;n++){const w=M.wallis(n);assert.equal(w.O*w.E,M.fact(n));assert(Math.abs(w.m-Math.sqrt(w.r*w.prev))<1e-12);checks+=2}
assert(Math.abs(M.wallis(100).m-Math.sqrt(Math.PI/2))<.01);
for(let P=3;P<=70;P++)for(const ds of [[P],[P-1,P],Array.from({length:P},(_,i)=>i+1)]){const {F,L,R,steps}=M.compress(P,ds);assert.equal(F%L,R);for(const a of steps){assert.equal(a%L,R);assert(M.sqrt(a)**2n<=a);assert((M.sqrt(a)+1n)**2n>a);checks+=3}}
for(let q=3;q<=97;q+=2)if(M.prime(q)){const b=M.band(q),s=M.sieve(q,b.clocks);assert(s.rows.every(v=>v.pass===v.prime));checks+=s.rows.length;}
assert(M.sieve(5,[3]).rows.find(v=>v.P===25).pass);
assert.equal(M.alias(7,720).period,5040);assert.equal(M.alias(7,300).period,2100);assert.equal(M.alias(7,720).r,M.alias(7,300).r);
console.log('Research laboratories VI–XII:', checks,'checks passed.');

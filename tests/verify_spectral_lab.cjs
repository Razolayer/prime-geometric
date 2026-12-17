"use strict";
const assert=require("node:assert/strict"),S=require("../assets/js/spectral-math.js"),Clock=require("../assets/js/clock-math.js");
let bins=0;
for(const b of S.BANDS){
 const a=S.naturalBand(b),m=S.model(b,a.eligible);
 assert.equal(a.lower,b*b);assert.equal(a.upper,a.next*a.next);assert.equal(m.coverage,true);
 assert.equal(m.falsePositives.length,0);assert.equal(m.horizon,m.upper);
 assert.ok(m.maxError<1e-12);
 for(const q of m.bins){
  assert.equal(q.allowed,Clock.classify(q.p).prime);assert.equal(q.prime,q.allowed);
  assert.equal(q.f,q.p/2);assert.ok(Math.abs(q.amplitude-Number(q.allowed))<1e-12);
  assert.deepEqual(q.blockers,m.selected.filter(b=>Clock.clock(q.p,b).hit));
  bins++;
 }
 for(const omitted of a.eligible){
  const sub=S.model(b,a.eligible.filter(x=>x!==omitted));
  assert.equal(sub.coverage,false);assert.equal(sub.horizon,omitted*omitted);
  for(const q of sub.bins){assert.equal(q.allowed,sub.selected.every(b=>!Clock.clock(q.p,b).hit));assert.ok(Math.abs(q.amplitude-Number(q.allowed))<1e-12);}
 }
}
const m=S.model(19,S.naturalBand(19).eligible);assert.equal(m.primes.length,27);assert.equal(m.bins.find(b=>b.p===367).amplitude>0.99999999999,true);
assert.deepEqual(S.model(19,[3,5,7,11,13,17]).falsePositives.map(b=>b.p),[361,437]);
assert.equal(S.bandFor(907),29);assert.equal(S.model(29,S.naturalBand(29).eligible).primes.length,16);
assert.equal(S.model(19,[]).survivors.length,84);
const re=[1,.2,-.3,4,1.1,0,-.5,.2],im=[.1,2,3,-1,0,1.7,.1,-.2],f=S.fft(re,im),inv=S.fft(f.re,f.im,true);
for(let k=0;k<re.length;k++){
 let a=0,b=0;for(let j=0;j<re.length;j++){const t=-2*Math.PI*k*j/re.length;a+=re[j]*Math.cos(t)-im[j]*Math.sin(t);b+=re[j]*Math.sin(t)+im[j]*Math.cos(t);}
 assert.ok(Math.abs(a-f.re[k])<1e-12);assert.ok(Math.abs(b-f.im[k])<1e-12);assert.ok(Math.abs(inv.re[k]-re[k])<1e-12);assert.ok(Math.abs(inv.im[k]-im[k])<1e-12);
}
console.log("PASS: "+S.BANDS.length+" natural bands, "+bins+" odd integers, every single omitted clock, exact clock masks, 367 and 907, DFT and IFFT round trip.");

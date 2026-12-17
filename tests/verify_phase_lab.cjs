"use strict";
const assert=require("node:assert/strict"),M=require("../assets/js/phase-math.js"),Clock=require("../assets/js/clock-math.js");
const near=(a,b,eps=1e-10)=>assert.ok(Math.abs(a-b)<=eps*Math.max(1,Math.abs(b)),a+" != "+b);
let points=0;
for(const p of [...Array.from({length:1000},(_,i)=>11+2*i),907,909,99999]){
 for(const d of [0,2,4])for(const f of [0,.15,.37,.71,1]){
  const u=3+(Math.sqrt(p)-3)*f,v=p/u,s=M.atU(p,u,d);
  near(s.u*s.v,p);near(s.correctedU*s.correctedV,p-d);near(s.dError,0);
  near(s.F,Math.sin(Math.PI*u/2)**2*Math.sin(Math.PI*v/2)**2);
  near(s.B,s.slow**2/(s.slow+(u**4/p**2)*(1-s.slow)));
  near(s.G,1/(1+2*s.w*s.w/p*Math.cosh(2*s.t)+s.w**4/p**2));
  assert.ok(s.F>=0&&s.F<=1&&s.B>=0&&s.B<=1&&s.G>0&&s.G<=1);
  if(d===0)assert.equal(s.G,1);
  points++;
 }
}
for(const p of [49,91,121,907,1807])for(const [u,v] of M.factors(p)){near(M.gray(p,u),1);assert.equal(u*v,p);}
assert.equal(M.factors(907).length,0);
let linked=0;
for(let p=11;p<2011;p+=2)for(let b=3;b*b<=p;b+=2){
 const c=Clock.clock(p,b),k=Math.floor(p/(2*b)),x0=b*(2*k+1),y0=2*k+1-b,q=Math.floor(p/b),r=p%b;
 assert.equal(p-x0,c.residue);assert.equal(y0%2,0);
 near(p/b-b-y0,c.signed);near(c.signed,r/b-(q%2===0?1:0));
 near(M.gray(p,b),c.w);linked++;
}
const best=M.maxima(93,2,"u",M.sample(93,2,"u",3,Math.sqrt(93),2048))[0];near(best.correctedU,7);near(best.correctedV,13);near(best.gap,0);near(best.deriv,0);
const n=1024,dx=.01,values=Array.from({length:n},(_,i)=>.4+1.7*Math.sin(2*Math.PI*23*i/n)+.2*Math.cos(2*Math.PI*81*i/n));
for(const window of ["rect","hann"]){
 const z=M.transform(values,dx,window,true);assert.equal(z.peaks[0].k,23);near(z.peaks[0].amplitude,1.7);near(z.bins[81].amplitude,.2);near(z.peaks[0].f,23/(n*dx));near(z.mean,.4);near(z.bins[0].amplitude,0);
}
const raw=M.transform(values,dx,"rect",false);near(raw.bins[0].amplitude,.4);
const small=Array.from({length:32},(_,i)=>Math.sin(i*.7)+.3*i);
const z=M.transform(small,.2,"rect",false);
for(let k=0;k<=small.length/2;k++){let re=0,im=0;for(let i=0;i<small.length;i++){re+=small[i]*Math.cos(-2*Math.PI*k*i/small.length);im+=small[i]*Math.sin(-2*Math.PI*k*i/small.length);}near(z.bins[k].amplitude,Math.hypot(re,im)*(k===0||k===small.length/2?1:2)/small.length);}
for(const axis of ["u","t"]){const s=M.sample(909,2,axis,3,5,512);near(s.rows.at(-1).x-s.rows[0].x,512*s.dx);near(Math.min(s.rows[0].u,s.rows.at(-1).u),3);near(Math.max(s.rows[0].u,s.rows.at(-1).u),5);assert.equal(M.transform(s.rows.slice(0,512).map(q=>q.F),s.dx).bins.length,257);}
console.log("PASS: "+points+" geometric samples; orange constraint, exact gray maxima, N=91 reconstruction, FFT tones, window scaling, direct DFT and uniform sampling; "+linked+" PrimeWalk-to-clock-to-gray links.");

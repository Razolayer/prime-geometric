/* Paper III: integer residues are authoritative; plotted heights are approximations. */
(function(root,factory){
 const api=factory();
 if(typeof module==="object"&&module.exports)module.exports=api;
 else root.ClockMath=api;
})(typeof globalThis!=="undefined"?globalThis:this,function(){
 "use strict";
 const LIMIT=99999,MAX_B=999;
 const valid=p=>Number.isSafeInteger(p)&&p>=3&&p<=LIMIT&&p%2===1;
 const validB=b=>Number.isSafeInteger(b)&&b>=3&&b<=MAX_B&&b%2===1;
 const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a;};
 const lcm=(a,b)=>a/gcd(a,b)*b;
 const oddFloor=x=>{let a=Math.floor(x);return a%2?a:a-1;};
 const bound=p=>oddFloor(Math.sqrt(p));
 const clock=(p,b)=>{
  if(!valid(p)||!validB(b))throw new RangeError("Enteros impares fuera del dominio");
  const residue=p%(2*b)-b, phase=p%(b*b), hit=residue===0;
  return {p,b,residue,signed:residue/b,z:1/b,w:hit?1:Math.cos(Math.PI*residue/(2*b))**2,phase,hit,quotient:hit?p/b:null,nontrivial:hit&&b<p};
 };
 const samples=(p,maxB)=>Array.from({length:(oddFloor(Math.min(MAX_B,maxB))-1)/2},(_,i)=>clock(p,3+2*i));
 const classify=p=>{
  const candidates=samples(p,bound(p)),divisors=candidates.filter(c=>c.hit).map(c=>c.b);
  return {count:candidates.length,divisors,prime:divisors.length===0};
 };
 const periods=bs=>({steps:bs.reduce(lcm,1),p:2*bs.reduce(lcm,1),fine:[4,...bs.map(b=>b*b)].reduce(lcm,1)});
 const signature=(p,bs)=>[p%4,...bs.map(b=>p%(b*b))];
 const band=(b,r)=>Math.abs(r)<b?Math.cos(Math.PI*r/(2*b))**2:NaN;
 const wave=(p,z)=>Math.sin(Math.PI*p*z/2)**2;
 const csv=(p,maxB)=>["P,b,z,R_b,R_b/b,W_P,fase_b2,colision,divisor_no_trivial,en_rango_raiz",...samples(p,maxB).map(c=>[p,c.b,c.z,c.residue,c.signed,c.w,c.phase,c.hit?1:0,c.nontrivial?1:0,c.b<=Math.sqrt(p)?1:0].join(","))].join("\n");
 return {LIMIT,MAX_B,valid,validB,gcd,lcm,oddFloor,bound,clock,samples,classify,periods,signature,band,wave,csv};
});

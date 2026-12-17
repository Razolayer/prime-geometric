(function(root){
'use strict';
const gcd=(a,b)=>{while(b){[a,b]=[b,a%b]}return Math.abs(a)};
const bgcd=(a,b)=>{while(b){[a,b]=[b,a%b]}return a<0n?-a:a};
const lcm=(a,b)=>a/bgcd(a,b)*b;
const fact=n=>{let a=1n;for(let i=2;i<=n;i++)a*=BigInt(i);return a};
const factors=n=>{const a=[];for(let d=2;d*d<=n;d++)if(n%d===0){let e=0;while(n%d===0){n/=d;e++}a.push([d,e])}if(n>1)a.push([n,1]);return a};
const prime=n=>n>=2&&factors(n).length===1&&factors(n)[0][1]===1;
const divisors=n=>{const pairs=[];for(let a=1;a*a<=n;a++)if(n%a===0)pairs.push([a,n/a]);return pairs};
const count=n=>{let s=0;for(let a=1;a<=n;a++)s+=Math.floor(n/a);return s};
function impacts(T,odd=false){const p=[];for(let a=1;a*a<=T;a+=odd?2:1)for(let b=a;b<=T/a;b+=odd?2:1)if(gcd(a,b)===1)p.push({a,b,N:a*b,q:a/b,x:Math.sqrt(a/b),y:Math.sqrt(b/a)});return p.sort((a,b)=>a.a*b.b-b.a*a.b)}
function signature(N){const p=impacts(N),r=[];let D=N;for(let i=0;i<p.length-1;i++){const a=p[i],b=p[i+1];let A=N*(N-1)*(b.a*a.b-a.a*b.b),B=a.b*b.b;const g=gcd(A,B);A/=g;B/=g;r.push({a,b,A,B,v:A/B});if(i)D=gcd(D,A)}let L=1n;for(let k=1;k<N;k++)L=lcm(L,BigInt(k));return {p,r,D,L,identity:Number(BigInt(N)/bgcd(BigInt(N),L))}}
function wallis(n){let O=1n,E=1n,prev=1,r=1;const history=[];for(let j=1;j<=n;j++){prev=r;if(j%2)O*=BigInt(j);else E*=BigInt(j);r=Number(E)/Number(O);const m=Math.sqrt(r*prev);history.push({n:j,r,prev,m,O,E})}return {...history.at(-1),history}}
function sqrt(n){if(n<2n)return n;let a=1n<<BigInt(Math.ceil(n.toString(2).length/2)),b=(a+n/a)>>1n;while(b<a){a=b;b=(a+n/a)>>1n}return a}
function compress(P,ds){const F=fact(P-1),C=BigInt(P*P-1),L=ds.reduce((a,d)=>lcm(a,BigInt(d)),1n),R=F%L;let steps=[F];for(let i=0;i<40;i++){const s=sqrt(steps.at(-1)),next=steps.at(-1)-L*(s*s/L);if(next===steps.at(-1))break;steps.push(next)}return {F,C,L,R,steps,eq:(F-C)%L===0n}}
function logBig(n){if(n===0n)return 0;const s=n.toString();return s.length-1+Math.log10(Number(s.slice(0,15))/10**(Math.min(s.length,15)-1))}
function band(q){let Q=q+2;while(!prime(Q))Q+=2;const clocks=[];for(let d=3;d<=q;d+=2)if(prime(d))clocks.push(d);return {q,Q,clocks,lo:q*q,hi:Q*Q}}
const num=(P,q,r)=>((P-q*q)/2)**2-r*r;
const par=(P,q,r)=>5+num(P,q,r)/q;
const branch=(P,q)=>{for(let r=1;r<=(q-1)/2;r++)if(num(P,q,r)%q===0)return r;return 0};
function sieve(q,active){const b=band(q),rows=[];for(let P=b.lo;P<b.hi;P+=2){const rejected=active.filter(d=>!branch(P,d));rows.push({P,rejected,pass:!rejected.length,prime:prime(P)})}return {...b,rows}}
function alias(P,G){let r=G%P;if(r>P/2)r-=P;return {r,k:(G-r)/P,period:r?P*G/Math.abs(r):Infinity,f:r/(P*G)}}
const api={gcd,bgcd,lcm,fact,factors,prime,divisors,count,impacts,signature,wallis,sqrt,compress,logBig,band,num,par,branch,sieve,alias};if(typeof module!=='undefined')module.exports=api;else root.ResearchMath=api;
})(typeof globalThis!=='undefined'?globalThis:this);

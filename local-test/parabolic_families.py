"""Q12: modular parabolas, local obstructions, and exact finite prime tuples."""
from __future__ import annotations
import argparse, concurrent.futures as cf, hashlib, json, math, os, time
from collections import Counter
from pathlib import Path
import numpy as np

def primes(n):
    s = bytearray(b'\1')*(n+1)
    s[:2] = b'\0\0'
    for q in range(2, math.isqrt(n)+1):
        if s[q]: s[q*q::q] = b'\0'*((n-q*q)//q+1)
    return [q for q in range(2,n+1) if s[q]]

def is_prime(n):
    # Deterministic Miller-Rabin for unsigned 64-bit integers.
    if n < 2: return False
    if n >= 2**64: raise ValueError("outside deterministic 64-bit range")
    for q in (2,3,5,7,11,13,17,19,23,29,31,37):
        if n % q == 0: return n == q
    d=n-1; s=0
    while d%2==0: d//=2; s+=1
    for a in (2,325,9375,28178,450775,9780504,1795265022):
        if a%n==0: continue
        x=pow(a,d,n)
        if x in (1,n-1): continue
        for _ in range(s-1):
            x=x*x%n
            if x==n-1: break
        else: return False
    return True

def columns(M):
    return [c for c in range(1,M) if math.gcd(c,M)==1]

def heights(M,h):
    # For even M the coprime columns are odd. Remove the common
    # parity remainder, so the row coordinate is always integral.
    return [((c-h)**2-((1-h)&1))//4 for c in columns(M)]

def offsets(M,h,A):
    return [M*A*y+c for c,y in zip(columns(M),heights(M,h))]

def forbidden(M,ds,q):
    if M%q==0:
        assert all(d%q for d in ds)
        return []
    inv=pow(M,-1,q)
    return sorted({(-d*inv)%q for d in ds})

def bounds(M,ds,L,H):
    return ((L-min(ds)+M-1)//M,(H-max(ds))//M)

def atomic(path,obj):
    tmp=path.with_suffix(path.suffix+'.tmp')
    tmp.write_text(json.dumps(obj,indent=2,ensure_ascii=False),encoding='utf-8')
    tmp.replace(path)

def obstruction_primes(M):
    cs=columns(M)
    return [q for q in primes(len(cs)) if M%q and len({c%q for c in cs})==q]

def profile(M,h,amax,score_bound):
    cs=columns(M); n=len(cs)
    amps=np.arange(-amax,amax+1,dtype=np.int64)
    alive=np.ones(len(amps),dtype=bool)
    score=np.zeros(len(amps))
    first=np.zeros(len(amps),dtype=np.int64)
    for q in obstruction_primes(M):
        bad=(amps%q==0)&alive
        first[bad]=q; alive[bad]=False
    ys=np.array(heights(M,h),dtype=np.int64)
    cc=np.array(cs,dtype=np.int64)
    for q in primes(score_bound):
        if M%q==0: continue
        idx=np.flatnonzero(alive)
        if not len(idx): break
        # Only compute distinct amplitude residues modulo q.
        ar,inv=np.unique(amps[idx]%q,return_inverse=True)
        z=(M%q*ar[:,None]*(ys[None,:]%q)+cc[None,:])%q
        z.sort(axis=1)
        nu=(1+np.count_nonzero(z[:,1:]!=z[:,:-1],axis=1))[inv]
        assert np.all(nu<q), (M,h,q)
        score[idx]+=np.log1p(-nu/q)-n*math.log1p(-1/q)
    out=[]
    for i,A in enumerate(amps):
        out.append(dict(M=M,h=h,A=int(A),n=n,obstruction=int(first[i]),
                        score_per_hit=float(score[i]/n) if alive[i] else None))
    return out

def profile_all(args,out):
    mods=sorted(set(range(4,args.max_mod+1,2))|{6,10,12,24,30,60,120,210,720,1008,1200,2310,2430})
    rows=[]; start=time.monotonic()
    for M in mods:
        for h in sorted({M//2,max(0,M//2-1),min(M-1,M//2+1),M//4,3*M//4}):
            rows.extend(profile(M,h,args.max_a,args.score_bound))
        if M%60==0 or M in (720,1008,2430):
            print("profile",M,"families",len(rows),flush=True)
    # Retain raw compact data for later rule mining, including rejections.
    counts=Counter(str(r['obstruction']) for r in rows)
    eligible=[r for r in rows if not r['obstruction'] and r['n']>=4]
    key=lambda r:(-r['score_per_hit'],abs(r['A']),r['M'],r['h'],r['A'])
    # Diversify by impact count; no post-hoc selecting on prime outcomes.
    selected=[]
    for n in sorted({r['n'] for r in eligible}):
        selected.extend(sorted((r for r in eligible if r['n']==n),key=key)[:args.per_size])
    chosen=sorted(selected,key=key)[:args.top]
    # Also select best per module for the important reference modules.
    for M in (6,10,12,24,30,60,120,210,720,1008,1200,2310,2430):
        chosen.extend(sorted((r for r in eligible if r['M']==M),key=key)[:2])
    # Fixed controls; include the horizontal and q=7 obstructed cases.
    chosen.extend(r for r in rows if r['M']==30 and r['h']==15 and r['A'] in (0,1,2,3,4,7,9,10,12))
    # Additional balanced selection per size bucket to preserve high impact families.
    for lo,hi in [(4,8),(9,16),(17,32),(33,64),(65,128),(129,256),(257,10000)]:
        chosen.extend(sorted((r for r in eligible if lo<=r['n']<=hi),key=key)[:args.per_size])
    chosen=list({(r['M'],r['h'],r['A']):r for r in chosen}.values())
    # Avoid testing the same translated tuple twice: normalized offsets determine the tuple.
    seen=set(); unique=[]
    for r in chosen:
        ds=offsets(r['M'],r['h'],r['A'])
        sig=(r['M'],tuple(d-min(ds) for d in sorted(ds)))
        if sig not in seen: unique.append(r); seen.add(sig)
    result=dict(config={k:getattr(args,k) for k in ('max_mod','max_a','score_bound','per_size','top')},
                families=len(rows),admissible=sum(not r['obstruction'] for r in rows),
                obstructions=dict(counts), obstruction_rules={str(M):obstruction_primes(M) for M in mods},
                selected=unique,rows=rows,seconds=time.monotonic()-start)
    atomic(out,result)
    return result

def scan_one(spec):
    r,L,H,cap,chunk,sieve_bound,samples=spec
    M,h,A=r['M'],r['h'],r['A']
    ds=offsets(M,h,A); low,high=bounds(M,ds,L,H)
    high=min(high,low+cap-1) if cap else high
    total=max(0,high-low+1); t=time.monotonic()
    qs=primes(sieve_bound)
    phases=[(q,forbidden(M,ds,q)) for q in qs if M%q]
    obs=next((q for q,rs in phases if len(rs)==q),None)
    hist=Counter(); sample_max=0
    count=min(samples,total)
    for i in range(count):
        k=low+i*(total-1)//max(1,count-1)
        n=sum(is_prime(M*k+d) for d in ds)
        hist[n]+=1; sample_max=max(sample_max,n)
    survivors=perfect=0; examples=[]; tested=0
    # The lower bound must exceed the sieve primes, so excluding a multiple
    # cannot discard the special case P=q.
    assert L>sieve_bound
    if not r['obstruction'] and not obs:
        for base in range(low,high+1,chunk):
            size=min(chunk,high-base+1)
            mask=np.ones(size,dtype=bool)
            for q,rs in phases:
                for f in rs: mask[(f-base)%q::q]=False
                if not mask.any(): break
            indexes=np.flatnonzero(mask)
            survivors+=len(indexes)
            for ix in indexes:
                k=base+int(ix)
                if all(is_prime(M*k+d) for d in ds):
                    perfect+=1
                    if len(examples)<32: examples.append(k)
            tested+=size
    else:
        # Exact obstruction proves zero tuples over this entire interval.
        assert L>max(r['obstruction'],obs or 0)
        tested=total
    return dict(**r,L=L,H=H,k_low=low,k_high=high,vertices=total,covered=tested,
                presieve_survivors=survivors,perfect=perfect,examples=examples,
                sample_hist=dict(sorted(hist.items())),sample_max=sample_max,
                sieve_obstruction=obs,seconds=time.monotonic()-t,
                phases={str(q):rs for q,rs in phases if q<=31})

def self_test():
    assert columns(30)==[1,7,11,13,17,19,23,29]
    assert offsets(30,15,1)==[1471,487,131,43,47,139,503,1499]
    assert forbidden(30,offsets(30,15,0),7)==list(range(7))
    assert forbidden(30,offsets(30,15,1),7)==[1,3,4,5]
    for n in range(2,10000):
        assert is_prime(n)==all(n%d for d in range(2,math.isqrt(n)+1))
    r=dict(M=30,h=15,A=1,n=8,obstruction=0,score_per_hit=0.)
    z=scan_one((r,100000,999999,0,8192,97,32))
    assert z['perfect']==4 and z['examples']==[4864,6715,8008,33180],z
    for M in range(4,82,2):
        for h in (M//2,M//2-1):
            for A in range(-7,8):
                cs=columns(M); ds=offsets(M,h,A)
                brute=[q for q in primes(len(cs)) if len(forbidden(M,ds,q))==q]
                assert brute==[q for q in obstruction_primes(M) if A%q==0]
    rs=profile(30,15,7,97)
    assert next(r for r in rs if r['A']==0)['obstruction']==7
    assert next(r for r in rs if r['A']==7)['obstruction']==7
    print("self-test OK",flush=True)

def main():
    ap=argparse.ArgumentParser()
    ap.add_argument('--self-test',action='store_true')
    ap.add_argument('--max-mod',type=int,default=600)
    ap.add_argument('--max-a',type=int,default=64)
    ap.add_argument('--score-bound',type=int,default=97)
    ap.add_argument('--per-size',type=int,default=4)
    ap.add_argument('--top',type=int,default=80)
    ap.add_argument('--min-p',type=int,default=100000)
    ap.add_argument('--max-p',type=int,default=999999999)
    ap.add_argument('--holdout-min',type=int,default=1000000000)
    ap.add_argument('--holdout-max',type=int,default=10000000000)
    ap.add_argument('--vertex-cap',type=int,default=5000000)
    ap.add_argument('--chunk',type=int,default=250000)
    ap.add_argument('--sieve-bound',type=int,default=997)
    ap.add_argument('--samples',type=int,default=512)
    ap.add_argument('--workers',type=int,default=0)
    ap.add_argument('--hours',type=float,default=8)
    ap.add_argument('--output',type=Path,default=Path('results/local'))
    ap.add_argument('--revision',default='')
    a=ap.parse_args()
    if a.self_test: self_test(); return
    assert 0<a.sieve_bound<min(a.min_p,a.holdout_min)
    assert a.min_p<=a.max_p<a.holdout_max<2**64 and a.max_p<a.holdout_min
    assert a.chunk>0 and a.max_a>=0 and a.samples>=0
    a.output.mkdir(parents=True,exist_ok=True)
    cfg={k:v for k,v in vars(a).items() if k not in ('output','hours','workers','self_test','revision')}
    tag=hashlib.sha256(json.dumps(cfg,sort_keys=True).encode()).hexdigest()[:12]
    pp=a.output/f'Q12_profiles_{tag}.json'
    profile_data=json.loads(pp.read_text(encoding='utf-8')) if pp.exists() else profile_all(a,pp)
    jobs=[(r,L,H,a.vertex_cap,a.chunk,a.sieve_bound,a.samples)
          for r in profile_data['selected'] for L,H in [(a.min_p,a.max_p),(a.holdout_min,a.holdout_max)]]
    key=lambda r,L,H:(r['M'],r['h'],r['A'],L,H)
    cp=a.output/f'Q12_checkpoint_{tag}.jsonl'
    done={}
    if cp.exists():
        for line in cp.read_text(encoding='utf-8').splitlines():
            if not line.strip(): continue
            try: z=json.loads(line)
            except json.JSONDecodeError: continue
            done[key(z,z['L'],z['H'])]=z
    if cp.exists():
        # Recover an incomplete last line before appending fresh checkpoints.
        tmp=cp.with_suffix('.tmp')
        tmp.write_text(''.join(json.dumps(z,ensure_ascii=False)+'\n' for z in done.values()),encoding='utf-8')
        tmp.replace(cp)
    pending=[j for j in jobs if key(*j[:3]) not in done]
    report=a.output/'Q12_parabolic_families.json'
    start=time.monotonic(); workers=a.workers or min(32,os.cpu_count() or 1)
    def save():
        atomic(report,dict(revision=a.revision,config=cfg,tag=tag,profiles_file=pp.name,
            profile_summary={k:v for k,v in profile_data.items() if k not in ('rows','selected')},
            selected=profile_data['selected'],jobs_total=len(jobs),jobs_done=len(done),
            complete=len(done)==len(jobs),session_seconds=time.monotonic()-start,
            results=sorted(done.values(),key=lambda z:(z['M'],z['h'],z['A'],z['L']))))
    save()
    with cf.ProcessPoolExecutor(max_workers=workers) as pool:
        it=iter(pending); futures={}
        def submit():
            j=next(it,None)
            if j is not None: futures[pool.submit(scan_one,j)]=j
        for _ in range(workers): submit()
        while futures:
            finished,_=cf.wait(futures,return_when=cf.FIRST_COMPLETED)
            for f in finished:
                j=futures.pop(f)
                z=f.result()
                done[key(*j[:3])]=z
                with cp.open('a',encoding='utf-8') as fh:
                    fh.write(json.dumps(z,ensure_ascii=False)+'\n');fh.flush();os.fsync(fh.fileno())
                print("scan",len(done),"/",len(jobs),z['M'],z['h'],z['A'],z['L'],
                      "perfect",z['perfect'],"covered",z['covered'],flush=True)
                save()
                if not a.hours or time.monotonic()-start<a.hours*3600: submit()
    save()
    print("report",report,"complete",len(done)==len(jobs),flush=True)

if __name__=='__main__': main()

"""Q09: falsifiable bridge from weighted diagonal impacts to factorization."""
import argparse
from collections import Counter
from concurrent.futures import ProcessPoolExecutor
from datetime import datetime, timezone
from math import gcd, isqrt
from pathlib import Path
from random import Random
from time import perf_counter
import json
import os
import platform

from small_offsets import stats

# Independent of target factors. All methods receive P only.
MULTIPLIERS=(1,2,3,4,5,6,12,24,60,120,420,840,2520,27720)
P1_BOUNDS=(100,1000,10000)
BASES=(2,3,5)
SMALL_PRIMES=[]
P1_EXP=[]


def primes_to(n):
    a=bytearray(b'\x01')*(n+1);a[:2]=b'\x00\x00'
    for p in range(2,isqrt(n)+1):
        if a[p]:a[p*p:n+1:p]=b'\x00'*((n-p*p)//p+1)
    return [p for p in range(2,n+1) if a[p]]


def spf_to(n):
    from array import array
    a=array('I',[0])*(n+1)
    for p in range(2,isqrt(n)+1):
        if not a[p]:
            for j in range(p*p,n+1,p):
                if not a[j]:a[j]=p
    return a


def state(g,P):
    return 'none' if g==1 else 'all' if g==P else 'proper'


def modular_g(P,k):
    return gcd(P,pow(4,P*k,P)-1)


def plain_g(P,k):
    return gcd(P,pow(4,k,P)-1)


def grid_g(m):
    M=3*m*m
    return gcd(M,pow(4,m,M)-1)


def grid_scan(m,P=None):
    """All exact impacts, in O(g) digit steps and O(g) bytes.
    No factorization of P or g; no 4**m. Each orbit is rotated in O(1)/point.
    """
    g=grid_g(m); seen=bytearray(g); hits=[];orbits=0;max_t=0
    for a in range(1,g):
        if seen[a]:continue
        x=a;U=W=t=0
        while True:
            digit,y=divmod(4*x,g)
            assert not seen[x]
            seen[x]=1;U+=digit;W+=t*digit;t+=1;x=y
            if x==a:break
        assert m%t==0
        A=(t-1)*U-2*W;A_init=A;orbits+=1;max_t=max(max_t,t)
        x=a
        for _ in range(t):
            # S_m = (m/t)*(A+m*U).
            if g*A==m*(3*t*x-g*U):
                red=gcd(x,g);d=g//red
                hit=dict(a=x//red,d=d,grid_index=x,t=t,r=m//t,U=U,A0=A)
                if P is not None:hit['factor']=gcd(d,P)
                hits.append(hit)
            digit,x=divmod(4*x,g);A+=2*U-2*t*digit
        assert x==a and A==A_init
    assert sum(seen)==g-1
    # Endpoints are implicit; 1/3 and 2/3 are always present.
    assert {(1,3),(2,3)}<={(z['a'],z['d']) for z in hits}
    return g,hits,orbits,max_t


def grid_job(job):
    P,k,g0,G=job;m=P*k;start=perf_counter()
    assert grid_g(m)==g0 and modular_g(P,k)==G
    g,hits,orbits,max_t=grid_scan(m,P)
    nonuniform=[z for z in hits if z['d']!=3]
    bearing=[z for z in nonuniform if 1<z['factor']<P]
    assert all(G%z['factor']==0 for z in bearing)
    # If G is proper, it already splits P. Mark genuine extra information:
    # G=P and some impact splits P, or a strict factor of an already proper G.
    refinements=[z for z in bearing if z['factor']!=G]
    return dict(P=P,k=k,m=m,G=G,g=g,case=state(G,P),orbits=orbits,max_t=max_t,
                nonuniform_count=len(nonuniform),factor_bearing_count=len(bearing),
                split_all=(G==P and bool(bearing)),refinement=bool(refinements),
                factors=sorted({z['factor'] for z in bearing}),
                hits=nonuniform,elapsed_s=perf_counter()-start)


def selftest():
    for m in range(1,101):
        g,hits,_,_=grid_scan(m)
        D=4**m-1
        assert g==gcd(D,3*m*m)
        direct={a for a in range(1,g) if stats(a*(D//g))[1]*g==3*m*m*a}
        assert direct=={z['grid_index'] for z in hits},m
        if m<=6:
            brute={n for n in range(D+1) if stats(n)[1]*D==3*m*m*n}
            assert brute=={0,D}|{a*(D//g) for a in direct},m
    assert modular_g(301,1)==43 and modular_g(77,1)==1
    # Known balanced and nonuniform geometries from Q02.
    assert len(grid_scan(68)[1])==6
    known=grid_job((413,60,11025,7))
    assert known['factors']==[7] and known['factor_bearing_count']==2 and not known['refinement']
    null=grid_job((55,12,27225,55))
    assert null['nonuniform_count']==2 and not null['split_all']
    return dict(grid_vs_materialized_lengths=100,grid_vs_full_brute_lengths=6,
                G_examples={'301':43,'77':1},Q02_m68='pass',factor_control_413='pass',all_control_55='pass')


def small_block(job):
    lo,hi=job;start=perf_counter();counts=defaultdict_counter()
    sp=spf_to(hi)
    for P in range(max(9,lo|1),hi+1,2):
        p=sp[P]
        if not p:continue
        q=P//p
        cats=['all_odd_composites']
        if P%3:cats.append('coprime_6_composites')
        if P%3 and p!=q and q>1 and not sp[q]:cats.append('distinct_semiprimes_ge5')
        gs=[modular_g(P,k) for k in MULTIPLIERS]
        ps=[plain_g(P,k) for k in MULTIPLIERS]
        plain_hit=any(1<g<P for g in ps)
        if p!=q and q>1 and not sp[q] and q<2*p and P%3:
            assert gs==ps,(P,p,q)
        first=next((i for i,g in enumerate(gs) if 1<g<P),None)
        for c in cats:
            z=counts[c];z['targets']+=1
            for i,g in enumerate(gs):z[f'k{MULTIPLIERS[i]}_{state(g,P)}']+=1
            if first is not None:z['any_proper']+=1;z[f'first_k{MULTIPLIERS[first]}']+=1
            if any(g==P for g in gs):z['any_all']+=1
            if plain_hit:z['plain_any_proper']+=1
            if first is not None and not plain_hit:z['lift_only_success']+=1
            if plain_hit and first is None:z['plain_only_success']+=1
            if gs!=ps:z['changed_target']+=1
            z['changed_queries']+=sum(a!=b for a,b in zip(gs,ps))
    return dict(lo=lo,hi=hi,counts={c:dict(z) for c,z in counts.items()},elapsed_s=perf_counter()-start)


def defaultdict_counter():
    from collections import defaultdict
    return defaultdict(Counter)


def init_bench(trial_bound):
    global SMALL_PRIMES,P1_EXP
    SMALL_PRIMES=primes_to(trial_bound)
    P1_EXP=[]
    pp=primes_to(max(P1_BOUNDS))
    for B in P1_BOUNDS:
        x=1
        for p in pp:
            if p>B:break
            z=p
            while z*p<=B:z*=p
            x*=z
        P1_EXP.append(x)


def trial(P):
    n=0
    for p in SMALL_PRIMES:
        if p*p>P:break
        n+=1
        if P%p==0:return p,n
    return 1,n


def pollard_p1(P):
    n=0
    for B,E in zip(P1_BOUNDS,P1_EXP):
        for a in BASES:
            g=gcd(a,P)
            if 1<g<P:return g,n,B
            if g==P:continue
            n+=1;g=gcd(pow(a,E,P)-1,P)
            if 1<g<P:return g,n,B
    return 1,n,None


def modular_method(P):
    n=0
    for k in MULTIPLIERS:
        n+=1;g=modular_g(P,k)
        if 1<g<P:return g,n,k
    return 1,n,None


def plain_method(P):
    n=0
    for k in MULTIPLIERS:
        n+=1;g=plain_g(P,k)
        if 1<g<P:return g,n,k
    return 1,n,None


def bench_batch(job):
    name,targets=job;counts=Counter();times=Counter();examples=[]
    for P,p,q in targets:
        counts['targets']+=1
        a=perf_counter();g,v,k=modular_method(P);times['modular_s']+=perf_counter()-a
        a=perf_counter();gp,vp,kp=plain_method(P);times['plain_s']+=perf_counter()-a
        if q<2*p:
            assert (g,v,k)==(gp,vp,kp),(P,p,q)
            counts['balanced_equal_audits']+=1
        b=perf_counter();f,w,B=pollard_p1(P);times['pollard_p1_s']+=perf_counter()-b
        c=perf_counter();h,u=trial(P);times['trial_s']+=perf_counter()-c
        for method,div,ops in [('modular',g,v),('plain',gp,vp),('pollard_p1',f,w),('trial',h,u)]:
            counts[f'{method}_operations']+=ops
            if div!=1:
                assert 1<div<P and P%div==0 and div in (p,q)
                counts[f'{method}_success']+=1
        if g!=1 and gp==1:counts['lift_only_success']+=1
        if gp!=1 and g==1:counts['plain_only_success']+=1
        if g!=1:
            counts[f'modular_first_k{k}']+=1
            if gp==1 and f==1 and h==1:
                counts['modular_only']+=1
                if len(examples)<10:examples.append(dict(P=str(P),factor=str(g),k=k))
        if f!=1:counts[f'pollard_first_B{B}']+=1
        if g!=1 or gp!=1 or f!=1 or h!=1:counts['union_success']+=1
    return dict(name=name,counts=dict(counts),cpu_method_wall_s=dict(times),modular_only_examples=examples)


def is_prime64(n):
    # Deterministic witnesses for unsigned 64-bit input.
    assert 0<=n<2**64
    for p in (2,3,5,7,11,13,17,19,23,29,31,37):
        if n%p==0:return n==p
    if n<2:return False
    d=n-1;s=0
    while d%2==0:d//=2;s+=1
    for a in (2,325,9375,28178,450775,9780504,1795265022):
        if a%n==0:continue
        x=pow(a,d,n)
        if x in (1,n-1):continue
        for _ in range(s-1):
            x=x*x%n
            if x==n-1:break
        else:return False
    return True


def random_prime(bits,rng):
    while True:
        n=rng.getrandbits(bits)|1|(1<<(bits-1))
        if is_prime64(n):return n


def targets_for(bits,balanced,count,rng):
    # Exactly bits product; factors generated before measurements, never
    # supplied to methods. No repeated targets within each stratum.
    result=[];seen=set()
    pbits=bits//2 if balanced else max(bits-64,min(16,max(5,bits//3)))
    qbits=bits-pbits
    while len(result)<count:
        p=random_prime(pbits,rng);q=random_prime(qbits,rng)
        P=p*q
        if p==q or P.bit_length()!=bits or P in seen:continue
        seen.add(P);result.append((P,min(p,q),max(p,q)))
    return result


def plan_grids(max_P,max_g,budget):
    sp=spf_to(max_P);counts=defaultdict_counter();options={'all':[],'proper':[]}
    for P in range(25,max_P+1,2):
        if P%3==0 or not sp[P]:continue
        for k in MULTIPLIERS:
            G=modular_g(P,k);c=state(G,P);z=counts[c];z['queries']+=1
            if G==1:continue # theorem: no factor-bearing impact possible.
            m=P*k;g=grid_g(m)
            if g>max_g:z['over_grid_cap']+=1;continue
            options[c].append((P,k,g,G));z['eligible']+=1
    jobs=[]
    # Prioritize G=P; split budget independently. Cheapest complete grids
    # first, deterministic ordering. Skipped grids never counted as misses.
    for c in ('all','proper'):
        left=budget
        for j in sorted(options[c],key=lambda x:(x[2],x[0],x[1])):
            if j[2]>left:continue
            jobs.append(j);left-=j[2]
        counts[c]['selected']=sum(state(j[3],j[0])==c for j in jobs)
        counts[c]['budget_grid_points']=budget-left
        counts[c]['budget_skipped']=counts[c]['eligible']-counts[c]['selected']
    return jobs,{c:dict(z) for c,z in counts.items()}


def atomic_json(path,data):
    t=path.with_suffix(path.suffix+'.tmp')
    t.write_text(json.dumps(data,indent=2)+'\n',encoding='utf-8')
    os.replace(t,path)


def main():
    import argparse
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument('--small-max',type=int,default=2000000)
    ap.add_argument('--grid-P-max',type=int,default=10000)
    ap.add_argument('--grid-cap',type=int,default=10000000)
    ap.add_argument('--grid-budget',type=int,default=1000000000,help='points per G=all/proper stratum')
    ap.add_argument('--samples',type=int,default=1024,help='per bit-width and balance stratum')
    ap.add_argument('--trial-bound',type=int,default=1000000)
    ap.add_argument('--workers',type=int,default=8)
    ap.add_argument('--seed',type=int,default=20261219)
    ap.add_argument('--output',type=Path,default=Path(__file__).parent/'results')
    ap.add_argument('--revision',default='unknown')
    args=ap.parse_args()
    if not (100<=args.small_max<=5000000 and 25<=args.grid_P_max<=100000 and
            3<=args.grid_cap<=50000000 and 0<=args.grid_budget<=2000000000 and
            1<=args.samples<=2048 and 100<=args.trial_bound<=2000000 and 1<=args.workers<=16):
        ap.error('invalid bounds')
    args.output.mkdir(parents=True,exist_ok=True);start=perf_counter()
    tests=selftest();print('SELFTEST PASS',tests,flush=True)
    # Stage 1: exhaustive small composites; no oracle factors passed to G.
    blocks=[(lo,min(args.small_max,lo+99999)) for lo in range(1,args.small_max+1,100000)]
    totals=defaultdict_counter();sstart=perf_counter()
    with ProcessPoolExecutor(max_workers=args.workers) as pool:
        for r in pool.map(small_block,blocks,chunksize=1):
            for c,z in r['counts'].items():totals[c].update(z)
            print('small',r['lo'],r['hi'],flush=True)
    small=dict(limit=args.small_max,multipliers=MULTIPLIERS,counts={c:dict(z) for c,z in totals.items()},elapsed_s=perf_counter()-sstart)
    atomic_json(args.output/'Q09_small.json',small)
    # Stage 2: fixed randomized oracle semiprimes, no known factors given to methods.
    rng=Random(args.seed);jobs=[];bstart=perf_counter()
    for bits in (24,32,40,48,64,96,128):
        for balanced in ((True,) if bits==128 else (True,False)):
            name=f'{bits}_'+('balanced' if balanced else 'unbalanced')
            arr=targets_for(bits,balanced,args.samples,rng)
            for i in range(0,len(arr),64):jobs.append((name,arr[i:i+64]))
    # Oracle input generation is outside per-method durations.
    groups={};done=0
    with ProcessPoolExecutor(max_workers=args.workers,initializer=init_bench,initargs=(args.trial_bound,)) as pool:
        for r in pool.map(bench_batch,jobs,chunksize=1):
            z=groups.setdefault(r['name'],dict(counts=Counter(),cpu_method_wall_s=Counter(),modular_only_examples=[]))
            z['counts'].update(r['counts']);z['cpu_method_wall_s'].update(r['cpu_method_wall_s'])
            z['modular_only_examples'].extend(r['modular_only_examples']);done+=1
            if done%16==0 or done==len(jobs):print('benchmark',done,'/',len(jobs),flush=True)
    bench=dict(seed=args.seed,samples_per_stratum=args.samples,trial_bound=args.trial_bound,
               pollard_bounds=P1_BOUNDS,bases=BASES,multipliers=MULTIPLIERS,
               groups=groups,elapsed_s=perf_counter()-bstart)
    atomic_json(args.output/'Q09_benchmark.json',bench)
    # Stage 3: exact diagonal scans, prioritized by whether G=P.
    jobs,plan=plan_grids(args.grid_P_max,args.grid_cap,args.grid_budget)
    print('grid plan',plan,flush=True);gstart=perf_counter()
    counts=defaultdict_counter();details=[];files=[]
    def save():
        if details:
            name=f'Q09_grid_{len(files)+1:04}.json'
            atomic_json(args.output/name,details);files.append(name);details.clear()
    # Largest first for load balancing; details still deterministic.
    jobs.sort(key=lambda x:(-x[2],x[0],x[1]))
    with ProcessPoolExecutor(max_workers=args.workers) as pool:
        for i,row in enumerate(pool.map(grid_job,jobs,chunksize=1),1):
            z=counts[row['case']];z['scans']+=1;z['grid_points']+=row['g'];z['orbits']+=row['orbits']
            z['nonuniform_impacts']+=row['nonuniform_count'];z['factor_bearing_impacts']+=row['factor_bearing_count']
            z['cases_nonuniform']+=bool(row['nonuniform_count']);z['cases_factor_bearing']+=bool(row['factor_bearing_count'])
            z['cases_split_all']+=row['split_all'];z['cases_refinement']+=row['refinement']
            details.append(row)
            if len(details)>=128:save()
            if i%32==0 or i==len(jobs):print('grid',i,'/',len(jobs),'new splits',counts['all']['cases_split_all'],flush=True)
    save()
    grid=dict(P_max=args.grid_P_max,grid_cap=args.grid_cap,grid_budget_per_stratum=args.grid_budget,
              plan=plan,counts={c:dict(z) for c,z in counts.items()},details=files,elapsed_s=perf_counter()-gstart)
    atomic_json(args.output/'Q09_grid.json',grid)
    summary=dict(task='Q09',status='pass',utc=datetime.now(timezone.utc).isoformat(),
                 revision_before=args.revision,system=platform.system(),python=platform.python_version(),
                 workers=args.workers,selftest=tests,small=small,benchmark=bench,grid=grid,
                 elapsed_s_total=perf_counter()-start)
    atomic_json(args.output/'Q09.json',summary)
    print('PASS',summary['elapsed_s_total'],'seconds; grid counts',grid['counts'],flush=True)


if __name__=='__main__':main()

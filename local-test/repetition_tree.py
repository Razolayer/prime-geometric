"""Q07: generate balanced-core repetitions by increasing prime factors."""
import argparse
from array import array
from bisect import bisect_left, bisect_right
from collections import Counter, defaultdict
from concurrent.futures import ProcessPoolExecutor
from datetime import datetime, timezone
from fractions import Fraction
from math import isqrt
import json
import mmap
from pathlib import Path
import platform
from tempfile import TemporaryDirectory
from time import perf_counter

from rational_families import tail_size, make_hit, family_job, key, v3
from small_offsets import stats

INDEX = None
INDEX_HANDLES = []

def valuation(n,p):
    assert n
    n=abs(n); h=0
    while n%p==0:
        n//=p; h+=1
    return h

def factor_small(n):
    n=abs(n); assert n
    f={}; p=2
    while p*p<=n:
        if n%p==0:
            h=valuation(n,p); f[p]=h; n//=p**h
        p=3 if p==2 else p+2
    if n>1: f[n]=1
    return f

def build_index(limit, folder):
    """SPF of p-1, exact orders, compact shared index keyed by 3-free order."""
    start=perf_counter()
    spf=array('I',[0])*(limit+1)
    for p in range(2,isqrt(limit)+1):
        if not spf[p]:
            for n in range(p*p,limit+1,p):
                if not spf[n]: spf[n]=p
    buckets=defaultdict(list)
    count=0
    for p in range(5,limit+1,2):
        if spf[p]: continue
        n=p-1; order=n
        while n>1:
            f=spf[n] or n
            while order%f==0 and pow(4,order//f,p)==1:
                order//=f
            while n%f==0: n//=f
        u=order
        while u%3==0: u//=3
        buckets[u].append((p,order))
        count+=1
    del spf
    keys=array('I'); offsets=array('I',[0]); ps=array('I'); orders=array('I')
    for u in sorted(buckets):
        keys.append(u)
        for p,o in buckets[u]:
            ps.append(p); orders.append(o)
        offsets.append(len(ps))
    del buckets
    for name,data in [('keys',keys),('offsets',offsets),('primes',ps),('orders',orders)]:
        with (folder/(name+'.bin')).open('wb') as f: data.tofile(f)
    report=dict(prime_limit=limit,odd_primes_ge5=count,order_buckets=len(keys),
                index_bytes=4*(len(keys)+len(offsets)+len(ps)+len(orders)),
                elapsed_s=perf_counter()-start)
    print("Prime-order index:",report,flush=True)
    return report

def open_index(folder):
    global INDEX, INDEX_HANDLES
    INDEX_HANDLES=[]; views=[]
    for name in ['keys','offsets','primes','orders']:
        f=(Path(folder)/(name+'.bin')).open('rb')
        mm=mmap.mmap(f.fileno(),0,access=mmap.ACCESS_READ)
        INDEX_HANDLES.append((f,mm)); views.append(memoryview(mm).cast('I'))
    INDEX=views

def close_index():
    global INDEX, INDEX_HANDLES
    if INDEX is not None:
        for v in INDEX: v.release()
        INDEX=None
    for f,mm in INDEX_HANDLES: mm.close();f.close()
    INDEX_HANDLES=[]

def order_options(divs, last, bound, tn):
    keys,offs,ps,orders=INDEX
    options={}
    for u in divs:
        i=bisect_left(keys,u)
        if i==len(keys) or keys[i]!=u: continue
        lo=bisect_right(ps,last,offs[i],offs[i+1])
        hi=bisect_right(ps,bound,lo,offs[i+1])
        for j in range(lo,hi):
            p,o=ps[j],orders[j]
            if tn%o==0: options[p]=o
    return options

def order_valuation(p,o):
    h=1
    mod=p*p
    while pow(4,o,mod)==1:
        h+=1;mod*=p
    return h

def generate(t,A0,c,limit,counts):
    """Sound superset; every r appears once. No scan over r or primes per node."""
    j=valuation(t,3)
    if c:
        exceptions=factor_small(c)
        two=exceptions.get(2,0);three=exceptions.get(3,0)
    else:
        if A0==0 or valuation(A0,3)<j:
            counts['whole_group_excluded']+=1
            return
        exceptions=factor_small(A0)
        two=exceptions.get(2,0);three=None
    extra={p:h for p,h in exceptions.items() if p>=5}
    wcache={}
    def recurse(n,last,divs):
        counts['tree_nodes']+=1
        yield n
        bound=limit//n
        if bound<=last: return
        # Small exceptional primes are handled by conservative valuation bounds.
        for p,cap in ((2,two),(3,three)):
            if p<=last or p>bound or cap==0: continue
            v=p;h=1
            while v<=bound and (cap is None or h<=cap):
                nd=divs if p==3 else divs+[x*p**i for i in range(1,h+1) for x in divs]
                yield from recurse(n*v,p,nd)
                v*=p;h+=1
        opts=order_options(divs,max(last,3),bound,t*n)
        counts['index_options']+=len(opts)
        # p dividing c (or A0 when c=0) can cancel the denominator; allow
        # low exponents without an order. Higher exponents need the order.
        for p in extra:
            if last<p<=bound and p not in opts:
                opts[p]=0
        for p,o in opts.items():
            exc=extra.get(p,0)
            if c:
                if o:
                    if p not in wcache: wcache[p]=order_valuation(p,o)
                    cap=exc+wcache[p]
                else: cap=exc
            else:
                cap=None if o else exc
            v=p;h=1
            while v<=bound and (cap is None or h<=cap):
                nd=divs+[x*p**i for i in range(1,h+1) for x in divs]
                yield from recurse(n*v,p,nd)
                v*=p;h+=1
            if v<=bound: counts['exponent_subtrees_cut']+=1
    yield from recurse(1,1,[1])

def core_job(job):
    k,rmax,R=job
    start=perf_counter()
    d=3**k;t=d//3;a=(d-1)//2
    core=a*(4**t-1)//d;u,s=stats(core)
    assert u==a
    A0=s-t*u
    h,w=tail_size(d,R); first=max(1,(h+t-1)//t)
    counts=Counter(); hits=[]; groups=defaultdict(list)
    # For short blocks the fixed suffix argument does not apply.
    for r in range(1,min(first,rmax+1)):
        l=t*r;D=4**l-1;B=a*D//d
        for e in range(-R,R+1):
            counts['short_pairs_visited']+=1
            if not 0<=B+e<=D or e==0: continue
            U,S=stats(B+e)
            if U!=r*u: continue
            hit=make_hit(a,d,t,r,e,S-l*U,U-r*u,S-(l*r*u+r*A0),h,Counter())
            if hit:
                hits.append(hit);counts["short_hits_half"]+=1
    tail=(-a*pow(d,-1,w))%w
    assert R<=tail<=w-1-R
    ut,st=stats(tail)
    for e in range(-R,R+1):
        if e==0: continue
        ue,se=stats(tail+e)
        if ue==ut: groups[se-st].append(e)
    counts['nonzero_offsets_compatible']=sum(map(len,groups.values()))
    if rmax>=first:
        counts['theoretical_pairs_half']=(rmax-first+1)*sum(map(len,groups.values()))
        # e=0 is trivial for k=1 and never valid for other configured cores.
        # Fail closed if a new nonuniform universal core ever appears.
        assert A0!=0 or k==1
        # Share one factor tree for c and -c (same prime exceptions/caps).
        paired=defaultdict(list)
        for c,es in groups.items(): paired[abs(c)].append((c,es))
        for abs_c,variants in paired.items():
            if A0==0 and abs_c==0: continue
            tc=Counter()
            for r in generate(t,A0,abs_c,rmax,tc):
                if r<first: continue
                for c,es in variants:
                    counts['generated_pairs_half']+=len(es)
                    A=r*A0+c;l=t*r
                    valid=[e for e in es if A*e>0]
                    counts['sign_or_zero_rejected']+=len(es)-len(valid)
                    if not valid: continue
                    base=Fraction(A,3*l*l)
                    den=base.denominator
                    if den%2==0 or v3(den)>1+v3(l):
                        counts['base_valuation_rejected']+=len(valid);continue
                    counts['base_modular_tests']+=1
                    if pow(4,l,den)!=1%den:
                        counts['base_modular_rejected']+=len(valid);continue
                    for e in valid:
                        hc=Counter()
                        hit=make_hit(a,d,t,r,e,A,0,c,h,hc)
                        counts['final_modular_tests']+=hc['modular_tests']
                        if hit:
                            hits.append(hit);counts["long_hits_half"]+=1
                        else: counts['final_rejected']+=1
            counts.update(tc)
    counts['tree_pairs_excluded']=counts['theoretical_pairs_half']-counts['generated_pairs_half']
    assert counts['tree_pairs_excluded']>=0
    assert counts['generated_pairs_half']==sum(counts[x] for x in (
        'sign_or_zero_rejected','base_valuation_rejected','base_modular_rejected',
        'final_rejected','long_hits_half'))
    assert len(hits)==counts['short_hits_half']+counts['long_hits_half']
    hits.sort(key=key)
    assert len({key(z) for z in hits})==len(hits)
    return dict(k=k,d=d,t=t,A0=A0,first_r=first,groups=len(groups),counts=dict(counts),
                hits_half=hits,elapsed_s=perf_counter()-start)

def canonical(z):
    return tuple(z[v] for v in ('l','a','d','e','A','period','q_type','q_num','q_den'))

def selftest():
    # Exhaustive membership check of the tree against a direct necessary
    # condition on every integer, then compare complete Q06 impact sets.
    checks=0
    for t in (1,3,9,27):
        for A0 in (-18,2,20):
            for c in (0,1,2,4,6,8,15,30):
                limit=256
                got=list(generate(t,A0,c,limit,Counter()))
                assert len(got)==len(set(got))
                actual=set(got)
                for r in range(1,limit+1):
                    A=r*A0+c
                    if A==0: continue
                    l=t*r;den=Fraction(A,3*l*l).denominator
                    if pow(4,l,den)==1%den:
                        assert r in actual,(t,A0,c,r)
                    checks+=1
    hitchecks=0
    for k in range(1,7):
        ref=family_job((3**k,256,1000,True))['hits']
        new=core_job((k,1000,256))['hits_half']
        expected={canonical(z) for z in ref if z['e']!=0}
        assert {canonical(z) for z in new}==expected
        hitchecks+=len(new)
    return dict(necessary_condition_cases=checks,Q06_core_checks=6,matched_half=hitchecks)

def audit(hits,reference,kmax,rmax,R):
    data=json.loads(reference.read_text(encoding='utf-8'))
    assert data['status']=='pass'
    result=[]
    for profile in data['profiles']:
        old=json.loads((reference.parent/profile['detail']).read_text(encoding='utf-8'))['hits_half']
        def balanced(z):
            return z['d']==3*z['t'] and z['a']==(z['d']-1)//2 and z['d']==3**valuation(z['d'],3)
        def within(z):
            return z['e']!=0 and balanced(z) and z['d']<=3**kmax and z['r']<=rmax and abs(z['e'])<=R
        expected={canonical(z) for z in old if within(z)}
        found={canonical(z) for z in hits if within(z) and z['r']<=profile['r_max']
               and abs(z['e'])<=profile['radius'] and
               (z['d']<=profile['denominator_max'] or z['d']<=3**profile['balanced_power_max'])}
        assert found==expected,(profile['profile'],found^expected)
        result.append(dict(profile=profile['profile'],matched_half=len(found)))
    return result

def profile(name,kmax,rmax,R,workers,folder,output,reference):
    start=perf_counter();counts=Counter();hits=[];files=[];rows=[]
    jobs=[(k,rmax,R) for k in range(kmax,0,-1)]
    def consume(results):
        for row in results:
            z=row.pop('hits_half');hits.extend(z);counts.update(row['counts']);rows.append(row)
            filename=f"Q07_{name}_k{row['k']:02}.json";files.append(filename)
            (output/filename).write_text(json.dumps({'row':row,'hits_half':z},indent=2)+'\n',encoding='utf-8')
            print(f"{name}: k={row['k']}, hits_half={len(z)}, nodes={row['counts'].get('tree_nodes',0)}, time={row['elapsed_s']:.2f}s",flush=True)
    if workers==1:
        open_index(folder)
        try: consume(map(core_job,jobs))
        finally: close_index()
    else:
        with ProcessPoolExecutor(max_workers=workers,initializer=open_index,initargs=(folder,)) as pool:
            consume(pool.map(core_job,jobs,chunksize=1))
    hits.sort(key=key)
    audited=audit(hits,reference,kmax,rmax,R) if reference else []
    finite=[z for z in hits if z['q_type']=='finite' and z['period']==z['l']]
    return dict(profile=name,kmax=kmax,rmax=rmax,radius=R,counts=dict(counts),
                finite_primitive_full=2*len(finite),largest_l=max(finite,key=lambda z:(z['l'],Fraction(z['q_num'],z['q_den'])),default=None),
                distinct_repetitions=len({z['r'] for z in finite}),audit_Q06=audited,
                detail=files,rows=rows,elapsed_s=perf_counter()-start)

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('--deep-k',type=int,default=12);p.add_argument('--deep-r',type=int,default=50000000)
    p.add_argument('--deep-radius',type=int,default=64)
    p.add_argument('--wide-k',type=int,default=12);p.add_argument('--wide-r',type=int,default=10000000)
    p.add_argument('--wide-radius',type=int,default=8192)
    p.add_argument('--workers',type=int,default=8);p.add_argument('--reference',type=Path)
    p.add_argument('--output',type=Path,default=Path(__file__).parent/'results')
    p.add_argument('--revision',default='unknown');args=p.parse_args()
    for k,r,R in [(args.deep_k,args.deep_r,args.deep_radius),(args.wide_k,args.wide_r,args.wide_radius)]:
        if not (1<=k<=12 and 1<=r<=50000000 and 1<=R<=8192): p.error('invalid limits')
    if not 1<=args.workers<=16:p.error('workers')
    args.output.mkdir(parents=True,exist_ok=True)
    start=perf_counter()
    with TemporaryDirectory(prefix='prime_q07_') as temp:
        folder=Path(temp)
        index=build_index(max(1000,args.deep_r,args.wide_r),folder)
        open_index(folder)
        try: checks=selftest()
        finally: close_index()
        print('SELFTEST PASS',checks,flush=True)
        profiles=[profile('deep',args.deep_k,args.deep_r,args.deep_radius,args.workers,folder,args.output,args.reference),
                  profile('wide',args.wide_k,args.wide_r,args.wide_radius,args.workers,folder,args.output,args.reference)]
    result=dict(task='Q07',status='pass',utc=datetime.now(timezone.utc).isoformat(),revision_before=args.revision,
                system=platform.system(),python=platform.python_version(),workers=args.workers,index=index,
                selftest=checks,profiles=profiles,elapsed_s_total=perf_counter()-start)
    (args.output/'Q07.json').write_text(json.dumps(result,indent=2)+'\n',encoding='utf-8')
    print('PASS',result,flush=True)
if __name__=='__main__': main()

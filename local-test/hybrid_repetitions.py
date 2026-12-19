"""Q08: exact hybrid repetition generator and time-budgeted resumable frontier."""
import argparse
from collections import Counter, defaultdict
from concurrent.futures import ProcessPoolExecutor
from datetime import datetime, timezone
from fractions import Fraction
from hashlib import sha256
import json
from math import gcd
import os
from pathlib import Path
import platform
from tempfile import TemporaryDirectory
from time import perf_counter, time

from rational_families import make_hit, tail_size, family_job, key
from repetition_tree import (valuation, build_index, open_index, close_index,
                             core_job as tree_core, canonical)
from small_offsets import stats


def core_moments(k):
    """Constant space long division, including cores beyond Q07's k=12."""
    d=3**k; t=d//3; a=(d-1)//2
    x=a; u=A0=0
    for i in range(t):
        digit,x=divmod(4*x,d)
        u+=digit; A0+=(t-1-2*i)*digit
    assert x==a and u==a
    if k>=2: assert A0%3==2
    return a,d,t,u,A0


def intersect(r1,m1,r2,m2):
    """CRT for compatible, possibly noncoprime moduli."""
    g=gcd(m1,m2)
    if (r2-r1)%g: return None
    n=m2//g
    f=0 if n==1 else ((r2-r1)//g*pow(m1//g,-1,n))%n
    m=m1*n
    return (r1+m1*f)%m,m


def classes(A0,t,c,e):
    """All r satisfying both exact 2- and 3-adic conditions, disjoint classes.
    Requires k>=2, hence A0 a 3-adic unit. c=0 has no solutions.
    """
    assert A0%3==2 and t>=3 and e
    if not c:return []
    m3=t*3**(valuation(c,3)+valuation(e,3))
    r3=(-c*pow(A0,-1,m3))%m3
    ans=[]
    for h in range(valuation(c,2)+1):
        # r is exactly 2**h modulo 2**(h+1).
        m=2**(2*h+valuation(e,2))
        g=gcd(A0,m)
        if c%g: continue
        q=m//g
        r2=0 if q==1 else (-c//g*pow(A0//g,-1,q))%q
        two=intersect(2**h,2**(h+1),r2,q)
        if two is not None:
            both=intersect(*two,r3,m3)
            assert both is not None
            ans.append(both)
    return ans


def count_class(r0,m,lo,hi):
    start=lo+(r0-lo)%m
    return 0 if start>hi else 1+(hi-start)//m


def prepare(k,R):
    a,d,t,u,A0=core_moments(k)
    h,w=tail_size(d,R); first=max(1,(h+t-1)//t)
    tail=(-a*pow(d,-1,w))%w
    assert R<=tail<=w-1-R
    ut,st=stats(tail)
    groups=defaultdict(list); compatible=0
    for e in range(-R,R+1):
        if not e:continue
        ue,se=stats(tail+e)
        if ue!=ut:continue
        compatible+=1; c=se-st
        if k>=2:
            for r0,m in classes(A0,t,c,e):
                groups[c,r0,m].append(e)
    return dict(k=k,a=a,d=d,t=t,u=u,A0=A0,h=h,first=first,compatible=compatible,
                groups=[(c,r0,m,es) for (c,r0,m),es in groups.items()])


def pair_count(prep,lo,hi):
    lo=max(lo,prep['first'])
    if lo>hi:return 0
    return sum(count_class(r0,m,lo,hi)*len(es) for _,r0,m,es in prep['groups'])


def progression_window(prep,lo,hi):
    """Only visit r in exact valuation classes; share base congruence by class."""
    a,d,t,A0,h=(prep[x] for x in ('a','d','t','A0','h'))
    lo=max(lo,prep['first'])
    counts=Counter();hits=[]
    for c,r0,m,es in prep['groups']:
        for r in range(lo+(r0-lo)%m,hi+1,m):
            counts['generated_pairs_half']+=len(es)
            A=r*A0+c;l=t*r
            valid=[e for e in es if A*e>0]
            counts['sign_rejected']+=len(es)-len(valid)
            if not valid:continue
            den=Fraction(A,3*l*l).denominator
            # 2/3-adic constraints are already incorporated in the CRT.
            counts['base_modular_tests']+=1
            if pow(4,l,den)!=1%den:
                counts['base_modular_rejected']+=len(valid);continue
            for e in valid:
                hc=Counter();hit=make_hit(a,d,t,r,e,A,0,c,h,hc)
                assert not hc['two_adic_rejected'] and not hc['three_adic_rejected']
                counts['final_modular_tests']+=hc['modular_tests']
                if hit:
                    hits.append(hit);counts['hits_half']+=1
                else:counts['final_rejected']+=1
    assert counts['generated_pairs_half']==pair_count(prep,lo,hi)
    assert counts['generated_pairs_half']==sum(counts[x] for x in
             ('sign_rejected','base_modular_rejected','final_rejected','hits_half'))
    hits.sort(key=key)
    assert len({key(z) for z in hits})==len(hits)
    return dict(counts=counts,hits_half=hits)


def progression_core(k,rmax,R):
    start=perf_counter();p=prepare(k,R);counts=Counter();hits=[]
    a,d,t,A0,h,u=(p[x] for x in ('a','d','t','A0','h','u'))
    for r in range(1,min(p['first'],rmax+1)):
        l=t*r;D=4**l-1;B=a*D//d
        for e in range(-R,R+1):
            counts['short_pairs_visited']+=1
            if not e or not 0<=B+e<=D:continue
            U,S=stats(B+e)
            if U!=r*u:continue
            z=make_hit(a,d,t,r,e,S-l*U,0,S-(l*r*u+r*A0),h,Counter())
            if z:hits.append(z)
    result=progression_window(p,p['first'],rmax) if p['first']<=rmax else dict(counts={},hits_half=[])
    counts.update(result['counts']);hits.extend(result['hits_half'])
    counts['theoretical_pairs_half']=max(0,rmax-p['first']+1)*p['compatible']
    counts['valuation_pairs_excluded']=counts['theoretical_pairs_half']-counts['generated_pairs_half']
    return dict(k=k,d=d,t=t,A0=A0,first_r=p['first'],method='progression',
                counts=dict(counts),hits_half=hits,elapsed_s=perf_counter()-start)


def baseline_job(job):
    k,r,R,method=job
    if method=='progression':return progression_core(k,r,R)
    row=tree_core((k,r,R));row['method']='tree';return row


def selftest():
    # Compare CRT classes to direct valuation requirements for every r.
    n=0
    for k in range(2,6):
        _,_,t,_,A0=core_moments(k)
        for c in range(-16,17):
            for e in range(-8,9):
                if not e:continue
                cs=classes(A0,t,c,e)
                for r in range(1,65):
                    A=r*A0+c
                    good=(A%(2**(2*valuation(r,2)+valuation(e,2)))==0 and
                          A%(t*3**(valuation(r,3)+valuation(e,3)))==0)
                    count=sum(r%m==r0 for r0,m in cs)
                    assert count==int(good),(k,c,e,r,cs)
                    n+=1
    hits=0
    for k in range(2,8):
        expected=family_job((3**k,256,1000,True))['hits']
        got=progression_core(k,1000,256)['hits_half']
        assert {canonical(z) for z in expected if z['e']}=={canonical(z) for z in got}
        hits+=len(got)
    # Coherence at all baseline cores and an independent materialized check.
    prev=None
    for k in range(1,13):
        a,d,t,u,A0=core_moments(k)
        v,s=stats(a*(4**t-1)//d)
        assert (u,A0)==(v,s-t*v)
        if prev:assert (A0-prev[1])%(2*prev[0])==0
        prev=t,A0
    return dict(valuation_cases=n,Q06_cores=6,matched_half=hits,coherent_cores=12)


def atomic_json(path,data):
    tmp=path.with_suffix(path.suffix+'.tmp')
    with tmp.open('w',encoding='utf-8') as f:
        json.dump(data,f,indent=2);f.write('\n');f.flush();os.fsync(f.fileno())
    os.replace(tmp,path)


def load_reference(path):
    ref=json.loads(path.read_text(encoding='utf-8'))
    assert ref['status']=='pass' and ref['task']=='Q07'
    return ref


def baseline(args):
    start=perf_counter();checks=selftest();ref=load_reference(args.reference)
    print('SELFTEST PASS',checks,flush=True)
    # The reference describes exactly the Q07 ranges; its real tree-pair counts
    # are the selector's cost proxy. Do not extrapolate to frontier ranges.
    plans=[]
    for p in ref['profiles']:
        jobs=[];choices=[]
        for old in p['rows']:
            k=old['k'];r=p['rmax'];R=p['radius']
            estimate=pair_count(prepare(k,R),1,r) if k>=2 else None
            tree=old['counts']['generated_pairs_half']
            method='progression' if estimate is not None and estimate<tree else 'tree'
            jobs.append((k,r,R,method));choices.append(dict(k=k,method=method,
                exact_progression_pairs=estimate,reference_tree_pairs=tree))
        plans.append((p,jobs,choices))
    max_tree=max((j[1] for _,jobs,_ in plans for j in jobs if j[3]=='tree'),default=1000)
    results=[]
    with TemporaryDirectory(prefix='prime_q08_') as tmp:
        folder=Path(tmp);index=build_index(max_tree,folder)
        for p,jobs,choices in plans:
            pstart=perf_counter();rows=[];files=[]
            def consume(z):
                expected_file=f"Q07_{p['profile']}_k{z['k']:02}.json"
                assert expected_file in p['detail']
                expected=json.loads((args.reference.parent/expected_file).read_text(encoding='utf-8'))['hits_half']
                got=z['hits_half'];assert {canonical(x) for x in got}=={canonical(x) for x in expected}
                name=f"Q08_{p['profile']}_k{z['k']:02}.json"
                atomic_json(args.output/name,z);files.append(name)
                rows.append({**{k:v for k,v in z.items() if k!='hits_half'},'matched_half':len(got)})
                print(p['profile'],z['k'],z['method'],'PASS',len(got),'hits',flush=True)
            if args.workers==1:
                open_index(folder)
                try:
                    for j in jobs:consume(baseline_job(j))
                finally:close_index()
            else:
                with ProcessPoolExecutor(max_workers=args.workers,initializer=open_index,initargs=(folder,)) as pool:
                    for z in pool.map(baseline_job,jobs,chunksize=1):consume(z)
            results.append(dict(profile=p['profile'],choices=choices,rows=rows,details=files,
                matched_half=sum(z['matched_half'] for z in rows),elapsed_s=perf_counter()-pstart))
    data=dict(task='Q08',status='pass',mode='baseline',revision_before=args.revision,
              system=platform.system(),python=platform.python_version(),workers=args.workers,
              selftest=checks,index=index,profiles=results,elapsed_s_total=perf_counter()-start)
    atomic_json(args.output/'Q08.json',data)
    print('BASELINE PASS',data['elapsed_s_total'],'seconds',flush=True)


# Long-run frontier: append atomic-at-line-boundary checkpoint records, rotate
# shards to keep GitHub uploads small, recover only an incomplete final line.
def source_id():
    h=sha256()
    for name in ('hybrid_repetitions.py','repetition_tree.py','rational_families.py','small_offsets.py'):
        h.update((Path(__file__).parent/name).read_bytes())
    return h.hexdigest()


def load_frontier(output,k,config,first):
    files=sorted(output.glob(f'Q08_frontier_k{k:02}_part*.jsonl'))
    next_r=first;counts=Counter();best=None;windows=0
    for i,path in enumerate(files):
        # Only a torn final line in the final shard is recoverable. Invalid
        # complete records or discontinuities fail closed.
        with path.open('rb+') as f:
            while True:
                pos=f.tell();line=f.readline()
                if not line:break
                if not line.endswith(b'\n'):
                    assert i==len(files)-1
                    f.seek(pos);f.truncate();break
                row=json.loads(line);assert row['config']==config
                assert row['lo']==next_r and row['lo']<=row['hi']<=config['rmax']
                next_r=row['hi']+1;windows+=1;counts.update(row['counts'])
                z=largest(row['hits_half'])
                if z is not None and (best is None or rank(z)>rank(best)):best=z
    return files,next_r,counts,best,windows


def rank(z):return z['l'],Fraction(z['q_num'],z['q_den'])
def largest(hits):return max(hits,key=rank,default=None)


def append_window(output,k,files,row):
    line=(json.dumps(row,separators=(',',':'))+'\n').encode()
    # Ordinary windows target chunk_pairs; rotate shards at 16 MiB.
    if not files or files[-1].stat().st_size+len(line)>16*1024*1024:
        path=output/f'Q08_frontier_k{k:02}_part{len(files)+1:05}.jsonl'
        assert not path.exists();files.append(path)
    assert len(line)<90*1024*1024,'checkpoint line too large'
    with files[-1].open('ab') as f:
        f.write(line);f.flush();os.fsync(f.fileno())


def frontier_job(job):
    k,rmax,R,rmin,deadline,output,code,chunk_pairs=job
    start=perf_counter();p=prepare(k,R)
    # Initial short blocks are outside frontier (baseline or explicit high-k
    # stable-tail-only search); record first actual covered r.
    first=max(rmin,p['first']);config=dict(k=k,rmin=first,rmax=rmax,radius=R,source_sha256=code)
    files,next_r,counts,best,windows=load_frontier(output,k,config,first)
    resumed_at=next_r
    density=sum(len(es)/m for _,_,m,es in p['groups'])
    width=max(1,int(chunk_pairs/max(density,1e-30)))
    # Width is only scheduling; exact integer congruence and coverage decide.
    last_print=0
    while next_r<=rmax and time()<deadline:
        hi=min(rmax,next_r+width-1)
        result=progression_window(p,next_r,hi)
        row=dict(config=config,lo=next_r,hi=hi,counts=dict(result['counts']),hits_half=result['hits_half'])
        append_window(output,k,files,row)
        counts.update(result['counts']);windows+=1;next_r=hi+1
        z=largest(result['hits_half'])
        if z is not None and (best is None or rank(z)>rank(best)):best=z
        if time()-last_print>=60:
            print(f'frontier k={k} covered through r={hi}; pairs={counts["generated_pairs_half"]}; hits={counts["hits_half"]}',flush=True)
            last_print=time()
    result=dict(config=config,resumed_at=resumed_at,next_r=next_r,covered_through=next_r-1,
                complete=next_r>rmax,windows=windows,counts=dict(counts),largest_l=best,
                files=[f.name for f in files],elapsed_s=perf_counter()-start)
    atomic_json(output/f'Q08_frontier_k{k:02}_summary.json',result)
    return result


def frontier(args):
    start=perf_counter();deadline=time()+args.hours*3600;code=source_id()
    jobs=[(k,args.frontier_r,args.frontier_radius,
           args.frontier_start if k<=12 else 1,deadline,args.output,code,args.chunk_pairs)
          for k in range(args.kmin,args.kmax+1)]
    print('FRONTIER START',len(jobs),'cores, time budget',args.hours,'hours',flush=True)
    rows=[]
    if args.workers==1:
        for j in jobs:rows.append(frontier_job(j))
    else:
        with ProcessPoolExecutor(max_workers=args.workers) as pool:
            for row in pool.map(frontier_job,jobs,chunksize=1):rows.append(row)
    result=dict(task='Q08',mode='frontier',status='complete' if all(z['complete'] for z in rows) else 'time_budget_checkpointed',
                revision_before=args.revision,source_sha256=code,hours_requested=args.hours,workers=args.workers,
                rows=rows,elapsed_s_total=perf_counter()-start,utc=datetime.now(timezone.utc).isoformat())
    atomic_json(args.output/'Q08_frontier.json',result)
    print('FRONTIER CHECKPOINTED',result['status'],result['elapsed_s_total'],'seconds',flush=True)


def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('--mode',choices=['baseline','frontier'],required=True)
    p.add_argument('--output',type=Path,default=Path(__file__).parent/'results')
    p.add_argument('--reference',type=Path);p.add_argument('--workers',type=int,default=8)
    p.add_argument('--revision',default='unknown')
    p.add_argument('--hours',type=float,default=3)
    p.add_argument('--kmin',type=int,default=8);p.add_argument('--kmax',type=int,default=15)
    p.add_argument('--frontier-r',type=int,default=10**15)
    p.add_argument('--frontier-start',type=int,default=50000001)
    p.add_argument('--frontier-radius',type=int,default=8192)
    p.add_argument('--chunk-pairs',type=int,default=2000000)
    args=p.parse_args()
    if not 1<=args.workers<=16:p.error('workers')
    if args.mode=='baseline' and not args.reference:p.error('baseline requires Q07.json')
    if not (0<args.hours<=168 and 2<=args.kmin<=args.kmax<=16 and 1<=args.frontier_start<=args.frontier_r<=10**18 and 1<=args.frontier_radius<=16384 and 1<=args.chunk_pairs<=5000000):p.error('frontier limits')
    if args.mode=='frontier' and args.kmax-args.kmin+1>args.workers:p.error('use at least one worker per frontier core for fair time budget')
    args.output.mkdir(parents=True,exist_ok=True)
    if args.mode=='baseline':baseline(args)
    else:frontier(args)


if __name__=='__main__':main()

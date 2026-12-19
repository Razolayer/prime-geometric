"""Q03: exact search for repeated quaternary blocks of length 21."""
import argparse
from datetime import datetime, timezone
from fractions import Fraction
import json
from math import gcd
from pathlib import Path
import platform
import sys
from time import perf_counter

from weighted_packing import diagonal_candidates
from weighted_staircase import weighted_units

L = 21
D = 4**L - 1
T = 3*L*L


def block_stats(b):
    """Digit sum and weighted sum, from least significant to most."""
    u = s = 0
    for j in range(L):
        d = b & 3
        b >>= 2
        u += d
        s += (2*j+1)*d
    return u, s


def digits(b):
    return "".join(str((b >> (2*j)) & 3) for j in range(L-1,-1,-1))


def primitive_period(b):
    s = digits(b)
    return next(p for p in (1,3,7,21) if s[:p]*(L//p) == s)


def q_solution(b,u,s):
    """Return None (no solution), 'all', or the unique positive integral q."""
    numerator = D*(s-L*u)
    denominator = T*b-L*u*D
    if denominator == 0:
        return "all" if numerator == 0 else None
    q, rem = divmod(numerator,denominator)
    return q if rem == 0 and q > 0 else None


def compressed_impact(b,q,u,s):
    return D*(s+L*(q-1)*u)==T*q*b


def record(b,u,s,q):
    f=Fraction(b,D)
    return {"block":digits(b),"B":b,"digit_sum":u,"weighted_units":s,
            "primitive_period":primitive_period(b),"q":q,
            "columns":None if q=="all" else L*q,
            "normalized_position":str(f),
            "numerator":D*(s-L*u),"denominator":T*b-L*u*D}


def search(max_q):
    # For an impact, D divides T*q*B. Every possible B lies on
    # one of these grids; grids contained in others need not be opened.
    groups = sorted({gcd(D,T*q) for q in range(1,max_q+1)})
    maximal = [g for g in groups if not any(h!=g and h%g==0 for h in groups)]
    seen=set()
    hits=[]
    universal=[]
    for g in maximal:
        step=D//g
        for b in range(0,D+1,step):
            if b in seen:
                continue
            seen.add(b)
            u,s=block_stats(b)
            q=q_solution(b,u,s)
            if q=="all":
                assert all(compressed_impact(b,r,u,s) for r in (1,2,max_q))
                universal.append(record(b,u,s,q))
            elif q is not None and q<=max_q:
                assert compressed_impact(b,q,u,s)
                hits.append(record(b,u,s,q))
    hits.sort(key=lambda z:(z["q"],z["B"]))
    universal.sort(key=lambda z:z["B"])
    # Complements must be present and have identical q / primitive period.
    keys={(z["B"],z["q"]) for z in hits+universal}
    assert all((D-b,q) in keys for b,q in keys)
    return hits,universal,{"gcd_grids":groups,"maximal_grids":maximal,
                            "grid_candidates_before_dedup":sum(g+1 for g in maximal),
                            "unique_blocks_checked":len(seen)}


def audit(hits,universal,reference_q):
    rows=[]
    for q in range(1,reference_q+1):
        # Independently find actual impacts in the full 21*q digit system,
        # then retain only signatures consisting of a repeated 21-digit block.
        m=L*q
        fullD=4**m-1
        repeat_factor=fullD//D
        _,full=diagonal_candidates(m)
        expected={n//repeat_factor for n in full if n%repeat_factor==0}
        actual={z["B"] for z in hits if z["q"]==q}|{z["B"] for z in universal}
        assert expected==actual,(q,expected,actual)
        for b in actual:
            n=b*repeat_factor
            u,s=block_stats(b)
            assert weighted_units(n,m)==q*(s+L*(q-1)*u)
        rows.append({"q":q,"columns":m,"full_impacts":len(full),
                     "repeated_block_impacts":len(actual),
                     "status":"pass"})
    return rows


def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("--max-q",type=int,default=4096)
    p.add_argument("--reference-q",type=int,default=12)
    p.add_argument("--output",type=Path,default=Path(__file__).parent/"results")
    p.add_argument("--revision",default="unknown")
    args=p.parse_args()
    if not 1<=args.reference_q<=min(args.max_q,12) or not 1<=args.max_q<=4096:
        p.error("require 1 <= reference-q <= min(max-q,12), max-q <=4096")
    start=perf_counter()
    hits,universal,stats=search(args.max_q)
    rows=audit(hits,universal,args.reference_q)
    expanded_checks=0
    for z in hits:
        m=z["columns"]
        if m<=10000:
            fullD=4**m-1
            n=z["B"]*(fullD//D)
            assert weighted_units(n,m)*fullD==3*m*m*n
            expanded_checks+=1
    primitive=[z for z in hits if z["primitive_period"]==21]
    print(f"Unique blocks: {stats['unique_blocks_checked']}")
    print(f"All-q blocks: {len(universal)}; finite hits: {len(hits)}; primitive 21: {len(primitive)}")
    for z in primitive:
        print(f"q={z['q']:4} m={z['columns']:5} B={z['block']} position={z['normalized_position']}")
    elapsed=perf_counter()-start
    report={"task":"Q03","status":"pass","utc":datetime.now(timezone.utc).isoformat(),
            "revision_before":args.revision,"system":platform.system(),
            "python":platform.python_version(),"worker_processes":1,
            "command":"python cycle21.py "+" ".join(sys.argv[1:]),
            "block_length":L,"max_q":args.max_q,"max_columns":L*args.max_q,
            "search":stats,"all_q_blocks":universal,"finite_hits":hits,
            "full_diagonal_audit":rows,"expanded_hit_checks":expanded_checks,"elapsed_s_total":elapsed}
    args.output.mkdir(parents=True,exist_ok=True)
    (args.output/"Q03.json").write_text(json.dumps(report,indent=2)+"\n",encoding="utf-8")
    print(f"Reference audit: {len(rows)} dimensions PASS; elapsed {elapsed:.4f}s")


if __name__=="__main__":
    main()

"""Q02 executable. Integer arithmetic only."""
import argparse
import json
import os
import platform
import sys
from datetime import datetime, timezone
from math import gcd
from pathlib import Path
from time import perf_counter

from weighted_staircase import signatures, weighted_units


def height_histograms(m):
    rows = [[1]]
    for j in range(m):
        prev = rows[-1]
        weight = 2*j+1
        current = [0]*(len(prev)+3*weight)
        for s, count in enumerate(prev):
            for digit in range(4):
                current[s+digit*weight] += count
        rows.append(current)
    return rows


def count_height(rows, r, target):
    return rows[r][target] if 0 <= target < len(rows[r]) else 0


def height_branches(m, target):
    """Return all addresses at an exact target, rejecting prefix subtrees."""
    stack = [(m, 0, 0)]
    hits = []
    opened = rejected = skipped = visited = 0
    while stack:
        r, prefix, s0 = stack.pop()
        visited += 1
        if not s0 <= target <= s0+3*r*r:
            rejected += 1
            skipped += 4**r
            continue
        if r == 0:
            hits.append(prefix)
            continue
        opened += 1
        j = r-1
        for d in (3,2,1,0):
            stack.append((j, prefix+d*4**j, s0+d*(2*j+1)))
    return hits, {"visited":visited,"opened":opened,
                  "rejected":rejected,"skipped_leaves":skipped}


def diagonal_candidates(m):
    """Exact O(m^2) candidate bound (number of signatures, not bit cost)."""
    D = 4**m-1
    T = 3*m*m
    g = gcd(D,T)
    step = D//g
    hits = [k*step for k in range(g+1) if weighted_units(k*step,m)*D == T*k*step]
    return g, hits


def audit_heights(max_m):
    rows = height_histograms(max_m)
    report = []
    for m in range(1,max_m+1):
        start = perf_counter()
        oracle = [[] for _ in range(3*m*m+1)]
        for n,s in enumerate(signatures(m)):
            oracle[s].append(n)
        totals = dict(visited=0,opened=0,rejected=0,skipped_leaves=0)
        for target in range(-1,3*m*m+2):
            expected = oracle[target] if 0 <= target < len(oracle) else []
            got, stats = height_branches(m,target)
            assert got == expected
            assert count_height(rows,m,target) == len(expected)
            assert stats["skipped_leaves"]+len(got) == 4**m
            for key in totals:
                totals[key] += stats[key]
        report.append({"m":m,"signatures":4**m,"targets":3*m*m+3,
                       "elapsed_s":perf_counter()-start,**totals})
    return report


def audit_diagonal(max_m, reference_m):
    rows = []
    for m in range(1,max_m+1):
        start = perf_counter()
        D = 4**m-1
        g,hits = diagonal_candidates(m)
        uniform = {d*D//3 for d in range(4)}
        assert uniform <= set(hits)
        if m <= reference_m:
            assert hits == [n for n,s in enumerate(signatures(m))
                            if s*D == 3*m*m*n]
        extra = [n for n in hits if n not in uniform]
        rows.append({"m":m,"signatures":str(D+1),"gcd":g,
                     "candidates":g+1,"excluded":str(D-g),
                     "impacts":len(hits),
                     "nonuniform":[{"N":str(n),"base4":base4(n,m),
                                    "height_units":weighted_units(n,m),
                                    "candidate_index":n//(D//g)} for n in extra],
                     "elapsed_s":perf_counter()-start})
    return rows


def base4(n,m):
    return "".join(str((n>>(2*j))&3) for j in range(m-1,-1,-1))


def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("--max-m",type=int,default=256)
    p.add_argument("--height-max-m",type=int,default=6,choices=range(1,8))
    p.add_argument("--reference-m",type=int,default=10,choices=range(1,11))
    p.add_argument("--output",type=Path,default=Path(__file__).parent/"results")
    p.add_argument("--revision",default="unknown")
    args=p.parse_args()
    if not 1 <= args.reference_m <= args.max_m <= 512:
        p.error("require 1 <= reference-m <= max-m <= 512")
    start=perf_counter()
    h=audit_heights(args.height_max_m)
    d=audit_diagonal(args.max_m,args.reference_m)
    report={"task":"Q02","status":"pass","utc":datetime.now(timezone.utc).isoformat(),
            "revision_before":args.revision,"command":"python weighted_packing.py "+" ".join(sys.argv[1:]),
            "system":platform.system(),"python":platform.python_version(),"logical_cpus":os.cpu_count(),
            "worker_processes":1,"height_audit":h,"diagonal_audit":d,
            "elapsed_s_total":perf_counter()-start}
    args.output.mkdir(exist_ok=True,parents=True)
    (args.output/"Q02.json").write_text(json.dumps(report,indent=2)+"\n",encoding="utf-8")
    for item in h:
        print(f"Height m={item['m']}: {item['targets']} targets PASS")
    for item in d:
        if item["nonuniform"]:
            print(f"Nonuniform m={item['m']}: {item['impacts']} impacts, {item['candidates']} candidates")
    print(f"Diagonal dimensions 1..{args.max_m}; {sum(x['candidates'] for x in d)} candidates; PASS")
    print(f"Elapsed {report['elapsed_s_total']:.4f}s")


if __name__=="__main__":
    main()

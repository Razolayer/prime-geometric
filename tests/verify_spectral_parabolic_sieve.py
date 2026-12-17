"""Paper XII: exact checks and numerical examples, Python standard library only."""
from collections import Counter
from fractions import Fraction as F
from math import acos, cos, factorial, gcd, isclose, isqrt, lcm, pi, sin


def prime(p):
    return p > 1 and all(p % d for d in range(2, isqrt(p) + 1))


def factors(p):
    fs = {}
    for d in range(2, isqrt(p) + 1):
        while p % d == 0:
            fs[d] = fs.get(d, 0) + 1
            p //= d
    if p > 1:
        fs[p] = fs.get(p, 0) + 1
    return fs


def displacement(p, n):
    return (p - 2) * (p*n - (p - 1)//2)


def quotient(p, n):
    return F(displacement(p, n), p)


def index(p, y):
    return (y + F(p-3, 2) + F(1, p))/(p-2)


def interpolate(xs, ys, x):
    total = F(0)
    for i, (xi, yi) in enumerate(zip(xs, ys)):
        term = F(yi)
        for j, xj in enumerate(xs):
            if i != j:
                term *= F(x-xj, xi-xj)
        total += term
    return total


def curve_parameters(ns):
    a, b, c = (displacement(p,n) for p,n in zip((7,11,13),ns))
    d = F(b-a, 4)
    quad = (F(c-b, 2)-d)/6
    # derivative at 7 is d - 4*quad; derivative increases for quad >= 0
    return a,b,c,quad,d-4*quad


def parabolic_branch(p, q, r, C=5):
    assert p % 2 and q % 2
    return C + F(((p-q*q)//2)**2-r*r, q)


def check_aliases():
    for j in range(100):
        g = 90+210*j
        assert g%2 == g%3 == g%5 == (g+1)%7 == 0
        assert (g%9 == 0) == (j%3 == 0)
    for p in range(3, 1002, 2):
        for n in range(1, 9):
            N = displacement(p,n)
            assert N % (p-2) == 0 and (N+1)%p == 0
            assert quotient(p,n) == (p-2)*n-F(p-3,2)-F(1,p)
            assert F(N,2)*(1-F(1,p-2)) % 1 == 0
            assert (F(N,2)*(1-F(1,p))) % 1 == F(p+1,2*p)
            assert (N%2 == 0) == ((n-(p-1)//2)%2 == 0)
            assert (p*(p-2)*n)%p == 0
        if p >= 5 and p <= 101:
            f0 = (p*p-1)//2
            ff = factorial(p-1)//2
            assert ff % f0 == 0
            assert ((ff-f0)%(p*(p-1))==0) == prime(p)
    print("Alias families and phase constraints: OK")


def check_tones():
    expected = {9:(105,1),25:(334639305,2),27:(1673196525,1),
                49:(13835020108241056725,3)}
    for p in range(3, 302, 2):
        L = lcm(*range(3,p,2))
        d = gcd(L,p)
        fs = factors(p)
        assert (d==1) == prime(p)
        if len(fs)>1:
            assert d == p
        elif not prime(p):
            q=next(iter(fs))
            assert d == p//q
            # Search using residues only; sine of huge arguments is not reliable.
            attainable = [(m,min((L*m)%p,(-L*m)%p)) for m in range(1,p//d+1)]
            m,r = max(attainable,key=lambda mr: mr[1])
            assert r == d*(q-1)//2
            y0=cos(pi/(2*q))**2
            H=cos(pi/(2*p))**2
            A=H*(2*y0-1)/y0**2
            B=H/(4*y0**2)
            assert 0 < y0 < H <= 1
            assert isclose(A/B,4*cos(pi/q),rel_tol=1e-12)
            assert isclose(pi/acos(A/(4*B)),q,rel_tol=1e-10)
            assert isclose(sin(pi*r/p)**2,y0,rel_tol=1e-12)
            assert isclose(sin(2*pi*r/p)**2,sin(pi/q)**2,rel_tol=1e-12)
            assert isclose(A*y0+B*sin(2*pi*r/p)**2,H,rel_tol=1e-12)
            assert F(r,p).denominator == q
            for k in range(101):
                y=k/100
                s=A*y+4*B*y*(1-y)
                assert -1e-12 <= s <= H+1e-12
            if p in expected:
                assert (L,m)==expected[p], (p,L,m)
            if p==121:
                assert (L%p,m,(m*L)%p)==(22,3,66)
    for b in range(3,15,2):
        assert (25027-2)%b==0 or (25027+2)%b==0
    assert (25027-2)%15 and (25027+2)%15
    print("One/two/no positive tones and prime-power amplitude examples: OK")


def check_interpolation():
    for a,b,c in [(1,3,4),(5,7,8),(13,11,10),(5,5,6),(1,21,28)]:
        y9=interpolate((7,11),(quotient(7,a),quotient(11,b)),9)
        assert index(9,y9)==F(5*a+9*b,14)-F(4,4851)
        y9=interpolate((7,11,13),(quotient(7,a),quotient(11,b),quotient(13,c)),9)
        assert index(9,y9)==F(5*a+27*b-11*c,21)-F(16,63063)
        N9=interpolate((7,11,13),[displacement(p,n) for p,n in zip((7,11,13),(a,b,c))],9)
        assert N9==F(35*a+297*b-143*c-84,3)
        assert all(x>=0 for x in curve_parameters((a,b,c))[3:])
    assert index(11,interpolate((7,13),(quotient(7,5),quotient(13,5)),11))==5-F(8,9009)
    assert interpolate((59,32),(quotient(7,59),quotient(13,32)),46)==quotient(9,46)
    counts=Counter()
    for a in range(1,22,2):
        for b in range(1,22,2):
            for c in range(2,23,2):
                if min(curve_parameters((a,b,c))[3:])<0:
                    continue
                v=F(35*a+297*b-143*c-84,3)
                label="fractional" if v.denominator!=1 else ("zero" if v%9==0 else "minus_one" if v%9==8 else "other")
                counts[label]+=1
    assert counts==Counter(zero=16,other=44,fractional=115),counts
    assert F(35+297*21-143*28-84,3)==displacement(9,12)==728
    for t in range(1,30,2):
        assert interpolate((7,11,13),[displacement(p,n) for p,n in zip((7,11,13),(t,t+2,t+3))],9)==9*(7*t+3)
    for p in (7,9,11,13,15,17,19,23,39):
        N=interpolate((7,11,13),(160,450,792),p)
        assert N==F(197*p*p-2676*p+10999,12)
        assert index(p,N/p)==5+F(143*(p-7)*(p-11),12*p*(p-2))
    print("Interpolation identities, 175-fit scan, and explicit counterexamples: OK")


def check_sieve():
    primes=[q for q in range(3,isqrt(5001)+1,2) if prime(q)]
    checked=0
    for p in range(3,5002,2):
        qp=5+F((p-7)*(p-11),12)
        assert qp==parabolic_branch(p,3,1)
        assert (qp.denominator==1)==(p%3!=0)
        active=[q for q in primes if q*q<=p]
        groups=[any(parabolic_branch(p,q,r).denominator==1 for r in range(1,(q+1)//2)) for q in active]
        assert all(groups)==prime(p),(p,groups)
        # The integer parts of each Fermat term do not affect integrality.
        combined=sum((F(pow(p,q-1,q)-1,q) for q in active),F())
        assert (combined.denominator==1)==prime(p)
        checked+=1
    print(f"Natural-band parabolic sieve and combined Fermat curve: {checked} odd candidates, zero mismatches")


if __name__=="__main__":
    check_aliases()
    check_tones()
    check_interpolation()
    check_sieve()
    print("All Paper XII checks passed.")

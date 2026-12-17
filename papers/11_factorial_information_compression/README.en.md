# Paper XI — Geometric compression of factorial information and historical impacts

[Español](README.md) · [English](README.en.md) · [Interactive laboratory](https://razolayer.github.io/prime-geometric/papers/11_factorial_information_compression/index.en.html)

**Ariel Lugones (Razolayer) · PRIME Geometric**  
*Version 0.1 · December 15, 2026 · Preliminary manuscript, not peer reviewed.*

## Abstract

We reduce factorial area while retaining arithmetic phases observed at selected integer axes of a hyperbola. Rectangular transfers, corrected square extraction and changes of resolution are formalized. For integer P≥3, modular equivalence of $(P-1)!$ and quadratic area $P^2-1$ with period $P(P-1)$ characterizes primality exactly. We relate this equivalence class to coprime historical impacts on the unit hyperbola, affine-family intersections and generalized pentagonal numbers. Compression is exact for selected observables, not for all information in the integer. Constructing a target impact does not decide whether the factorial belongs to its class. No new fast primality test or priority over classical results is claimed.

**Keywords:** factorial, modular compression, hyperbola, historical impacts, Wilson, CRT, pentagonal numbers.

## Prologue — Which factorial information must be preserved?

*Explanatory prologue, December 17, 2026, reconstructing the retained mathematical thread.*

[Papers IX](../09_geometric_wilson/README.en.md) and [X](../10_factorial_geometry/README.en.md) mapped factorials to rectangles, angles and hyperbola positions. The computational difficulty remained: recovering the whole factorial for one phase requires storing an enormous integer. Here the objective changes from preserving area to retaining only fractional heights observed on selected integer axes.

For $H_A(x)=A/x$, fractional height at axis d is the normalized residue originating in [PrimeWalk](../02_geometric_walk/README.en.md):

$$\phi_d(A)=\frac{A\bmod d}{d}.$$

Two areas have equal phase at that axis iff their difference is a multiple of d; for several axes, their difference must be a multiple of the LCM. This determines when a geometric cut, transfer or square extraction preserves selected information. Removing an arbitrary rectangle need not do so.

For factorial $F=(P-1)!$, first select axes P−1 and P. The first has integer height; the second encodes Wilson. Seek a much smaller figure with integer height at P−1 and phase $-1/P$ at P. The product

$$C=(P-1)(P+1)=P^2-1$$

has those properties for every P, which does not yet imply primality. Primes are characterized by F belonging to that same class modulo $T=P(P-1)$.

At P=7, factorial area 720 and area 48 differ by $16\cdot42$. Both retain phases on axes 6 and 7 despite different magnitudes. The compact rectangle connects to coprime historical impacts of [Paper VII](../07_hyperbolic_impacts/README.en.md) and slope families. This motivates selecting the necessary datum without generating F: compact representative existence is proved, but low-cost independent selection of the factorial class remains open.

## 1. Model: area, phase and information

Take integer $A\ge0$, $H_A(x)=A/x$ for x>0. At each integer axis $d\ge1$, define exact phase

$$\phi_d(A)=\{A/d\}=\frac{A\bmod d}{d}.$$

Vertical distance to the next integer is $(-A\bmod d)/d$ (zero if already aligned); corresponding area defect is $-A\bmod d$.

For a finite nonempty axis set S,

$$A\sim_S B\iff \phi_d(A)=\phi_d(B)\quad(\forall d\in S).$$

**Proposition 1.** Let $L_S=\operatorname{lcm}(S)$. Then

$$A\sim_S B\iff A\equiv B\pmod{L_S}.$$

Each phase equality means $d\mid(A-B)$; jointly these mean $L_S\mid(A-B)$. The minimum nonnegative representative is $r=A\bmod L_S$; representatives are $r+kL_S$. If area must be positive and r=0, the smallest positive is $L_S$.

This compresses observables: retaining quotient $(A-r)/L_S$ permits reconstruction, but otherwise magnitude and generally phases outside S are lost. Results rely on classical congruences and LCM.

## 2. Factorial transfer and rectangular reduction

Set $F=(P-1)!$, $b=P-1$, $U=(P-2)!$, $N=(F+1)/P$. Transferring a rectangle of base b to one of base P yields

$$F=bU,\qquad D=U-N=\frac{U-1}{P},\qquad N=bD+1.$$

For prime P, D and N are integers by Wilson. Remove a strip of base b and height D; adding one unit forms the new column of height N.

For P=7: $720=6\cdot120$, $D=17$, $103=6\cdot17+1$, $721=7\cdot103$.

Divisibility of $(P-2)!$ by b is not universal: it holds for composite b>4 but not prime b. Define

$$D=(P-2)+(P-1)X,\qquad X=\frac{(P-2)!-(P-1)^2}{P(P-1)}.$$

X integral requires both $P\mid((P-2)!-1)$ and $(P-1)\mid(P-2)!$. For odd P≥7, b is even composite >4, so the second holds. Thus for **odd P≥7**, X is integral iff P is prime. Do not extrapolate without checking divisibility by b. For even P≥6, the first condition cannot hold, so both sides are false and the equivalence also holds.

| P | D | X |
|---:|---:|---:|
| 7 | 17 | 2 |
| 11 | 32989 | 3298 |
| 13 | 3070523 | 255876 |
| 17 | 76922021647 | 4807626352 |

For these integers, $N=b^2X+b(P-2)+1$, hence $N\equiv X+3\pmod P$. At P=11, $3298=300\cdot11-2$; at P=13, $255876\equiv-3\pmod{13}$, so $P\mid N$. This recovers the classical Wilson-prime condition $P^2\mid F+1$ without independently calculating X.

Recursive decomposition $X_i=bX_{i+1}+r_i$ is base-b positional expansion. Since $b\equiv-1\pmod P$,

$$X_0\equiv r_0-r_1+r_2-r_3+\cdots\pmod P.$$

At P=11, $3298=3\cdot10^3+2\cdot10^2+9\cdot10+8$, $8-9+2-3=-2$. Keeping all digits is reversible; keeping only the alternating sum is not.

## 3. Square extraction without losing phase

Let $s=\lfloor\sqrt A\rfloor$. Define

$$R_P(A)=A-s^2+(s^2\bmod P)=A-P\lfloor s^2/P\rfloor.$$

**Proposition 2.** $R_P(A)\equiv A\pmod P$ and $0\le R_P(A)\le A$, immediately from the second expression. If $s^2<P$, the operation may stall even at $A\ge P$; no general convergence to the minimal representative is claimed. Replace P by $L_S$ to preserve multiple axes.

| P | F | s | F−s² | s² mod P | R_P(F) |
|---:|---:|---:|---:|---:|---:|
| 7 | 720 | 26 | 44 | 4 | 48 |
| 9 | 40320 | 200 | 320 | 4 | 324 |
| 11 | 3628800 | 1904 | 3584 | 1 | 3585 |
| 13 | 479001600 | 21886 | 4604 | 10 | 4614 |
| 15 | 87178291200 | 295259 | 414119 | 1 | 414120 |
| 17 | 20922789888000 | 4574143 | 5703551 | 16 | 5703567 |

Iterated examples: $720\to48\to13\to6$, $40320\to324\to0$, $3628800\to3585\to109\to10$. At P=11, $1904^2-1=1903\cdot1905=329565\cdot11$. The removed rectangle differs from the square by one area unit.

Add square residues and leftover areas in area units, not mixed lengths and areas. Floating-point approximations cannot replace exact integer square roots. The upper square and Fermat factorization form another branch, e.g. $12!=21888^2-288^2=21600\cdot22176$. This preserves total area but guarantees neither small representation nor displacement-growth pattern.

## 4. Resolution change and transfer in half-units

At P=11, $3585/10=358.5$ and $3585/11=325+10/11$. Doubling resolution turns first height into 717 cells and the second phase into 9/11 in new grid units. Distinguish physical units from rescaled integer coordinates.

In half-units, transfer is

$$10\cdot717+2=11\cdot652,\qquad717-652=65.$$

In general, if $2A/(P-1)$ and $2(A+1)/P$ are integers,

$$V_P(A)=\frac{2A}{P-1}-\frac{2(A+1)}P=\frac{A-(P-1)}{P(P-1)/2}.$$

For P=11, $3585\to65\to1$. First jump preserves both original phases since $3585-65=32\cdot110$; second does not. P=13 gives $4614\to59$, but 59 does not retain remainder 12 modulo 13. The inverse iteration $A\mapsto[P(P-1)/2]A+P-1$ defines a family but does not necessarily reconstruct the factorial.

For 11, $2\cdot65=130$ aligns at 10 but phase at 11 is 9/11. Removing 10 cells yields 120 with phase 10/11. The next theorem explains the adjustment, not automatic transfer preservation.

## 5. Quadratic compression theorem

**Theorem 1.** For integer $P\ge3$, $F=(P-1)!$, $C=P^2-1$, $T=P(P-1)$,

$$P\text{ prime}\iff F\equiv C\pmod T.$$

**Proof.** Both F and C are multiples of P−1. Since $\gcd(P,P-1)=1$, congruence modulo T is equivalent to congruence modulo P. But $C\equiv-1\pmod P$. Wilson [1] gives primality. $\square$

For prime P, $F\bmod T=P-1$, since $C=T+(P-1)$. C is a useful quadratic representative, but the minimum is P−1. For composite P≥5, $F\bmod T=0$: two distinct proper factors occur in F, or for square $a^2$ with a≥3, distinct factors a and 2a occur and their product contains $a^2$. Exceptional composite P=4 has F=6 and $F\bmod12=6$, distinct from $C\bmod12=3$.

| P | F | C | T | F mod T | C mod T |
|---:|---:|---:|---:|---:|---:|
| 5 | 24 | 24 | 20 | 4 | 4 |
| 7 | 720 | 48 | 42 | 6 | 6 |
| 9 | 40320 | 80 | 72 | 0 | 8 |
| 11 | 3628800 | 120 | 110 | 10 | 10 |
| 13 | 479001600 | 168 | 156 | 12 | 12 |
| 15 | 87178291200 | 224 | 210 | 0 | 14 |
| 17 | 20922789888000 | 288 | 272 | 16 | 16 |

Compact form has exact heights

$$H_C(P-1)=P+1,\qquad H_C(P)=P-1/P.$$

These exist for all P, including composites. What distinguishes primes is equality of factorial phases with them. At P=11, $10\cdot12+1=11^2$ and C=120=5!; at P=7, C=48 equals first square reduction of 720. The coincidence $11^2-1=5!$ is not assumed for other P.

## 6. Historical impacts and rational slopes

Use [Paper VII's](../07_hyperbolic_impacts/README.en.md) definition: a coprime pair $(a,b)$ determines $(\sqrt{a/b},\sqrt{b/a})$ on $xy=1$, with first historical appearance at ab. For $x\le1$, swap axes when a>b.

For fixed P, the line family

$$\ell_{P,n}(x)=\frac{Pn+P-1}{P^2}x,\qquad n=0,1,\ldots$$

has phase $(P-1)/P$ at x=P. All pairs $(P^2,Pn+P-1)$ are coprime since the second term is −1 modulo P. First appearance of the direction is $P^2(Pn+P-1)$, not compact area or family index.

Impact number P, counting from n=0, has n=P−1:

$$m_P=1-\frac1{P^2},\qquad h_P=\sqrt{1-\frac1{P^2}},\qquad x_P=1/h_P.$$

First appearance of $(P^2,P^2-1)$ is $P^2(P^2-1)$, not $P^2-1$. Points converge to (1,1). Also $1-h_P=1/[P^2(1+h_P)]\sim1/(2P^2)$. Rational slope avoids numerical precision loss near the center.

For P=11, impact 11 in this family is $(121,120)$, slope 120/121. Pair $(121,1132)$ has n=102, impact 103 in this family, and its line crosses x=11 at $102+10/11$. It is not shown to be impact 11 or possess a special global historical index.

The factorial line of slope $F/P^2$ has reduced denominator $P^2/\gcd(F,P^2)$. For prime P this is exactly $P^2$; for composite P≥5 it is at most P. Another exact equivalence, but selecting the denominator without F or equivalent information is open.

## 7. Family collisions and multi-axis compression

Construct the target class for each P:

$$A=P(P-1)k+(P-1).$$

Intersection of $A\equiv r\pmod M$ and $A\equiv s\pmod N$ exists iff $\gcd(M,N)\mid(r-s)$; the common period is $\operatorname{lcm}(M,N)$ by generalized CRT [2].

Example: $110k+10=156j+12$. First nonnegative solution $(k,j)=(61,43)$, A=6720, period 8580. Phases at (10,11,12,13) are $(0,10/11,0,12/13)$. This stores signatures of two different factorials on respective axes, not one factorial on all axes. P=7 and P=13 target families are compatible, but P=11 and P=12 are not (remainders 10 and 11 modulo GCD 22).

To preserve all axes 1,...,P, set $L=\operatorname{lcm}(1,\ldots,P-1)$. For prime P, L is coprime with P and the minimum positive representative of factorial signature is

$$A_{\mathrm{all}}=L\,t,\qquad t=(-L^{-1})\bmod P.$$

A must be a multiple of L and −1 modulo P; the inverse gives unique t in 1,...,P−1. At P=11, L=2520, $L\bmod11=1$, $A_{\rm all}=25200$ and factorial is $144\cdot25200$. At P=7, L=60,t=5, $A_{\rm all}=300$.

For composite P≥5, nonnegative representative is 0; the smallest positive is $\operatorname{lcm}(L,P)$. Merely constructing the prime-branch formula when an inverse exists is not an independent proof; indeed here the inverse exists exactly when P is prime. $\gcd(L,P)=1$ is a classical primality criterion since every composite has a proper divisor greater than one.

## 8. Euler and pentagonal numbers

For prime P>3, P is odd and not divisible by 3; for every integer coprime with 6,

$$24\mid P^2-1,\qquad P=6k\pm1.$$

Odd squares are 1 modulo 8, and squares coprime to 3 are 1 modulo 3. Thus

$$G(P)=\frac{P^2-1}{24}=\frac{k(3k\pm1)}2.$$

These are Euler's generalized pentagonal numbers [3]. At P=5,7,11,13,17,19,23,29,31 the values are 1,2,5,7,12,15,22,35,40. Composite P=25 yields 26, also generalized pentagonal. The algebraic connection is not a sufficient primality filter.

Coincidences $48+120=168$ and $120+168=288$ are not a general recurrence: $168+288\ne360$. Dividing area by 24 does not necessarily preserve selected phases: G reversibly encodes C if scale is retained, not as a direct modular substitute.

## 9. Computation, compact state and open questions

For fixed axes, evolve factorial without materializing it:

$$r_1=1\bmod L_S,\qquad r_{k+1}=(k+1)r_k\bmod L_S.$$

With S={P−1,P}, state uses $O(\log P)$ bits versus $\Theta(P\log P)$ for complete factorial. It takes O(P) modular multiplications. No time improvement over modular Wilson, trial division, Miller–Rabin or AKS is claimed.

The central difficulty is transporting a compact state across changed axes. Knowing A mod M does not generally determine A mod N unless N divides M. For example 10 and 120 agree modulo 110 but not modulo 13. Independent information via CRT may expand the collection; its cost remains open.

**Open agenda.** (i) Find a historical selector determining factorial class without traversing all factors. (ii) Explore redundant states permitting grid changes with information and cost bounds. (iii) Measure square reductions and transfers under uniform rules, without retrospective tuning. (iv) Study pentagonal signatures and impacts, distinguishing identities and empirical patterns. (v) Compare with classical literature and algorithms.

## 10. Reproducible verification

The following code uses only Python's standard library and checks identities over a finite range against independent trial-division primality.

~~~python
from math import factorial, isqrt, gcd, lcm
from fractions import Fraction

def prime(p):
    return p >= 2 and all(p % d for d in range(2, isqrt(p)+1))

def square_reduce(a, p):
    s = isqrt(a)
    return a - s*s + (s*s % p)

def check(limit=500):
    for p in range(3, limit+1):
        f = factorial(p-1)
        c = p*p-1
        t = p*(p-1)
        assert ((f-c) % t == 0) == prime(p)
        assert square_reduce(f,p) % p == f % p
        if p >= 6:
            x = Fraction(factorial(p-2)-(p-1)**2, t)
            assert (x.denominator == 1) == prime(p)
        for n in (0,p-1,p+1):
            a,b = p*p,p*n+p-1
            assert gcd(a,b)==1
            assert Fraction(b*p,a) % 1 == Fraction(p-1,p)
        if gcd(p,6)==1:
            assert c%24==0
            k=(p+1)//6
            sign=p-6*k
            assert c//24 == k*(3*k+sign)//2
        if prime(p):
            l=lcm(*range(1,p))
            a=l*((-pow(l,-1,p))%p)
            assert a==f%lcm(l,p)
    assert [square_reduce(factorial(p-1),p)
            for p in (7,9,11,13)] == [48,324,3585,4614]
    assert square_reduce(3585,11)==109
    assert square_reduce(109,11)==10
    assert next(a for a in range(8580)
                if a%110==10 and a%156==12)==6720
    print(f"{limit-2} cases verified")

if __name__ == "__main__":
    check()
~~~

## References and scope

[1] Encyclopedia of Mathematics, "Wilson theorem". <https://encyclopediaofmath.org/wiki/Wilson_theorem>.

[2] Jorge Morales, *Topics in Number Theory*, chapter 1, "Congruences and Primes", Cambridge University Press, 2026. <https://doi.org/10.1017/9781009760508.003>.

[3] Eric W. Weisstein, "Pentagonal Number Theorem", MathWorld. <https://mathworld.wolfram.com/PentagonalNumberTheorem.html>.

Internal references: [Paper VII](../07_hyperbolic_impacts/README.en.md), [Paper VIII](../08_modular_invariants/README.en.md), [Paper IX](../09_geometric_wilson/README.en.md), [Paper X](../10_factorial_geometry/README.en.md).

**Conclusion.** The geometric equivalence architecture substitutes much smaller areas for a factorial when the phases to retain are specified. This stage synthesizes transfers, normalization, impacts and modular compression. Identities follow from classical mathematics; no priority is claimed. Compact representative existence alone does not yield an independent factorial selector or accelerated primality test.

# Paper IX — Wilson geometry: areas, angular phase and grids

[Español](README.md) · [English](README.en.md) · [Interactive laboratory](https://razolayer.github.io/prime-geometric/papers/09_geometric_wilson/index.en.html)

**Ariel Lugones (Razolayer) · PRIME Geometric**  
*Consolidation 0.3 · December 13, 2026 · Preliminary manuscript, not peer reviewed.*

## Abstract

Rectangular, square, circular and angular interpretations of Wilson's congruence are presented. A one-unit area defect becomes a cell displacement, an annulus and an angular phase. We distinguish lack of collision, phase $-1/P$, and the factorial resolution needed for exact primality characterization. Phase alone does not select the factorial resolution; we examine the cost of recovering resolution from angle.

**Keywords:** Wilson, factorial, area, congruence, grid, law of cosines.

## Prologue — How does one missing unit become geometry?

*Explanatory prologue, December 17, 2026; reconstruction of the mathematical thread.*

[Papers III](../03_modular_clocks/README.en.md) and [VI](../06_primoids/README.en.md) interpreted residue as a distance from a cell. Here we fix a strong arithmetic condition: classical Wilson's theorem. The aim is to represent a one-unit factorial defect through rectangles, grids and angles and examine what survives scale changes.

For $P=7$, factorial $6!=720$ is rectangle $6\times120$. Adding a unit produces $721=7\times103$. This motivates representing Wilson as a collision obtained by adding a unit of area:

$$P\mid(P-1)!+1.$$

Let $G=(P-1)!$ be the resolution of a unit segment divided into G parts. Point $1/P$ occupies $G/P$ cells. For prime P, factorial is $Pk-1$, so the position is $k-1/P$: a fraction $1/P$ of a cell, i.e. $1/(PG)$ physically, is missing. Angular phase arises from this defect, not an arbitrary angle. A triangle with sides $1/P$, $1/G$ and $1/P+1/(PG)$ relates angle and resolution through the law of cosines. An annulus or change in hyperbola height represents the same area unit.

Phases repeat: 300 and 720 share phase $-1/7$. Geometry shows Wilson's residue if factorial resolution is known but does not identify that resolution. This scale problem motivates [Papers X](../10_factorial_geometry/README.en.md) and [XI](../11_factorial_information_compression/README.en.md).

## 1. Minimum grid and phase

For integer $P>2$ and unit grid resolution $G\in\mathbb N$, $1/P$ aligns iff $P\mid G$; position in cell units is $G/P$. For $G=(P-1)!$, Wilson [1] gives

$$P\text{ prime}\iff G\equiv-1\pmod P.$$

Position is $G/P=k-1/P$, $k=(G+1)/P$; the physical deficit to the next cell is $1/(PG)$. At P=7, G=720, k=103.

The LCM $C=\operatorname{lcm}(1,\ldots,P-1)$ already contains all earlier denominators. For P=7, C=60 and $60/7=8+4/7$, whereas $300/7=43-1/7$ and $720/7=103-1/7$ share a phase. Refinements $G=Ck$ with phase $-1/P$ satisfy $Ck\equiv-1\pmod P$. If $\gcd(C,P)=1$, there is one solution class modulo P. Phase cannot uniquely select the factorial.

## 2. Rectangles and squares of factorial area

For P=7, $6\cdot120=720$ and $7\cdot103=721$. In a $720\times720$ grid their normalized areas are $720/720^2$ and $721/720^2$; the difference is one cell, $1/720^2$. In general,

$$P\text{ prime}\iff\exists b\in\mathbb N:\ Pb-(P-1)(P-2)!=1.$$

This is Wilson as an integer rectangular-area difference. For a square of area G, enlarging by one unit gives side increment

$$\sqrt{G+1}-\sqrt G=\frac1{\sqrt{G+1}+\sqrt G}.$$

At 720, $\sqrt{720}=12\sqrt5$ explains the recurrence of 5 and 12 but has not been generalized to all primes.

## 3. Circular interpretation

A circle of area G has radius $r=\sqrt{G/\pi}$. Partition into P equal sectors, each of area G/P. With prime P and factorial G, each lacks precisely 1/P area to reach the next integer. A concentric annulus of area 1, outer radius $r'=\sqrt{(G+1)/\pi}$, contributes 1/P to each sector. Thus

$$P\text{ prime}\iff\frac{\pi r^2+1}{P}\in\mathbb Z,$$

provided $\pi r^2=(P-1)!$. The factorial area is essential. For numerical stability thickness is $r'-r=1/[\pi(r'+r)]$. Pi adds no arithmetic information; exact calculations use integer areas.

## 4. Bridge to the hyperbola

If $P\mid G+1$, $b=(G+1)/P$, the normalized impact is

$$x=\frac P{\sqrt{G+1}}=\sqrt{P/b},\qquad y=\sqrt{b/P}.$$

For P=7, b=103; for P=11, G=3628800, b=329891. This locates the known Wilson impact, but cannot predict b without G or equivalent information.

## 5. Rotating segment and law of cosines

Fix sides $a=1/P$, $c=1/G$, with included angle $\theta$:

$$h^2=a^2+c^2-2ac\cos\theta.$$

At phase $-1/P$, the next grid length is $h=1/P+1/(PG)$. Substitution gives

$$\cos\theta=-\frac1P+\frac{P^2-1}{2PG},\qquad G=\frac{P^2-1}{2(1+P\cos\theta)}.$$

As G grows, the angle tends to $\arccos(-1/P)$. For any phase use integer deficit $d=P\lceil G/P\rceil-G$, giving $\cos\theta=(P^2-2Gd-d^2)/(2GP)$.

At P=7,G=720, the range of $5040h$ is [713,727]. Only $714/5040=102/720$ and $721/5040=103/720$ belong to the original $1/720$ grid. Infinitely many continuous lengths lie between the ends; 13 nondegenerate candidates lie on the common $1/5040$ grid.

## 6. Computational cost and limits

Fixed-phase solutions are separated by P in G. Near the limiting angle their separation is asymptotically

$$\Delta\theta\sim\frac{P^2-1}{2G^2\sqrt{1-P^{-2}}}.$$

Uniform angular search on a fixed window requires resolution of order $G^{-2}$. Binary search needs a monotonic criterion identifying the target; phase does not supply one. Prefer rational $u=1+P\cos\theta$ with $Gu=(P^2-1)/2$.

The factorial has $\Theta(P\log P)$ bits; Wilson residue can be computed by modular multiplication of $1,\ldots,P-1$ without materializing the factorial. No improvement over known primality tests is shown. An independent geometric criterion preserving equivalence without a preselected factorial area remains open.

## References

[1] Encyclopedia of Mathematics, "Wilson theorem". <https://encyclopediaofmath.org/wiki/Wilson_theorem>.

## Appendix A — Historical development: factorials, slopes and reconstruction

### 9. Factorials, Wilson and normalizations

#### 9.1. Wilson as a residual condition

Let $F=(P-1)!=\Gamma(P)$. For P>1, Wilson gives

$$P\text{ prime}\iff F\equiv-1\pmod P.$$

For composite P>4, $F\equiv0\pmod P$ (distinct factors are both present; for $P=a^2$, $a\ge3$, use a and $2a<P$). Therefore

$$\left\{\frac FP\right\}=\begin{cases}1-1/P& P\text{ prime},\\0&P\text{ composite}.\end{cases}$$

The factorial encodes a choice between two residue classes. Its inverse and consecutive-factorial ratio $1/P$ do not remove the cost of exact residue recovery.

#### 9.2. Unit cube and first constraint

The model $z=xy$, with $x=1/P$, $y=P/n$, $z=1/n$, satisfies the identity for every integer $n\ge P$ and does not select n. Requiring $Pn=j!$ and minimizing j leads to the Kempner/Smarandache function (least factorial divisible by P), with the extra constraint $n\ge P$ if applicable. For prime $P\ge5$ the first such factorial is P!, giving $n=(P-1)!$; composites may occur earlier.

#### 9.3. Square with P! divisions

Taking $G=1/P!$, the rectangle in cell indices is $X=P-1$, $Y=(P-2)!$, area F and hyperbola $Y=F/X$. Normalizing both axes by P! gives

$$x=\frac{P-1}{P!},\qquad y=\frac{(P-2)!}{P!}=\frac1{P(P-1)},\qquad xy=\frac1{P\,P!}.$$

For P=7: F=720, $(6,120)$, normalized $(1/840,1/42)$, area $1/35280$. A different reduction dividing both indices by 6 gives $(1,20)$ and $20/x$. At x=7, $20/7=2+6/7$ preserves Wilson residue since $36\equiv1\pmod7$. This evaluates x=7 on the new scale, not the physically corresponding point of X=7.

#### 9.4. Quadratic divisibility of the factorial

For odd $P\ge7$,

$$\boxed{(P-1)^2\mid(P-1)!}.$$

Write $a=P-1=2m$, $m\ge3$; distinct factors a,m,2 in a! multiply to $a^2$. Thus $k_F=F/a^2$ is integral and $a^2\equiv1\pmod P$ gives

$$k_F\equiv F\pmod P.$$

Examples: P=7 gives 20; P=11 gives 36288; P=13 gives 3326400. For P=5, $16\nmid24$, so handle it separately in the integer-slope formulation.

### 10. Two candidate hyperbolas and slopes

#### 10.1. Reduced and expanded families

For positive integer K, the two residue candidates are KP and KP−1. With a=P−1,

$$H_0(X)=\frac{KP a^2}{X},\qquad H_1(X)=\frac{(KP-1)a^2}{X}.$$

Numerators have residues 0 and P−1 modulo P. Historical P=7,K=3 gives $756/X$ and $720/X$, the latter exact factorial. K is not determined by primality; the constants generally represent residue classes, not factorials. K=1 gives $Pa^2/X$ and $a^3/X$. With X alone normalized by a, $x=X/a$,

$$\widetilde H_0(x)=\frac{KPa}{x},\qquad \widetilde H_1(x)=\frac{(KP-1)a}{x}.$$

For P=7,K=3: 126/x and 120/x; K=1: 42/x and 36/x. Window [1,P/a]. For K=1, $\widetilde H_0(P/a)=\widetilde H_1(1)=a^2$ for both primes and composites.

#### 10.2. Tangent and secant invariants

For $H(X)=C/X$, $C\ne0$, tangent at X=a has slope $-C/a^2$ and equation

$$Y=\frac C{a^2}(2a-X).$$

Its intercept is always 2a; the secant from X=a to X=P has slope $-C/(aP)$ and intercept a+P=2P−1. Neither intercept encodes C. After horizontal normalization alone, intercepts are 2 and 2+1/a, separated by 1/a. Candidate secant slopes become

$$m_0=-Ka^2,\qquad m_1=-\frac{(KP-1)a^2}{P}=-Ka^2+\frac{a^2}{P}.$$

For K=1, $m_1=-P^2+3P-3+1/P$. Fractional parts are 1/P and zero; this encodes the Wilson classes, but does not select between them.

#### 10.3. Areas between curves

In the original window,

$$\int_a^P(H_0-H_1)\,dX=a^2\ln(P/a).$$

Normalizing only X gives

$$\boxed{A(P)=a\ln(P/a)}.$$

The area between secants on this scale is $(2P-1)/(2P)$. Both tend to 1 and are independent of K and primality. For P=7, the normalized curve area is $0.924904078964\ldots$ and secant area 13/14.

#### 10.4. Formal selector and failure of simple filters

For P>4, $\{-F/P\}=1/P$ for primes, zero for composites; hence for K=1,

$$m(P)=-a^2+a^2\{-F/P\}.$$

It selects correctly but requires the factorial information being avoided. In P=7, 126 is not a multiple of 5 but 120 is. The filter fails generally: P=11 yields 330 and 320, both divisible by 5; P=13 yields 468 and 456, neither divisible by 5. Reduced constants need not retain factorial divisibilities.

### 11. Binary ending, logarithms and constraints

#### 11.1. Legendre and odd component

Binary trailing zeros of F are exactly

$$Z(P)=v_2(F)=\sum_{j\ge1}\left\lfloor\frac{P-1}{2^j}\right\rfloor=(P-1)-\operatorname{popcount}(P-1).$$

Then $F=2^Z M$ with M odd, or $F\equiv2^Z\pmod{2^{Z+1}}$. Computing Z requires bit counting and subtraction, not F.

| P | Z | M |
|---:|---:|---:|
| 5 | 3 | 3 |
| 6 | 3 | 15 |
| 7 | 4 | 45 |
| 8 | 4 | 315 |
| 9 | 7 | 315 |
| 11 | 8 | 14175 |
| 13 | 10 | 467775 |

$720=(1011010000)_2$ has four zeros, $756=(1011110100)_2$ two. This distinguishes these specific constants. P=11,K=3 yields 3300 and 3200 with valuations 2 and 7, while factorial requires 8. P=13 gives 5616 and 5472 with valuations 4 and 5, but factorial requires 10. Modular reduction does not automatically preserve binary endings.

#### 11.2. Logarithmic reconstruction and growing margin

$$L=\log_2\Gamma(P)-Z,\qquad M=2^L.$$

For approximation $\widehat M$ with absolute error below 1, recover the correct odd integer via

$$M=2\lfloor\widehat M/2\rfloor+1.$$

The proposed margin $\pm(P-1)$ uses additional divisibilities. Let $d=a/2^{v_2(a)}$ be a's odd part; since $a^2\mid F$, $d^2\mid M$. Odd multiples of $d^2$ are separated by $2d^2$, ensuring unique recovery when $|M-\widehat M|<d^2$. For odd P>5, $(P-2)(P-4)\mid M$ from two distinct odd factorial factors. Combine constraints by LCM, not always multiplication.

At P=7, d=3, $d^2=9$, candidates 9,27,45,63,81,..., margin <9. Adding $(P-2)(P-4)=15$ gives LCM 45 and spacing 90.

The difficulty is relative precision: $\log_2 M=\Theta(P\log P)$, so polynomial margin in P does not eliminate the need for the same order of precision bits. Z is cheap; explicit $2^Z$ needs $\Theta(P)$ bits, avoided using modular exponentiation.

### 12. Current model: fixed Y axis, X depends on n

**Only Y is normalized; X depends on the selected positive integer n.** Do not set $x_1=1$ or identify n with P.

$$\boxed{H_n(x)=\frac1{nx}},\qquad A=\left(\frac{P-1}{n},\frac1{P-1}\right),\qquad B=\left(\frac Pn,\frac1P\right).$$

$H_n(1/n)=1$; Y remains in [0,1] for $x\ge1/n$. Horizontal grid $G_x=1/n$. Changing n changes horizontal scale but not A and B heights.

#### 12.1. Slopes and impacts

$$\boxed{m_t=-\frac n{(P-1)^2}},\qquad \boxed{m_s=-\frac n{P(P-1)}}.$$

$$y_t=\frac2a-\frac n{a^2}x,\qquad y_s=\frac{a+P}{aP}-\frac n{aP}x.$$

$$x_t=\frac{2a}{n},\quad x_s=\frac{2P-1}{n},\quad x_s-x_t=\frac1n,\qquad m_s-m_t=\frac n{Pa^2}.$$

For P=7,n=720:

| Quantity | Exact value | Approximation |
|---|---:|---:|
| $x_A$ | 1/120 | 0.0083333333 |
| $y_A$ | 1/6 | 0.1666666667 |
| $x_B$ | 7/720 | 0.0097222222 |
| $y_B$ | 1/7 | 0.1428571429 |
| $m_t$ | -20 | -20 |
| $m_s$ | -120/7 | -17.1428571429 |
| $x_t$ | 1/60 | 0.0166666667 |
| $x_s$ | 13/720 | 0.0180555556 |

Normalizing both coordinates to 1 erased n dependence. This model retains it in the slopes, but geometry allows every n>0; an additional arithmetic constraint must select factorial value.

### 13. Slope clocks and reconstruction of n

#### 13.1. Integer slope and residual phase

Integer $m_t$ requires $n=ka^2$ with positive integer k. Then

$$m_t=-k,\quad m_s=-k+\frac{k}{P},\qquad\boxed{\{m_s\}=\frac{k\bmod P}{P}}.$$

Since $a^2\equiv1\pmod P$, $n\bmod P=k\bmod P$. For odd $P\ge7$, factorial n=F automatically has integer tangent slope. By Wilson, its secant phase is 0 for composites and $(P-1)/P$ for primes.

$$n_0(j)=a^2jP,\qquad n_1(j)=a^2(jP-1),\quad j\ge1.$$

Both repeat in n with period $T_n=Pa^2$; for P=7, 252.

| k | n=36k | k mod 7 | Phase |
|---:|---:|---:|---:|
| 6 | 216 | 6 | 6/7 |
| 7 | 252 | 0 | 0 |
| 13 | 468 | 6 | 6/7 |
| 14 | 504 | 0 | 0 |
| 20 | 720 | 6 | 6/7 |
| 21 | 756 | 0 | 0 |

The true factorial is 720; both families contain infinitely many candidates. Arbitrarily choosing 756 gives composite phase for a prime. 20 and 21 are neighbors on the clock, not equally valid factorial solutions.

#### 13.2. Frequency and continuous representation

For clock modulus b,

$$\theta_b(k)=2\pi k/b\pmod{2\pi},\qquad E_b(k)=e^{2\pi i k/b}.$$

Period b in k and $a^2b$ in restricted n. Cosine alone loses sign; full residue requires signed residues or sine and cosine jointly.

#### 13.3. Overlaying clocks: exact condition

Independently known residues $r_i=k\bmod b_i$ can be combined by generalized CRT:

$$k\equiv r_i\pmod{b_i}$$

iff residue pairs agree modulo $\gcd(b_i,b_j)$. Compatible constraints yield one class modulo $L=\operatorname{lcm}(b_1,\ldots,b_s)$, not necessarily a unique integer. A known interval shorter than L contains at most one candidate. For coprime clocks, increasing the product increases spacing. Common factors may ease compatibility, but joint period is not their product. This matters for combining nonconsecutive clocks with adjusted GCDs.

#### 13.4. Example integrating the binary constraint

For P=7, F=720, a=6, k=20. $v_2(F)=4$ and $v_2(a^2)=2$ imply $v_2(k)=2$, or $k\equiv4\pmod8$. Also $5\mid F$ and $\gcd(36,5)=1$, so $k\equiv0\pmod5$. These clocks, without computing full F, imply

$$k\equiv20\pmod{40}.$$

Intersecting with Wilson branches yields

$$\begin{aligned}k&\equiv140\pmod{280} &&\text{branch 0},\\k&\equiv20\pmod{280} &&\text{branch -1}.\end{aligned}$$

A certified interval containing $k_F$ and excluding other classes (e.g. [1,39]) yields k=20. Such an interval must be obtained independently; sufficient precision at low cost for large values remains unknown. This demonstrates constraint combination, not a general primality test.

#### 13.5. General binary restriction on k

$$v_2(k_F)=Z(P)-2v_2(P-1)=z_k\ge0,\qquad k_F\equiv2^{z_k}\pmod{2^{z_k+1}}.$$

For any prime $q\le P-1$, Legendre gives

$$v_q(k_F)=\sum_{j\ge1}\lfloor(P-1)/q^j\rfloor-2v_q(P-1).$$

Each valuation provides modular restrictions; for q>2 it need not determine the nonzero residue of the remaining component. An informative signature built with few clocks and an economical bound for $k_F$ is the open objective.

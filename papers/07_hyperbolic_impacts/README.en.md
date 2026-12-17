# Paper VII — Historical impacts and subdivision of the unit hyperbola

[Español](README.md) · [English](README.en.md) · [Interactive laboratory](https://razolayer.github.io/prime-geometric/papers/07_hyperbolic_impacts/index.en.html)

**Ariel Lugones (Razolayer) · PRIME Geometric**  
*Consolidation 0.3 · December 13, 2026 · Preliminary manuscript, not peer reviewed.*

## Abstract

We define accumulation of rational directions on the unit hyperbola $xy=1$, ordered by the product of two positive integer factors. A new point appears exactly for coprime factors. We count interior breaks and derive local insertion rules without simulating the entire history. Full and odd lattices are distinguished and $721=7\cdot103$ is documented. Unitary divisors and the Stern–Brocot tree are explicit connections, distinguishing known results from new claims.

**Keywords:** hyperbola, reduced fractions, unitary divisors, mediants, factorization.

## Prologue — From a hyperbola per integer to history on the same curve

*Explanatory prologue, December 17, 2026; reconstruction from the retained material.*

[Paper VI](../06_primoids/README.en.md) showed that product curves can be superimposed by normalizing coordinates. A question distinct from primality of one integer emerges: retaining earlier integer points, which impact introduces a genuinely new direction and which repeats an existing one?

A rectangle of sides $a,b$ and area $N=ab$ maps onto the unit hyperbola via

$$\left(\frac a{\sqrt N},\frac b{\sqrt N}\right)=\left(\sqrt{\frac ab},\sqrt{\frac ba}\right).$$

Thus the rational coordinate $q=x^2=a/b$ arises. The pairs $(1,7)$ and $(3,21)$, products 7 and 63, fall at the same point: direction $1/7$. The latter is not new. Reducing factors by their GCD identifies directions exactly without root or length approximations.

If $a/b$ is reduced, every other pair in that direction is $(ka,kb)$, with area $abk^2$. So the coprime pair's area gives first appearance time. Product order rather than height or angle defines impact history.

Can an interval between two directions be subdivided without reconstructing previous states? When their determinant is one, summing the two integer vectors gives the first interior candidate in product order: the mediant. Odd lattices also require parity.

This leads from accumulated visualization to exact study of breaks and insertions. Lack of a new interior direction cannot distinguish primes from prime powers; [Paper VIII](../08_modular_invariants/README.en.md) therefore studies full subdivision lengths.

## 1. Model and coordinates

For integer $N\ge1$ and positive integer pair $a\le b$, $ab=N$, define

$$x=\frac{a}{\sqrt N}=\sqrt{\frac ab},\qquad y=\frac{b}{\sqrt N}=\sqrt{\frac ba}.$$

Then $xy=1$, $0<x\le1$. The rational coordinate $q=x^2=a/b$ and reciprocal $t=1/q=b/a$ allow exact impact computation. The accumulated full lattice is

$$S_T=\{a/b:1\le a\le b,\ ab\le T,\ \gcd(a,b)=1\}.$$

The odd variant $S_T^{(o)}$ additionally requires both factors odd. Neighbors and arc lengths may differ. In both cases the curve is fixed; only points are added. Trivial impact $1/N$ in q extends the full lattice domain; in the odd variant this occurs at every new odd N.

Real arc length between $q_1<q_2$ is

$$L(q_1,q_2)=\int_{\sqrt{q_1}}^{\sqrt{q_2}}\sqrt{1+x^{-4}}\,dx.$$

Do not identify $L$ with $\Delta x$, $\Delta q$ or $\Delta t$: those are other metrics useful for exact structures.

## 2. First appearance and number of breaks

**Proposition 1.** If $a/b$ is reduced, its direction first appears at $N=ab$; all reappearances occur at $N=abk^2$, $k\ge1$.

**Proof.** By coprimality any integer representation of the ratio is $(ka)/(kb)$, with product $abk^2$. Only odd k are allowed in the odd variant. $\square$

**Proposition 2.** For $N>1$, the number of new interior impacts in the full lattice is

$$R(N)=2^{\omega(N)-1}-1,$$

where $\omega(N)$ counts distinct prime factors. The same holds for odd N in the odd variant.

**Proof.** A coprime factorization allocates each entire prime power to one factor. There are $2^{\omega(N)}$ ordered choices. Identifying swapped pairs and removing $(1,N)$ gives the formula: the geometric interpretation of the classical count of unitary divisors [1]. $\square$

Thus $R(N)=0$ characterizes powers of a single prime, including primes, not primes alone. If repeated impacts are also recorded, a composite always has a nontrivial pair, even if it creates no new direction.

## 3. Pair inheritance

If $N=2^eM$ with M odd, each new direction distributes the prime factors of M between two coprime factors and allocates $2^e$ entirely to one. In q, multiply or divide the ratio by $2^e$ (invert if above 1). For $360\to720$, $5/144$, $9/80$, $16/45$ arise from $5/72$, $9/40$, $8/45$, respectively. The trivial pair is inherited too. The rule does not factor the odd core M by itself.

## 4. Local insertion rule

Let reduced endpoints $a/b<c/d$ satisfy $bc-ad=1$. Any reduced strictly interior fraction has representation

$$(u,v)=\alpha(a,b)+\beta(c,d),\qquad \alpha,\beta\in\mathbb N.$$

Invert the matrix with columns $(a,b),(c,d)$, determinant −1: coefficients are integral and positive by interiority. Product $uv$ strictly increases with both coefficients. The minimum occurs at $(1,1)$, so the mediant $(a+c)/(b+d)$ is the next impact. It is reduced because a common divisor divides the determinant.

Starting with auxiliary $0/1$ and $1/1$, product-ordered insertion preserves determinant-one adjacency in the full lattice: inserting the mediant splits the interval into two determinant-one pairs. Zero is not a real impact. This relates product order to classical Stern–Brocot construction [2].

In the odd variant, for odd endpoints with $bc-ad=2$, matrix inversion gives integer coefficients for each interior odd pair, as their numerators are even. Odd parity requires $\alpha+\beta$ odd. The first possible combinations are $(2,1)$ and $(1,2)$; both are coprime since any common odd divisor divides 2. Select the smaller product. Not all odd intervals are asserted to have determinant 2.

## 5. Example: first appearance of $\sqrt{103/7}$

In the odd lattice just before $N=721$, the corresponding arc has q endpoints $1/15$ and $5/73$, determinant 2. The two candidates are

$$\frac{2+5}{30+73}=\frac7{103},\quad N=721;\qquad \frac{1+10}{15+146}=\frac{11}{161},\quad N=1771.$$

Hence the first break occurs at 721. The new point is

$$x=\sqrt{7/103},\qquad y=\sqrt{103/7}=3.835920452\ldots.$$

The sequence $1/13,3/43,5/73,7/103,\ldots$ belongs to family $a/(15a-2)$ for odd $a$, with appearance time $15a^2-2a$. It predicts the family once 15 is selected, but does not derive that coefficient from prime 7 alone.

In the full lattice the endpoints of the same point before 721 are $4/59$ and $3/44$; their mediant is $7/103$. The local rule is consistent in both variants, though genealogies differ.

## 6. Direct localization of endpoints

Given target $q_0$ and horizon T, for every numerator $a\le\lfloor\sqrt T\rfloor$ search integer denominators near $a/q_0$ under $a\le b\le\lfloor T/a\rfloor$. Round to odd values in the odd variant. Nonreduced pairs can be reduced afterward, since product decreases. Best strictly lower and upper fractions define the endpoints, without reconstructing history.

With known upper bound $q_R$, stop when $a^2/T>q_R$. In the region $P^2/T$ this can reduce work to $O(P)$ candidates if $q_R=O(P^2/T)$. The bound is conditional: it does not determine T from P or give an efficient primality test.

## 7. Discussion

Impact dynamics geometrically represents arithmetic of coprime pairs. Potential lies in local rules, choice of metrics and avoiding intermediate states. Product order needs comparison with literature on multiplicative heights of rationals. No scientific priority or complexity improvement is claimed.

## References

[1] Encyclopedia of Mathematics, "Unitary divisor". <https://encyclopediaofmath.org/wiki/Unitary_divisor>.

[2] "Fractions in the Farey Sequences and the Stern-Brocot Tree", University of Surrey website. <https://r-knott.surrey.ac.uk/Fractions/fareySB.html>.

## Appendix A — Clock 2, arcs and extensions

### 2. Clock 2: endpoints without history

For $N=4k+2$, $k\ge1$, the coprime impact of $(2,2k+1)$ is

$$q_M=\frac2{2k+1}.$$

**Proposition.** Immediately before N in the full lattice its neighbors are $q_L=1/(k+1)$ and $q_R=1/k$.

**Proof.** Both points exist with determinant 1. Their mediant $2/(2k+1)$ has numerator-denominator product $4k+2$. By local insertion no earlier interior impact exists. $\square$

The subdivisions are exactly

$$\Delta q_L=\frac1{(k+1)(2k+1)},\qquad \Delta q_R=\frac1{k(2k+1)}.$$

The right/left ratio is $(k+1)/k=(N+2)/(N-2)$. In reciprocal coordinate t, the impact is the exact midpoint of k and k+1. No exact equality of arc lengths is assumed.

### 3. Maximum-arc conjecture

**Conjecture.** For $N=4k+2$, $k\ge1$, the interval split by clock 2 is the longest arc of $S_{N-1}$ measured on $y=1/x$.

All 249 cases from 6 to 998 were verified numerically by quadrature of $\sqrt{1+y^{-4}}$ between y endpoints. No counterexamples at absolute tolerance $10^{-10}$ were found. This is experimental evidence, not proof.

| N | Split-arc length | Observed rank |
|---:|---:|---:|
| 6 | 0.509540387 | maximum |
| 10 | 0.343591315 | maximum |
| 14 | 0.278958692 | maximum |
| 18 | 0.241920469 | maximum |
| 22 | 0.216959022 | maximum |
| 26 | 0.198588739 | maximum |
| 30 | 0.184301992 | maximum |

For every odd $P>3$, one neighbor $P\pm1$ has form $4k+2$. The corresponding break is $x=2/\sqrt{P\pm1}$. Normalizing $t=1/x^2$ by $P/4$ gives $4t/P=1\pm1/P$. This symmetry holds for all odds, not just primes.

### 4. Extension parabola

The exterior extension from $N-1$ to N in the full lattice has q size $1/(N-1)-1/N$. Multiplying by $n^2$ gives

$$f_N(n)=\frac{n^2}{N(N-1)}.$$

For N=7, $n^2/42$ reproduces the experimental sequence $1/42,4/42,9/42,16/42,\ldots$. It also arises from dividing line $n/N$ by hyperbola $(N-1)/n$, not by $n(N-1)/N$, which gives a constant quotient.

If $n=k(N-1)$,

$$f_N(k(N-1))=k^2-\frac{k^2}{N}.$$

Fractional parts are governed by negative quadratic residues modulo N. For N=7 and $k=0,1,\ldots,7$, remainder numerators are $0,6,3,5,5,3,6,0$. Symmetry $k\leftrightarrow N-k$ holds for all N; residue count and multiplicity depend on factorization.

Editorial note: for N=30, the length rounded to nine decimals is 0.184301991. The global maximum claim remains a conjecture despite the reproduced 249-case numerical check.

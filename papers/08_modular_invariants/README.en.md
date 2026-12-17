# Paper VIII — Modular signature of subdivisions and classification of prime powers

[Español](README.md) · [English](README.en.md) · [Interactive laboratory](https://razolayer.github.io/prime-geometric/papers/08_modular_invariants/index.en.html)

**Ariel Lugones (Razolayer) · PRIME Geometric**  
*Consolidation 0.3 · December 13, 2026 · Preliminary manuscript, not peer reviewed.*

## Abstract

Measure differences between consecutive rational impacts using the minimum separation as unit. Exact reduction of relative lengths to reduced fractions leads to an invariant defined by the greatest common divisor of their numerators. It distinguishes primes, prime powers, and integers with at least two distinct prime factors. Retaining only zero-remainder subdivisions loses essential information. Reproducible verification accompanies the proof; the characterization is not yet a competitive primality algorithm.

**Keywords:** primality, GCD, rational subdivision, prime valuation, modular signature.

## Prologue — Can arithmetic be read from subdivisions?

*Explanatory prologue, December 17, 2026, reconstructing the retained mathematical thread.*

[Paper VII](../07_hyperbolic_impacts/README.en.md) accumulated rational directions on one hyperbola. Counting only new impacts is ambiguous: a prime and a power of one prime can both introduce no new interior direction. The next branch examines every interval size in the full grid, not just point insertion.

In coordinate $q=a/b$, the first endpoints through N are $1/N$ and $1/(N-1)$, separated by

$$\delta_N=\frac1{N-1}-\frac1N=\frac1{N(N-1)}.$$

The distance between two other reduced fractions is their integer determinant magnitude divided by the denominator product. Distinct denominators are at most N and N−1; equal ones give distance at least 1/N. Hence $\delta_N$ is the minimum in q. Adopt it as a unit to compare pieces at different scales. Each consecutive separation yields

$$R_i=\frac{q_{i+1}-q_i}{\delta_N}=\frac{A_i}{B_i}.$$

For N=7, the sequence is $1,7/5,21/10,7/2,7,7,14$. The minimum is 1 by construction; remaining numerators are all multiples of 7. Retain all numerators, not just integer lengths, and take their GCD together with N. Exclude the first piece because its numerator 1 would erase information.

This motivates $D(N)$. Its classification is not assumed; prime powers and composites with multiple prime factors require the following valuation proof. Its later identity with LCM explains the retained arithmetic information and the open problem of computing it more efficiently.

## 1. Minimum unit

Use the full lattice. Order $S_N$ as

$$q_0<q_1<\cdots<q_m=1.$$

For $N\ge3$, the first two points are $q_0=1/N$ and $q_1=1/(N-1)$. Every other point with numerator $a\ge2$ satisfies $q=a^2/(ab)\ge4/N>1/(N-1)$. Reduced denominators are at most N.

**Lemma.** The minimum q separation is

$$\delta_N=\frac1{N(N-1)}.$$

**Proof.** For distinct reduced fractions $a/b,c/d$ with different denominators, distance $|ad-bc|/(bd)\ge1/[N(N-1)]$. With equal denominators it is at least $1/N$. The first two attain the bound. $\square$

The claim refers to $q=x^2$, not necessarily minimum $\Delta x$ or actual arc length. It does not transfer unchanged to the odd lattice.

## 2. Modular signature and invariant

Define relative interval length

$$R_i=N(N-1)(q_{i+1}-q_i)=\frac{A_i}{B_i},\qquad \gcd(A_i,B_i)=1.$$

The first value is $R_0=1$. If only integer $R_i$ are retained, GCD of remaining lengths may describe N but is insufficient. For $N=249=3\cdot83$, the only integer nonminimum value is 498. For 19 and 47 there are none.

The extended signature retains all numerators, including nonzero-remainder pieces:

$$D(N)=\gcd(N,A_1,A_2,\ldots,A_{m-1}).$$

Exclude the first interval: including $A_0=1$ destroys the invariant.

## 3. Classification theorem

**Theorem.** For every integer $N\ge3$,

$$D(N)=\begin{cases}p,&N=p^e\text{ with prime }p,\ e\ge1,\\1,&N\text{ has at least two distinct prime factors}.\end{cases}$$

In particular, $D(N)=N$ iff N is prime; if $1<D(N)<N$, N is a prime power with exponent greater than 1.

**Proof.** Let $p\mid N$ and $e=v_p(N)$ be its exponent. For a nonzero rational r, $v_p(r)$ is the exponent in its numerator minus the exponent in its denominator in reduced form. Its numerator is divisible by p precisely if $v_p(r)\ge1$. Valuations satisfy $v_p(u+v)\ge\min(v_p(u),v_p(v))$ (put fractions over a common denominator). For $q_j$ with $j\ge1$, telescoping gives

$$N(N-1)(1-q_j)=\sum_{i=j}^{m-1}R_i.$$

Therefore if all $A_i$ with $i\ge1$ are divisible by $p^s$, all scaled differences on the left have valuation at least s; conversely subtracting consecutive differences yields that property for $R_i$.

**Case 1: N has other prime factors besides p.** Then $p^e<N$, and $1/p^e$ belongs to $S_N$ distinct from $q_0$. We have

$$N(N-1)(1-1/p^e)=\frac{N}{p^e}(N-1)(p^e-1).$$

No factor on the right is divisible by p, so valuation is zero. Not all $A_i$ can be divisible by p. Applying this to every prime divisor of N yields $D(N)=1$.

**Case 2: $N=p^e$.** Every denominator except that of $q_0=1/N$ is below $p^e$; a denominator N would require numerator 1 by the product bound. Consequently p-valuation of these denominators is at most e−1. Multiplication by $N(N-1)$ gives all differences valuation at least 1, so $p\mid D(N)$.

If e=1, $D(N)\mid N$ gives $D(N)=p$. If $e\ge2$, the point $1/p^{e-1}$ has scaled difference from 1

$$p(N-1)(p^{e-1}-1),$$

of valuation exactly 1. By telescoping, not all numerators can be divisible by $p^2$. Thus $D(N)=p$. $\square$

## 4. Reproducible verification

Accumulated fractions for $3\le N\le500$ were enumerated exactly and $D(N)$ compared with independent elementary factorization. All 498 cases agreed. The test uses no floating point.

| N | Intervals | Extended GCD | Classification |
|---:|---:|---:|:---|
| 7 | 7 | 7 | prime |
| 9 | 9 | 3 | power |
| 11 | 12 | 11 | prime |
| 19 | 24 | 19 | prime |
| 25 | 34 | 5 | power |
| 27 | 37 | 3 | power |
| 47 | 74 | 47 | prime |
| 49 | 77 | 7 | power |
| 51 | 81 | 1 | multiple primes |
| 81 | 140 | 3 | power |
| 121 | 225 | 11 | power |
| 249 | 516 | 1 | multiple primes |

For N=7 the relative sizes are exactly $1,7/5,21/10,7/2,7,7,14$; the numerators other than the first have GCD 7. At 49 the integer nonminimum sizes are $98,112,84,56,336$, GCD 14; the extended signature recovers 7.

## 5. Reducing necessary information

The proof shows that not all points are required. Consider unit fractions $1/j$ for $1\le j<N$ and reduced numerators of $N(N-1)(1-1/j)$. They contain witnesses $1/p^e$ and $1/p^{e-1}$ used in the proof and yield the same invariant. This still requires a linear number of selected terms if traversed fully, excluding integer arithmetic costs.

An open PRIME question is whether a smaller witness set can be found without factoring N or performing an equivalent of trial division. Mathematical equivalence does not imply algorithmic improvement.

## 6. Discussion and scope

The theorem establishes the observed classification property of subdivisions. This is a divisibility and valuation reformulation; originality as a geometric invariant requires specific literature review. Reproducible tests support the implementation, whereas the proof establishes the general result. No new fast primality test is claimed.

## Appendix A — LCM identity (deduction in this consolidation)

Let $L_N=\operatorname{lcm}(1,2,\ldots,N-1)$. From the theorem and witness valuations,

$$D(N)=\frac{N}{\gcd(N,L_N)}.$$

For a prime p dividing N with exponent e, every denominator other than the first is below N. The largest available p exponent, capped at e, is $\min(e,\lfloor\log_p(N-1)\rfloor)$. The witnesses $q=1/p^j$ achieve that cancellation since $p^j-1$ and N−1 are coprime to p. One exponent is missing for a pure prime power; all are available if other factors exist. The identity holds for $N\ge3$.

The simplification recovers classical divisibility information without providing acceleration. To compute the GCD, accumulate the LCM of $\gcd(N,j)$ without materializing $L_N$, but traversing all j remains linear in N. Literature review is needed before asserting novelty.

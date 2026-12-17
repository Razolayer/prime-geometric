# Paper VI — Primoids, transformable grids and discrete areas

[Español](README.md) · [English](README.en.md) · [Interactive laboratory](https://razolayer.github.io/prime-geometric/papers/06_primoids/index.en.html)

**Ariel Lugones (Razolayer) · PRIME Geometric**  
Working manuscript, consolidation 0.3 · December 13, 2026 · Not peer reviewed.

Historical sections follow the [master document v0.2](../../archive/2026/PRIME_Investigacion_v0.2.md); editorial additions are marked. Exact equivalences imply neither priority nor complexity improvements.

## Prologue — What changes if we move the grid rather than the curve?

*Explanatory prologue, December 17, 2026; reconstruction of the mathematical thread rather than a chronological transcript.*

From [Paper I](../01_integer_collisions/README.en.md) through [V](../05_phase_synchronization/README.en.md), collisions were observed on an implicit integer (or odd) lattice. The new question was whether primality could be considered relative to grid size. Hence the working term "primoid", retained in accordance with the author's clarification of December 13, 2026.

Fix area $P$ and a lattice of physical step $G$. An aligned rectangle has sides $iG,jG$, and its area is

$$P=(iG)(jG)=G^2ij.$$

The relevant dimensionless quantity is $P/G^2$, not simply $P/G$. Area 28 at step 2 contains seven cells of area 4; at step 1 it contains 28 cells. Factorization possibilities in grid indices differ. This motivates scale-relative primality, but scale must be fixed independently.

We can also keep the same hyperbola: dividing both coordinates of $xy=P$ by $\sqrt P$ makes the product 1 and changes the normalized grid to $G=1/\sqrt P$. The ordinary residue of [Paper III](../03_modular_clocks/README.en.md) is now an incomplete cell. Counting all complete cells below the curve instead of just vertices gives column height $\lfloor P/j\rfloor$ and total $C(P)$. The difference $C(P)-C(P-1)$ counts precisely the new cells of product $P$.

The count and its connection to divisors are exact; other historical notions of breaks and deltas need metric-specific definitions. Keeping the curve fixed also allows impacts of different integers to accumulate, the central operation of [Paper VII](../07_hyperbolic_impacts/README.en.md).

## 7. Primoids, grids and deltas

### 7.1. Primoid concept

A **primoid** is proposed as a notion of grid-relative primality, not necessarily identical to ordinary primality. Its formal definition is still under development. Fix step $G>0$ and ask whether $xy=P$ intersects $(G\mathbb Z)^2$:

$$(iG)(jG)=P\iff ij=P/G^2.$$

If $P/G^2$ is integral, grid-index factorization is that integer's factorization. $G=1$ recovers the usual lattice; other scales change the condition. In the one-dimensional variant, $P/G\in\mathbb N$ expresses grid alignment, not primality alone. Define trivial factors separately at each scale.

**Author's clarification (December 13, 2026).** A primoid denotes primality proportional to a given grid size. The central notion is scale-dependent primality rather than a new absolute number class. As a candidate formalization for square grid step $h>0$ and area $A>0$, define dimensionless index $n=A/h^2$. When $n$ is an integer greater than 1, lack of nontrivial pairs of grid indices is equivalent to primality of $n$. For $A=28$, $h=2$ gives $n=7$, while $h=1$ gives $n=28$. With resolution $g$ subdivisions per unit, $h=1/g$ and $n=Ag^2$. For a length, use $n=L/h$. This is a proposed formalization, not the author's final definition: it remains to clarify whether "proportional" means only scale dependence or a quantitative degree of primality, and what happens for nonintegral $n$. Scale must be independent, since choosing it retrospectively could impose any desired index.

### 7.2. Remainders, deltas and breaks

For integer divisor candidate $b$,

$$\frac P b=\left\lfloor\frac P b\right\rfloor+\frac{P\bmod b}{b}.$$

The fractional part $r_b=(P\bmod b)/b$ measures vertical distance to the lower grid line in cell units. Exact alignment occurs at $r_b=0$. Scanning $P$ with fixed $b$ makes $r_b$ periodic with period $b$; varying $b$ does not generally give that same global period.

Histograms of $\Delta x$, differences of original curve positions, rotations, cumulative integrals and position normalization to $[0,1]$ were explored. For example, with $x_j=P/j$,

$$x_j-x_{j+1}=\frac{P}{j(j+1)},$$

but these differences are not rounding deltas on a grid. The hypothesis of no breaks for primes requires precise definitions of the break and its domain. No unique definition of deltas across all historical plots was recovered.

## 8. Fixed hyperbola and discrete areas

### 8.1. Universal normalization

With $u=x/\sqrt P$, $v=y/\sqrt P$, $xy=P$ becomes

$$uv=1,\qquad v=1/u,\qquad G=1/\sqrt P.$$

The discrete information of $P$ resides in grid step; the curve is universal. Cell area is $1/P$.

Counting complete cells using integer columns and lower curve height,

$$C(P)=\sum_{j=1}^{P}\left\lfloor\frac Pj\right\rfloor
=2\sum_{j=1}^{\lfloor\sqrt P\rfloor}\left\lfloor\frac Pj\right\rfloor-\lfloor\sqrt P\rfloor^2.$$

Each cell corresponds to $(i,j)$ with $ij\le P$. Therefore

$$\boxed{C(P)-C(P-1)=\tau(P)},$$

where $\tau$ counts positive divisors. For $P>1$, primality is equivalent to a difference of 2. This is the classical divisor sum via Dirichlet's hyperbola method. The symmetric expression uses $O(\sqrt P)$ terms; no faster method was obtained here.

### 8.2. Continuous area and rounding error

Including the first rectangular column, continuous area in original coordinates is

$$A(P)=P+\int_1^P\frac P x\,dx=P(1+\ln P).$$

In normalized coordinates it is $1+\ln P$; stepped area is $C(P)/P$. This distinguishes discretization error from continuous integration. Between $G$ and $2G$, the integral of $1/u$ is $\ln2$, and the right staircase column in normalized original scale has area $\lfloor P/2\rfloor/P$. With constant height $1/(2G)$ and width $G$, ideal continuous loss is $\ln2-1/2\approx0.193147$. Doubling by symmetry gives $2\ln2-1\approx0.386294$, the value observed in experiments.

Without rounding or modular constraints, continuous areas vary smoothly with $P$ and do not directly distinguish primality. For instance, area under $P/x$ from $P/2$ to $P$ is $P\ln2$ for every $P>0$.

## Recovered annex: overlaid grids, histograms and optics

See the [visualization branches note](../../notes/visualization_branches.md), documenting the single-grid interval model (315 versus 317) and optical projection of the band $17^2\le P<19^2$. These differ from the accumulated history of Paper VII.

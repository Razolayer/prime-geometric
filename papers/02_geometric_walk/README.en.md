# Paper II — Discrete walk and rational-slope bands

[Español](README.md) · [English](README.en.md)

**Ariel Lugones (Razolayer) · PRIME Geometric**  
Working manuscript, consolidation 0.3 · December 13, 2026 · Not peer reviewed.

The historical sections follow the [master document v0.2](../../archive/2026/PRIME_Investigacion_v0.2.md); editorial additions are marked. Exact equivalences imply neither priority nor complexity improvements.

## Prologue — From the factor plane to a walk

[Paper I](../01_integer_collisions/README.en.md) expresses a factor rectangle by the line $x=n(n+y)$ and the parabola $x=B^2-y^2/4$, where $B=(n+c)/2$, $y=c-n$. Their intersections with integer B and odd n are lattice vertices. Instead of inspecting all these vertices, start near the diagonal and use the sign of the error $x-P$ to choose the next line or parabola. This produces a discrete traversal whose completeness can be proved. Grouping steps and then calculating the upper intersection directly explains which geometric information must be retained; the normalized error at a nearby vertex motivates the modular clocks.

## 3. Prime Geometric Walk

### 3.1. State and moves

The historical algorithm traverses products of odd factors using the state

$$n=2a+1,\qquad y=2(B-n),\qquad x=n(2B-n)=n(n+y),\qquad d_w=x-P.$$

Initialize $B=\lceil\sqrt P\rceil$ and take $n$ as the largest odd integer not exceeding $B$. The original moves are:

| Condition | Update | Product change |
|---|---|---|
| $d_w<0$ | $B\leftarrow B+1$, $y\leftarrow y+2$ | $x\leftarrow x+2n$ |
| $d_w>0$ | $n\leftarrow n-2$, $y\leftarrow y+4$ | $x\leftarrow x-2y_{\rm old}-4$ |
| $d_w=0$, $n>1$ | Collision | Composite |
| $n=1$ without previous collision | End | Prime |

The second move preserves $B$ and is equivalent to $(n,c)\mapsto(n-2,c+2)$; the first to $(n,c)\mapsto(n,c+2)$. With suitable variables there is no need for general multiplications at every step. Inverse transitions are $(n,c)\mapsto(n,c-2)$ and $(n,c)\mapsto(n+2,c-2)$, but arbitrarily reversing the control rule does not necessarily preserve completeness.

Example for $P=31$:

| $n$ | $B$ | $y$ | $x$ | $d_w$ |
|---:|---:|---:|---:|---:|
| 5 | 6 | 2 | 35 | 4 |
| 3 | 6 | 6 | 27 | -4 |
| 3 | 7 | 8 | 33 | 2 |
| 1 | 7 | 12 | 13 | -18 |

### 3.2. Completeness

For every candidate $n$, the required value is

$$B^*(n)=\frac{n+P/n}{2}.$$

When $n\le\sqrt P$, $B^*(n)$ increases as $n$ decreases, because $(B^*)'(n)=(1-P/n^2)/2\le0$. The walk reaches $\lceil B^*(n)\rceil$ without jumping over a possible integer $B^*(n)$. If $n\mid P$, $P/n$ is odd and $B^*(n)$ is an integer: equality is detected. Otherwise the algorithm changes to $n-2$. If the initial candidate exceeds $\sqrt P$, its square exceeds $P$ and it is reduced immediately. Induction covers every possible odd divisor down to 3. This proof applies to the original uncapped walk without heuristic modifications.

### 3.3. Cost and grouped steps

The unit-step walk reaches approximately $P/6$ increments for large primes, with a worst case of $\Theta(P)$ steps. Grouping increments when $x<P$ using

$$j=\left\lceil\frac{P-x}{2n}\right\rceil,\qquad B\leftarrow B+j,\quad x\leftarrow x+2nj$$

preserves the terminal state of each row and reduces the cost to $O(\sqrt P)$ rows, introducing integer division. Reaching a step cap means "inconclusive", never "prime".

### 3.3.1. Direct evaluation of upper intersections (December 17, 2026)

For a fixed odd family $n>1$, the geometric product is $x=2nB-n^2$. Thus the first integer $B$ reaching or exceeding $P$ is

$$B_n=\left\lceil\frac{n^2+P}{2n}\right\rceil,\qquad x_n=n(2B_n-n),\qquad 0\leq x_n-P<2n.$$

If $x_n=P$, the intersection is a nontrivial collision. If $x_n>P$, every previous intersection on that line has $x<P$, so no collision is skipped. For candidates $n\leq\sqrt P$, the required $B$ does not decrease as $n$ decreases. Preserve the historical initial state; the boundary $n=1$ is not evaluated as a factor. Directly calculated upper points coincide with terminal row states of the grouped walk.

For $P=907$, the original walk performs 137 moves, the grouped walk 26, and direct evaluation examines 15 nontrivial odd families ($n=31$ down to $n=3$, including the initial family above $\sqrt{907}$). The boundary $n=1$ is an additional state. One integer division per family replaces all unit increments of $B$. Family count remains $O(\sqrt P)$, not a sub-square-root reduction or demonstrated improvement over trial division.

The [interactive laboratory](https://razolayer.github.io/prime-geometric/papers/02_geometric_walk/index.en.html) compares the three representations. Segments connecting direct points visualize examined states, not the historical trajectory. Reproducible tests in [verify_walk_lab.cjs](../../tests/verify_walk_lab.cjs) compare the models for 5000 odd integers from 3 to 10001.

### 3.3.2. From vertices to normalized residues (December 17, 2026)

The normalized residue arises from the geometry of the line, before introducing clocks or trigonometry. Rename the odd family $b=n$. In

$$x=b^2+by,\qquad y_*(P,b)=\frac{P}{b}-b$$

the continuous intersection with $x=P$ has ordinate $y_*$. On the positive-factor branch, intersections of the line with integer parabolas have even ordinates $y=2(B-b)$ and abscissas $x=b(2B-b)$: odd multiples of $b$, horizontally spaced by $2b$.

First, if $P=bq+r$, $0\le r<b$, then

$$y_*=q-b+\frac rb,\qquad \boxed{y_b=\{y_*\}=\frac{P\bmod b}{b}}.$$

This is the normalized residue relative to the **integer** ordinate lattice: the fractional part above the lower integer. PrimeWalk, however, uses **even** ordinates. To measure from the closest allowed vertex, write $P=2bk+s$, where $s=P\bmod2b$ is odd. The nearest vertex is

$$x_0=b(2k+1),\qquad y_0=2k+1-b,\qquad R_b=P-x_0=s-b.$$

Since $P,b$ are odd, $R_b$ is even and $|R_b|<b$; the vertex is unique (there is never a tie at distance $b$). Hence

$$\boxed{\frac{R_b}{b}=y_*-y_0},\qquad d_w=x_0-P=-R_b.$$

Normalization therefore converts the horizontal Walk error exactly into signed vertical distance to the vertex. $R_b/b$ lies between −1 and 1 and vanishes exactly at a collision. In terms of $q=\lfloor P/b\rfloor$, the signed residue is $y_b$ if $q$ is odd and $y_b-1$ if $q$ is even.

| P | b | Nearest vertex $x_0$ | $P-x_0$ | $y_*$ | $y_0$ | $R_b/b$ |
|---:|---:|---:|---:|---:|---:|---:|
| 907 | 23 | 897 | +10 | $16+10/23$ | 16 | $10/23$ |
| 907 | 15 | 915 | −8 | $45+7/15$ | 46 | $−8/15$ |

The geometrically nearest vertex need not have been visited by the historical walk; it belongs to the same intersection family. This leads directly to the clock in [Paper III](../03_modular_clocks/README.en.md) and two-phase synchronization in [Paper V](../05_phase_synchronization/README.en.md). It does not itself reduce candidate count.

### 3.4. Local differences and bit filters

In $P=B^2-h^2$, let $e\in\{0,1\}$ be the permitted residue of $h^2$ modulo 4. If $B^2-P\equiv e\pmod4$, with $h=2j+e$:

$$H=\frac{B^2-P-e}{4},\qquad H=j(j+e).$$

For a sequence $B=B_0+2s$ of fixed parity,

$$H_s=H_0+s(B_0+s).$$

This permits additive updates and square filters using low bits. A conversation recorded an error-free trial of 5000 odd numbers up to 10001, with 66.22% rejected using 8 low bits; the exact program has not been recovered, so it is not an independent measurement of this version.

### 4.3. Reconstruction and rational-slope bands

Given two signed residues, write

$$P=a(2k_a+1)+R_a=b(2k_b+1)+R_b$$

and, for $a\ne b$, derive

$$P=\frac{2abm+bR_a-aR_b}{b-a},\qquad m=k_a-k_b.$$

Solutions form families indexed by $m$ and restricted by congruences. The index must be determined and the original residues checked. Historical document 004, "Rational-slope bands", is mentioned in research records; its full text is unavailable. The formula is the part supported by paper v0.1.

## Rational-band branch (incomplete record)

Document 004 concerns search with rational-slope bands and convergents. Conversations record $H(t)=at+bP/t$ and discuss a bound of order $P^{1/3}\log^2 P$, but the full algorithm and proof of coverage and complexity were not recovered. Neither that bound nor unreproducible numerical results are validated here. The original walk code remains in [src](../../src/) and the historical draft in [paper/draft.md](../../paper/draft.md).

The unit-step walk has worst-case cost linear in P; exact grouping reduces the number of rows to $O(\sqrt P)$. Exhausting a step limit does not establish primality.

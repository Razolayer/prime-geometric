# Paper I — Integer collisions and geometric factorization

[Español](README.md) · [English](README.en.md)

**Ariel Lugones (Razolayer) · PRIME Geometric**  
Working manuscript, consolidation 0.3 · December 13, 2026 · Not peer reviewed.

The historical sections follow the [master document v0.2](../../archive/2026/PRIME_Investigacion_v0.2.md); editorial additions are marked. Exact equivalences do not imply priority or complexity improvements.

## Prologue — How did the problem begin?

*Explanatory prologue, December 17, 2026. Reconstructs the mathematical thread from the retained material, rather than transcribing a chronology.*

The [origin record of April 1, 2023](../../archive/2023/origen.md) locates the documented beginning in two families of equations, one linear and one quadratic. A complete transcript is unavailable. To reconstruct the geometric connection, we begin by representing an integer as the area of a rectangle with integer sides.

Take one side $b$ and write the other as $c=b+y$. If the area is $x$, then

$$x=bc=b(b+y)\quad\Longrightarrow\quad y=\frac{x}{b}-b.$$

Fixing $b$ gives a line. Fixing the sum of the sides $A=b+c$, on the other hand, gives the family $y^2=A^2-4x$ from $(b+c)^2-(c-b)^2=4bc$. The two original families thus arise naturally: one is linear and the other quadratic. Neither is imposed to fit the other; both describe the same rectangle in different coordinates.

The question becomes whether, on fixing a vertical line $x=P$, any intersection corresponds to two nontrivial integer sides. In the odd case, the difference of odd sides is even. Thus lattice vertices matter, not arbitrary real intersections. For $P=91$, sides 7 and 13 give difference 6 and sum 20, hence $91=10^2-3^2$.

The identification with Fermat's difference of squares is classical. The research-specific step is to use the families to traverse the lattice geometrically. This motivates the [PrimeWalk of Paper II](../02_geometric_walk/README.en.md), replacing inspection of the entire plane by a discrete walk.

## 2. Integer collision and factor geometry

### 2.1. Original families

Let $b,c$ be two factors of an integer $x$. Their sum and difference are $A=b+c$ and $y=c-b$. Then

$$x=bc,\qquad y^2=A^2-4x,\qquad y=\frac{x}{b}-b.$$

For $x=P$, the intersection satisfies

$$\left(\frac{P}{b}-b\right)^2=A^2-4P,\qquad A=b+\frac{P}{b}.$$

If $b$ is a positive odd integer and $P$ is odd, $y\in2\mathbb Z$ if and only if $b\mid P$. A real collision is insufficient: the integer lattice is essential.

With $B=(b+c)/2$ and $h=(c-b)/2$, we recover Fermat's representation:

$$P=B^2-h^2,\qquad b=B-h,\quad c=B+h.$$

For $P=91$, for example, $b=7,c=13$, $B=10,h=3$, and $100-9=91$.

### 2.2. Initial variable compression

The Integer Collision Method branch used

$$r=\sqrt{A^2-4P}-A,\qquad A=-\frac r2-\frac{2P}{r}.$$

If $A\ge2\sqrt P$ and $b$ is the smaller factor, $r=-2b$. Compression reparameterizes divisor candidates without proving they can be skipped. The useful range is $3\le b\le\sqrt P$ for odd integers.

### 2.3. Lattice interpretation

In the factor plane, the hyperbola $bc=P$ contains infinitely many real points. Positive integer points are exactly the divisor pairs. An odd integer is therefore composite if and only if an odd-lattice vertex lies on the curve with both factors greater than 1.

## Provenance

The earliest recovered conversations of April 1, 2023, posed the equations $y=x/b-b$ and $y^2=A^2-4x$. The [Integer Collision Method repository](https://github.com/Razolayer/razolayer-integer-collision-method) preserves the May 2026 compression and visual displacement constant C. The original variable ranges must be distinguished from the corrected ranges in this derivation. Fermat's identity is classical; its discovery is not attributed to the project.

# Paper I — Colisiones enteras y factorización geométrica

[Español](README.md) · [English](README.en.md)

**Ariel Lugones (Razolayer) · PRIME Geometric**  
Manuscrito de trabajo, consolidación 0.3 · 13 de diciembre de 2026 · No revisado por pares.

Las secciones históricas reproducen el [documento maestro v0.2](../../archive/2026/PRIME_Investigacion_v0.2.md); los añadidos editoriales están señalados. Las equivalencias exactas no implican prioridad bibliográfica ni mejoras de complejidad.

## Prólogo — ¿Cómo empezó el problema?

*Prólogo explicativo, 17 de diciembre de 2026. Reconstruye el hilo matemático a partir del material conservado; no es una transcripción cronológica.*

El [registro de origen del 1 de abril de 2023](../../archive/2023/origen.md) sitúa el comienzo documentado en dos familias de ecuaciones, una lineal y otra cuadrática. No se conserva una transcripción completa. Para reconstruir su nexo geométrico, partimos del problema de representar un entero como el área de un rectángulo de lados enteros.

Se toma un lado $b$ y se escribe el otro como $c=b+y$. Si el área del rectángulo es $x$, entonces

$$x=bc=b(b+y)\quad\Longrightarrow\quad y=\frac{x}{b}-b.$$

Al fijar $b$, esta relación es una recta. Por otra parte, si se fija la suma de lados $A=b+c$, se obtiene de $(b+c)^2-(c-b)^2=4bc$ la familia $y^2=A^2-4x$. Así aparecen las dos familias originales: una lineal y otra cuadrática. Una no se introdujo para ajustar a la otra; ambas describen el mismo rectángulo por coordenadas distintas.

La pregunta pasa a ser: cuando se fija una vertical $x=P$, ¿alguna intersección corresponde a dos lados enteros no triviales? En el caso impar, la diferencia de dos lados impares es par. Por eso importan los vértices de la retícula, no cualquier intersección real. Para $P=91$, los lados 7 y 13 producen diferencia 6 y suma 20, de donde $91=10^2-3^2$.

Esta identificación con la diferencia de cuadrados de Fermat es clásica. El paso propio de la investigación es usar las familias para recorrer la retícula geométricamente. Ese es el origen del [PrimeWalk del Paper II](../02_geometric_walk/README.md), donde se sustituye la inspección de todo el plano por una caminata discreta.

## 2. Colisión entera y geometría de factores

### 2.1. Familias originales

Sean dos factores $b,c$ de un entero $x$. La suma y diferencia son $A=b+c$ e $y=c-b$. Entonces

$$x=bc,\qquad y^2=A^2-4x,\qquad y=\frac{x}{b}-b.$$

Para $x=P$, la intersección satisface

$$\left(\frac{P}{b}-b\right)^2=A^2-4P,\qquad A=b+\frac{P}{b}.$$

Si $b$ es un entero positivo impar y $P$ impar, $y\in 2\mathbb Z$ si y solo si $b\mid P$. Una colisión real no basta: es esencial la retícula entera.

Con $B=(b+c)/2$ y $h=(c-b)/2$ se recupera la representación de Fermat:

$$P=B^2-h^2,\qquad b=B-h,\quad c=B+h.$$

Para $P=91$, por ejemplo, $b=7,c=13$, $B=10,h=3$ y $100-9=91$.

### 2.2. Compresión inicial de la variable

La rama del Integer Collision Method empleaba

$$r=\sqrt{A^2-4P}-A,\qquad A=-\frac r2-\frac{2P}{r}.$$

Si $A\ge2\sqrt P$ y $b$ es el factor menor, $r=-2b$. La compresión reparametriza los candidatos de divisor, sin demostrar que se puedan omitir. El rango útil es $3\le b\le\sqrt P$ para impares.

### 2.3. Interpretación de retícula

En el plano de factores, la hipérbola $bc=P$ contiene infinitos puntos reales. Los puntos enteros positivos son exactamente los pares de divisores. Por ello un entero impar es compuesto si y solo si hay un vértice de la retícula impar sobre la curva con ambos factores mayores que 1.

## Registro de procedencia

Las primeras conversaciones recuperadas del 1 de abril de 2023 planteaban las ecuaciones $y=x/b-b$ y $y^2=A^2-4x$. El repositorio [Integer Collision Method](https://github.com/Razolayer/razolayer-integer-collision-method) conserva la compresión de mayo de 2026 y la constante de desplazamiento visual C. Es importante distinguir el rango original de las variables de los rangos corregidos en esta derivación. La identidad de Fermat es clásica; no se atribuye al proyecto su descubrimiento.


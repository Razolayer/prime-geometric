# Paper VIII — Firma modular de las subdivisiones y clasificación de las potencias primas

[Español](README.md) · [English](README.en.md) · [Laboratorio interactivo](https://razolayer.github.io/prime-geometric/papers/08_modular_invariants/index.html)

**Ariel Lugones (Razolayer) · PRIME Geometric**  
*Consolidación 0.3 · 13 de diciembre de 2026 · Manuscrito preliminar, no revisado por pares.*

## Resumen

Se propone medir las diferencias entre impactos racionales consecutivos usando la separación mínima como unidad. La reducción exacta de todas las longitudes relativas a fracciones irreducibles conduce a un invariante definido mediante el máximo común divisor de sus numeradores. Se demuestra que este invariante distingue números primos, potencias de primos y números con al menos dos factores primos distintos. También se prueba que conservar únicamente las subdivisiones con resto cero pierde información esencial. Se incluye una implementación reproducible y se discute por qué la caracterización, aunque exacta, no constituye aún un algoritmo competitivo de primalidad.

**Palabras clave:** primalidad, MCD, subdivisión racional, valuación prima, firma modular.

## Prólogo — ¿Podemos leer la aritmética de un número en sus subdivisiones?

*Prólogo explicativo, 17 de diciembre de 2026. Reconstruye el hilo matemático a partir del material conservado; no es una transcripción cronológica.*

En el [Paper VII](../07_hyperbolic_impacts/README.md) se acumularon las direcciones racionales sobre una misma hipérbola. Contar solamente los impactos nuevos deja una ambigüedad: un primo y una potencia de un solo primo pueden no crear una dirección interior nueva. La siguiente línea de investigación consiste en estudiar los tamaños de todos los intervalos de la grilla completa, no solo si la curva incorpora un punto.

En la coordenada $q=a/b$, los primeros extremos del estado hasta $N$ son $1/N$ y $1/(N-1)$. Su separación es

$$\delta_N=\frac1{N-1}-\frac1N=\frac1{N(N-1)}.$$

La distancia entre cualquier otro par reducido es la magnitud del determinante entero de sus vectores dividida por el producto de sus denominadores. Los denominadores distintos son como máximo $N$ y $N-1$; si son iguales, la distancia es al menos $1/N$. Esto demuestra que $\delta_N$ es mínima en $q$. Se toma como nueva unidad para evitar comparar pedacitos que cambian de escala con $N$. Así, cada separación consecutiva genera una fracción

$$R_i=\frac{q_{i+1}-q_i}{\delta_N}=\frac{A_i}{B_i}.$$

En $N=7$ aparecen, en orden, $1,7/5,21/10,7/2,7,7,14$. El mínimo vale 1 por construcción; las demás fracciones tienen numeradores múltiplos de 7. La observación motiva retener los numeradores de todos los pedacitos, no solo los valores de tamaño entero, y tomar su MCD junto con $N$. El primer pedacito debe excluirse porque su numerador 1 anularía toda la información.

De esta elección nace $D(N)$. No se la presupone como teorema: las potencias primas y los compuestos de varios factores requieren la demostración por valuaciones que sigue. Su conexión posterior con el mínimo común múltiplo explica qué información aritmética se conserva y por qué todavía queda abierto el problema de calcularla más eficientemente.

## 1. La unidad mínima

Utilizamos la grilla completa del Paper VII. Ordenamos $S_N$ como

$$q_0<q_1<\cdots<q_m=1.$$

Para $N\geq3$, los dos primeros puntos son $q_0=1/N$ y $q_1=1/(N-1)$. Cualquier otro punto con numerador $a\geq2$ cumple $q=a^2/(ab)\geq4/N>1/(N-1)$. Los denominadores reducidos son a lo sumo $N$.

**Lema.** La menor separación en $q$ es

$$\delta_N=\frac1{N(N-1)}.$$

**Demostración.** Para fracciones reducidas distintas $a/b,c/d$ con denominadores diferentes, la distancia es $|ad-bc|/(bd)\geq1/[N(N-1)]$. Con denominadores iguales es al menos $1/N$. Los primeros dos puntos alcanzan la cota. $\square$

La afirmación se refiere a $q=x^2$, no necesariamente al menor $\Delta x$ ni al menor arco real. Tampoco se aplica sin cambios a la grilla impar.

## 2. Firma modular y nuevo invariante

Para cada intervalo definimos el tamaño relativo

$$R_i=N(N-1)(q_{i+1}-q_i)=\frac{A_i}{B_i},\qquad \gcd(A_i,B_i)=1.$$

El primer valor es $R_0=1$. Si solamente retenemos los $R_i$ enteros, el MCD de los tamaños restantes puede contener información sobre $N$, pero no es un criterio suficiente. Por ejemplo, en $N=249=3\cdot83$, el único valor entero no mínimo es 498. Para $N=19$ y $47$ no hay ninguno.

La firma ampliada conserva todos los numeradores, inclusive los que provienen de pedacitos con resto distinto de cero:

$$D(N)=\gcd(N,A_1,A_2,\ldots,A_{m-1}).$$

Se excluye el primer intervalo; incluir $A_0=1$ destruiría el invariante.

## 3. Teorema de clasificación

**Teorema.** Para todo entero $N\geq3$,

$$D(N)=\begin{cases}p,&N=p^e\text{ con }p\text{ primo},\ e\geq1,\\1,&N\text{ tiene dos o más factores primos distintos}.\end{cases}$$

En particular, $D(N)=N$ si y solo si $N$ es primo. Si $1<D(N)<N$, entonces $N$ es una potencia prima de exponente mayor que 1.

**Demostración.** Sea $p\mid N$ y $e=v_p(N)$ su exponente. Para una fracción no nula $r$, $v_p(r)$ es el exponente de $p$ en su numerador menos el exponente en su denominador, una vez reducida. Su numerador es divisible por $p$ exactamente cuando $v_p(r)\geq1$. La valuación satisface $v_p(u+v)\geq\min(v_p(u),v_p(v))$; esta desigualdad se obtiene poniendo las fracciones sobre un denominador común. Para todo $q_j$ con $j\geq1$, el telescopado de los intervalos da

$$N(N-1)(1-q_j)=\sum_{i=j}^{m-1}R_i.$$

Por lo tanto, si todos los numeradores $A_i$ con $i\geq1$ son divisibles por $p^s$, todas las diferencias escaladas del lado izquierdo tienen valuación al menos $s$; recíprocamente, al restar dos diferencias consecutivas se obtiene esa propiedad para los $R_i$.

**Caso 1: $N$ tiene otros factores primos además de $p$.** Entonces $p^e<N$, y $1/p^e$ es un punto de $S_N$ distinto de $q_0$. Tenemos

$$N(N-1)(1-1/p^e)=\frac{N}{p^e}(N-1)(p^e-1).$$

Ningún factor del lado derecho es divisible por $p$, de modo que su valuación es 0. No todos los $A_i$ pueden ser divisibles por $p$. Como esto vale para cada primo divisor de $N$, concluimos $D(N)=1$.

**Caso 2: $N=p^e$.** Todos los denominadores de los puntos distintos de $q_0=1/N$ son menores que $p^e$: si el denominador fuese $N$, la cota de producto exigiría numerador 1. En consecuencia, su valuación en $p$ es como máximo $e-1$. Multiplicar por $N(N-1)$ hace que todas las diferencias tengan valuación al menos 1. Por tanto, $p\mid D(N)$.

Si $e=1$, de $D(N)\mid N$ resulta $D(N)=p$. Si $e\geq2$, utilizamos el punto $1/p^{e-1}$, cuya diferencia escalada respecto de 1 es

$$p(N-1)(p^{e-1}-1),$$

con valuación exactamente 1. Por telescopado, no todos los numeradores pueden ser múltiplos de $p^2$. Luego $D(N)=p$. $\square$

## 4. Verificación reproducible

Se enumeraron exactamente las fracciones acumuladas para $3\leq N\leq500$ y se comparó $D(N)$ con una factorización elemental independiente. Se obtuvieron 498 coincidencias y ninguna excepción. El archivo `verificar_prime.py` permite repetir la prueba sin aritmética flotante.

| N | Intervalos | MCD ampliado | Clasificación |
|---:|---:|---:|:---|
| 7 | 7 | 7 | primo |
| 9 | 9 | 3 | potencia |
| 11 | 12 | 11 | primo |
| 19 | 24 | 19 | primo |
| 25 | 34 | 5 | potencia |
| 27 | 37 | 3 | potencia |
| 47 | 74 | 47 | primo |
| 49 | 77 | 7 | potencia |
| 51 | 81 | 1 | varios primos |
| 81 | 140 | 3 | potencia |
| 121 | 225 | 11 | potencia |
| 249 | 516 | 1 | varios primos |

Para $N=7$ los tamaños relativos son exactamente $1,7/5,21/10,7/2,7,7,14$; todos los numeradores menos el primero tienen MCD 7. Para 49, los tamaños enteros no mínimos son $98,112,84,56,336$, cuyo MCD es 14; la firma ampliada recupera 7.

## 5. Reducción de la información necesaria

La prueba muestra que ni siquiera se necesitan todos los puntos. Es suficiente tomar las fracciones unitarias $1/j$, para $1\leq j<N$, y considerar los numeradores reducidos de $N(N-1)(1-1/j)$. Estas fracciones contienen los testigos $1/p^e$ y $1/p^{e-1}$ usados en la demostración. Se obtiene el mismo invariante. Aún es una selección de orden lineal en $N$ si se recorre completa, sin contar el costo de la aritmética de enteros.

Una pregunta abierta para PRIME es si puede encontrarse una selección más pequeña de testigos sin factorizar $N$ y sin realizar una búsqueda equivalente a la división por tentativa. La equivalencia matemática no implica una mejora algorítmica.

## 6. Discusión y alcance

El resultado demuestra la propiedad de clasificación observada en las subdivisiones. Es una reformulación en términos de divisibilidad y valuaciones; su eventual originalidad como invariante geométrico requiere una revisión bibliográfica específica. Las pruebas reproducibles respaldan la implementación, mientras que la demostración establece el resultado general. No se reivindica un nuevo test rápido de primalidad.

## Apéndice A — Identidad con el MCM (deducción de esta consolidación)

Sea $L_N=\operatorname{mcm}(1,2,\ldots,N-1)$. Del teorema y las valuaciones de sus testigos resulta directamente:

$$D(N)=\frac{N}{\gcd(N,L_N)}.$$

En efecto, para cada primo p divisor de N con exponente e, todos los denominadores distintos del primer punto son menores que N. El mayor exponente de p disponible es $\min(e,\lfloor\log_p(N-1)\rfloor)$ al restringirlo a e. En los testigos $q=1/p^j$ se alcanza esa cancelación, pues $p^j-1$ y N-1 son coprimos con p. Si N es potencia prima pura, falta un exponente; si N tiene otros factores, todos los exponentes están disponibles. La fórmula anterior es exacta para N≥3.

Esta simplificación muestra que el invariante recupera información clásica de divisibilidad; no aporta por sí sola una aceleración. Para calcular el MCD basta acumular el MCM de los $\gcd(N,j)$, sin materializar $L_N$, aunque recorrer todos los j sigue siendo lineal en N. Se requiere revisión bibliográfica antes de afirmar novedad.


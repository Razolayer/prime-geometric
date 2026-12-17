# Paper III — Relojes modulares, residuos y periodicidades

[Español](README.md) · [English](README.en.md)

**Ariel Lugones (Razolayer) · PRIME Geometric**  
Manuscrito de trabajo, consolidación 0.3 · 13 de diciembre de 2026 · No revisado por pares.

Las secciones históricas reproducen el [documento maestro v0.2](../../archive/2026/PRIME_Investigacion_v0.2.md); los añadidos editoriales están señalados. Las equivalencias exactas no implican prioridad bibliográfica ni mejoras de complejidad.


## Prólogo — ¿Qué información queda cuando dejamos de caminar?

*Prólogo explicativo, 17 de diciembre de 2026. Reconstruye el hilo matemático a partir del material conservado; no es una transcripción cronológica.*

El [PrimeWalk](../02_geometric_walk/README.md) entrega una posición sobre cada recta y un error de abscisa respecto al objetivo. Para comparar rectas de distinta pendiente, los desplazamientos horizontales no deben compararse como si todos tuvieran la misma escala. La pregunta de esta rama es si podemos expresar el error en unidades de una celda y convertirlo en una señal periódica.

En la recta $x=b^2+by$ la pendiente de $y$ respecto de $x$ es $1/b$. Por eso dividir el error horizontal por $b$ devuelve una distancia vertical. En 907, la recta 23 corta la vertical en $y=16+10/23$, mientras que su vértice más cercano está en $y=16$. La fracción $10/23$ no es un módulo introducido externamente: es la porción de celda que separa ambos puntos. La retícula entera da el residuo ordinario; la retícula de vértices pares da el residuo firmado.

La idea del reloj es transformar esa distancia firmada $\rho$ en una altura que llegue a 1 cuando se produce coincidencia y que sea periódica al repetir las celdas pares:

$$W=\cos^2(\pi\rho/2).$$

Al sustituir la distancia geométrica en la expresión se obtiene la señal $\sin^2(\pi P/(2b))$. Con $b$ fijo, aumentar $P$ en dos recorre las posiciones del reloj. Con $P$ fijo y $b$ variable, la fase no es uniforme en el eje $b$; el cambio $z=1/b$ explica por qué aparece una frecuencia constante. La FFT sirve para representar y medir esa periodicidad, no para certificar un máximo entero por sí sola.

A continuación se detalla el cálculo de los dos residuos. La extensión al factor real complementario da la curva gris del [Paper V](../05_phase_synchronization/README.md).

### Origen geométrico: PrimeWalk → residuo → reloj (17/12/2026)

El [Paper II, §3.3.2](../02_geometric_walk/README.md) desarrolla la derivación completa. Sobre la recta $x=b^2+by$, el corte con $x=P$ está en $y_*=P/b-b$. Si $P=bq+r$, entonces su parte fraccionaria es $r/b$, el residuo normalizado original. Al restringir a los vértices de ordenada par del PrimeWalk, el más cercano tiene $x_0=b(2\lfloor P/(2b)\rfloor+1)$ e $y_0=x_0/b-b$. Así

$$y_*-y_0=\frac{P-x_0}{b}=\frac{(P\bmod 2b)-b}{b}.$$

Llamamos $\rho_b=R_b/b$ a este desplazamiento vertical firmado. Como $y_0$ es par, una función periódica de período 2 en la coordenada de la recta representa la coincidencia con la malla:

$$\boxed{W_P(b)=\cos^2\left(\frac{\pi\rho_b}{2}\right)=\cos^2\left(\frac{\pi y_*}{2}\right)=\sin^2\left(\frac{\pi P}{2b}\right)}.$$

El último paso usa que $b$ es impar. La altura del reloj vale 1 en el vértice exacto; de lo contrario, expresa la magnitud del desplazamiento, pero pierde el signo. Los relojes no se introducen como una nueva prueba independiente: son una transformación periódica de la geometría del PrimeWalk. En 907, por ejemplo, $b=23$ tiene vértice cercano 897 y $\rho_b=10/23$; $b=15$ tiene vértice cercano 915 y $\rho_b=-8/15$.

## 4. Relojes, residuos y bandas racionales

### 4.1. Reloj impar y residuo firmado

Para cada $b\ge3$ impar:

$$R_b(P)=(P\bmod 2b)-b,$$

$$W_P(b)=\cos^2\left(\frac{\pi R_b(P)}{2b}\right)=\sin^2\left(\frac{\pi P}{2b}\right).$$

Para $P$ impar, $R_b$ es par y

$$W_P(b)=1\iff R_b(P)=0\iff b\mid P.$$

Cuando $P$ aumenta de dos en dos, el reloj recorre $b$ posiciones. Las curvas de residuo fijo $C_R(b)=\cos^2(\pi R/(2b))$ se estudiaron como bandas. La amplitud pierde el signo: $P=3$ y $P=11$ tienen residuos opuestos en $b=7$ y la misma altura.

Para relojes $b_i$, el período completo de la firma con signo en la variable $P$ es $\operatorname{mcm}(2b_i)$. Si son primos distintos es $2\prod_i b_i$. Sobre la secuencia impar, el período medido en pasos de tamaño 2 es $\operatorname{mcm}(b_i)$. Este mecanismo está relacionado con las ruedas de criba y el teorema chino del resto (CRT).

### 4.2. Coordenada recíproca y frecuencias

Con $z=1/b$:

$$W_P(1/z)=\frac12-\frac12\cos(\pi Pz),\qquad f=\frac P2,\quad T_z=\frac2P.$$

La señal, irregularmente espaciada en $b$, se transforma en una sinusoide de frecuencia constante. Sus máximos están en $z=(2j+1)/P$. El problema no es encontrar la frecuencia (ya conocemos $P$), sino determinar si uno de esos máximos coincide con el recíproco de un divisor entero no trivial.

La FFT sobre muestras uniformes en $z$ puede estimar la frecuencia; los puntos $z=1/b$ no son uniformes. Sin una condición adicional, ni FFT ni frecuencia identifican primalidad.

### 4.3. Reconstrucción y bandas de pendiente racional

Si se conocen dos residuos firmados, escribiendo

$$P=a(2k_a+1)+R_a=b(2k_b+1)+R_b$$

se obtiene, para $a\ne b$,

$$P=\frac{2abm+bR_a-aR_b}{b-a},\qquad m=k_a-k_b.$$

Las soluciones se organizan en familias indexadas por $m$ y restringidas por congruencias. Es necesario determinar el índice y verificar los residuos originales. El documento histórico «004 — Bandas de pendiente racional» se menciona en los registros de la investigación; su texto íntegro no fue recuperado para esta compilación. La fórmula anterior es la parte respaldada por el paper v0.1.

## 4.4. Continuación espectral

El experimento 007 de reconstrucción FFT por bandas naturales se desarrolla como manuscrito independiente en el [Paper IV](../04_spectral_sieve/README.md).

## 1. Dos nociones de reloj

La señal original de colisión para un entero $N$ impar y un candidato impar $b$ es

$$W_N(b)=\sin^2\left(\frac{\pi N}{2b}\right).$$

Al recorrer $N$ de dos en dos, el reloj tiene período de $b$ pasos, equivalente a $2b$ unidades de $N$. Alcanza 1 si y solo si $N/b$ es entero impar. Esto reproduce una prueba de divisibilidad; puede evaluarse sin trigonometría mediante residuos enteros.

Una noción de fase más fina empleada en los experimentos es $\phi_b(N)=N\bmod b^2$. No debe confundirse con la periodicidad mínima de la señal anterior. Para $b$ primo, los múltiplos de $b$ que no son múltiplos de $b^2$ son precisamente los estados con un factor $b$ de exponente 1. Las fases finas de los relojes 2, 3 y 5 se repiten cada $\operatorname{mcm}(4,9,25)=900$.

| N | Fase módulo 4 | Fase módulo 9 | Fase módulo 25 | Factorización |
|---:|---:|---:|---:|:---|
| 7 | 3 | 7 | 7 | primo |
| 907 | 3 | 7 | 7 | primo |
| 1807 | 3 | 7 | 7 | $13\cdot139$ |
| 2707 | 3 | 7 | 7 | primo |

La repetición de fases no garantiza primalidad. Para descartar divisibilidad por 2, 3 y 5 basta el período 30, no 900. La fase fina conserva información adicional sobre las potencias.

En la homográfica impar, la primera aparición de $q=1/7$ está en $N=7$, y el estado hasta 907 contiene 831 puntos distintos, cuatro de los cuales ya estaban presentes hasta 7. Sus vecinos en 907 son $11/79$ y $11/75$. En la coordenada recíproca, $t=1/q$, ambos son equidistantes de 7 por $2/11$. Esta simetría depende de la variante de grilla y del horizonte.

## Alcance de la criba periódica

Para un conjunto de relojes de primos pequeños, evitar los ceros equivale a ser coprimo con su producto (rueda de criba). Si se cubren todos los primos menores que el siguiente primo r, ningún compuesto menor que r² puede escapar por falta de un divisor probado, excepto que los propios primos usados como divisores deben tratarse aparte. El período de fases y el horizonte de certificación son cantidades distintas. En la banda C1 del reloj impar, el residuo firmado tiene magnitud 2, no 1. La amplitud pierde el signo. Los experimentos FFT y reconstrucción de frecuencias no justifican un nuevo test de primalidad.


## Laboratorio interactivo

El [laboratorio del Paper III](https://razolayer.github.io/prime-geometric/papers/03_modular_clocks/) permite alternar las coordenadas b y z=1/b, explorar las bandas y el residuo firmado, inspeccionar el reloj circular y comparar períodos mínimos y finos. La clasificación usa divisibilidad exacta hasta la raíz; ni las muestras de la función continua ni las firmas finitas certifican por sí mismas la primalidad. El caso 1807 frente a 907 permite comprobar esa distinción. El verificador de 5000 impares está en [verify_clock_lab.cjs](../../tests/verify_clock_lab.cjs).




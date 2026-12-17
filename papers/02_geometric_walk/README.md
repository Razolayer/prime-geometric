# Paper II — Caminata discreta y bandas de pendiente racional

**Ariel Lugones (Razolayer) · PRIME Geometric**  
Manuscrito de trabajo, consolidación 0.3 · 13 de diciembre de 2026 · No revisado por pares.

Las secciones históricas reproducen el [documento maestro v0.2](../../archive/2026/PRIME_Investigacion_v0.2.md); los añadidos editoriales están señalados. Las equivalencias exactas no implican prioridad bibliográfica ni mejoras de complejidad.

## Prólogo — De las intersecciones a una caminata

*Prólogo explicativo, 17 de diciembre de 2026. Reconstruye el hilo matemático a partir del material conservado; no es una transcripción cronológica.*

En el [Paper I](../01_integer_collisions/README.md), un mismo rectángulo se veía como una intersección entre una recta y una parábola. El siguiente problema era operativo: en vez de dibujar toda la retícula y probar todos sus puntos, ¿se puede decidir el siguiente movimiento mirando solamente en qué lado de la vertical $x=P$ nos encontramos?

Para un factor impar $n$ y el complementario $c$, la semisuma es $B=(n+c)/2$ y la diferencia es $y=c-n$. Al despejar $c$:

$$c=2B-n,\qquad y=2(B-n),\qquad x=n(2B-n).$$

En esta representación, fijar $n$ equivale a permanecer sobre la recta de esa familia; fijar $B$ equivale a permanecer sobre la parábola $x=B^2-y^2/4$. Aumentar $B$ en una unidad suma $2n$ a la abscisa sin cambiar de recta. Disminuir $n$ en dos mantiene la parábola y lleva a la recta impar siguiente. De esta geometría nacen las dos actualizaciones de la caminata, no de una regla elegida a posteriori.

Se comienza cerca de $\sqrt P$, donde las dos dimensiones del rectángulo son aproximadamente iguales. Mientras $x<P$ se avanza sobre la recta; al sobrepasar $P$ se cambia de familia siguiendo la parábola. El error firmado $d_w=x-P$ decide el movimiento. Si el paso sobre una recta consta de muchos vértices, el primero que alcanza o supera el objetivo puede calcularse directamente despejando $B$ en la misma ecuación:

$$B_n=\left\lceil\frac{P+n^2}{2n}\right\rceil.$$

La compresión conserva los cruces pertinentes, aunque introduce división entera; no demuestra por sí sola una reducción del número de familias. La abscisa que sobra o falta en cada vértice conduce a la distancia vertical normalizada y a los relojes del [Paper III](../03_modular_clocks/README.md).

## 3. Prime Geometric Walk

### 3.1. Estado y movimientos

El algoritmo histórico recorre productos de factores impares mediante el estado

$$n=2a+1,\qquad y=2(B-n),\qquad x=n(2B-n)=n(n+y),\qquad d_w=x-P.$$

Se inicia con $B=\lceil\sqrt P\rceil$ y $n$ el mayor impar no superior a $B$. Los movimientos originales son:

| Condición | Actualización | Cambio del producto |
|---|---|---|
| $d_w<0$ | $B\leftarrow B+1$, $y\leftarrow y+2$ | $x\leftarrow x+2n$ |
| $d_w>0$ | $n\leftarrow n-2$, $y\leftarrow y+4$ | $x\leftarrow x-2y_{\rm anterior}-4$ |
| $d_w=0$, $n>1$ | Colisión | Compuesto |
| $n=1$ sin colisión anterior | Fin | Primo |

El segundo movimiento conserva $B$ y equivale a $(n,c)\mapsto(n-2,c+2)$; el primero a $(n,c)\mapsto(n,c+2)$. Con las variables adecuadas no se necesitan multiplicaciones generales en cada paso. Las transiciones inversas son $(n,c)\mapsto(n,c-2)$ y $(n,c)\mapsto(n+2,c-2)$, pero invertir arbitrariamente el control de avance no preserva necesariamente la completitud.

Ejemplo para $P=31$:

| $n$ | $B$ | $y$ | $x$ | $d_w$ |
|---:|---:|---:|---:|---:|
| 5 | 6 | 2 | 35 | 4 |
| 3 | 6 | 6 | 27 | -4 |
| 3 | 7 | 8 | 33 | 2 |
| 1 | 7 | 12 | 13 | -18 |

### 3.2. Completitud

Para cada candidato $n$ se necesita alcanzar

$$B^*(n)=\frac{n+P/n}{2}.$$

Cuando $n\le\sqrt P$, $B^*(n)$ aumenta al disminuir $n$, pues $(B^*)'(n)=(1-P/n^2)/2\le0$. La caminata llega a $\lceil B^*(n)\rceil$ sin pasar por encima de un posible $B^*(n)$ entero. Si $n\mid P$, $P/n$ es impar y $B^*(n)$ entero: se detecta la igualdad. De lo contrario, el algoritmo cambia a $n-2$. Si el candidato inicial es mayor que $\sqrt P$, su cuadrado supera $P$ y se reduce inmediatamente. Por inducción se recorren todos los posibles divisores impares hasta 3. Esta prueba aplica a la caminata original sin límite de pasos ni modificaciones heurísticas.

### 3.3. Costo y agrupación de pasos

El recorrido unitario alcanza aproximadamente $P/6$ incrementos para primos grandes, con peor caso $\Theta(P)$ en pasos. Agrupar incrementos cuando $x<P$ mediante

$$j=\left\lceil\frac{P-x}{2n}\right\rceil,\qquad B\leftarrow B+j,\quad x\leftarrow x+2nj$$

preserva el estado terminal de cada fila y reduce el costo a $O(\sqrt P)$ filas, introduciendo división entera. Un tope de pasos excedido significa «no concluido», nunca «primo».

### 3.3.1. Evaluación directa de las intersecciones superiores (17/12/2026)

Para una familia impar fija $n>1$, el producto geométrico es $x=2nB-n^2$. Por tanto, el primer $B$ entero que alcanza o sobrepasa $P$ es

$$B_n=\left\lceil\frac{n^2+P}{2n}\right\rceil,\qquad x_n=n(2B_n-n),\qquad 0\leq x_n-P<2n.$$

Si $x_n=P$, la intersección es una colisión no trivial. Si $x_n>P$, toda intersección anterior sobre esa recta tiene $x<P$, por lo que ninguna puede ser una colisión omitida. Para los candidatos $n\leq\sqrt P$, el valor requerido de $B$ no decrece cuando $n$ disminuye. Se conserva el estado de inicio histórico; el límite $n=1$ no se evalúa como factor. Así, los puntos superiores calculados directamente coinciden con los estados terminales de las filas de la caminata agrupada.

Para $P=907$, la caminata original realiza 137 movimientos, la agrupada 26 y la evaluación directa examina 15 familias impares no triviales (entre $n=31$ y $n=3$, incluyendo la familia inicial por encima de $\sqrt{907}$). El límite $n=1$ es un estado adicional. No se requiere recorrer todos los incrementos unitarios de $B$; se usa una división entera por familia. El número de familias sigue siendo $O(\sqrt P)$, no una reducción subraíz ni una mejora demostrada sobre división de prueba.

El [laboratorio interactivo publicado](https://razolayer.github.io/prime-geometric/papers/02_geometric_walk/) compara las tres representaciones. Los segmentos que unen puntos directos son una visualización de estados examinados; no son el recorrido histórico. Las pruebas reproducibles en [verify_walk_lab.cjs](../../tests/verify_walk_lab.cjs) contrastan los modelos para los 5000 impares de 3 a 10001.


### 3.3.2. De los vértices a los residuos normalizados (17/12/2026)

El residuo normalizado nace de la geometría de la recta, antes de introducir relojes o trigonometría. Renombramos la familia impar como $b=n$. En

$$x=b^2+by,\qquad y_*(P,b)=\frac{P}{b}-b$$

el corte continuo con $x=P$ tiene ordenada $y_*$. En la rama de factores positivos, los cruces de la recta con las parábolas enteras tienen ordenadas pares $y=2(B-b)$ y abscisas $x=b(2B-b)$: los múltiplos impares de $b$, separados horizontalmente por $2b$.

Primero, si $P=bq+r$, $0\le r<b$, entonces

$$y_*=q-b+\frac rb,\qquad \boxed{y_b=\{y_*\}=\frac{P\bmod b}{b}}.$$

Este es el residuo normalizado respecto de la retícula **entera** de ordenadas: la fracción que falta sobre la recta desde el entero inferior. Pero el PrimeWalk trabaja sobre ordenadas **pares**. Para medir respecto del vértice permitido más cercano, se escribe $P=2bk+s$, con $s=P\bmod 2b$ impar. El vértice más cercano es

$$x_0=b(2k+1),\qquad y_0=2k+1-b,\qquad R_b=P-x_0=s-b.$$

Como $P,b$ son impares, $R_b$ es par y $|R_b|<b$; el vértice es único (nunca hay un empate a distancia $b$). Se obtiene

$$\boxed{\frac{R_b}{b}=y_*-y_0},\qquad d_w=x_0-P=-R_b.$$

Por tanto, la normalización convierte exactamente el error horizontal del Walk en la distancia vertical firmada al vértice. El cociente $R_b/b$ está entre −1 y 1; vale cero exactamente en una colisión. En términos de $q=\lfloor P/b\rfloor$, el residuo firmado es $y_b$ si $q$ es impar y $y_b-1$ si $q$ es par.

| P | b | vértice cercano $x_0$ | $P-x_0$ | $y_*$ | $y_0$ | $R_b/b$ |
|---:|---:|---:|---:|---:|---:|---:|
| 907 | 23 | 897 | +10 | $16+10/23$ | 16 | $10/23$ |
| 907 | 15 | 915 | −8 | $45+7/15$ | 46 | $−8/15$ |

El vértice geométricamente más cercano no necesariamente fue visitado por la caminata histórica; es un punto de la misma familia de intersecciones. Esta construcción lleva directamente al reloj del [Paper III](../03_modular_clocks/README.md), y a la sincronización de dos fases del [Paper IV](../04_phase_synchronization/README.md). No constituye por sí sola una reducción del número de candidatos.

### 3.4. Diferencias locales y filtros de bits

En la representación $P=B^2-h^2$, sea $e\in\{0,1\}$ el residuo permitido de $h^2$ módulo 4. Si $B^2-P\equiv e\pmod 4$, con $h=2j+e$:

$$H=\frac{B^2-P-e}{4},\qquad H=j(j+e).$$

En una sucesión $B=B_0+2s$ de igual paridad,

$$H_s=H_0+s(B_0+s).$$

Esto permite actualizaciones aditivas y filtros de cuadrados usando bits inferiores. Se registró en una conversación un ensayo de 5.000 impares hasta 10.001, sin errores, con 66,22 % de descartes por 8 bits inferiores; no se recuperó el programa exacto de aquel ensayo y no se toma como una medición independiente de esta versión.

### 4.3. Reconstrucción y bandas de pendiente racional

Si se conocen dos residuos firmados, escribiendo

$$P=a(2k_a+1)+R_a=b(2k_b+1)+R_b$$

se obtiene, para $a\ne b$,

$$P=\frac{2abm+bR_a-aR_b}{b-a},\qquad m=k_a-k_b.$$

Las soluciones se organizan en familias indexadas por $m$ y restringidas por congruencias. Es necesario determinar el índice y verificar los residuos originales. El documento histórico «004 — Bandas de pendiente racional» se menciona en los registros de la investigación; su texto íntegro no fue recuperado para esta compilación. La fórmula anterior es la parte respaldada por el paper v0.1.

## Rama de bandas racionales (registro incompleto)

El documento histórico 004 se refiere a una búsqueda mediante bandas de pendiente racional y convergentes. En conversaciones se registró la forma H(t)=at+bP/t y se discutió una cota de orden P^(1/3) log² P, pero no se recuperaron el algoritmo completo ni una prueba de cobertura y de complejidad. No se valida esa cota ni se atribuyen a este manuscrito resultados numéricos no reproducibles. Se conserva el código original de la caminata en [src](../../src/) y el borrador histórico en [paper/draft.md](../../paper/draft.md).

La caminata de pasos unitarios tiene peor caso lineal en P; la agrupación exacta reduce a O(sqrt(P)) filas. Un límite de pasos agotado no permite afirmar primalidad.


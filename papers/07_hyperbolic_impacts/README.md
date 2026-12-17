# Paper VII — Impactos históricos y subdivisión de la homográfica unitaria

[Español](README.md) · [English](README.en.md) · [Laboratorio interactivo](https://razolayer.github.io/prime-geometric/papers/07_hyperbolic_impacts/index.html)

**Ariel Lugones (Razolayer) · PRIME Geometric**  
*Consolidación 0.3 · 13 de diciembre de 2026 · Manuscrito preliminar, no revisado por pares.*

## Resumen

Se define un modelo de acumulación de direcciones racionales sobre la hipérbola unitaria $xy=1$, ordenadas por el producto de dos factores enteros positivos. Se demuestra que la aparición de un punto nuevo equivale a la coprimalidad de sus factores, se cuenta el número de rupturas interiores y se obtienen reglas de inserción local sin simular toda la historia. Se distingue la grilla completa de la restringida a impares y se documenta el ejemplo $721=7\cdot103$. Los vínculos con los divisores unitarios y el árbol de Stern–Brocot se explicitan para no confundir reformulaciones de resultados conocidos con novedades demostradas.

**Palabras clave:** hipérbola, fracciones irreducibles, divisores unitarios, mediantes, factorización.

## Prólogo — De una homográfica por entero a una historia sobre la misma curva

*Prólogo explicativo, 17 de diciembre de 2026. Reconstruye el hilo matemático a partir del material conservado; no es una transcripción cronológica.*

El [Paper VI](../06_primoids/README.md) mostró que todas las curvas de producto pueden superponerse normalizando sus coordenadas. Esto abre una pregunta distinta de la primalidad de un único entero: si conservamos los puntos de números anteriores, ¿qué impacto aporta una dirección realmente nueva y cuál repite una que ya estaba dibujada?

Un rectángulo de lados $a,b$ y área $N=ab$ se lleva a la hipérbola unitaria mediante

$$\left(\frac a{\sqrt N},\frac b{\sqrt N}\right)=\left(\sqrt{\frac ab},\sqrt{\frac ba}\right).$$

De ahí sale la coordenada racional $q=x^2=a/b$. Los pares $(1,7)$ y $(3,21)$, de productos 7 y 63, por ejemplo, caen en el mismo punto: la dirección es $1/7$. La segunda aparición no es un impacto nuevo. Reducir ambos factores por su MCD permite identificar la dirección exacta sin perderse en aproximaciones de raíces y longitudes.

Si $a/b$ ya está reducida, cualquier otro par en esa dirección es $(ka,kb)$ y su área es $abk^2$. Por tanto, el área del par coprimo da el primer tiempo de aparición. Es este orden por producto, y no la altura ni la posición angular por sí solas, lo que define la historia de impactos.

La siguiente pregunta es si un intervalo entre dos direcciones puede subdividirse sin reconstruir todos los estados anteriores. Cuando los extremos tienen determinante unitario y se combinan sus vectores enteros, la suma de ambos produce el primer candidato interior en el orden por producto: la mediante. En la retícula impar hay que imponer además paridad.

Esto explica el paso de la visualización acumulativa al estudio exacto de rupturas e inserciones. La ausencia de una dirección interior nueva no separa por sí sola primos de potencias primas; por esa razón el [Paper VIII](../08_modular_invariants/README.md) estudia la firma de las longitudes completas de la subdivisión.

## 1. Modelo y coordenadas

Para cada entero $N\geq1$ y cada par $a,b\in\mathbb N$ con $a\leq b$ y $ab=N$, definimos

$$x=\frac{a}{\sqrt N}=\sqrt{\frac ab},\qquad y=\frac{b}{\sqrt N}=\sqrt{\frac ba}.$$

Entonces $xy=1$ y $0<x\leq1$. La coordenada racional $q=x^2=a/b$, junto a su recíproca $t=1/q=b/a$, permite calcular impactos exactamente. El estado acumulado de la grilla completa es

$$S_T=\{a/b:1\leq a\leq b,\ ab\leq T,\ \gcd(a,b)=1\}.$$

La variante impar $S_T^{(o)}$ exige además que $a,b$ sean impares. Las dos variantes no tienen necesariamente los mismos vecinos ni las mismas longitudes de arco. En ambas, la curva permanece fija: solamente se incorporan puntos. El impacto trivial $1/N$ en $q$ extiende el dominio en la grilla completa; en la variante impar, esto ocurre para cada nuevo $N$ impar.

La longitud real de arco entre $q_1<q_2$ es

$$L(q_1,q_2)=\int_{\sqrt{q_1}}^{\sqrt{q_2}}\sqrt{1+x^{-4}}\,dx.$$

No debe identificarse $L$ con $\Delta x$, $\Delta q$ ni $\Delta t$. Estas últimas son otras métricas, útiles para detectar estructuras exactas.

## 2. Primera aparición y número de rupturas

**Proposición 1.** Si $a/b$ es irreducible, la primera aparición de su dirección ocurre en $N=ab$; todas las reapariciones ocurren en $N=abk^2$, con $k\geq1$.

**Demostración.** Cualquier representación entera de esa razón es $(ka)/(kb)$ por coprimalidad. El producto es $abk^2$. En la variante impar solamente se admiten $k$ impares. $\square$

**Proposición 2.** Para $N>1$, la cantidad de nuevos impactos interiores en la grilla completa es

$$R(N)=2^{\omega(N)-1}-1,$$

donde $\omega(N)$ cuenta sus factores primos distintos. La misma fórmula vale para $N$ impar en la variante impar.

**Demostración.** Una factorización coprima asigna cada potencia prima completa a uno de los dos factores. Hay $2^{\omega(N)}$ elecciones ordenadas. Al identificar pares intercambiados y eliminar el par trivial $(1,N)$, queda la fórmula. Es la interpretación geométrica del conteo clásico de divisores unitarios [1]. $\square$

En particular, $R(N)=0$ caracteriza potencias de un único primo, incluyendo los primos. No basta para distinguir un primo de $p^k$ con $k>1$. Si se registran también impactos repetidos, un compuesto siempre posee un par no trivial, aunque no cree una dirección nueva.

## 3. Herencia de los pares

Si $N=2^eM$ con $M$ impar, cada dirección nueva de $N$ resulta de repartir todos los factores primos de $M$ entre dos factores coprimos, y asignar $2^e$ íntegramente a uno de ellos. En $q$, esto multiplica o divide la razón por $2^e$ (y se toma su recíproca si supera 1). Para $360\to720$, se obtienen $5/144$, $9/80$ y $16/45$ desde $5/72$, $9/40$ y $8/45$, respectivamente. El par trivial también se hereda. La regla no factoriza por sí sola el núcleo impar $M$.

## 4. Regla de inserción local

Sean $a/b<c/d$ dos extremos reducidos con $bc-ad=1$. Toda fracción reducida estrictamente interior admite la representación

$$(u,v)=\alpha(a,b)+\beta(c,d),\qquad \alpha,\beta\in\mathbb N.$$

Esto se sigue de invertir la matriz de columnas $(a,b)$ y $(c,d)$, de determinante $-1$: los coeficientes son enteros y positivos por la posición interior. El producto $uv$ crece estrictamente con ambos coeficientes. Su mínimo se alcanza en $(1,1)$: la *mediante* $(a+c)/(b+d)$ es el próximo impacto. Esta fracción es irreducible pues cualquier divisor común dividiría el determinante.

Con el extremo auxiliar $0/1$ y el punto $1/1$, la inserción por producto conserva la adyacencia de determinante 1 en la grilla completa: insertar la mediante divide el intervalo en dos pares de determinante 1. El extremo $0$ no representa un impacto real. Esto relaciona la ordenación por producto con la construcción clásica de Stern–Brocot [2].

En la variante impar, si los extremos son impares y $bc-ad=2$, la inversión matricial da coeficientes enteros para todo par impar interior, porque los numeradores de los coeficientes son pares. Para preservar la paridad se exige $\alpha+\beta$ impar. Las primeras combinaciones posibles son $(2,1)$ y $(1,2)$; ambas son coprimas, ya que cualquier divisor común impar dividiría 2. Se selecciona la de menor producto. No se afirma que todos los intervalos impares tengan determinante 2.

## 5. Ejemplo: la primera aparición de $\sqrt{103/7}$

En la grilla impar, inmediatamente antes de $N=721$ el arco correspondiente tiene extremos $1/15$ y $5/73$ en $q$. Su determinante es 2. Las dos candidatas son

$$\frac{2+5}{30+73}=\frac7{103},\quad N=721;\qquad \frac{1+10}{15+146}=\frac{11}{161},\quad N=1771.$$

Por lo tanto, la primera ruptura de ese intervalo ocurre en 721. El nuevo punto es

$$x=\sqrt{7/103},\qquad y=\sqrt{103/7}=3.835920452\ldots.$$

La sucesión $1/13,3/43,5/73,7/103,\ldots$ pertenece a la familia $a/(15a-2)$ para $a$ impar. El tiempo de aparición es $15a^2-2a$. Esto permite predecir la familia una vez seleccionado el 15, pero no deduce ese coeficiente únicamente del primo 7.

En la grilla completa los extremos del mismo punto antes de 721 son $4/59$ y $3/44$. Su mediante es precisamente $7/103$. La regla local es consistente en ambas variantes, aunque sus genealogías sean diferentes.

## 6. Localización directa de los extremos

Dado un punto objetivo $q_0$ y un horizonte $T$, para cada numerador $a\leq\lfloor\sqrt T\rfloor$ se buscan denominadores enteros cercanos a $a/q_0$ sujetos a $a\leq b\leq\lfloor T/a\rfloor$. En la variante impar se redondea a impares. Se permite calcular con pares no reducidos y reducirlos luego, pues su producto disminuye. Las mejores fracciones estrictamente inferiores y superiores dan los extremos. No se necesita reconstruir la historia.

Si ya existe una cota superior $q_R$, es posible detener la exploración cuando $a^2/T>q_R$. Para la zona de $P^2/T$, esto puede reducir el trabajo a $O(P)$ candidatos si $q_R=O(P^2/T)$. Es una cota condicional; no resuelve cómo elegir $T$ a partir de $P$ ni convierte esta construcción en un test de primalidad eficiente.

## 7. Discusión

La dinámica de impactos es una representación geométrica de la aritmética de los pares coprimos. Su valor potencial está en las reglas locales, el estudio de métricas y la posibilidad de evitar estados intermedios. El orden por producto debe compararse más ampliamente con la literatura sobre alturas multiplicativas de racionales. No se reivindica prioridad científica ni mejora de complejidad.

## Referencias

[1] Encyclopedia of Mathematics, «Unitary divisor». <https://encyclopediaofmath.org/wiki/Unitary_divisor>.

[2] «Fractions in the Farey Sequences and the Stern-Brocot Tree», sitio alojado por la University of Surrey. <https://r-knott.surrey.ac.uk/Fractions/fareySB.html>.

## Apéndice A — Reloj del 2, arcos y extensiones

### 2. El reloj del 2: extremos sin historia

Para $N=4k+2$, $k\geq1$, el impacto coprimo asociado al par $(2,2k+1)$ es

$$q_M=\frac2{2k+1}.$$

**Proposición.** Justo antes de $N$, en la grilla completa, sus vecinos son $q_L=1/(k+1)$ y $q_R=1/k$.

**Demostración.** Estos dos puntos ya existen y tienen determinante 1. La mediante es $2/(2k+1)$ y su producto de numerador y denominador es $4k+2$. Por el resultado de inserción local de la sección 4 no puede haber otro impacto intermedio anterior. $\square$

La subdivisión es exactamente

$$\Delta q_L=\frac1{(k+1)(2k+1)},\qquad \Delta q_R=\frac1{k(2k+1)}.$$

La razón derecha/izquierda es $(k+1)/k=(N+2)/(N-2)$. En la coordenada recíproca $t$, el impacto es el punto medio exacto entre $k$ y $k+1$. En longitud de arco no se supone igualdad exacta.

### 3. Conjetura del arco de máxima longitud

**Conjetura.** Para $N=4k+2$, $k\geq1$, el intervalo que rompe el reloj 2 es el arco más largo de $S_{N-1}$, medido sobre $y=1/x$.

Se verificaron numéricamente todos los 249 casos desde 6 hasta 998, calculando cada longitud por cuadratura de $\sqrt{1+y^{-4}}$ entre los extremos en $y$. No se encontraron contraejemplos, con tolerancia absoluta de $10^{-10}$ para la comparación. Esto constituye evidencia experimental, no una demostración general. El código permite repetir la prueba.

| N | Longitud del arco roto | Rango observado |
|---:|---:|---:|
| 6 | 0.509540387 | máximo |
| 10 | 0.343591315 | máximo |
| 14 | 0.278958692 | máximo |
| 18 | 0.241920469 | máximo |
| 22 | 0.216959022 | máximo |
| 26 | 0.198588739 | máximo |
| 30 | 0.184301992 | máximo |

Para cualquier impar $P>3$, uno de los vecinos $P\pm1$ es de la forma $4k+2$. La ruptura correspondiente está en $x=2/\sqrt{P\pm1}$. Normalizando $t=1/x^2$ por $P/4$ se obtiene $4t/P=1\pm1/P$. Es una simetría de todos los impares, no un criterio exclusivo de primalidad.

### 4. La parábola de las extensiones

En la grilla completa, la extensión exterior al pasar de $N-1$ a $N$ tiene tamaño en $q$ igual a $1/(N-1)-1/N$. Multiplicando por $n^2$ obtenemos la familia

$$f_N(n)=\frac{n^2}{N(N-1)}.$$

Para $N=7$, es $n^2/42$, que reproduce exactamente la secuencia experimental iniciada en $1/42,4/42,9/42,16/42,\ldots$. También surge de dividir la recta $n/N$ por la homográfica $(N-1)/n$; no surge de dividir $n/N$ por $n(N-1)/N$, cociente constante.

Si $n=k(N-1)$, entonces

$$f_N(k(N-1))=k^2-\frac{k^2}{N}.$$

La parte fraccionaria se rige por residuos cuadrados negativos módulo $N$. Para $N=7$, al tomar $k=0,1,\ldots,7$ los numeradores de los restos son $0,6,3,5,5,3,6,0$. La simetría $k\leftrightarrow N-k$ se cumple para todo $N$; el número y multiplicidad de residuos varían con su factorización.

Nota editorial: la longitud para N=30 redondeada a nueve decimales es 0.184301991. El enunciado de máximo global sigue siendo una conjetura, aunque la comprobación numérica se reprodujo en 249 casos.


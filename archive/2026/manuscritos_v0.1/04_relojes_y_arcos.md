# Paper IV — Relojes modulares, simetrías y dinámica de las rupturas

*Proyecto PRIME · Manuscrito preliminar · 13 de diciembre de 2026*

## Resumen

Se estudia el comportamiento periódico de las fases modulares, la localización exacta de las rupturas del factor 2 y la relación entre la extensión exterior y una familia parabólica. Se formula una conjetura sobre el arco de máxima longitud y se somete a una prueba numérica reproducible. Se separa la periodicidad de los relojes de la propiedad de ser primo y se documentan las líneas de investigación aún abiertas.

**Palabras clave:** relojes modulares, periodicidad, arco, simetría, residuos cuadráticos.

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

## 2. El reloj del 2: extremos sin historia

Para $N=4k+2$, $k\geq1$, el impacto coprimo asociado al par $(2,2k+1)$ es

$$q_M=\frac2{2k+1}.$$

**Proposición.** Justo antes de $N$, en la grilla completa, sus vecinos son $q_L=1/(k+1)$ y $q_R=1/k$.

**Demostración.** Estos dos puntos ya existen y tienen determinante 1. La mediante es $2/(2k+1)$ y su producto de numerador y denominador es $4k+2$. Por el resultado de inserción local del Paper I no puede haber otro impacto intermedio anterior. $\square$

La subdivisión es exactamente

$$\Delta q_L=\frac1{(k+1)(2k+1)},\qquad \Delta q_R=\frac1{k(2k+1)}.$$

La razón derecha/izquierda es $(k+1)/k=(N+2)/(N-2)$. En la coordenada recíproca $t$, el impacto es el punto medio exacto entre $k$ y $k+1$. En longitud de arco no se supone igualdad exacta.

## 3. Conjetura del arco de máxima longitud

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

## 4. La parábola de las extensiones

En la grilla completa, la extensión exterior al pasar de $N-1$ a $N$ tiene tamaño en $q$ igual a $1/(N-1)-1/N$. Multiplicando por $n^2$ obtenemos la familia

$$f_N(n)=\frac{n^2}{N(N-1)}.$$

Para $N=7$, es $n^2/42$, que reproduce exactamente la secuencia experimental iniciada en $1/42,4/42,9/42,16/42,\ldots$. También surge de dividir la recta $n/N$ por la homográfica $(N-1)/n$; no surge de dividir $n/N$ por $n(N-1)/N$, cociente constante.

Si $n=k(N-1)$, entonces

$$f_N(k(N-1))=k^2-\frac{k^2}{N}.$$

La parte fraccionaria se rige por residuos cuadrados negativos módulo $N$. Para $N=7$, al tomar $k=0,1,\ldots,7$ los numeradores de los restos son $0,6,3,5,5,3,6,0$. La simetría $k\leftrightarrow N-k$ se cumple para todo $N$; el número y multiplicidad de residuos varían con su factorización.

## 5. Próximas preguntas

1. Probar o refutar rigurosamente la conjetura de longitud máxima, más allá de la cuadratura numérica.
2. Comparar las firmas de residuos cuadráticos y las distribuciones espaciales de los arcos, con controles sobre primos, potencias primas y compuestos libres de cuadrados.
3. Determinar si una pequeña selección de subdivisiones conserva el invariante demostrado en el Paper II.
4. Buscar una elección de arco o resolución independiente del factorial; comparar el costo real con división por tentativa y tests modernos de primalidad.

## 6. Conclusión

La periodicidad de los relojes, las reglas exactas de herencia y la simetría de las subdivisiones constituyen un marco común para experimentos de PRIME. Los resultados algebraicos pueden probarse sin punto flotante; la longitud real de arco requiere herramientas analíticas o numéricas. La hipótesis de que la geometría permita una aceleración sustancial sigue abierta.

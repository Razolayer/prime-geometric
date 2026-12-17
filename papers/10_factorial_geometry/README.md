# Paper X — Geometría factorial, convergencia de Wallis y reconstrucción logarítmica

[Español](README.md) · [English](README.en.md) · [Laboratorio interactivo](https://razolayer.github.io/prime-geometric/papers/10_factorial_geometry/index.html)

**Ariel Lugones (Razolayer) · PRIME Geometric**  
*Versión 0.4 · 13 de diciembre de 2026 · Manuscrito preliminar, no revisado por pares.*

## Resumen

Se documenta la construcción del «rectángulo quietito», obtenida al intercalar productos pares e impares, normalizar los vértices consecutivos y renormalizar su punto medio. Se demuestra su convergencia mediante el producto de Wallis. Se estudian asimismo la normalización horizontal, las subdivisiones racionales de la homográfica, la inversión logarítmica y la reconstrucción factorial por divisibilidad. Los resultados son identidades geométricas y aritméticas; no constituyen un nuevo test eficiente de primalidad ni una factorización de RSA-100.

## Prólogo — Del factorial como área al «rectángulo quietito»

*Prólogo explicativo, 17 de diciembre de 2026. Reconstruye el hilo matemático a partir del material conservado; no es una transcripción cronológica.*

En el [Paper IX](../09_geometric_wilson/README.md) las fases de Wilson dependían de una resolución factorial que crece rápidamente. La búsqueda de una forma geométrica estable para ese crecimiento motivó separar los multiplicadores impares y pares en dos ejes en vez de multiplicarlos sucesivamente sobre una sola línea.

La construcción parte de $(1,1)$. Al multiplicar el segundo eje por 2, el primero por 3 y el segundo por 4, se obtienen $(1,2)$, $(3,2)$, $(3,8)$, y así sucesivamente. Cada vértice forma un rectángulo cuyo producto es $n!$. No obstante, su dirección angular alterna al incorporar factores pares e impares. Para comparar rectángulos de áreas distintas, se normaliza cada uno a producto 1, tal como en el [Paper VII](../07_hyperbolic_impacts/README.md).

Si la pendiente de un vértice normalizado es $r$, sus coordenadas son $(1/\sqrt r,\sqrt r)$. Se toma el punto medio de dos vértices sucesivos y se vuelve a normalizar su área. Su pendiente, que no cambia al reescalar isotrópicamente, queda

$$\frac{\sqrt{r_{n-1}}+\sqrt{r_n}}{1/\sqrt{r_{n-1}}+1/\sqrt{r_n}}=\sqrt{r_{n-1}r_n}.$$

De esta construcción nace el «rectángulo quietito»: no se postula una constante angular, sino que la media geométrica de pendientes surge al promediar coordenadas de la hipérbola. Al sustituir los productos pares e impares aparece el producto de Wallis, que explica analíticamente el límite.

La estabilización geométrica no conserva necesariamente la escala factorial absoluta. De allí la segunda pregunta: cuánto puede recuperarse a través de vecinos racionales, áreas logarítmicas y restricciones de divisibilidad. Las aproximaciones de Stirling ofrecen una forma directa para el logaritmo, pero una buena aproximación relativa no garantiza un error absoluto lo bastante pequeño para recuperar un entero. Este límite motiva la búsqueda de información compacta del [Paper XI](../11_factorial_information_compression/README.md).

## 1. Escalera factorial y media geométrica de pendientes

Sea $V_n=(O_n,E_n)$, donde $O_n$ es el producto de los impares positivos hasta $n$ y $E_n$ el producto de los pares positivos hasta $n$ (producto vacío igual a 1). Entonces $O_n E_n=n!$. Los vértices iniciales son $(1,1),(1,2),(3,2),(3,8),(15,8),(15,48),(105,48)$.

Normalizamos $U_n=V_n/\sqrt{n!}$. Si $r_n=E_n/O_n$, entonces $U_n=(r_n^{-1/2},r_n^{1/2})$. Definimos $R_n$ como el punto medio de $U_{n-1}$ y $U_n$ reescalado isotrópicamente a área 1. Su pendiente es exactamente

$$m_n=\frac{\sqrt{r_{n-1}}+\sqrt{r_n}}{1/\sqrt{r_{n-1}}+1/\sqrt{r_n}}=\sqrt{r_{n-1}r_n}.$$

Por tanto $R_n=(m_n^{-1/2},m_n^{1/2})$. Si se quiere volver al área $n!$, se multiplica cada coordenada por $\sqrt{n!}$. En términos de $V_{n-1}=(a,b)$, ese rectángulo es $(a n^{3/4},b n^{1/4})$ para $n$ impar y $(a n^{1/4},b n^{3/4})$ para $n$ par.

## 2. Wallis, límite y simetría

Para $n=2k+1$,

$$m_{2k+1}^2=\frac{((2k)!!)^2}{(2k-1)!!(2k+1)!!}=\prod_{j=1}^k\frac{4j^2}{4j^2-1}.$$

Para $n=2k$ se tiene $m_{2k}/m_{2k+1}=\sqrt{(2k+1)/(2k)}$. El producto de Wallis converge a $\pi/2$, luego

$$R_\infty=((2/\pi)^{1/4},(\pi/2)^{1/4}),\qquad m_\infty=\sqrt{\pi/2}.$$

Los catetos unitarios son aproximadamente 0.893243841738002 y 1.119515134920248; el ángulo es 51.414173986395277 grados. Los vértices originales pares tienden angularmente a 90 grados y los impares a 0 grados; la media geométrica de pendientes conserva el producto finito. El reflejo respecto de $y=x$ intercambia catetos y tiene ángulo complementario 38.585826013604723 grados.

En la curva $y=P/x$, las abscisas límite son $a=\sqrt P(2/\pi)^{1/4}$ y $b=\sqrt P(\pi/2)^{1/4}$. El área entre ellas es $P\ln(b/a)=P\ln(\pi/2)/2$. El punto $\sqrt P$ biseca dicha área. Un intervalo de área $P$ se obtiene multiplicando su abscisa inicial por $e$ (o dividiendo por $e$ hacia atrás). Estas relaciones son universales, no selectores de primalidad.

## 3. Fracción angular y pérdida de escala

Para $P=2k+3$ impar, $m_{P-1}/\sqrt{P-1}=(2k)!!/(2k+1)!!$. En términos de un coeficiente binomial:

$$\frac{m_{P-1}}{\sqrt{P-1}}=\frac{2^{2k}}{(2k+1)\binom{2k}{k}}.$$

Por Legendre, $v_2(\binom{2k}{k})=s_2(k)$, donde $s_2$ cuenta unos binarios. El numerador reducido es $2^{2k-s_2(k)}$. El factor común perdido al reducir los productos dobles es la parte impar de $k!$. Si la fracción reducida es $a/b$ y el factor común es $g$, entonces $(P-1)!=(P-1)abg^2$. Para $P=7$, $a/b=8/15$ y $g=1$, por lo que se recupera 720; para $P=11$, $a/b=128/315$ y $g=3$. La pendiente reducida por sí sola no conserva el factor de escala $g$.

## 4. Dos normalizaciones distintas e interpolación

Es importante distinguir la normalización isotrópica de $(a,N/a)$, que produce $(a/\sqrt N,\sqrt N/a)$, de la exclusivamente horizontal, que produce $(a/N,N/a)$. Ambas representan la curva $y=1/x$, pero no asignan las mismas coordenadas al punto original.

Sea $F=(P-1)!$. En la segunda convención,

$$\frac P F=\frac{P^2}{P!},\qquad \frac{P}{P!}=\frac1F.$$

Para $P=7$, las dos primeras coordenadas coinciden en $7/720=49/5040$; la última es $1/720$.

Para un numerador fijo $a>0$, sea $x_n=a/n!$. Entonces $x_{n+1}=x_n/(n+1)$ y

$$x_n^2=x_{n-1}x_{n+1}\frac{n+1}{n}.$$

La interpolación es exacta si los vecinos son conocidos. No calcula la escala absoluta de forma independiente. En cambio, si el numerador varía con el índice, $z_P=P/(P-1)!$, entonces $z_{P+1}/z_P=(P+1)/P^2$.

En la normalización isotrópica, los impactos de $P$ en $P!$ y de $P^2$ en $P!$ están a ambos lados del impacto de $P$ en $F$ en escala logarítmica, a una distancia integrada $\ln(P)/2$. El área entre dos impactos de la curva unitaria es siempre $\ln(x_b/x_a)$.

## 5. Vecinos racionales y subdivisión

Se recupera la conexión con el Paper VII. En la rejilla de fracciones reducidas positivas ordenadas por presupuesto del producto numerador por denominador, se considera

$$\frac1{103}<\frac7{720}<\frac6{617}.$$

Los determinantes consecutivos tienen magnitud 1: $7\cdot103-720=1$ y $6\cdot720-7\cdot617=1$. Los extremos también son vecinos unimodulares y su mediante es $7/720$. En efecto, cualquier fracción reducida estrictamente intermedia es una combinación entera positiva de ambos vectores, de modo que su producto numerador por denominador es al menos $7\cdot720=5040$. Así son vecinos para el presupuesto 5039 y el mediante aparece en 5040.

En alturas recíprocas aparecen $103,720/7,617/6$. Las diferencias son $1/7$ y $1/42$, con razón 6. El área del subintervalo derecho es

$$S=\int_{7/720}^{6/617}\frac{dx}{x}=\ln\frac{4320}{4319}=-\ln\left(1-\frac1{6\cdot720}\right).$$

Numéricamente $S=0.00023150827745487677\ldots$ y se puede invertir como $720=1/[6(1-e^{-S})]$. En $y=7/x$ con los mismos límites, el área se multiplica por 7. La generalización de la identidad de área requiere el determinante unitario y el vecino con numerador $P-1$; no se presupone que ese vecino sea conocido para cualquier entrada. La aparición de 103 no permite predecirlo sin conocer 720 o información equivalente.

## 6. Wilson en escala logarítmica

Definimos $X_0=P/\sqrt F$ y $X_1=P/\sqrt{F+1}$. Wilson equivale a $P/X_1^2\in\mathbb N$ (para $P>1$). La inversión es $F+1=(P/X_1)^2$. En base 10:

$$\log_{10}(F+1)=2\log_{10}P-2\log_{10}X_1.$$

La diferencia positiva puede evaluarse sin resta cancelativa:

$$\Delta=X_0-X_1=\frac{P}{\sqrt F\sqrt{F+1}(\sqrt{F+1}+\sqrt F)}.$$

Por tanto $\ln\Delta=\ln P-\ln2-\tfrac32\ln F+O(F^{-1})$. La expansión de Stirling de $\ln\Gamma(P)$ proporciona una aproximación directa, sin iterar sobre puntos anteriores:

$$L_5(P)=(P-\tfrac12)\ln P-P+\tfrac12\ln(2\pi)+\frac1{12P}-\frac1{360P^3}+\frac1{1260P^5}.$$

Entonces $\log_{10}\Delta\approx(\ln P-\ln2-\tfrac32L_5(P))/\ln10$. La forma suave es una consecuencia del crecimiento factorial. No es evidencia de una señal selectiva de primalidad. El logaritmo evita almacenar ceros, pero no recupera precisión perdida.

## 7. Redondeo con restricción de divisibilidad

Como $d=P-1$ divide a $F$, una aproximación independiente $\widehat F$ con error absoluto menor que $d/2$ permite recuperar exactamente

$$F=d\,\mathrm{round}(\widehat F/d).$$

Con $\widehat F=e^{L_5(P)}$, se reprodujeron los siguientes resultados a 260 cifras de precisión (véase el verificador):

| P | Error absoluto | Margen d/2 | Exacto |
|---:|---:|---:|:---:|
| 7 | 5.0603541893e-7 | 3 | Sí |
| 11 | 0.0001095704672 | 5 | Sí |
| 13 | 0.004506333448 | 6 | Sí |
| 14 | 0.03491130304 | 6.5 | Sí |
| 15 | 0.301821015 | 7 | Sí |
| 16 | 2.883805411 | 7.5 | Sí |
| 17 | 30.20328549 | 8 | No |
| 23 | 195976913.8 | 11 | No |
| 100 | 5.554346476e138 | 49.5 | No |

Se pueden incorporar productos de factores distintos del factorial, o combinar divisores demostrados mediante MCM. Si se usa un divisor $D$ la separación es $D$, no una garantía de que el error sea suficientemente pequeño. Incorporar demasiados factores puede reproducir el trabajo que se pretendía evitar. La potencia máxima de 2 que divide al factorial se obtiene mediante Legendre, como se documenta en Paper IX.

## 8. RSA-100: tamaño y precisión

Se usa el entero RSA-100 de 100 cifras, no el entero 100:

```
1522605027922533360535618378132637429718068114961380688657908494580122963258952897654000350692006139
```

El logaritmo de $\Gamma(P)$ evaluado con 260 cifras de trabajo da el exponente decimal de $F$:

```
150354647082057176917008543992917689050019043560350702533666843816087419807489539717158510770848465079
```

La cantidad de cifras enteras de $F$ es ese exponente más uno. El primer término omitido de $L_5$ tiene magnitud $1/(1680P^7)$; su error relativo es del orden de $10^{-698}$ para RSA-100, pero el error absoluto de la reconstrucción sigue siendo astronómico. El margen de redondeo $(P-1)/2$ es de orden $10^{99}$. No se reconstruyó el factorial, no se verificó una nueva primalidad por este método y no se obtuvo una mejora de complejidad.

Si la entrada tiene $b$ bits, materializar $F$ requiere $\Theta(P\log P)$ bits, exponenciales en $b$. Guardar su logaritmo con pocas cifras significativas no evita este costo si se exige recuperar el entero completo. La pregunta abierta es cómo conservar solamente el dato aritmético que permite seleccionar la clase de Wilson, sin recuperar el factorial ni usar información equivalente de costo comparable.

## 9. Alcance, referencias y reproducibilidad

- Producto de Wallis, media geométrica, Legendre, mediantes de Stern–Brocot, Wilson y Stirling son resultados clásicos. No se reivindica prioridad ni originalidad histórica de la interpolación geométrica sin revisión específica.
- Se distinguen identidades exactas de experimentos finitos y de propuestas abiertas.
- Verificador: [tests/verify_factorial_geometry.py](../../tests/verify_factorial_geometry.py), ejecutable con Python 3 y mpmath.
- Antecedentes internos: [Paper VII](../07_hyperbolic_impacts/README.md), [Paper IX](../09_geometric_wilson/README.md).
- Referencias de las identidades clásicas: NIST DLMF, [§5.11 (expansiones asintóticas)](https://dlmf.nist.gov/5.11); Encyclopedia of Mathematics, [Wilson theorem](https://encyclopediaofmath.org/wiki/Wilson_theorem).


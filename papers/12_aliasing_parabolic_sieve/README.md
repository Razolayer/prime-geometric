# Paper XII — De los aliases de frecuencia a la criba parabólica en bandas naturales

[Español](README.md) · [English](README.en.md) · [Laboratorio interactivo](https://razolayer.github.io/prime-geometric/papers/12_aliasing_parabolic_sieve/index.html)

**Ariel Lugones (Razolayer) · PRIME Geometric**  
*Versión 0.1 · 17 de diciembre de 2026 · Manuscrito preliminar, no revisado por pares.*

## Resumen

Se reconstruye el recorrido que va de las fases de los relojes modulares a una representación de la criba mediante parábolas. Partiendo de la señal recíproca del PrimeWalk y del caso histórico $P=7$, se distingue el alias de un reloj muestreado periódicamente de la ambigüedad al reconstruir una frecuencia desde muestras no uniformes. Se obtienen representantes cuadráticos de la firma de Wilson y dos familias de frecuencias determinadas por el número de oscilaciones completas. Se estudia la compatibilidad de un tono único, el número mínimo de tonos en superposiciones positivas y la recuperación del primo base de una potencia prima. La interpolación de amplitudes, frecuencias, desplazamientos e índices de ciclos produce resultados diferentes; se documentan ejemplos y contraejemplos exactos. El ajuste directo de los índices $(7,5),(11,5),(13,6)$ conduce a una parábola centrada en 9 que detecta los múltiplos de 3. Su extensión a grupos de parábolas recupera la criba clásica por divisibilidad en bandas naturales. Se demuestra también que no existe, en general, una sola parábola local cuya integridad confirme todos los relojes de una banda.

**Palabras clave:** PrimeWalk, relojes modulares, alias, fase firmada, senoide al cuadrado, interpolación, residuos cuadráticos, criba de Eratóstenes, bandas naturales.

## Prólogo — De una frecuencia enorme a una pregunta geométrica pequeña

*Reconstrucción explicativa de la exploración del 17 de diciembre de 2026; no es una transcripción literal ni una afirmación de prioridad.*

En el [Paper II](../02_geometric_walk/README.md), los vértices de la caminata permiten observar errores de colisión. Dividir el error por la escala del reloj lleva a un residuo normalizado. El [Paper III](../03_modular_clocks/README.md) lo representa como una fase; el [Paper IV](../04_spectral_sieve/README.md) organiza frecuencias y relojes primos por bandas naturales; el [Paper V](../05_phase_synchronization/README.md) estudia las señales y sus coincidencias. Por otra parte, los [Papers IX–XI](../09_geometric_wilson/README.md) vinculan fases, homográficas y factoriales. En particular, el Paper XI distingue conservar información modular de reconstruir toda la magnitud factorial.

La pregunta de partida fue: si dos relojes producen un alias muy lento, ¿podemos recuperar el desplazamiento factorial a partir de unos pocos puntos de la homográfica? Para el 7 ya aparecían repetidamente 43, 103, 720 y 5040. La frecuencia $1/7$, observada cada 720 unidades, se comporta como un reloj que retrocede un paso. Pero 300 también deja el mismo resto. Esta ambigüedad obligó a distinguir la fase, las vueltas acumuladas, el período de alias y la geometría que restringe los candidatos.

La investigación pasó entonces de reconstruir un factorial a buscar representantes pequeños de sus observables. Al definir una senoide que pasa por cero en un reloj y presenta el defecto $-1/P$ en otro, el arco seno permite recuperar un alias inicial. El número de ciclos completos adicionales parametriza el resto de las frecuencias. Una representación con dos armónicos permitió estudiar potencias de primos; luego se ensayó interpolar los índices de ciclos de varios candidatos.

El cambio decisivo fue abandonar la interpolación de $N$ (desplazamiento asociado a la frecuencia) y ajustar directamente $n$ (índice de ciclos). Los datos $(7,5),(11,5),(13,6)$ definen una parábola cuyo eje de simetría es 9. Su integridad excluye justamente los múltiplos de 3. La pregunta final fue si una sola parábola podría confirmar todos los relojes activos de una banda. No en general; esa limitación precisa conecta la construcción con la criba clásica.

## 1. Convenciones: del residuo al tono

Se trabaja con candidatos impares $P\ge3$, relojes impares $b$ y coordenada recíproca $x=1/b$. Los relojes pares podrán aparecer como referencias geométricas auxiliares, no como relojes activos de la criba de impares.

Para un desplazamiento entero $N$, la fase modular ordinaria en el reloj $b$ es

$$u_b(N)=\frac{N\bmod b}{b}.$$

Su representante firmado de menor magnitud se denota $r_b(N)/b$, con $r_b(N)\equiv N\pmod b$ y, para $b$ impar, $-(b-1)/2\le r_b(N)\le(b-1)/2$. Esta convención es distinta del residuo centrado respecto de una retícula de período $2b$ utilizado en otros experimentos del Paper III. El valor $-1/P$ significa un paso modular hacia atrás, no una amplitud negativa de la senoide.

El tono considerado es

$$W_f^{(s)}(x)=\sin^2\!\bigl(\pi f(s-x)\bigr),\qquad f=N/2.$$

La fase angular de $\sin^2$ tiene período $\pi$: $f$ es el número de oscilaciones completas por unidad de $x$, no la frecuencia de la senoide exterior sin cuadrar. Para $s=0$ o $s=1$ y $f$ entero, las alturas coinciden. Si $f$ es semientero, los dos orígenes son distintos. Fijar $s=1$ da el reloj inicial en cero; exigir simultáneamente cero en $x=0$ requiere $f$ entero, es decir, $N$ par. En un barrido de impares que comienza en 1, el número alcanzado es $N+1$, con $N$ par.

Cuando $N\equiv-1\pmod P$ y $s=1$, la altura en $x=1/P$ es

$$H_P=\cos^2\!\left(\frac{\pi}{2P}\right).$$

En efecto, escribiendo $N=PM-1$,

$$f(1-1/P)=M(P-1)/2-(P-1)/(2P).$$

La primera parte es entera. Por simetría, $H_P$ también puede corresponder al residuo $+1$ en la rama adecuada. Se debe conservar la fase firmada, no solamente la altura.

## 2. Alias de muestreo y familias de desplazamientos

### 2.1. El alias de 7 en 720

Sea un reloj de período $P$ y un intervalo de muestreo positivo $G$. Si $r=r_P(G)$ es el residuo firmado menor, existe un entero $k$ con $G=Pk+r$. Al muestrear un reloj complejo de frecuencia $1/P$, el incremento de fase en vueltas por muestra es $G/P\equiv r/P\pmod1$. La frecuencia de alias, en unidades temporales originales, es

$$f_{\rm a}=\frac1P-\frac{k}{G}=\frac{r}{PG}.$$

Si $r\ne0$, su período es $PG/|r|$. Para $G=720$ y $P=7$,

$$720/7=103-1/7,\qquad f_{\rm a}=-1/5040.$$

Se obtiene el período $5040=7!$ porque $G=6!$ y $r=-1$. Wilson explica la identidad para $G=(P-1)!$ y $P$ primo. No determina $G$ a partir del alias por sí solo si la escala temporal se ha perdido.

El alias normalizado $-1/7$ también aparece en $G=300$; la frecuencia absoluta es entonces $-1/2100$. Es posible trasladar el alias de 720 a DC mezclándolo con una referencia de frecuencia $1/5040$, pero esa referencia incorpora el resultado si fue construida a partir de 720.

### 2.2. Firmas repetidas

Para relojes 3, 5 y 7, y desplazamientos pares, imponer ceros en 3 y 5 y $-1$ en 7 equivale a

$$G=90+210j,\qquad j\ge0.$$

| G | $r_3,r_5,r_7$ | $(G+1)/7$ | Período de alias |
|---:|---:|---:|---:|
| 90 | (0,0,−1) | 13 | 630 |
| 300 | (0,0,−1) | 43 | 2100 |
| 510 | (0,0,−1) | 73 | 3570 |
| 720 | (0,0,−1) | 103 | 5040 |
| 930 | (0,0,−1) | 133 | 6510 |

Agregar el reloj 9 exige además $9\mid G$: queda $G=90+630j$; el reloj 15 es redundante si 3 y 5 ya están en cero. Se revela así la diferencia entre un reloj primo y una potencia o un producto de relojes.

La conexión con la homográfica es exacta. Si $y=P/x$ y $y=Mx$, su intersección tiene $x^2=P/M, y^2=PM$. Para $G=PM-1$, el cuadrado de la altura menos una unidad recupera el desplazamiento. En un arco histórico analizado para el 7, $1/15<7/M<5/73$, de donde $102.2<M<105$. El único $M$ impar admisible en ese arco es 103. El 43 pertenece a otra posición de la familia: que las fases coincidan no implica que ambos puntos estén en el mismo arco. No se ha construido un arco selector equivalente para todo primo sin conocer información factorial.

### 2.3. Qué significa el tono cero

En una DFT normalizada del vector instantáneo de residuos $(0,0,-1/7)$, la magnitud de los tres coeficientes es $1/21$, incluido DC. Los desplazamientos de la tabla son indistinguibles mediante esa DFT porque sus vectores son idénticos. En cambio, si se toma la secuencia temporal de residuos ordinarios del reloj 7 durante un período completo, su media es $3/7$; con residuos firmados la media es cero. Una muestra en $x=0$, una referencia de fase constante y el coeficiente DC son objetos diferentes.

Tampoco una FFT ordinaria de tres muestras no equiespaciadas recupera una frecuencia física. Para $(0,H_P,0)$, la DFT de los tres índices tiene magnitudes $H_P/3$ en sus tres bins. Situar las muestras en $0,1/P,1/b$ exige respetar sus coordenadas. Se necesita ajustar el modelo de fase y conservar la información que distingue aliases.

## 3. Representantes cuadráticos y recuperación local de frecuencia

### 3.1. Referencia auxiliar P−1

Para $N=P^2-1$,

$$N/(P-1)=P+1,\qquad N/P=P-1/P.$$

Así la frecuencia representante reducida

$$f_0=\frac{P^2-1}{2}$$

reproduce dos observables sin construir factoriales. Por ejemplo, $P=7$ da $f_0=24$ y $N=48$; $P=11$ da $f_0=60$ y $N=120$. Para todo impar $P\ge5$, $f_0$ divide $(P-1)!/2$, porque $P-1$, $(P+1)/2$ y 2 son tres factores distintos presentes en el factorial.

Los representantes enteros de frecuencia que mantienen cero en $x=1/(P-1)$ y el resto firmado $-1$ de $N$ en $P$ son

$$f=f_0+jP(P-1),\qquad j\in\mathbb Z,$$

restringidos a frecuencias positivas. Esto se obtiene por el CRT, pues $P$ y $P-1$ son coprimos. Para primo impar $P\ge5$, Wilson asegura que $(P-1)!/2$ pertenece a la familia.

| P | $f_0$ | Salto de frecuencia | Índice j del factorial |
|---:|---:|---:|---:|
| 5 | 12 | 20 | 0 |
| 7 | 24 | 42 | 8 |
| 11 | 60 | 110 | 16494 |
| 13 | 84 | 156 | 1535261 |

Para $P=7$, $24+8\cdot42=360$, y duplicar devuelve 720. Si además se exige que la frecuencia sea múltiplo de $f_0$, Wilson conduce a $f=f_0(1+sP)$, para algún entero $s$. En el caso del 7, los primeros representantes son 24, 192 y 360. Exigir también sincronía con 5 selecciona 360, pero ese criterio de selección mínima no generaliza al resto de los primos. El índice del factorial permanece desconocido sin información adicional.

### 3.2. Medir oscilaciones en lugar de vueltas totales

Para $P$ oscilaciones completas de un tono $f$,

$$\Delta x_P=P/f,\qquad 2/\Delta x_P=N/P.$$

Es una identidad exacta. Para $f=360$, siete oscilaciones ocupan $7/360$ unidades de $x$; el recíproco duplicado es $720/7=103-1/7$. Para $f=24$ la misma operación produce $48/7=7-1/7$. El representante pequeño ya presenta el defecto; la igualdad no identifica al factorial.

El ángulo de la rama complementaria del 7 es $4\pi/7$. En grados se escribe $720^\circ/7$; esta coincidencia con $6!$ depende de la convención de 360 grados por vuelta. En vueltas es simplemente $2/7$. No se atribuye sentido aritmético intrínseco al valor 360. Los observables se expresan en fases normalizadas.

Una coincidencia distinta, independiente de las unidades, apareció al comparar la fase de $P!$ entre $1/(P-1)$ y $1/P$ con la primera frecuencia de otro candidato $Q$: $(P-2)!/2=(Q^2-1)/2$. Equivale a $(P-2)!+1=Q^2$, el problema clásico de Brocard–Ramanujan [2]. Con $P=7$ se obtiene $Q=11$. No es una regla general; la ecuación es un problema abierto.

### 3.3. Volver a los relojes impares: P−2 y P

El reloj $P-1$ es una referencia par auxiliar. Pasamos al intervalo que respeta el barrido impar:

$$\Delta x=1/(P-2)-1/P=\frac{2}{P(P-2)}.$$

Fijamos $s=1$ y definimos el ángulo principal

$$\alpha_P=\arcsin\sqrt{H_P}=\frac{P-1}{2P}\pi.$$

El ajuste se resta a una fase expresada en las mismas unidades: $\theta=n\pi-\alpha_P$ (no se restan radianes a ciclos). El parámetro entero $n\ge1$ es el índice del ciclo de llegada; hay $n-1$ ciclos completos más el tramo complementario. Equivale a usar $j=n-1$ como cantidad de ciclos completos adicionales y sumar $(P+1)\pi/(2P)$.

Resultan las dos familias, A para fase cero y B para fase firmada $-1/P$:

$$f_A(P,n)=\frac{n\pi}{\pi\Delta x},\qquad
f_B(P,n)=\frac{n\pi-\alpha_P}{\pi\Delta x}.$$

Duplicando:

$$\frac{N_A}{P}=(P-2)n,$$

$$\boxed{\frac{N_B}{P}=(P-2)n-\frac{P-3}{2}-\frac1P.}$$

En particular,

$$N_B(P,n)=(P-2)\bigl(Pn-(P-1)/2\bigr),\qquad
M(P,n)=\frac{N_B+1}{P}=(P-2)n-(P-3)/2.$$

Para todo $P$ impar y $n$ entero, $P-2\mid N_B$ y $N_B\equiv-1\pmod P$. Con origen $s=1$, en $x=1/(P-2)$ la fase de la señal es entera porque $(b-1)/2$ es entero y $b\mid N_B$. En $x=1/P$ su altura es $H_P$. Si se exige también un cero en $x=0$, se deben elegir los índices $n\equiv (P-1)/2\pmod2$, los que hacen par a $N_B$.

| P | n | $f_B$ | $N_B/P$ |
|---:|---:|---:|---:|
| 7 | 1 | 10 | $3-1/7$ |
| 7 | 5 | 80 | $23-1/7$ |
| 9 | 5 | 143.5 | $32-1/9$ |
| 11 | 1 | 27 | $5-1/11$ |
| 11 | 5 | 225 | $41-1/11$ |
| 13 | 6 | 396 | $61-1/13$ |

Cuatro ciclos completos más el tramo complementario corresponden a $n=5$, no a $n=4$ en la convención de resta. La media frecuencia semientera para el 9 es válida con origen en 1, pero no pasa simultáneamente por cero en 0. Este fenómeno depende de paridad, no de primalidad.

La existencia del representante en los relojes $P-2,P$ no es un test de primalidad: $\gcd(P,P-2)=1$ para todo impar $P$. Imponer $n^2$ en vez de $n$ introduce una restricción nueva de índices cuadrados, ajena a la derivación. Buscar el menor $v$ con $P\mid v^2$ recupera $\prod q^{\lceil e_q/2\rceil}$ si $P=\prod q^{e_q}$; por ejemplo, 27 da $v=9$. Es información ligada a los exponentes repetidos, no un criterio de primalidad: 15 y un primo tienen $v=P$ cuando son libres de cuadrados.

## 4. Compatibilidad simultánea y número mínimo de tonos

En esta sección se toman $f$ entero, $s=0$ y todos los relojes impares $3\le b<P$. Sea

$$L=\operatorname{mcm}(3,5,\ldots,P-2),$$

con $L=1$ para $P=3$. Una sola señal $W_f(x)=\sin^2(\pi f x)$ se anula en todas esas muestras si y solo si $f$ es múltiplo de $L$. Queremos simultáneamente $H_P$ en la muestra objetivo y, cuando se conserva el signo, $2f\equiv-1\pmod P$.

**Teorema 1 (un tono).** Existe tal frecuencia si y solo si $P$ es primo. En efecto, $2Lm\equiv-1\pmod P$ es resoluble si y solo si $\gcd(L,P)=1$. Para un compuesto impar existe un divisor propio impar en $L$; para un primo no. Si solo se retiene la altura, la rama $2f\equiv+1\pmod P$ también es compatible cuando existe el inverso, sin modificar la equivalencia. El requisito de un solo tono y el mismo conjunto de muestras es esencial.

Para $P=9$, el reloj 3 en cero obliga a $f=3m$, y en $x=1/9$ las únicas alturas posibles son 0 y $3/4$. La altura requerida es $\cos^2(\pi/18)\simeq0.96984631$. No existe una sola frecuencia compatible, por grande que sea.

### 4.1. Potencias de primos: dos armónicos

Consideremos sumas de un número finito de tonos sin desplazamiento de fase, con coeficientes estrictamente positivos, y exijamos que la señal global permanezca en $[0,1]$. Un cero de la suma implica que cada componente se anula allí. Por eso todos los tonos tienen que ser múltiplos de $L$.

Si $P=q^e$ con $q$ primo impar y $e\ge2$, entonces $\gcd(P,L)=P/q$. Los residuos alcanzables de $f/P$, para $f$ múltiplo de $L$, tienen denominador reducido divisor de $q$; la altura no nula máxima es

$$y_0=\cos^2(\pi/(2q))< H_P.$$

Elijamos un tono $f_1$ que alcance $y_0$ en $x=1/P$, y otro $f_2=2f_1$. Con $y(x)=\sin^2(\pi f_1x)$,

$$\sin^2(2\pi f_1x)=4y(x)(1-y(x)).$$

La combinación

$$A=\frac{H_P(2y_0-1)}{y_0^2},\qquad B=\frac{H_P}{4y_0^2}$$

produce

$$S(x)=A y(x)+B\sin^2(2\pi f_1x)
=H_P\left[1-\frac{(y(x)-y_0)^2}{y_0^2}\right].$$

Como $3/4\le y_0<1$ y $0\le y\le1$, se cumple $0\le S\le H_P\le1$. En todos los relojes anteriores ambos tonos se anulan; en el reloj de $P$ alcanza exactamente $H_P$. Así se demuestra que **dos** tonos son necesarios y suficientes en este modelo positivo. Lo reconstruido es la altura objetivo, no una fase modular firmada imposible.

Para el 9 se puede tomar $f_1=105$, $f_2=210$; $A=8H_P/9$, $B=4H_P/9$. Para el 15, en cambio, $L$ es múltiplo de 15 y cualquier tono permitido se anula allí. Si $P$ contiene al menos dos factores primos distintos, todos sus factores de potencia prima máxima son menores que $P$, por lo que $P\mid L$. No existe entonces una suma positiva compatible, sea cual sea su número finito de tonos.

| Tipo de P impar | Mínimo de tonos en este modelo |
|---|---:|
| Primo | 1 |
| Potencia de un único primo, exponente ≥2 | 2 |
| Compuesto con varios primos distintos | Sin solución |

No se extiende esta clasificación a cualquier señal. En el caso del 15, los tonos 2 y 25027 tienen alturas iguales en todos los relojes impares anteriores: el segundo es congruente con el primero módulo 5,7,11,13 y con su opuesto módulo 9. Sus alturas son distintas en 15; una diferencia de ambos con escala apropiada interpola las muestras requeridas. Puede tomar valores negativos entre muestras. Las restricciones de amplitud, signo y fase son parte del teorema.

### 4.2. Firma del primo base en amplitudes y fases

La elección del máximo de la mezcla en $y=y_0$ da la relación

$$\boxed{A/B=4\cos(\pi/q).}$$

Es invariante en el exponente $e$ para esta construcción, no para cualquier mezcla de dos tonos. Por ejemplo, 9 y 27 tienen relación 2; 25 tiene $1+\sqrt5$; 49 tiene $4\cos(\pi/7)$.

| P | L | Multiplicador mínimo de L que alcanza $y_0$ | $f_2/f_1$ |
|---:|---:|---:|---:|
| 9 | 105 | 1 | 2 |
| 25 | 334639305 | 2 | 2 |
| 27 | 1673196525 | 1 | 2 |
| 49 | 13835020108241056725 | 3 | 2 |

Para 121, calculando $L\bmod121=22$ sin suministrar el factor y buscando la mayor altura realizable, primer máximo con $f_1=3L$. Resulta $y_0=0.979746486807\ldots$, $A/B=3.837971894458\ldots$, y la inversión $q=\pi/\arccos(A/(4B))$ recupera 11.

También es posible evitar el ajuste de amplitudes: la muestra del mismo tono en el reloj $P/2$, es decir, en $x=2/P$, es $\sin^2(\pi/q)$ si se seleccionó el máximo. O, de forma más directa, reducir la fracción de fase: en 121 el resto $66/121=6/11$ (o su complemento $55/121=5/11$) revela el 11. Esta identificación equivale a calcular un MCD con $P$, después de construir una frecuencia sincronizada. No proporciona una factorización rápida: el período común $L$ crece enormemente y el barrido de múltiplos tiene costo.

Un caso general de la misma aritmética: si $d=\gcd(L,P)$ y $Q=P/d>1$, la rejilla de fases permitidas tiene denominador $Q$ y altura máxima $\cos^2(\pi/(2Q))$. Si $Q=1$ todos los tonos permitidos tienen altura cero. Se relaciona con la clasificación por MCM del Paper VIII y no pretende ser un algoritmo independiente de aquel invariante.

## 5. Dos muestras, aliases e interpolación

Para una frecuencia entera $f$, con fases firmadas conocidas $a=f\bmod P$ y $b=f\bmod(P-1)$, el CRT reconstruye la clase

$$f_0=a+P\bigl((b-a)\bmod(P-1)\bigr),\qquad f=f_0+jP(P-1).$$

Ejemplo 121: $(a,b)=(66,45)$ da $f_0=12045$ y período de alias 14520. Las frecuencias 12045 y 26565 son indistinguibles mediante las fases de dichos dos relojes. La muestra en el reloj 1 solo aporta el origen entero; la de período $P/2$ está determinada por el ángulo doble de la de $P$. Las alturas solas pierden el signo. La frecuencia compacta aquí solo representa las dos muestras, no la sincronización completa de los relojes anteriores.

### 5.1. Interpolar cocientes en P no equivale a interpolar índices n

Con la familia B de §3.3, definimos

$$Y(P,n)=N_B/P=(P-2)n-(P-3)/2-1/P.$$

El núcleo afín en $P$ y el término $-1/P$ responden de distinta manera a la interpolación. Interpolando linealmente entre 7 y 11 con $P=9$ y los mismos índices se obtiene un índice equivalente

$$n_9=n-\frac4{4851}.$$

Con índices distintos, la fórmula en nuestra convención es

$$n_9=\frac{5n_7+9n_{11}}{14}-\frac4{4851}.$$

Al interpolar cuadráticamente en $P$ con 7,11,13, se obtiene

$$n_9=\frac{5n_7+27n_{11}-11n_{13}}{21}-\frac{16}{63063}.$$

Son errores racionales exactos, no ruido numérico. Pero si se permite una recta entre coordenadas de índice diferentes, la no coincidencia deja de ser general. Por ejemplo, los puntos $(n,Y)$ del 7 con $n=59$ y del 13 con $n=32$ tienen alturas $293-1/7$ y $347-1/13$. El punto situado en $n=46$, con pesos $14/27$ y $13/27$, tiene exactamente altura $319-1/9$, la del 9 a ese índice. Se preservan incluso las frecuencias enteras. Además, interpolar el 11 entre 7 y 13 con índices iguales produce un defecto de índice $-8/9009$, demostrando que un error de interpolación por sí solo no distingue compuestos.

### 5.2. Ajustar N(P): curvas suaves y una restricción tácita de paridad

Se ensayaron cuadráticas de $N$ por los tres valores de 7,11,13. Para frecuencias enteras, $n_7,n_{11}$ deben ser impares y $n_{13}$ par. Las abscisas originan pesos de Lagrange en 9 de $1/3,1,-1/3$. Se deduce:

$$N_9=\frac{35n_7+297n_{11}-143n_{13}-84}{3}.$$

| $(n_7,n_{11},n_{13})$ | $N_7,N_{11},N_{13}$ | $N_9$ predicho | $N_9/9$ |
|---|---|---:|---:|
| (1,3,4) | (20,252,506) | 90 | 10 |
| (5,7,8) | (160,648,1078) | 342 | 38 |
| (13,11,10) | (440,1044,1364) | 736 | $82-2/9$ |
| (5,5,6) | (160,450,792) | 718/3 | $27-11/27$ |
| (1,21,28) | (20,2034,3938) | 728 | $81-1/9$ |

Todos estos ejemplos son cuadráticas crecientes y convexas en el intervalo de ajuste. Para que la predicción cumpla $N_9\equiv-1\pmod9$, el numerador debe ser 24 módulo 27, lo cual equivale a $n_7-n_{13}\equiv0\pmod{27}$. Como las paridades son distintas, la diferencia mínima absoluta es 27. Si se desea cero, la condición es $n_7-n_{13}\equiv-3\pmod{27}$.

Un barrido exacto con $1\le n_7,n_{11}\le21$ impares y $2\le n_{13}\le22$ pares, restringido a curvas crecientes y convexas, produjo 175 ajustes: 16 dieron residuo cero en 9, 44 otros residuos enteros, 115 una predicción no entera y ninguno residuo −1. Al ampliar el rango, el último ejemplo de la tabla destruye cualquier conclusión universal: $N_9=728$ es incluso un alias admisible de la propia familia B del 9 (con $n_9=12$).

La regla $(n_7,n_{11},n_{13})=(t,t+2,t+3)$, con $t$ impar positivo, fuerza $N_9=9(7t+3)$; no demuestra que un criterio independiente haya clasificado al compuesto, pues la relación de índices se eligió para ese efecto.

### 5.3. La familia (5,5,6) y su extrapolación

La regla de continuidad $(n_7,n_{11},n_{13})=(t,t,t+1)$ preserva la paridad de frecuencias cuando $t$ es impar. Su primer ajuste creciente y convexo para $t$ impar positivo es $t=5$. La curva obtenida es

$$12N(P)=197P^2-2676P+10999.$$

Su eje está en $P=1338/197\simeq6.791878$, **no** en 9. El índice reconstruido a partir de esta curva es racional:

$$n(P)=5+\frac{143(P-7)(P-11)}{12P(P-2)},$$

no parabólico. Al sustituir 5 por $t$, únicamente se traslada $n(P)$ en un entero. En los puntos de control se recuperan 5,5,6; en $P=9$ se obtiene $802/189$, no entero. Extrapolar la misma curva, sin reajustarla, da:

| P | N predicho | $N/P$ |
|---:|---:|---:|
| 9 | 718/3 | $27-11/27$ |
| 15 | 3796/3 | $84+16/45$ |
| 17 | 1870 | 110 |
| 19 | 2606 | $137+3/19$ |
| 23 | 4472 | $194+10/23$ |

El 17 es primo, pero el residuo predicho es cero. Esto no es azar: $10999=17\cdot647$ y $10999+12=11011=7\cdot11^2\cdot13$. Si $P$ es coprimo con 12 y $N(P)$ entero, su residuo modular está determinado por el término independiente. En particular, un nuevo primo coprimo con 12 no puede reproducir −1 salvo que divida 11011, que ya contiene los primos usados para ajustar. La necesidad de $P\mid11011$ también surge al exigir $n(P)$ entero. No es suficiente en todos los casos.

La interpolación en otros grupos de primos puede dar otros defectos: con la misma geometría $P-2,P+2,P+4$ y los índices $(t,t,t+1)$, el exceso en el último punto aporta $-(P+4)(P+2)/(3P)$ al cociente en $P$. Combinado con el residuo previo, contiene $-11/(3P)$. Para 9,15 y 39, múltiplos de 3, la parte restante es entera; si cambia la separación de los primos, cambian los pesos y el defecto. Esto explica el 11 recurrente sin atribuirle independencia del ajuste.

## 6. Cambiar la variable de ajuste: la parábola de índices

La observación decisiva fue que el 7 y el 11 comparten $n=5$. Si **interpolamos directamente n**, en vez de N o N/P, los puntos $(7,5),(11,5),(13,6)$ dan una parábola diferente:

$$\boxed{Q_3(P)=5+\frac{(P-7)(P-11)}{12}
=\frac{14}{3}+\frac{(P-9)^2}{12}.}$$

Su eje es exactamente $P=9$ y su mínimo es $14/3$. Los valores son:

| P | $Q_3(P)$ |
|---:|---:|
| 7 | 5 |
| 9 | $4+2/3$ |
| 11 | 5 |
| 13 | 6 |
| 15 | $7+2/3$ |
| 17 | 10 |
| 19 | 13 |
| 21 | $16+2/3$ |
| 23 | 21 |
| 25 | 26 |
| 27 | $31+2/3$ |
| 29 | 38 |

**Proposición 2.** Para todo impar P, $Q_3(P)$ es entero si y solo si $3\nmid P$.

**Demostración.** Sea $u=(P-9)/2\in\mathbb Z$. Entonces $Q_3=(u^2+14)/3$. Un cuadrado es 0 o 1 módulo 3; como 14 es 2 módulo 3, la integridad equivale a $u\not\equiv0\pmod3$, es decir, $P\not\equiv0\pmod3$. Si $3\mid P$, el defecto fraccionario es $2/3$. $\square$

El 25 sigue pasando, de modo que la parábola no caracteriza la primalidad en general. Su eje coincide con $3^2$, inicio de la banda en que se activa el reloj 3. En $9\le P<25$ (P impar), excluir los múltiplos de 3 sí caracteriza todos los primos de esa banda. Se recupera geométricamente la criba natural del Paper IV.

## 7. Criba parabólica por bandas naturales

Para un reloj primo impar $q$ y $r=1,\ldots,(q-1)/2$ definimos la familia

$$\boxed{Q_{q,r}(P)=C+\frac{\left((P-q^2)/2\right)^2-r^2}{q},\quad C\in\mathbb Z.}$$

C es una traslación vertical arbitraria; no afecta la condición de integridad. Puede elegirse suficientemente grande para mantener índices no negativos. Todas las parábolas de un grupo tienen eje en $P=q^2$, comienzo de la banda natural del reloj $q$. La parábola anterior es $Q_{3,1}$ con $C=5$.

**Teorema 2.** Para cada primo impar $q$ y $P$ impar, al menos una parábola de su grupo devuelve un entero si y solo si $q\nmid P$.

**Demostración.** Sea $u=(P-q^2)/2$. El criterio es $u^2\equiv r^2\pmod q$, que, por primalidad de $q$, equivale a $u\equiv r$ o $-r\pmod q$. Los valores seleccionados de r, con ambos signos, cubren exactamente los residuos no nulos. Como 2 es invertible y $q^2\equiv0\pmod q$, esto equivale a $q\nmid P$. $\square$

Para q=5 hacen falta las ramas r=1,2; para q=7, las ramas r=1,2,3. Una sola cuadrática con congruencia no trivial módulo q no puede admitir los $q-1$ residuos no nulos para q>3, porque tiene como máximo dos raíces en el cuerpo de residuos.

En cada banda $q_k^2\le P<q_{k+1}^2$, usamos los grupos de primos impares $q\le q_k$. Un candidato P impar de esa banda es primo si y solo si **para cada grupo activo** existe una rama que devuelve un entero. La unión dentro de cada grupo y la intersección entre grupos son esenciales. No hace falta activar un reloj de período par.

| P | Reloj 3: rama entera | Reloj 5: rama entera | Reloj 7: rama entera si activo | Veredicto |
|---:|---:|---:|---:|---|
| 25 | 1 | — | no activo | compuesto |
| 27 | — | 1 | no activo | compuesto |
| 29 | 1 | 2 | no activo | primo |
| 31 | 1 | 2 | no activo | primo |
| 35 | 1 | — | no activo | compuesto |
| 37 | 1 | 1 | no activo | primo |
| 47 | 1 | 1 | no activo | primo |
| 49 | 1 | 2 | — | compuesto |
| 53 | 1 | 1 | 2 | primo |
| 77 | 1 | 1 | — | compuesto |
| 97 | 1 | 1 | 3 | primo |

Esta construcción equivale a la criba de Eratóstenes limitada por la raíz cuadrada. La geometría no elimina la necesidad de conocer o generar los relojes primos anteriores. Enumerar todas las ramas tampoco mejora automáticamente el costo; para cada q hay $(q-1)/2$ ramas.

## 8. ¿Puede una sola parábola confirmar una banda completa?

La respuesta general es negativa, incluso localmente. Veamos una obstrucción concreta en la banda impar $25\le P<49$.

Cambiamos la coordenada a $z=(P-29)/2$. Si una cuadrática real es entera en $P=29$ y 31, puede escribirse

$$Q(z)=c+dz+a z(z-1),\qquad c,d\in\mathbb Z.$$

Si también es entera para los primos 37 y 41, entonces $12a$ y $30a$ son enteros: corresponden a $z=4$ y 6. De ahí $6a=30a-2(12a)$ es entero. Pero en el compuesto $P=35$, $z=3$, se obtiene $Q(3)=c+3d+6a$, necesariamente entero. Por tanto, **ninguna sola parábola** puede aceptar todos los primos de esa banda y rechazar todos los compuestos mediante integridad. No es un problema de precisión de ajuste ni de elección de coeficientes.

Existe una sola curva de grado superior que combina los relojes activos:

$$F_{\mathcal Q}(P)=\sum_{q\in\mathcal Q}\frac{P^{q-1}-1}{q},$$

siendo $\mathcal Q$ el conjunto de primos impares activos. Por el pequeño teorema de Fermat, el sumando asociado a q es entero si y solo si $q\nmid P$. No hay cancelación de denominadores fraccionarios entre sumandos distintos: multiplicar por $\prod q$ y reducir módulo un q elimina todos los términos excepto el suyo. Por consiguiente,

$$F_{\mathcal Q}(P)\in\mathbb Z\quad\Longleftrightarrow\quad \gcd(P,\prod_{q\in\mathcal Q}q)=1.$$

En $25\le P<49$ basta la cuártica

$$F(P)=\frac{P^2-1}{3}+\frac{P^4-1}{5}.$$

Conforme aumenta la banda, aumenta el grado de la curva combinada (para $\mathcal Q\ne\varnothing$, igual al mayor q activo menos uno). Esta divergencia es la motivación del resultado negativo: una sola curva elegante no necesariamente comprime criterios independientes de divisibilidad.

## 9. Resultados, límites y agenda

**Resultados demostrados.** (i) Identidad de alias firmado y su período en muestreo temporal; (ii) clases de frecuencia para dos relojes y representantes de crecimiento cuadrático; (iii) reconstrucción por arco seno en coordenada recíproca con ciclos extra, manteniendo explícito el origen de fase; (iv) clasificación de uno, dos o ningún tono positivo; (v) relaciones exactas de amplitud y fase para potencias primas bajo sincronización; (vi) error de interpolación y contraejemplos de curvas suaves; (vii) criba parabólica por grupos y obstrucción para una sola parábola local.

**Límites.** El residuo $-1/P$ puede generarse para cualquier impar. Las alturas al cuadrado pierden signo y aliases; el DC no identifica su frecuencia. La selección del factorial no está resuelta. El cociente de amplitudes requiere una frecuencia sincronizada y una selección de máximo. La interpolación puede codificar primos suministrados, no inferir automáticamente otros. La criba parabólica es una representación de aritmética modular y no un nuevo test eficiente de primalidad. El camino desde la frecuencia a la criba es la síntesis que se documenta; no se reivindica prioridad sobre los teoremas clásicos.

**Agenda.** Estudiar una compresión real de los grupos parabólicos o de las condiciones simultáneas, comparar costo en operaciones y bits con cribas clásicas, y examinar si una restricción geométrica independiente puede identificar aliases factoriales. No se debe usar una regularidad ajustada después de conocer la primalidad como demostración de un predictor independiente.

## 10. Verificación reproducible

Desde la raíz del repositorio:

~~~bash
python tests/verify_spectral_parabolic_sieve.py
~~~

El verificador utiliza enteros y fracciones exactas para las familias de alias, las interpolaciones, el barrido de ajustes y la criba de bandas; comprueba los ejemplos de las mezclas con tolerancia únicamente donde intervienen valores trigonométricos. La prueba matemática no depende del barrido finito. La ejecución completa pasó todas las comprobaciones, incluidos 175 ajustes locales y 2500 candidatos impares de 3 a 5001, sin discrepancias frente a división por tanteo independiente.

## Referencias y alcance

[1] Encyclopedia of Mathematics, «Wilson theorem». <https://encyclopediaofmath.org/wiki/Wilson_theorem>.  
[2] Eric W. Weisstein, «Brocard's Problem», MathWorld, <https://mathworld.wolfram.com/BrocardsProblem.html>; American Mathematical Society, «The Problem of Brocard», 2013, <https://blogs.ams.org/mathgradblog/2013/08/08/problem-brocard/>.

Antecedentes internos: [II](../02_geometric_walk/README.md), [III](../03_modular_clocks/README.md), [IV](../04_spectral_sieve/README.md), [V](../05_phase_synchronization/README.md), [VII](../07_hyperbolic_impacts/README.md), [VIII](../08_modular_invariants/README.md), [IX](../09_geometric_wilson/README.md), [X](../10_factorial_geometry/README.md) y [XI](../11_factorial_information_compression/README.md).

**Conclusión.** El paso de fase a frecuencia, de frecuencia a índice de ciclos y de índice a parábola exhibe qué información se conserva y cuál se pierde. El filtro parabólico es una realización geométrica de la criba en bandas naturales. Su limitación local demuestra por qué una interpolación aparentemente sencilla no basta para unificar todos los relojes.


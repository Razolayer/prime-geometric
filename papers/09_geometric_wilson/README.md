# Paper IX — Geometría de Wilson: áreas, fase angular y grillas

[Español](README.md) · [English](README.en.md) · [Laboratorio interactivo](https://razolayer.github.io/prime-geometric/papers/09_geometric_wilson/index.html)

**Ariel Lugones (Razolayer) · PRIME Geometric**  
*Consolidación 0.3 · 13 de diciembre de 2026 · Manuscrito preliminar, no revisado por pares.*

## Resumen

Se presentan interpretaciones rectangulares, cuadradas, circulares y angulares de la congruencia de Wilson. El defecto de una unidad de área se transforma en el desplazamiento de una celda, una corona circular y una fase angular. Se distingue cuidadosamente entre la ausencia de colisión, la fase $-1/P$ y la resolución factorial que permite una caracterización exacta de primalidad. Se prueba que esta fase no selecciona por sí sola la resolución factorial, y se analiza el costo de recuperar una resolución a partir de un ángulo.

**Palabras clave:** Wilson, factorial, área, congruencia, grilla, ley de cosenos.

## Prólogo — ¿Cómo se traduce una unidad que falta en una geometría?

*Prólogo explicativo, 17 de diciembre de 2026. Reconstruye el hilo matemático a partir del material conservado; no es una transcripción cronológica.*

Los [Papers III](../03_modular_clocks/README.md) y [VI](../06_primoids/README.md) interpretaban el residuo como separación respecto de una celda. En esta rama se fija una condición aritmética especialmente fuerte: el teorema clásico de Wilson. Se busca representar el defecto de una sola unidad del factorial por medio de rectángulos, grillas y ángulos, y estudiar qué información queda al cambiar la escala.

Con $P=7$, el factorial $6!=720$ se dibuja como el rectángulo $6\times120$. Al agregar una unidad aparece $721=7\times103$. La comparación entre estos dos rectángulos motiva representar Wilson como una colisión que se obtiene añadiendo una unidad de área:

$$P\mid (P-1)!+1.$$

Si $G=(P-1)!$ se utiliza como resolución de un segmento unitario dividido en $G$ partes, el punto $1/P$ ocupa $G/P$ celdas. Para un primo, el factorial vale $Pk-1$, por lo cual la posición es $k-1/P$: falta una fracción $1/P$ de una celda, es decir $1/(PG)$ en la escala física. De aquí sale la fase angular, y no de un ángulo elegido arbitrariamente.

Por ejemplo, se puede representar la posición $1/P$ como un segmento, el ancho de celda $1/G$ como otro y la siguiente longitud de grilla $1/P+1/(PG)$ como el tercer lado de un triángulo. La ley de cosenos permite despejar el ángulo o la resolución. La misma unidad de área también puede representarse con una corona circular o un cambio de altura en una homográfica.

La dificultad es que las fases se repiten: 300 y 720, por ejemplo, comparten la fase $-1/7$. La geometría muestra el residuo de Wilson si se conoce la resolución factorial, pero no identifica por sí sola cuál es esa resolución. Ese problema de escala motiva las geometrías factoriales y las compactaciones de los [Papers X](../10_factorial_geometry/README.md) y [XI](../11_factorial_information_compression/README.md).

## 1. La grilla mínima y la fase

Sea $P>2$ entero y $G\in\mathbb N$ la resolución de una grilla unitaria. El punto $1/P$ coincide con una división si y solo si $P\mid G$. Su posición en unidades de celda es $G/P$.

Para $G=(P-1)!$, Wilson establece [1]

$$P\text{ primo}\quad\Longleftrightarrow\quad G\equiv-1\pmod P.$$

La posición queda entonces $G/P=k-1/P$, con $k=(G+1)/P$. El faltante respecto de la siguiente celda es $1/(PG)$ en coordenadas unitarias. Para $P=7$, $G=720$ y $k=103$.

El mínimo común múltiplo $C=\operatorname{mcm}(1,\ldots,P-1)$ ya contiene todos los inversos anteriores. Para $P=7$, $C=60$ y $60/7=8+4/7$. En cambio, $300/7=43-1/7$ y $720/7=103-1/7$ tienen la misma fase. Los refinamientos $G=Ck$ con fase $-1/P$ satisfacen $Ck\equiv-1\pmod P$. Si $\gcd(C,P)=1$, existe una clase de soluciones módulo $P$. La fase no permite seleccionar el factorial de manera única.

## 2. Rectángulos y cuadrados de área factorial

Para $P=7$, $6\cdot120=720$ y $7\cdot103=721$. En una malla de $720\times720$ celdas, ambos rectángulos tienen áreas normalizadas $720/720^2$ y $721/720^2$, respectivamente. Su diferencia es exactamente el área de una celda, $1/720^2$.

En general, con $G=(P-1)!$, se tiene la equivalencia

$$P\text{ primo}\quad\Longleftrightarrow\quad\exists b\in\mathbb N:\ Pb-(P-1)(P-2)!=1.$$

Se trata de Wilson expresado como una diferencia de áreas rectangulares enteras. Otra representación es un cuadrado de lado $\sqrt G$. El cuadrado de área $G+1$ incrementa ese lado en

$$\sqrt{G+1}-\sqrt G=\frac1{\sqrt{G+1}+\sqrt G}.$$

En 720 se cumple $\sqrt{720}=12\sqrt5$; este hecho explica la reaparición de 5 y 12, pero no es una identidad que se haya generalizado a todos los primos.

## 3. Interpretación circular

Un círculo de área $G$ tiene radio $r=\sqrt{G/\pi}$. Si se reparte en $P$ sectores iguales, cada sector tiene área $G/P$. Para $P$ primo y $G=(P-1)!$, le falta exactamente $1/P$ de área para alcanzar el entero siguiente.

La corona concéntrica de área 1, con radio exterior $r'=\sqrt{(G+1)/\pi}$, aporta precisamente $1/P$ a cada sector. La equivalencia es

$$P\text{ primo}\quad\Longleftrightarrow\quad \frac{\pi r^2+1}{P}\in\mathbb Z,$$

siempre bajo la condición $\pi r^2=(P-1)!$. Así, una corona unitaria completa simultáneamente todos los sectores. No es una propiedad arbitraria de cualquier círculo: el área factorial es esencial.

Para evitar errores de cancelación, el grosor se expresa como $r'-r=1/[\pi(r'+r)]$. La presencia de $\pi$ no añade información aritmética; el cálculo exacto se realiza con las áreas enteras.

## 4. Puente con la homográfica

Si $P\mid G+1$ y $b=(G+1)/P$, el nuevo impacto normalizado tiene

$$x=\frac P{\sqrt{G+1}}=\sqrt{P/b},\qquad y=\sqrt{b/P}.$$

Para $P=7$, $b=103$, y para $P=11$, $G=3628800$, $b=329891$. Esta construcción localiza el impacto conocido de Wilson, pero no predice $b$ sin conocer $G$ o información equivalente.

## 5. Segmento giratorio y ley de cosenos

Se fijan dos lados $a=1/P$ y $c=1/G$ de un triángulo. El tercer lado depende del ángulo comprendido:

$$h^2=a^2+c^2-2ac\cos\theta.$$

Si la grilla tiene fase $-1/P$, la siguiente longitud de grilla es $h=1/P+1/(PG)$. Sustituyendo,

$$\cos\theta=-\frac1P+\frac{P^2-1}{2PG},\qquad G=\frac{P^2-1}{2(1+P\cos\theta)}.$$

El ángulo límite al crecer $G$ es $\arccos(-1/P)$. Para cualquier fase se puede generalizar usando el faltante entero $d=P\lceil G/P\rceil-G$, que da $\cos\theta=(P^2-2Gd-d^2)/(2GP)$.

Para $P=7,G=720$, el rango de $5040h$ es $[713,727]$. Los únicos candidatos de la grilla original $1/720$ son $714/5040=102/720$ y $721/5040=103/720$. Hay infinitas longitudes continuas entre los extremos, y 13 candidatos no degenerados si se restringe a la grilla común $1/5040$.

## 6. Costo computacional y límites

Las soluciones de una fase fija están separadas por $P$ en $G$. Al acercarse al límite angular, su separación en radianes es asintóticamente

$$\Delta\theta\sim\frac{P^2-1}{2G^2\sqrt{1-P^{-2}}}.$$

Una búsqueda angular uniforme sobre una ventana fija exige resolución de orden $G^{-2}$. Una búsqueda binaria requiere un criterio monotónico que determine cuál es el objetivo; la fase por sí sola no lo proporciona. Es preferible operar con $u=1+P\cos\theta$ como racional: $Gu=(P^2-1)/2$.

El factorial tiene tamaño en bits de orden $P\log P$, y el residuo de Wilson puede calcularse sin materializarlo, mediante multiplicación modular de $1,\ldots,P-1$. Ninguna de las reformulaciones de este paper demuestra una mejora sobre los tests de primalidad conocidos. La pregunta de investigación es encontrar un criterio geométrico independiente que preserve la equivalencia sin recurrir a un área factorial preseleccionada.

## Referencias

[1] Encyclopedia of Mathematics, «Wilson theorem». <https://encyclopediaofmath.org/wiki/Wilson_theorem>.

## Apéndice A — Desarrollo histórico: factoriales, pendientes y reconstrucción

### 9. Factoriales, Wilson y normalizaciones

### 9.1. Wilson como condición residual

Sea $F=(P-1)!=\Gamma(P)$. El teorema de Wilson da, para $P>1$,

$$P\text{ primo}\iff F\equiv-1\pmod P.$$

Si $P>4$ es compuesto, $F\equiv0\pmod P$: para factores distintos se incluyen ambos en el factorial; para $P=a^2$ con $a\ge3$ se incluyen $a$ y $2a<P$. Por tanto, para todo entero $P>4$:

$$\left\{\frac FP\right\}=\begin{cases}1-1/P& P\text{ primo},\\0&P\text{ compuesto}.\end{cases}$$

El factorial es una forma de codificar la elección entre dos clases de resto. La inversa $1/F$ y la razón entre factoriales consecutivos $1/P$ son representaciones útiles, pero no eliminan por sí mismas el costo de recuperar el resto exacto.

### 9.2. Cubo unitario y primera restricción

Se exploró $z=xy$, con $x=1/P$, $y=P/n$, $z=1/n$. Para todo entero $n\ge P$, estas coordenadas satisfacen la identidad; no seleccionan $n$ de manera única. Imponer además $Pn=j!$ y minimizar $j$ lleva a la función de Kempner/Smarandache (el menor factorial divisible por $P$), con la restricción adicional $n\ge P$ si corresponde. Para un primo $P\ge5$, el primer factorial divisible por $P$ es $P!$ y $n=(P-1)!$. Para compuestos puede suceder antes.

### 9.3. Cuadrado con P! divisiones

Tomando $G=1/P!$, se estudió un rectángulo cuyos lados, medidos en celdas, son

$$X=P-1,\qquad Y=(P-2)!.$$

Su área en celdas es $(P-1)!$, y su homográfica en índices es $Y=F/X$. Si ambos ejes se normalizan por $P!$, el punto es

$$x=\frac{P-1}{P!},\qquad y=\frac{(P-2)!}{P!}=\frac1{P(P-1)},$$

$$xy=\frac{F}{(P!)^2}=\frac1{P\,P!}.$$

Para $P=7$: $F=720$, punto original $(6,120)$, punto normalizado $(1/840,1/42)$, área $1/35280$. En una reducción distinta, dividiendo ambos índices originales por 6, se obtiene $(1,20)$ y la curva $20/x$. El valor $20/7=2+6/7$ preserva el resto de Wilson porque $36\equiv1\pmod7$; esta comparación evalúa en $x=7$ de la nueva escala, no en el punto físicamente correspondiente a $X=7$.

### 9.4. Divisibilidad cuadrática del factorial

Para todo impar $P\ge7$,

$$\boxed{(P-1)^2\mid(P-1)!}.$$

En efecto, escribiendo $a=P-1=2m$, con $m\ge3$, los tres factores distintos $a,m,2$ pertenecen a $a!$ y su producto es $a^2$. Así $k_F=F/a^2$ es entero. Como $a^2\equiv1\pmod P$, se conserva el residuo de Wilson al dividir por $a^2$:

$$k_F\equiv F\pmod P.$$

Ejemplos: $P=7$ da $k_F=20$; $P=11$ da $k_F=36288$; $P=13$ da $k_F=3326400$. Para $P=5$ no se cumple la divisibilidad cuadrática ($16\nmid24$); este caso se trata aparte en la formulación de pendiente entera.

### 10. Dos homográficas candidatas y sus pendientes

### 10.1. Familias reducidas y ampliadas

Para un índice entero positivo $K$, dos valores residuales posibles son $KP$ y $KP-1$. Definimos, con $a=P-1$,

$$H_0(X)=\frac{KP a^2}{X},\qquad H_1(X)=\frac{(KP-1)a^2}{X}.$$

Los numeradores tienen restos 0 y $P-1$, respectivamente, módulo $P$. El caso histórico $P=7$, $K=3$ da $756/X$ y $720/X$, siendo la segunda la factorial exacta. En general, $K$ no está determinado por la primalidad y estas constantes son representantes de clases, no necesariamente factoriales.

Para $K=1$ se reducen a $Pa^2/X$ y $a^3/X$. Si únicamente se normaliza el eje horizontal mediante $x=X/a$:

$$\widetilde H_0(x)=\frac{KPa}{x},\qquad \widetilde H_1(x)=\frac{(KP-1)a}{x}.$$

Con $P=7$, $K=3$: $126/x$ y $120/x$. Con $K=1$: $42/x$ y $36/x$. La ventana es $[1,P/a]$. Para $K=1$ se obtiene además $\widetilde H_0(P/a)=\widetilde H_1(1)=a^2$, propiedad que vale para primos y compuestos.

### 10.2. Tangentes y secantes: invariantes

Para cualquier $H(X)=C/X$ con $C\ne0$, la pendiente tangente en $X=a$ es $-C/a^2$ y la recta es

$$Y=\frac C{a^2}(2a-X).$$

Siempre corta $Y=0$ en $X=2a$. La secante entre $X=a$ y $X=P$ tiene pendiente $-C/(aP)$ y corta en $X=a+P=2P-1$. Estos impactos no contienen información sobre $C$.

Después de normalizar solo $X$ por $a$, los impactos son $x=2$ y $x=2+1/a$, separados exactamente por $1/a$. Las pendientes secantes de ambas curvas candidatas pasan a ser

$$m_0=-K a^2,\qquad m_1=-\frac{(KP-1)a^2}{P}=-K a^2+\frac{a^2}{P}.$$

Para $K=1$, $m_1=-P^2+3P-3+1/P$. La parte fraccionaria de $m_1$ es $1/P$, mientras que la de $m_0$ es cero. Es una codificación de las dos clases de Wilson, no una manera independiente de elegirlas.

### 10.3. Áreas entre las curvas

En la ventana original $X\in[a,P]$:

$$\int_a^P(H_0-H_1)\,dX=a^2\ln(P/a).$$

Normalizando solo el eje horizontal:

$$\boxed{A(P)=a\ln(P/a)}.$$

El área entre las secantes, en esa escala, es $(2P-1)/(2P)$. Ambas áreas tienden a 1 y son independientes de $K$ y de la primalidad. Para $P=7$, el área normalizada entre curvas es $0,924904078964\ldots$ y la de las secantes $13/14$.

### 10.4. Selector formal y fracaso de los filtros simples

Como el factorial tiene $\{-F/P\}=1/P$ si $P$ es primo y cero si es compuesto ($P>4$), un selector formal para las dos pendientes anteriores con $K=1$ es

$$m(P)=-a^2+a^2\{-F/P\}.$$

La expresión selecciona la rama correcta, pero requiere la información factorial que se intenta evitar. En $P=7$, $126$ no es múltiplo de 5 y $120$ sí; este filtro no se generaliza: para $P=11$, $330$ y $320$ son múltiplos de 5, y para $P=13$, $468$ y $456$ no lo son. Un filtro de una constante reducida no tiene por qué conservar las divisibilidades del factorial.

### 11. Terminación binaria, logaritmos y restricciones

### 11.1. Legendre y componente impar

El número de ceros finales de $F$ en binario es exactamente

$$Z(P)=v_2(F)=\sum_{j\ge1}\left\lfloor\frac{P-1}{2^j}\right\rfloor=(P-1)-\operatorname{popcount}(P-1).$$

Entonces $F=2^Z M$, con $M$ impar. La terminación exacta equivale a $F\equiv2^Z\pmod{2^{Z+1}}$. El cómputo de $Z$ requiere un conteo de bits y restas; no exige calcular $F$.

| $P$ | $Z$ | $M$ |
|---:|---:|---:|
| 5 | 3 | 3 |
| 6 | 3 | 15 |
| 7 | 4 | 45 |
| 8 | 4 | 315 |
| 9 | 7 | 315 |
| 11 | 8 | 14175 |
| 13 | 10 | 467775 |

Para $P=7$, $720=(1011010000)_2$ y $756=(1011110100)_2$. El primero tiene cuatro ceros, el segundo dos. Esto discrimina esas dos constantes concretas. Para $P=11$, las constantes con $K=3$ son $3300$ y $3200$, con valuaciones 2 y 7, mientras que el factorial requiere 8. Para $P=13$, $5616$ y $5472$ tienen valuaciones 4 y 5, pero el factorial requiere 10. La reducción modular no preserva automáticamente la terminación binaria.

### 11.2. Reconstrucción logarítmica y margen creciente

$$L=\log_2\Gamma(P)-Z,\qquad M=2^L.$$

Si una aproximación $\widehat M$ tiene error absoluto menor que 1, se puede redondear al impar correcto:

$$M=2\lfloor\widehat M/2\rfloor+1.$$

La propuesta de usar un margen $\pm(P-1)$ aprovecha que conocemos divisibilidades adicionales. Sea $d=a/2^{v_2(a)}$ la parte impar de $a$. Por $a^2\mid F$, se tiene $d^2\mid M$. Los candidatos son múltiplos impares de $d^2$ y están separados por $2d^2$. Si $|M-\widehat M|<d^2$, la reconstrucción es única. Otra restricción para $P$ impar mayor que 5 es $(P-2)(P-4)\mid M$, que surge de dos factores impares distintos del factorial. Estas restricciones pueden combinarse mediante el mínimo común múltiplo, no siempre mediante el producto.

Para $P=7$, $d=3$, $d^2=9$, y los candidatos son $9,27,45,63,81,\dots$. El margen admisible es menor que 9. Usando además $(P-2)(P-4)=15$, se obtiene $\operatorname{mcm}(9,15)=45$; los candidatos se separan por 90.

La dificultad es de precisión relativa: $M$ crece aproximadamente con $\log_2 M=\Theta(P\log P)$, y un margen polinómico en $P$ no evita que la precisión necesaria para recuperar el entero por logaritmos sea del mismo orden en bits. Calcular $Z$ es barato, pero representar $2^Z$ explícitamente requiere $\Theta(P)$ bits; calcular una potencia modular evita ese crecimiento.

### 12. Modelo actual: eje Y fijo, eje X dependiente de n

Esta es la última corrección de coordenadas del proyecto. **Solo se normaliza el eje Y; el eje X depende del parámetro entero positivo $n$ elegido.** No se debe volver a fijar $x_1=1$ ni identificar $n$ con $P$.

La familia actual es

$$\boxed{H_n(x)=\frac1{nx}},$$

con puntos

$$A=\left(\frac{P-1}{n},\frac1{P-1}\right),\qquad B=\left(\frac Pn,\frac1P\right).$$

Así $H_n(1/n)=1$, y $Y$ permanece en $[0,1]$ al considerar $x\ge1/n$. La grilla horizontal es $G_x=1/n$. Cambiar $n$ modifica la escala horizontal, pero no las alturas de $A$ y $B$.

### 12.1. Pendientes e impactos

$$\boxed{m_t=-\frac n{(P-1)^2}},\qquad \boxed{m_s=-\frac n{P(P-1)}}.$$

La recta tangente y la secante son

$$y_t=\frac2a-\frac n{a^2}x,\qquad y_s=\frac{a+P}{aP}-\frac n{aP}x.$$

Sus impactos ocurren en

$$x_t=\frac{2a}{n},\qquad x_s=\frac{2P-1}{n},\qquad x_s-x_t=\frac1n.$$

La diferencia de pendientes vale

$$m_s-m_t=\frac n{Pa^2}.$$

Para $P=7,n=720$:

| Magnitud | Valor exacto | Aproximación |
|---|---:|---:|
| $x_A$ | $1/120$ | 0,0083333333 |
| $y_A$ | $1/6$ | 0,1666666667 |
| $x_B$ | $7/720$ | 0,0097222222 |
| $y_B$ | $1/7$ | 0,1428571429 |
| $m_t$ | $-20$ | -20 |
| $m_s$ | $-120/7$ | -17,1428571429 |
| $x_t$ | $1/60$ | 0,0166666667 |
| $x_s$ | $13/720$ | 0,0180555556 |

La normalización anterior que transformaba ambas coordenadas a 1 borraba la dependencia de $n$. Este modelo sí conserva esa dependencia en las pendientes, aunque la geometría sola permite cualquier $n>0$. Es necesario imponer una condición aritmética adicional para seleccionar un valor factorial.

### 13. Relojes de pendientes y reconstrucción de n

### 13.1. Pendiente entera y fase residual

Exigir $m_t$ entero implica $n=k a^2$ para algún entero $k>0$. Entonces

$$m_t=-k,\qquad m_s=-k+\frac{k}{P},$$

$$\boxed{\{m_s\}=\frac{k\bmod P}{P}}.$$

Como $a^2\equiv1\pmod P$, también $n\bmod P=k\bmod P$. Para impares $P\ge7$, el valor factorial $n=F$ satisface automáticamente la condición de tangencia entera. Por Wilson, su fase secante es 0 para compuestos y $(P-1)/P$ para primos.

Las dos familias son

$$n_0(j)=a^2jP,\qquad n_1(j)=a^2(jP-1),\qquad j\ge1.$$

Se repiten en $n$ con período $T_n=Pa^2$. Para $P=7$, $T_n=252$.

| $k$ | $n=36k$ | Resto $k\bmod7$ | Fase |
|---:|---:|---:|---:|
| 6 | 216 | 6 | $6/7$ |
| 7 | 252 | 0 | 0 |
| 13 | 468 | 6 | $6/7$ |
| 14 | 504 | 0 | 0 |
| 20 | 720 | 6 | $6/7$ |
| 21 | 756 | 0 | 0 |

El factorial verdadero es 720, pero las dos familias contienen infinitos candidatos. Elegir arbitrariamente 756 produciría la fase de compuesto para un primo. Los valores 20 y 21 son vecinos en el reloj, no dos soluciones igualmente válidas del problema factorial.

### 13.2. Frecuencia y representación continua

Una fase de $k$ en un reloj de módulo $b$ puede representarse por

$$\theta_b(k)=2\pi k/b\pmod{2\pi},\qquad E_b(k)=e^{2\pi i k/b}.$$

Su período en $k$ es $b$ y en $n$ (restringido a $n=a^2 k$) es $a^2 b$. Una señal de coseno sola vuelve a perder el signo. Para recuperar el resto completo se usan residuos firmados o seno y coseno conjuntamente.

### 13.3. Superposición de relojes: condición exacta

Supongamos que se conocen, independientemente de la primalidad, residuos $r_i=k\bmod b_i$. El CRT generalizado permite combinar

$$k\equiv r_i\pmod{b_i}$$

si y solo si los residuos concuerdan módulo $\gcd(b_i,b_j)$ para cada par. Si son compatibles, se obtiene una clase única módulo $L=\operatorname{mcm}(b_1,\ldots,b_s)$, no necesariamente un entero único. Si además se conoce un intervalo de longitud menor que $L$, existe a lo sumo un candidato en él.

Para relojes coprimos, agrandar el producto aumenta la separación entre candidatos. Si se eligen relojes con factores comunes, puede haber mayor facilidad de compatibilización pero el período conjunto no es el producto. Esta distinción es importante para la idea histórica de combinar relojes no contiguos y ajustar sus MCD.

### 13.4. Un ejemplo concreto que integra la restricción binaria

Para $P=7$, $F=720$, $a=6$, $k=F/a^2=20$. Como $v_2(F)=4$ y $v_2(a^2)=2$, necesariamente $v_2(k)=2$, o sea $k\equiv4\pmod8$. Además $F$ es divisible por 5 y $36$ es coprimo con 5, luego $k\equiv0\pmod5$.

Sin calcular el factorial completo, estos dos relojes permiten concluir

$$k\equiv20\pmod{40}.$$

La intersección de esta clase con las ramas de Wilson produce

$$\begin{aligned}k&\equiv140\pmod{280} &&\text{rama 0},\\k&\equiv20\pmod{280} &&\text{rama -1}.\end{aligned}$$

En un intervalo certificado que contenga a $k_F$ y excluya las otras clases (por ejemplo $[1,39]$), resulta $k=20$. Ese intervalo debe obtenerse de manera independiente: para números grandes, no se sabe cómo acotarlo con suficiente precisión y bajo costo. El ejemplo demuestra cómo combinar restricciones, no un test general de primalidad.

### 13.5. Forma general de la restricción binaria en k

$$v_2(k_F)=Z(P)-2v_2(P-1)=z_k\ge0,$$

$$k_F\equiv2^{z_k}\pmod{2^{z_k+1}}.$$

Para cualquier primo $q\le P-1$, Legendre da

$$v_q(k_F)=\sum_{j\ge1}\lfloor(P-1)/q^j\rfloor-2v_q(P-1).$$

Cada valuación proporciona restricciones modulares; para $q>2$, conocer la valuación no determina necesariamente el resto no nulo de la componente restante. La posibilidad de construir una firma suficientemente informativa usando pocos relojes y una cota económica para $k_F$ es el objetivo abierto de esta etapa.


# Paper III — Interpretación geométrica de Wilson: áreas, grillas y fase angular

*Proyecto PRIME · Manuscrito preliminar · 13 de diciembre de 2026*

## Resumen

Se presentan interpretaciones rectangulares, cuadradas, circulares y angulares de la congruencia de Wilson. El defecto de una unidad de área se transforma en el desplazamiento de una celda, una corona circular y una fase angular. Se distingue cuidadosamente entre la ausencia de colisión, la fase $-1/P$ y la resolución factorial que permite una caracterización exacta de primalidad. Se prueba que esta fase no selecciona por sí sola la resolución factorial, y se analiza el costo de recuperar una resolución a partir de un ángulo.

**Palabras clave:** Wilson, factorial, área, congruencia, grilla, ley de cosenos.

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

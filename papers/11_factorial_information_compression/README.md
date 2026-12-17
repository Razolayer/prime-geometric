# Paper XI — Compactación geométrica de la información factorial e impactos históricos

[Español](README.md) · [English](README.en.md) · [Laboratorio interactivo](https://razolayer.github.io/prime-geometric/papers/11_factorial_information_compression/index.html)

**Ariel Lugones (Razolayer) · PRIME Geometric**  
*Versión 0.1 · 15 de diciembre de 2026 · Manuscrito preliminar, no revisado por pares.*

## Resumen

Se estudia la reducción de un área factorial sin alterar las fases aritméticas observadas en una colección de ejes enteros de una homográfica. Se formalizan los volcados rectangulares, la extracción de cuadrados corregidos y el cambio de resolución. Para un entero P ≥ 3 se demuestra que la equivalencia modular entre el factorial (P−1)! y el área cuadrática P²−1 respecto del período P(P−1) caracteriza exactamente la primalidad. Se vincula esta clase de equivalencia con impactos históricos coprimos en la hipérbola unitaria, con la intersección de familias afines y con los números pentagonales generalizados. La compactación es exacta respecto de las observaciones seleccionadas, no respecto de la totalidad de la información del entero. La construcción del impacto objetivo no decide por sí sola si el factorial pertenece a su clase. No se afirma una nueva prueba rápida de primalidad ni prioridad sobre los resultados clásicos subyacentes.

**Palabras clave:** factorial, compactación modular, homográfica, impactos históricos, Wilson, CRT, números pentagonales.

## Prólogo — ¿Qué información factorial necesitamos preservar?

*Prólogo explicativo, 17 de diciembre de 2026. Reconstruye el hilo matemático a partir del material conservado; no es una transcripción cronológica.*

Los [Papers IX](../09_geometric_wilson/README.md) y [X](../10_factorial_geometry/README.md) llevaron el factorial a rectángulos, ángulos y posiciones sobre la homográfica. La dificultad computacional persistía: recuperar todo el factorial para conocer una fase exige almacenar un número enorme. Esta rama cambia el objetivo: en lugar de preservar toda el área, preservar únicamente las alturas fraccionarias que se observan en determinados ejes enteros.

Para $H_A(x)=A/x$, medir la parte fraccionaria en el eje $d$ es medir el residuo normalizado que surgió del [PrimeWalk](../02_geometric_walk/README.md):

$$\phi_d(A)=\frac{A\bmod d}{d}.$$

Dos áreas distintas presentan la misma fase en ese eje si su diferencia es un múltiplo de $d$. Para varios ejes a la vez, la diferencia debe ser múltiplo del MCM. Esto explica cuándo una operación geométrica de recorte, volcado o extracción de cuadrados conserva la información seleccionada. Quitar un rectángulo arbitrario no siempre lo hace.

En el caso factorial $F=(P-1)!$, se seleccionan inicialmente los ejes $P-1$ y $P$. El primero ya contiene una altura entera y el segundo codifica Wilson. Se busca una figura mucho menor que tenga altura entera en $P-1$ y fase $-1/P$ en $P$. El producto

$$C=(P-1)(P+1)=P^2-1$$

tiene exactamente esas dos propiedades para todo $P$; todavía no implica primalidad. Lo que caracteriza a los primos es que el factorial pertenezca a esa misma clase módulo $T=P(P-1)$.

Para $P=7$, el área factorial 720 y el área 48 difieren en $16\cdot42$. Ambas conservan las fases de los ejes 6 y 7, aunque representan magnitudes distintas. El rectángulo compacto se vincula luego con los impactos históricos coprimos del [Paper VII](../07_hyperbolic_impacts/README.md) y con familias de pendientes. Esta construcción permite preguntar qué dato seleccionar sin generar el factorial: la existencia de un representante compacto está demostrada; hallar la clase factorial de manera independiente y económica sigue abierto.

## 1. Modelo: área, fase e información

Sea $A\ge0$ un área entera y $H_A(x)=A/x$, para $x>0$. En cada eje entero $d\ge1$, definimos la fase exacta

$$\phi_d(A)=\{A/d\}=\frac{A\bmod d}{d}.$$

La distancia vertical al entero superior es $(-A\bmod d)/d$ (se toma cero si ya hay impacto). El defecto de área correspondiente es $-A\bmod d$.

Para un conjunto finito no vacío de ejes $S$, definimos la equivalencia

$$A\sim_S B\quad\Longleftrightarrow\quad \phi_d(A)=\phi_d(B)\quad(\forall d\in S).$$

**Proposición 1.** Sea $L_S=\operatorname{mcm}(S)$. Entonces

$$A\sim_S B\quad\Longleftrightarrow\quad A\equiv B\pmod{L_S}.$$

En efecto, cada igualdad de fases equivale a $d\mid(A-B)$, y el cumplimiento simultáneo equivale a $L_S\mid(A-B)$. El representante no negativo mínimo es $A\bmod L_S$. Todos los representantes son $r+kL_S$. Si se exige área estrictamente positiva y $r=0$, el mínimo positivo es $L_S$.

Esta es una compactación de observables: si se retiene además el cociente entero $(A-r)/L_S$, se puede reconstruir A; si no, se pierde la magnitud y en general las fases fuera de S. Los resultados se apoyan en congruencias y MCM clásicos.

## 2. Volcado factorial y reducción rectangular

Escribimos $F=(P-1)!$, $b=P-1$, $U=(P-2)!$ y $N=(F+1)/P$. La transferencia de un rectángulo de base b a uno de base P se expresa mediante

$$F=bU,\qquad D=U-N=\frac{U-1}{P},\qquad N=bD+1.$$

Si P es primo, D y N son enteros por Wilson. Se retira una franja de base b y altura D; con una unidad adicional se forma la nueva columna de altura N.

Para P=7: $720=6\cdot120$, $D=17$, $103=6\cdot17+1$, $721=7\cdot103$.

La divisibilidad de $(P-2)!$ por b no es universal: se cumple si b es compuesto y b>4, pero no si b es primo. Definimos

$$D=(P-2)+(P-1)X,\qquad X=\frac{(P-2)!-(P-1)^2}{P(P-1)}.$$

Para X entero se necesitan tanto $P\mid((P-2)!-1)$ como $(P-1)\mid(P-2)!$. Para P impar ≥7, b es par compuesto mayor que 4 y la segunda condición se cumple. Por consiguiente, **para P impar ≥7**, X es entero si y solo si P es primo. La restricción importa: no debe extrapolarse sin revisar la divisibilidad por b. Para P par ≥6 no puede cumplirse la primera condición, de modo que la equivalencia también es válida, con ambos lados falsos.

| P | D | X |
|---:|---:|---:|
| 7 | 17 | 2 |
| 11 | 32989 | 3298 |
| 13 | 3070523 | 255876 |
| 17 | 76922021647 | 4807626352 |

Para estos enteros, $N=b^2X+b(P-2)+1$, luego $N\equiv X+3\pmod P$. Para P=11, $3298=300\cdot11-2$; para P=13, $255876\equiv-3\pmod{13}$, por lo cual $P\mid N$. Se recupera así la condición clásica de primo de Wilson, $P^2\mid F+1$, sin que esto suministre un cálculo independiente de X.

La descomposición recursiva $X_i=bX_{i+1}+r_i$ es una expansión posicional en base b. Como $b\equiv-1\pmod P$,

$$X_0\equiv r_0-r_1+r_2-r_3+\cdots\pmod P.$$

Para P=11, $3298=3\cdot10^3+2\cdot10^2+9\cdot10+8$ y $8-9+2-3=-2$. Conservar todos los dígitos es reversible; conservar la suma alternada no lo es.

## 3. Extracción de cuadrados sin perder la fase

Sea $s=\lfloor\sqrt A\rfloor$. Definimos

$$R_P(A)=A-s^2+(s^2\bmod P)=A-P\lfloor s^2/P\rfloor.$$

**Proposición 2.** $R_P(A)\equiv A\pmod P$ y $0\le R_P(A)\le A$. Es inmediato por la segunda expresión. Si $s^2<P$, la operación puede estancarse aun cuando $A\ge P$; no se afirma convergencia general al representante mínimo. Para conservar varios ejes se puede reemplazar P por $L_S$.

| P | F | s | F−s² | s² mod P | R_P(F) |
|---:|---:|---:|---:|---:|---:|
| 7 | 720 | 26 | 44 | 4 | 48 |
| 9 | 40320 | 200 | 320 | 4 | 324 |
| 11 | 3628800 | 1904 | 3584 | 1 | 3585 |
| 13 | 479001600 | 21886 | 4604 | 10 | 4614 |
| 15 | 87178291200 | 295259 | 414119 | 1 | 414120 |
| 17 | 20922789888000 | 4574143 | 5703551 | 16 | 5703567 |

Ejemplos iterados: $720\to48\to13\to6$, $40320\to324\to0$, $3628800\to3585\to109\to10$. Para P=11, $1904^2-1=1903\cdot1905=329565\cdot11$. La figura retirada puede verse como un rectángulo que difiere del cuadrado en una unidad.

Los restos del cuadrado y del área sobrante deben sumarse en unidades de área, no mezclar longitudes con áreas. La aproximación flotante a raíces grandes no sustituye a la raíz entera exacta.

El cuadrado superior y la factorización de Fermat constituyen otra rama: por ejemplo, $12!=21888^2-288^2=21600\cdot22176$. Esta identidad conserva la totalidad del área, pero no garantiza una descripción pequeña ni un patrón de crecimiento de los desplazamientos.

## 4. Cambio de resolución y volcado en medios

Para P=11, $3585/10=358.5$ y $3585/11=325+10/11$. Multiplicar la resolución por dos convierte la primera altura en 717 celdas; la segunda fase pasa a 9/11 en unidades de la nueva grilla. Deben distinguirse las unidades físicas de las coordenadas enteras reescaladas.

En medios, el volcado queda

$$10\cdot717+2=11\cdot652,\qquad717-652=65.$$

En general, si $2A/(P-1)$ y $2(A+1)/P$ son enteros, la altura retirada es

$$V_P(A)=\frac{2A}{P-1}-\frac{2(A+1)}P=\frac{A-(P-1)}{P(P-1)/2}.$$

Para P=11 se obtiene $3585\to65\to1$. El primer salto conserva ambas fases originales porque $3585-65=32\cdot110$; el segundo no. Para P=13, $4614\to59$, pero 59 no conserva el resto 12 módulo 13. La iteración inversa $A\mapsto[P(P-1)/2]A+P-1$ genera una familia, pero no reconstruye necesariamente el factorial.

En el caso del 11, $2\cdot65=130$ permite el impacto entero en 10, pero la fase en 11 es 9/11. Al retirar 10 celdas se obtiene 120, recuperando la fase exacta 10/11. Este ajuste se explica por el teorema siguiente, no por la conservación automática del volcado.

## 5. Teorema de compactación cuadrática

**Teorema 1.** Para todo entero $P\ge3$, con $F=(P-1)!$, $C=P^2-1$ y $T=P(P-1)$,

$$P\text{ primo}\quad\Longleftrightarrow\quad F\equiv C\pmod T.$$

**Demostración.** Tanto F como C son múltiplos de $P-1$. Como $\gcd(P,P-1)=1$, la congruencia módulo T equivale a la congruencia módulo P. Pero $C\equiv-1\pmod P$. Por Wilson [1], esto equivale a la primalidad. $\square$

En particular, para P primo, $F\bmod T=P-1$, ya que $C=T+(P-1)$. Así, C es un representante cuadrático útil, pero el representante mínimo es P−1. Para P compuesto ≥5, $F\bmod T=0$: si P tiene dos factores propios distintos, ambos aparecen en F; si P es un cuadrado $a^2$ con $a\ge3$, los factores distintos a y 2a aparecen en F y su producto contiene $a^2$. El compuesto excepcional P=4 tiene $F=6$ y $F\bmod12=6$, distinto de $C\bmod12=3$.

| P | F | C | T | F mod T | C mod T |
|---:|---:|---:|---:|---:|---:|
| 5 | 24 | 24 | 20 | 4 | 4 |
| 7 | 720 | 48 | 42 | 6 | 6 |
| 9 | 40320 | 80 | 72 | 0 | 8 |
| 11 | 3628800 | 120 | 110 | 10 | 10 |
| 13 | 479001600 | 168 | 156 | 12 | 12 |
| 15 | 87178291200 | 224 | 210 | 0 | 14 |
| 17 | 20922789888000 | 288 | 272 | 16 | 16 |

La forma compacta presenta las dos alturas exactas

$$H_C(P-1)=P+1,\qquad H_C(P)=P-1/P.$$

Estas alturas existen para todos los P, incluidos los compuestos. Lo que distingue a los primos es que las fases del factorial coinciden con ellas. Para P=11, $10\cdot12+1=11^2$ y $C=120=5!$; para P=7, $C=48$ coincide con la primera reducción por cuadrados de 720. La coincidencia $11^2-1=5!$ no se presupone para otros P.

## 6. Impactos históricos y pendientes racionales

Se adopta la definición del [Paper VII](../07_hyperbolic_impacts/README.md): un par coprimo $(a,b)$ determina el punto $(\sqrt{a/b},\sqrt{b/a})$ sobre $xy=1$, con primera aparición histórica en $ab$. Si se restringe la curva a $x\le1$, se intercambian los ejes cuando a>b.

Para un P fijo, la familia de rectas

$$\ell_{P,n}(x)=\frac{Pn+P-1}{P^2}x,\qquad n=0,1,\ldots$$

tiene fase $(P-1)/P$ en $x=P$. Todos los pares $(P^2,Pn+P-1)$ son coprimos porque el segundo término es −1 módulo P. La primera aparición en la historia de cada dirección es $P^2(Pn+P-1)$. No debe confundirse este tiempo con el área compacta ni con el índice de la familia.

El impacto número P, contando desde n=0, tiene $n=P-1$. Entonces

$$m_P=1-\frac1{P^2},\qquad h_P=\sqrt{1-\frac1{P^2}},\qquad x_P=1/h_P.$$

La primera aparición del par $(P^2,P^2-1)$ es $P^2(P^2-1)$, no $P^2-1$. Los puntos convergen a (1,1). Además $1-h_P=1/[P^2(1+h_P)]\sim1/(2P^2)$. Es posible trabajar exactamente con la pendiente racional, evitando la pérdida de precisión cerca del centro.

Ejemplo P=11: el impacto 11 de esta familia es $(121,120)$, de pendiente $120/121$. El par $(121,1132)$ corresponde en cambio a n=102, impacto 103 de esta familia, y su recta atraviesa x=11 en $102+10/11$. No se establece que sea el impacto 11 ni que tenga un índice especial en toda la historia.

Una relación más fuerte: la recta factorial de pendiente $F/P^2$ tiene denominador reducido $P^2/\gcd(F,P^2)$. Para P primo el denominador es exactamente $P^2$; para P compuesto ≥5 es como máximo P. Es otra equivalencia exacta, pero identificar ese denominador sin conocer F o información equivalente permanece abierto.

## 7. Colisiones entre familias y compactación multieje

Para cada P se puede construir la clase objetivo

$$A=P(P-1)k+(P-1).$$

La intersección de dos clases $A\equiv r\pmod M$ y $A\equiv s\pmod N$ existe si y solo si $\gcd(M,N)\mid(r-s)$. Cuando existe, el período común es $\operatorname{mcm}(M,N)$, por el CRT generalizado [2].

Ejemplo: $110k+10=156j+12$. La primera solución no negativa es $(k,j)=(61,43)$, $A=6720$; el período es 8580. Las fases en (10,11,12,13) son $(0,10/11,0,12/13)$. Esta área almacena firmas de dos factoriales distintos en sus respectivos ejes; no implica que represente a un único factorial en todos ellos. No toda intersección es compatible: las familias objetivo de P=7 y P=13 son compatibles, pero las de P=11 y P=12 no (restos 10 y 11 módulo un MCD de 22).

Si queremos conservar todos los ejes $1,\ldots,P$, definimos $L=\operatorname{mcm}(1,\ldots,P-1)$. Para P primo, $L$ es coprimo con P y el representante mínimo positivo de la firma factorial es

$$A_{\mathrm{all}}=L\,t,\qquad t=(-L^{-1})\bmod P.$$

La demostración es que A debe ser múltiplo de L y −1 módulo P; el inverso da el único t en 1,…,P−1. Para P=11, $L=2520$, $L\bmod11=1$ y $A_{\mathrm{all}}=25200$. El factorial es $144\cdot25200$. Para P=7, $L=60$, $t=5$, $A_{\mathrm{all}}=300$.

Para P compuesto ≥5, el representante no negativo de la firma factorial es 0. El mínimo positivo, si se requiere, es $\operatorname{mcm}(L,P)$. Construir la fórmula de la rama prima con un inverso cuando existe no equivale a demostrar primalidad: el inverso, sin embargo, solo existe aquí cuando P es primo. En efecto, si $\gcd(L,P)=1$ se obtiene directamente un criterio clásico de primalidad, pues todo compuesto tiene un divisor propio mayor que 1.

## 8. Conexión con Euler y los números pentagonales

Para P>3 primo, P es impar y no es múltiplo de 3; de hecho para todo entero coprimo con 6,

$$24\mid P^2-1,\qquad P=6k\pm1.$$

Esto se debe a que el cuadrado de un impar es 1 módulo 8 y el cuadrado de un entero coprimo con 3 es 1 módulo 3.

Por lo tanto,

$$G(P)=\frac{P^2-1}{24}=\frac{k(3k\pm1)}2.$$

Son los números pentagonales generalizados de Euler [3]. Para P=5,7,11,13,17,19,23,29,31, los valores son 1,2,5,7,12,15,22,35,40. Para P=25 compuesto se obtiene 26: es también pentagonal generalizado. La conexión es algebraica, no un filtro suficiente de primalidad.

Las coincidencias $48+120=168$ y $120+168=288$ no constituyen una recurrencia general; $168+288\ne360$. Tampoco dividir un área por 24 conserva necesariamente las fases de los ejes seleccionados: G es una codificación reversible de C si se guarda la escala, no una sustitución modular directa.

## 9. Computación, estado compacto y preguntas abiertas

Para un conjunto de ejes fijo, el factorial puede evolucionar sin materializarse:

$$r_1=1\bmod L_S,\qquad r_{k+1}=(k+1)r_k\bmod L_S.$$

Si S={P−1,P}, el estado ocupa $O(\log P)$ bits, frente a $\Theta(P\log P)$ bits para el factorial completo. Se realizan O(P) multiplicaciones modulares; no se afirma una mejora de tiempo sobre Wilson modular, ni sobre división por tentativa, Miller–Rabin o AKS.

La dificultad principal es transportar un estado compacto cuando cambia el conjunto de ejes. Si el módulo viejo es M y el nuevo N, el conocimiento de A mod M no determina en general A mod N salvo que N divida M. Ejemplo: 10 y 120 coinciden módulo 110, pero no módulo 13. Si se añade suficiente información independiente mediante CRT, se puede ampliar la colección; queda por estudiar cuánto cuesta esa información.

**Agenda abierta.** (i) Encontrar un selector histórico que determine la clase factorial sin recorrer todos los factores. (ii) Explorar estados redundantes que permitan cambiar de grilla con cotas de información y costo. (iii) Medir la reducción de cuadrados y volcados bajo reglas uniformes, sin ajustar ejemplos a posteriori. (iv) Estudiar las relaciones entre las firmas pentagonales y los impactos, distinguiendo identidades de patrones empíricos. (v) Comparar con bibliografía y algoritmos clásicos.

## 10. Verificación reproducible

El siguiente código usa únicamente la biblioteca estándar de Python. Comprueba las identidades en un rango finito mediante un criterio de primalidad independiente por división de prueba.

~~~python
from math import factorial, isqrt, gcd, lcm
from fractions import Fraction

def prime(p):
    return p >= 2 and all(p % d for d in range(2, isqrt(p)+1))

def square_reduce(a, p):
    s = isqrt(a)
    return a - s*s + (s*s % p)

def check(limit=500):
    for p in range(3, limit+1):
        f = factorial(p-1)
        c = p*p-1
        t = p*(p-1)
        assert ((f-c) % t == 0) == prime(p)
        assert square_reduce(f,p) % p == f % p
        if p >= 6:
            x = Fraction(factorial(p-2)-(p-1)**2, t)
            assert (x.denominator == 1) == prime(p)
        for n in (0,p-1,p+1):
            a,b = p*p,p*n+p-1
            assert gcd(a,b)==1
            assert Fraction(b*p,a) % 1 == Fraction(p-1,p)
        if gcd(p,6)==1:
            assert c%24==0
            k=(p+1)//6
            sign=p-6*k
            assert c//24 == k*(3*k+sign)//2
        if prime(p):
            l=lcm(*range(1,p))
            a=l*((-pow(l,-1,p))%p)
            assert a==f%lcm(l,p)
    assert [square_reduce(factorial(p-1),p)
            for p in (7,9,11,13)] == [48,324,3585,4614]
    assert square_reduce(3585,11)==109
    assert square_reduce(109,11)==10
    assert next(a for a in range(8580)
                if a%110==10 and a%156==12)==6720
    print(f"{limit-2} casos comprobados")

if __name__ == "__main__":
    check()
~~~

## Referencias y alcance

[1] Encyclopedia of Mathematics, «Wilson theorem». <https://encyclopediaofmath.org/wiki/Wilson_theorem>.

[2] Jorge Morales, *Topics in Number Theory*, capítulo 1, «Congruences and Primes», Cambridge University Press, 2026. <https://doi.org/10.1017/9781009760508.003>.

[3] Eric W. Weisstein, «Pentagonal Number Theorem», MathWorld. <https://mathworld.wolfram.com/PentagonalNumberTheorem.html>.

Antecedentes internos: [Paper VII](../07_hyperbolic_impacts/README.md), [Paper VIII](../08_modular_invariants/README.md), [Paper IX](../09_geometric_wilson/README.md), [Paper X](../10_factorial_geometry/README.md).

**Conclusión.** Se obtiene una arquitectura geométrica de equivalencias que permite sustituir un factorial por áreas mucho menores cuando se especifican las fases que deben sobrevivir. El aporte de esta etapa del proyecto es la síntesis de volcados, normalización, impactos y compactación modular. Las identidades se deducen de matemática clásica; no se reivindica prioridad científica. La existencia de un representante compacto no suministra por sí sola un selector factorial independiente ni una aceleración de la primalidad.


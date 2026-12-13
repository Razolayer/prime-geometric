# PRIME — Investigación geométrica y aritmética de la primalidad

**Autor del proyecto:** Ariel Lugones (Razolayer)  
**Versión:** 0.2 — consolidación de la investigación  
**Fecha de corte:** 12 de diciembre de 2026 · Argentina  
**Estado:** borrador de investigación, no revisado por pares.

> Documento de trabajo para continuar la investigación. Reúne el paper v0.1, el modelo gris/azul/naranja y los desarrollos posteriores sobre grillas, áreas, factoriales, pendientes y sincronización modular. No constituye una afirmación de prioridad bibliográfica ni de un nuevo algoritmo de primalidad más rápido.

## Resumen

PRIME estudia la primalidad a partir de una pregunta geométrica: ¿cuándo una curva continua colisiona con una retícula de enteros en un punto que representa una factorización no trivial? El proyecto nació de familias de rectas y curvas cuadráticas y evolucionó hacia una caminata discreta, relojes modulares, señales de fase recíproca y una homográfica universal con grilla variable. La etapa más reciente incorpora el factorial de Wilson, la terminación binaria y las pendientes de una homográfica de escala horizontal regulable. En esa formulación, las pendientes tangente y secante codifican dos familias residuales exactas; el reto es seleccionar la que corresponde al factorial sin calcularlo ni resolver previamente la primalidad.

La investigación contiene equivalencias demostrables, experimentos computacionales e hipótesis aún abiertas. Se conservan también las estrategias que no lograron separar primos y compuestos, para evitar repetir caminos sin salida.

## Índice

1. Notación y alcance
2. Colisión entera y geometría de factores
3. Prime Geometric Walk
4. Relojes, residuos y bandas racionales
5. Fases hiperbólicas y criterio de máximos
6. Familias vecinas y modelo gris, azul y naranja
7. Primoide, grillas y deltas
8. Homográfica fija y áreas discretas
9. Factoriales, Wilson y normalizaciones
10. Dos homográficas candidatas y sus pendientes
11. Terminación binaria, logaritmos y restricciones
12. Modelo actual: eje Y fijo, eje X dependiente de n
13. Relojes de pendientes y reconstrucción de n
14. Complejidad y agenda de investigación
15. Código reproducible, cronología y fuentes

---

## 1. Notación y alcance

| Símbolo | Significado |
|---|---|
| $P$ | Entero candidato a primo; normalmente impar y positivo |
| $b,c$ | Factores o candidatos a factores |
| $A$ o $S$ | Suma de factores en el modelo algebraico |
| $B$ | Semisuma de factores en la caminata |
| $h$ | Semidiferencia de factores |
| $R_b$ | Residuo centrado asociado al reloj $b$ |
| $u,v$ | Coordenadas reales de la hipérbola $uv=P$ |
| $t$ | Coordenada logarítmica |
| $D$ | Desplazamiento entre enteros vecinos, según el modelo |
| $G$ | Paso de grilla; su definición depende de la construcción |
| $n$ | Candidato a factor en la caminata; parámetro de escala en las secciones 9–13 |
| $F$ | Factorial $(P-1)!$ en las secciones factoriales; $F_P(t)$ denota una señal distinta |
| $k$ | Índice entero de pendiente o de fase, según el contexto |
| $\{z\}$ | Parte fraccionaria $z-\lfloor z\rfloor$, incluso para $z<0$ |
| $v_2(z)$ | Valuación 2-ádica de un entero positivo |

Para evitar ambigüedades, se distinguen los cambios de coordenadas de cada etapa. No debe suponerse que el mismo símbolo conserva idéntica escala entre modelos históricos.

Se trata $P=2$ aparte, los pares mayores que 2 son compuestos y el 1 no es primo. La factorización $1\cdot P$ es trivial y se excluye. Wilson requiere una excepción para $P=4$ cuando se usa la forma «compuesto implica residuo factorial cero».

**Estados de evidencia:** una identidad es una igualdad algebraica; un criterio exacto tiene demostración; un experimento es una comprobación finita; una hipótesis requiere prueba o contraejemplo. Ninguna prueba de equivalencia implica automáticamente una aceleración.

## 2. Colisión entera y geometría de factores

### 2.1. Familias originales

Sean dos factores $b,c$ de un entero $x$. La suma y diferencia son $A=b+c$ e $y=c-b$. Entonces

$$x=bc,\qquad y^2=A^2-4x,\qquad y=\frac{x}{b}-b.$$

Para $x=P$, la intersección satisface

$$\left(\frac{P}{b}-b\right)^2=A^2-4P,\qquad A=b+\frac{P}{b}.$$

Si $b$ es un entero positivo impar y $P$ impar, $y\in 2\mathbb Z$ si y solo si $b\mid P$. Una colisión real no basta: es esencial la retícula entera.

Con $B=(b+c)/2$ y $h=(c-b)/2$ se recupera la representación de Fermat:

$$P=B^2-h^2,\qquad b=B-h,\quad c=B+h.$$

Para $P=91$, por ejemplo, $b=7,c=13$, $B=10,h=3$ y $100-9=91$.

### 2.2. Compresión inicial de la variable

La rama del Integer Collision Method empleaba

$$r=\sqrt{A^2-4P}-A,\qquad A=-\frac r2-\frac{2P}{r}.$$

Si $A\ge2\sqrt P$ y $b$ es el factor menor, $r=-2b$. La compresión reparametriza los candidatos de divisor, sin demostrar que se puedan omitir. El rango útil es $3\le b\le\sqrt P$ para impares.

### 2.3. Interpretación de retícula

En el plano de factores, la hipérbola $bc=P$ contiene infinitos puntos reales. Los puntos enteros positivos son exactamente los pares de divisores. Por ello un entero impar es compuesto si y solo si hay un vértice de la retícula impar sobre la curva con ambos factores mayores que 1.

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

### 3.4. Diferencias locales y filtros de bits

En la representación $P=B^2-h^2$, sea $e\in\{0,1\}$ el residuo permitido de $h^2$ módulo 4. Si $B^2-P\equiv e\pmod 4$, con $h=2j+e$:

$$H=\frac{B^2-P-e}{4},\qquad H=j(j+e).$$

En una sucesión $B=B_0+2s$ de igual paridad,

$$H_s=H_0+s(B_0+s).$$

Esto permite actualizaciones aditivas y filtros de cuadrados usando bits inferiores. Se registró en una conversación un ensayo de 5.000 impares hasta 10.001, sin errores, con 66,22 % de descartes por 8 bits inferiores; no se recuperó el programa exacto de aquel ensayo y no se toma como una medición independiente de esta versión.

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

## 5. Fases hiperbólicas y criterio de máximos

### 5.1. Dos señales recíprocas

La parametrización logarítmica simétrica es

$$u=\sqrt P e^t,\qquad v=\sqrt P e^{-t},\qquad uv=P.$$

Las señales son

$$S_+(t)=\sin^2\left(\frac{\pi\sqrt P}{2}e^t\right),\qquad S_-(t)=\sin^2\left(\frac{\pi\sqrt P}{2}e^{-t}\right),$$

$$\boxed{F_P(t)=S_+(t)S_-(t).}$$

Para excluir factores triviales se impone $u,v\ge3$, es decir, para $P\ge9$:

$$I_P=[-T_P,T_P],\qquad T_P=\ln\left(\frac{\sqrt P}{3}\right).$$

Se conservan los extremos (factor 3) y el centro (cuadrados perfectos).

**Teorema de colisión simultánea.** Para un entero impar $P\ge9$,

$$P\text{ compuesto}\iff\exists t\in I_P:\ F_P(t)=1.$$

**Demostración.** Cada señal pertenece a $[0,1]$; su producto vale uno únicamente cuando ambas valen uno. Como $\sin^2(\pi z/2)=1$ equivale a que $z$ sea un entero impar, ambos factores son impares mayores o iguales a 3. Su producto es $P$. Recíprocamente, cualquier factorización impar no trivial determina $t=\ln(u/\sqrt P)$ dentro de la ventana. Para primos, la continuidad y compacidad implican un máximo estrictamente menor que uno. $P=3,5,7$ se trata directamente.

Ejemplo: $P=91$ presenta máximos exactos en $t=\pm\ln(13/\sqrt{91})$; $P=97$ carece de ellos en su dominio no trivial.

### 5.2. Frecuencias, interferencia y simetría

Las fases del coseno asociado son $\phi_+=\pi u$, $\phi_-=\pi v$. Las frecuencias instantáneas (ciclos por unidad de $t$) son

$$f_+=u/2,\quad f_-=-v/2,\quad f_+|f_-|=P/4.$$

El producto es par: $F_P(t)=F_P(-t)$. El centro iguala las magnitudes de las frecuencias, no necesariamente las fases máximas. Los picos de ambas señales aparecen en

$$t_k^+=\ln\left(\frac{2k+1}{\sqrt P}\right),\quad t_j^-=-\ln\left(\frac{2j+1}{\sqrt P}\right).$$

Su diferencia es $\ln((2k+1)(2j+1)/P)$, cero exactamente en una factorización. Usando suma de cosenos:

$$S_++S_-=1-\cos(\pi\sqrt P\cosh t)\cos(\pi\sqrt P\sinh t).$$

$$F_P=\frac14\left[1-\cos(\pi u)-\cos(\pi v)+\tfrac12\cos(\pi(u+v))+\tfrac12\cos(\pi(u-v))\right].$$

En Lissajous, la colisión es el punto $(1,1)$. La simetría permite estudiar media ventana.

### 5.3. Ventanas y precisión

Se exploraron ventanas fijas en la coordenada del factor menor (por ejemplo [3,5] y [2,5; 5,5]) y ventanas variables alrededor de un centro. Una ventana parcial solo detecta factores que pertenecen a ella: no equivale a la búsqueda global. La observación «pico de la gris» debe especificar si el pico alcanza exactamente 1 o es solamente un máximo local.

Si un reloj entero $b$ no divide a $P$, $|R_b|\ge2$ y $W_P(b)\le\cos^2(\pi/b)$. La separación del máximo ideal puede ser del orden de $b^{-2}$. Una tolerancia fija en punto flotante puede confundir una casi colisión con una colisión real. Todo candidato encontrado numéricamente debe certificarse mediante enteros.

## 6. Familias vecinas y modelo gris, azul y naranja

### 6.1. Desplazamiento de fases

Para un desplazamiento par $d$ con $C=P-d>0$:

$$F_{P,d}(t)=\sin^2\left(\frac{\pi\sqrt C}{2}e^t\right)\sin^2\left(\frac{\pi\sqrt C}{2}e^{-t}\right).$$

Equivalentemente, desplazar la segunda fase por $\delta$ induce $C=Pe^{-\delta}$, con $t'=t+\delta/2$ y $\delta=\ln(P/C)$. Las curvas de enteros vecinos tienen sus propias ventanas; no predicen automáticamente las colisiones del entero original.

### 6.2. Las tres funciones (versión del 30/11)

En esta sección, para evitar mezclar ramas, se usa $u=\sqrt P e^{-|t|}$ y $v=P/u$. La curva **gris** es

$$F_P(u)=\sin^2(\pi u/2)\sin^2(\pi P/(2u)).$$

Para $\alpha=\pi\sqrt P e^t/2$, $\beta=\pi\sqrt P e^{-t}/2$,

$$F'_P(t)=\alpha\sin(2\alpha)\sin^2\beta-\beta\sin(2\beta)\sin^2\alpha.$$

En puntos positivos la estacionariedad equivale a $\alpha\cot\alpha=\beta\cot\beta$. Definiendo $a=\sin^2(\pi u/2)$ y $q=u^4/P^2=e^{-4|t|}$, la **azul corregida** es

$$\boxed{B_P(t)=\frac{a^2}{a+q(1-a)}.}$$

Se obtiene al cuadrar la condición estacionaria; pasa por los puntos estacionarios positivos de la gris, pero la igualdad gris-azul no garantiza por sí sola estacionariedad porque pierde información de signo. No se suma 1 a la azul.

La **naranja** es

$$\boxed{G_{P,D}(t)=\frac1{1+(2w^2/P)\cosh(2t)+w^4/P^2}}$$

con $w$ determinado implícitamente por

$$A=\frac2\pi\arctan(w/u),\qquad C=\frac2\pi\arctan(w/v),\qquad D=vA+uC-AC.$$

Para $D=0$, $w=0$ produce $G=1$. Para $D=2$ se estudia la solución positiva. La versión v0.1 tenía una familia racional similar pero todavía no vinculaba el parámetro con $D$.

### 6.3. Criterio propuesto (denominación de trabajo: Ley de Lugones)

Para un candidato impar $N$, se propone $P=N+2$, $D=2$, buscando

$$F_P(t)=B_P(t)=G_{P,2}(t)$$

 o, alternativamente, $B_P(t)=G_{P,2}(t)$ y $F'_P(t)=0$.

La identidad de la rama objetivo es

$$(u-A)(v-C)=P-(vA+uC-AC)=P-D=N.$$

Si los dos factores reconstruidos son enteros impares mayores que 1, hay una certificación de compositividad. **La equivalencia entre la triple coincidencia y una factorización no trivial no se ha demostrado.** Deben revisarse signos, otras ramas, condiciones de existencia de $w$, extremos y el falso indicio del centro: $F'_P(0)=0$ siempre por simetría.

### 6.4. Integración, energía, FFT y plegado

Con $\operatorname{Ci}$ la integral coseno:

$$\int S_+(t)dt=\tfrac t2-\tfrac12\operatorname{Ci}(\pi\sqrt P e^t)+K,$$

$$\int S_-(t)dt=\tfrac t2+\tfrac12\operatorname{Ci}(\pi\sqrt P e^{-t})+K.$$

El producto incluye además integrales de cosenos de funciones hiperbólicas. Se exploraron RMS, resta de envolventes, FFT, representación polar, plegado y superposición temporal. No se ha obtenido un umbral universal de área o energía que distinga ambos tipos de enteros. Una igualdad puntual no determina la integral de una ventana.

## 7. Primoide, grillas y deltas

### 7.1. Concepto de primoide

Se propone llamar **primoide** a una noción de primalidad relativa a una grilla, no necesariamente idéntica a la primalidad ordinaria. La definición formal sigue en desarrollo. Una forma de plantear el problema es fijar un paso $G>0$ y preguntar si una curva $xy=P$ intersecta la retícula $(G\mathbb Z)^2$:

$$(iG)(jG)=P\iff ij=P/G^2.$$

Si $P/G^2$ es entero, la factorización en índices de grilla es la factorización de ese entero. Para $G=1$ se recupera la retícula usual; para otras escalas, la condición cambia. En la variante unidimensional, $P/G\in\mathbb N$ expresa alineación con la grilla, no primalidad por sí sola. Hace falta fijar qué cuenta como factor trivial en cada escala.

### 7.2. Restos, deltas y rupturas

Para un candidato a divisor entero $b$:

$$\frac P b=\left\lfloor\frac P b\right\rfloor+\frac{P\bmod b}{b}.$$

La parte fraccionaria $r_b=(P\bmod b)/b$ mide la distancia vertical a la línea inferior de la retícula, en unidades de celda. Hay alineación exacta cuando $r_b=0$. Al recorrer $P$ con $b$ fijo, $r_b$ es periódico con período $b$; al variar $b$, no existe en general ese mismo período global.

Se exploraron histogramas de $\Delta x$, diferencias entre posiciones originales de la curva, rotaciones, integrales acumuladas de diferencias y normalización de posiciones a $[0,1]$. En una parametrización concreta, por ejemplo $x_j=P/j$,

$$x_j-x_{j+1}=\frac{P}{j(j+1)},$$

pero esto no debe confundirse con los deltas de redondeo a una grilla. La hipótesis de «ausencia de rupturas para primos» requiere definir exactamente qué ruptura se mide y cuál es su dominio. No se recuperó una definición única de los deltas usados en todos los gráficos históricos.

## 8. Homográfica fija y áreas discretas

### 8.1. Normalización universal

Mediante $u=x/\sqrt P$, $v=y/\sqrt P$ se lleva $xy=P$ a

$$uv=1,\qquad v=1/u,\qquad G=1/\sqrt P.$$

Toda la información discreta de $P$ reside en el paso de grilla; la curva es universal. El área de una celda es $1/P$.

El número de celdas completas, tomando columnas enteras y la altura inferior de la curva, es

$$C(P)=\sum_{j=1}^{P}\left\lfloor\frac Pj\right\rfloor
=2\sum_{j=1}^{\lfloor\sqrt P\rfloor}\left\lfloor\frac Pj\right\rfloor-\lfloor\sqrt P\rfloor^2.$$

Cada celda se identifica con un par $(i,j)$ tal que $ij\le P$. Por diferencia,

$$\boxed{C(P)-C(P-1)=\tau(P)},$$

donde $\tau$ es el número de divisores positivos. Para $P>1$ la primalidad equivale a una diferencia de 2. Esta es la conocida suma de divisores por el método de la hipérbola de Dirichlet. La expresión simétrica permite calcularla en $O(\sqrt P)$ términos; no se ha obtenido un método más rápido por esta vía.

### 8.2. Área continua y error de redondeo

Con la primera columna rectangular incluida, el área continua en coordenadas originales es

$$A(P)=P+\int_1^P\frac P x\,dx=P(1+\ln P).$$

En coordenadas normalizadas vale $1+\ln P$; el área escalonada es $C(P)/P$. Se distingue así el error de discretización de la integral continua. Por ejemplo, entre $G$ y $2G$, la integral de $1/u$ vale $\ln 2$, y la altura escalonada derecha en esa columna, en escala original normalizada, tiene área $\lfloor P/2\rfloor/P$. Para un área con escalón de altura constante $1/(2G)$ y ancho $G$, la pérdida continua ideal es $\ln2-1/2\approx0,193147$. Duplicada por simetría da $2\ln2-1\approx0,386294$, valor que apareció en los experimentos.

Las áreas continuas, sin un redondeo o condición modular, varían suavemente con $P$ y no distinguen directamente primalidad. Por ejemplo, el área de $P/x$ entre $P/2$ y $P$ es $P\ln2$ para cualquier $P>0$.

## 9. Factoriales, Wilson y normalizaciones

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

## 10. Dos homográficas candidatas y sus pendientes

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

## 11. Terminación binaria, logaritmos y restricciones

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

## 12. Modelo actual: eje Y fijo, eje X dependiente de n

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

## 13. Relojes de pendientes y reconstrucción de n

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

## 14. Complejidad y agenda de investigación

Sea $\ell=\lceil\log_2(P+1)\rceil$ la longitud binaria de entrada. Se distinguen los conteos de pasos aritméticos y la complejidad en bits.

| Método | Conteo orientativo | Estado |
|---|---|---|
| Caminata unitaria | $\Theta(P)$ pasos en peor caso | Exacta |
| Caminata agrupada / división de prueba | $O(\sqrt P)$ filas o divisiones | Exacta |
| Colisión de fases por enumeración del factor menor | $O(\sqrt P)$ candidatos | Exacta al certificar con enteros |
| Wilson modular directo | $O(P)$ multiplicaciones modulares | Exacto |
| Ceros binarios por popcount | $O(\ell)$ operaciones elementales de bits | Restricción exacta, no decide primalidad |
| Miller–Rabin | $O(\ell)$ multiplicaciones modulares por base | Test probabilístico en general; bases deterministas para rangos acotados |
| AKS | Polinómico en $\ell$ | Test determinista general |
| Selector por pendientes y relojes | Aún no establecido | Hipótesis algorítmica |

La evaluación exacta de una fase, la detección de una casi colisión y la certificación de que no existe colisión son tareas diferentes. No corresponde atribuir costo constante a un optimizador continuo ni al cálculo de un factorial real de precisión arbitraria. La elección de relojes basada solamente en la rama de Wilson que se quiere demostrar es circular.

### Agenda prioritaria

1. Formalizar el primoide y la definición de ruptura en una grilla.
2. Auditar la triple coincidencia gris/azul/naranja, incluidas ramas de signos y falsos positivos.
3. Estudiar firmas de residuos de $k_F$ que puedan calcularse sin formar $F$.
4. Diseñar un conjunto de relojes con período suficiente y analizar el costo real de obtener sus residuos.
5. Investigar cotas logarítmicas o racionales certificadas, y determinar si permiten excluir una rama sin recuperar todos los bits del factorial.
6. Comparar los resultados contra criba, Miller–Rabin y métodos de factorial modular, incluyendo semiprimos, cuadrados y compuestos con factores pequeños.
7. Documentar casos fallidos, precisión, número de operaciones y memoria; realizar una revisión bibliográfica antes de afirmar novedad.

**Pregunta actual:** ¿existe una forma económica de obtener una firma o fase que distinga las dos clases $k_F\equiv0,-1\pmod P$ sin calcular el factorial ni resolver de antemano la primalidad?

## 15. Código reproducible, cronología y fuentes

### 15.1. Verificación exacta de las construcciones principales

El siguiente código usa Python estándar y aritmética entera/racional. No busca picos con tolerancias flotantes. La versión con saltos de la caminata certifica factores; el test de Wilson aparece como referencia y no como algoritmo rápido.

```python
from math import isqrt, factorial, gcd, lcm
from fractions import Fraction


def primo_referencia(p):
    return p >= 2 and all(p % d for d in range(2, isqrt(p) + 1))


def prime_walk(p, saltos=True):
    if p < 2: return False
    if p == 2: return True
    if p % 2 == 0: return False
    B = isqrt(p) + (isqrt(p)**2 != p)
    n = B if B % 2 else B - 1
    x = n * (2*B-n)
    while n > 1:
        if x == p: return False
        if x < p:
            j = (p-x+2*n-1)//(2*n) if saltos else 1
            B += j
            x += 2*n*j
        else:
            y = 2*(B-n)
            n -= 2
            x -= 2*y+4
    return True


def colision_fase_exacta(p):
    # Para impares: ambos picos alcanzan 1 iff a y p/a son impares enteros.
    return any((p-a) % (2*a) == 0 for a in range(3, isqrt(p)+1, 2))


def celdas(p):
    s = isqrt(p)
    return 2*sum(p//j for j in range(1, s+1))-s*s


def ceros_binarios(p):
    a = p-1
    return a-a.bit_count()


def modelo_pendientes(p, n):
    a = p-1
    mt = Fraction(-n, a*a)
    ms = Fraction(-n, p*a)
    return mt, ms, ms % 1, Fraction(2*a, n), Fraction(2*p-1, n)


def restricciones_factoriales(p):
    assert p >= 7 and p % 2
    a = p-1
    z = ceros_binarios(p)
    v2a = (a & -a).bit_length()-1
    zk = z-2*v2a
    return 2**zk, 2**(zk+1)  # resto y modulo para k_F


def crt_par(r, m, s, n):
    g = gcd(m, n)
    if (s-r) % g:
        raise ValueError('residuos incompatibles')
    N = n//g
    t = ((s-r)//g * pow(m//g, -1, N)) % N if N > 1 else 0
    L = lcm(m,n)
    return (r+m*t) % L, L


if __name__ == '__main__':
    total = primos = 0
    for p in range(3, 100_000, 2):
        ref = primo_referencia(p)
        assert prime_walk(p) == ref
        assert colision_fase_exacta(p) == (not ref)
        total += 1
        primos += ref
    for p in range(3, 2_000, 2):
        assert prime_walk(p, saltos=False) == primo_referencia(p)
        assert (celdas(p)-celdas(p-1) == 2) == primo_referencia(p)
    for p in range(7, 150, 2):
        F = factorial(p-1)
        a = p-1
        assert F % (a*a) == 0
        k = F//(a*a)
        assert k % p == (p-1 if primo_referencia(p) else 0)
        r, m = restricciones_factoriales(p)
        assert k % m == r
        mt, ms, fase, xt, xs = modelo_pendientes(p, F)
        assert mt == -k and fase == Fraction(k % p, p)
        assert xs-xt == Fraction(1,F)
    assert crt_par(4,8,0,5) == (20,40)
    assert crt_par(20,40,0,7) == (140,280)
    assert crt_par(20,40,6,7) == (20,280)
    print(total, primos, total-primos, 'sin discrepancias')
```

### 15.2. Cronología reconstruida

| Fecha | Línea de trabajo |
|---|---|
| Mayo de 2026 | Colisiones de enteros, familias cuadráticas y caminata sobre factores impares |
| 25–28 de noviembre | Revisión de Prime Geometric Walk, completitud, saltos exactos, relojes y fases recíprocas |
| 28 de noviembre | Paper PRIME v0.1: 49.999 impares, sin discrepancias reportadas, con límites explícitos |
| 29–30 de noviembre | Ventanas, familias desplazadas, curvas gris/azul/naranja, propuesta de triple coincidencia |
| 1–4 de diciembre | Deltas, relojes no contiguos, primoide, grilla transformable y áreas de homográficas |
| 4–10 de diciembre | Wilson, factoriales, cubo y cuadrado unitario, $720/x$, familias $K=3$ y $K=1$, terminación binaria, pendientes e impactos |
| Hasta el 12 de diciembre | Corrección de normalización (Y fijo, X dependiente de n), reloj de pendiente residual y posibilidad de reconstruir n por frecuencias |

### 15.3. Fuentes del proyecto y antecedentes

- Ariel Lugones (Razolayer), *PRIME — Detección de primalidad mediante colisiones enteras, geometría hiperbólica y sincronización de fases*, v0.1, 28/11/2026. Archivo recuperado: `PRIME_Paper_v0.1.pdf`, 10 páginas. Fuente de las secciones 2–5 y parte de la 6, incluidos resultados experimentales históricos.
- *Modelo geométrico de primalidad — funciones gris, azul y naranja*, `funciones_gris_azul_naranja.md`, 30/11/2026. Fuente de la formulación de la sección 6.2–6.3.
- Conversaciones de investigación del proyecto PRIME de mayo a diciembre de 2026; especialmente homográficas, grillas y factoriales del 4–12 de diciembre. Fuente de las secciones 7–13. Se han reconstruido y corregido las deducciones cuando fue necesario.
- [Razolayer Integer Collision Method](https://github.com/Razolayer/razolayer-integer-collision-method). El paper v0.1 registra el objeto Git `941c5674`.
- [Prime Geometric Walk](https://github.com/Razolayer/prime-geometric-walk). El paper v0.1 registra el objeto Git `aa0ba48a` para `src/prime_walk.py`.
- Antecedentes clásicos: método de Fermat, suma de divisores de Dirichlet, teorema de Wilson, fórmula de Legendre, teorema chino del resto, función de Kempner/Smarandache y test de Miller–Rabin.
- Agrawal, Kayal y Saxena (2004), *PRIMES is in P*, Annals of Mathematics 160(2), 781–793. DOI: [10.4007/annals.2004.160.781](https://doi.org/10.4007/annals.2004.160.781).

**Alcance editorial:** esta compilación no es una transcripción literal de todos los chats, ni una auditoría actual de cada commit de GitHub. No se recuperaron todos los gráficos, scripts y documentos intermedios; se indican los puntos donde falta la formulación exacta. Los repositorios no fueron modificados. La prioridad bibliográfica de la combinación de métodos y cualquier ventaja de complejidad siguen pendientes de demostración. El ejemplo CRT de la sección 13.4 y la organización de las pruebas son desarrollos de consolidación de esta versión, no resultados atribuidos a una publicación anterior.

---

**Fin de la versión 0.2 — documento vivo.**

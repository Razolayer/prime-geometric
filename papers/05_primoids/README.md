# Paper V — Primoides, grillas transformables y áreas discretas

**Ariel Lugones (Razolayer) · PRIME Geometric**  
Manuscrito de trabajo, consolidación 0.3 · 13 de diciembre de 2026 · No revisado por pares.

Las secciones históricas reproducen el [documento maestro v0.2](../../archive/2026/PRIME_Investigacion_v0.2.md); los añadidos editoriales están señalados. Las equivalencias exactas no implican prioridad bibliográfica ni mejoras de complejidad.

## 7. Primoide, grillas y deltas

### 7.1. Concepto de primoide

Se propone llamar **primoide** a una noción de primalidad relativa a una grilla, no necesariamente idéntica a la primalidad ordinaria. La definición formal sigue en desarrollo. Una forma de plantear el problema es fijar un paso $G>0$ y preguntar si una curva $xy=P$ intersecta la retícula $(G\mathbb Z)^2$:

$$(iG)(jG)=P\iff ij=P/G^2.$$

Si $P/G^2$ es entero, la factorización en índices de grilla es la factorización de ese entero. Para $G=1$ se recupera la retícula usual; para otras escalas, la condición cambia. En la variante unidimensional, $P/G\in\mathbb N$ expresa alineación con la grilla, no primalidad por sí sola. Hace falta fijar qué cuenta como factor trivial en cada escala.


**Aclaración del autor (13/12/2026).** «El primoide indica primalidad proporcional a un tamaño de grilla dado». El concepto central es la primalidad dependiente de la escala, no una nueva clase absoluta de números. Como formalización candidata para una retícula cuadrada de paso físico $h>0$ y una magnitud de área $A>0$, se define el índice adimensional $n=A/h^2$. Cuando $n$ es un entero mayor que 1, la ausencia de pares de índices no triviales equivale a que $n$ sea primo. Por ejemplo, $A=28$ con $h=2$ da $n=7$, mientras que con $h=1$ da $n=28$. Si se usa una resolución de $g$ divisiones por unidad en vez del paso físico, entonces $h=1/g$ y $n=Ag^2$. Para una magnitud unidimensional la normalización correspondiente es $n=L/h$. Esta es una propuesta de formalización, no una definición definitiva atribuida al autor: queda por precisar si «proporcional» indica solamente esta dependencia de escala o también un indicador cuantitativo de grado de primalidad, y qué ocurre cuando $n$ no es entero. La escala debe fijarse independientemente para que la propiedad tenga contenido aritmético; elegirla retrospectivamente puede imponer cualquier índice deseado.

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

## Anexo recuperado: rejillas superpuestas, histogramas y óptica

Véase [la nota sobre las ramas de visualización](../../notes/visualization_branches.md). En ella se documentan el modelo de intervalos de una sola grilla (315 frente a 317) y la proyección óptica de la banda 17² ≤ P < 19². No deben confundirse con el historial acumulativo del Paper VI.

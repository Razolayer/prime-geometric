# Paper V — Sincronización de fases hiperbólicas y envolventes

[Español](README.md) · [English](README.en.md)

**Ariel Lugones (Razolayer) · PRIME Geometric**  
Manuscrito de trabajo, consolidación 0.3 · 13 de diciembre de 2026 · No revisado por pares.

Las secciones históricas reproducen el [documento maestro v0.2](../../archive/2026/PRIME_Investigacion_v0.2.md); los añadidos editoriales están señalados. Las equivalencias exactas no implican prioridad bibliográfica ni mejoras de complejidad.


## Prólogo — Nexo con PrimeWalk y los relojes (17/12/2026)

En el [Paper II](../02_geometric_walk/README.md) el error normalizado de la recta impar es $\rho_b=(P-x_0)/b=y_*-y_0$, donde $y_0$ es el vértice de ordenada par más cercano. El [Paper III](../03_modular_clocks/README.md) transforma esa distancia vertical en $W_P(b)=\cos^2(\pi\rho_b/2)$.

La curva gris amplía esa representación desde los candidatos discretos hacia un factor real positivo:

$F_P(u)=\sin^2(\pi u/2)\sin^2(\pi P/(2u)).$

En particular, para cada candidato impar entero $u=b$ del dominio no trivial, la primera fase es exactamente 1 y

$\boxed{F_P(b)=W_P(b)}.$

Así, los puntos de los relojes son muestras de la gris en las rectas impares del PrimeWalk. La segunda fase mide la proximidad del factor complementario a un impar; la primera permite extender el mismo criterio al continuo. En reciprocidad logarítmica ambas fases tienen roles simétricos. El máximo simultáneo de altura 1 equivale a una factorización no trivial; un máximo local menor que 1 o una coincidencia numérica de gris, azul y naranja no la certifica por sí mismo.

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

## Estado

Se conserva el nombre de trabajo «Ley de Lugones» para la hipótesis de triple coincidencia. La certificación exacta de una factorización recuperada es distinta de probar que todas las coincidencias reconstruyen factores o que todos los compuestos se detectan con un costo inferior a la división por tentativa. Deben estudiarse los signos descartados al cuadrar, extremos, centro simétrico y ventanas incompletas.


## Laboratorio interactivo

En el [laboratorio del Paper V](https://razolayer.github.io/prime-geometric/papers/05_phase_synchronization/) se pueden visualizar las tres curvas, las dos fases, la rama de factores corregidos y sus espectros FFT. Para P=93 y D=2 se selecciona un máximo interior numérico cercano a u=7,1183, con las tres alturas cercanas a 0,955856 y factores corregidos cercanos a 7 y 13; el producto entero 91 se verifica independientemente. La FFT usa muestras uniformes en la coordenada seleccionada, ventana Hann o rectangular y amplitud unilateral; se pueden superponer las señales. No se deduce un criterio de primalidad de las frecuencias ni se prueba la equivalencia de la triple coincidencia.


# Paper IV — Representación espectral de los números primos en bandas naturales

[Español](README.md) · [English](README.en.md)

**Ariel Lugones (Razolayer) · PRIME Geometric**  
Manuscrito de trabajo · 17 de diciembre de 2026 · No revisado por pares.

## Resumen

Se representa una criba de primos como un sistema de rechazo selectivo de frecuencias. En la coordenada recíproca del reloj impar, cada candidato P corresponde a una frecuencia f=P/2. Se definen bandas naturales entre cuadrados de primos consecutivos y se demuestra que la cobertura de los relojes hasta el primo inferior caracteriza exactamente los tonos primos de cada banda. Una máscara de peines periódicos se sintetiza por transformada inversa discreta y se recupera por FFT. No se propone una certificación independiente de la criba ni una mejora de complejidad.

## Prólogo — De la colisión geométrica a la separación de frecuencias

En el [Paper II](../02_geometric_walk/README.md), el PrimeWalk recorre familias de rectas impares y parábolas. Dividir el error horizontal P−x₀ por el coeficiente b de la recta x=b²+by produce una distancia vertical firmada ρ. El [Paper III](../03_modular_clocks/README.md) convierte esa distancia en W=cos²(πρ/2)=sin²(πP/(2b)); el máximo W=1 expresa la colisión exacta.

El cambio z=1/b convierte W en ½−½cos(πPz), una onda cuya frecuencia es f=P/2. La pregunta que motivó el experimento 007 es qué ocurre si, en vez de observar un solo P, se representan simultáneamente los candidatos de una banda de frecuencias y cada reloj elimina las colisiones que conoce. Los máximos de un reloj individual se traducen en el peine de exclusión de sus múltiplos; combinar los peines conserva únicamente los tonos sin colisiones.

El límite de cada banda no es una ventana arbitraria: lo determina el siguiente reloj primo que sería necesario para certificar sus compuestos.

## 1. Procedencia del experimento 007

**Procedencia.** La rama histórica «007 — Reconstrucción de primos mediante FFT» se discutió con relojes combinados el 27–28 de noviembre de 2026. Se recuperó el caso de los relojes $3,5,7,11,13,17,19$ y el intervalo $361\le P<529$, correspondiente a frecuencias $180,5\le f<264,5$ bajo $f=P/2$, incluyendo el ejemplo $P=367$, $f=183,5$. El script original de reconstrucción en una grilla común no está conservado; la implementación de este apartado es una reconstrucción explícita y reproducible del modelo de bandas y peines.

## 2. De los relojes a las bandas naturales

Sean $p$ y $q$ primos consecutivos impares. La banda natural del último reloj $p$ es

$$\boxed{p^2\le P<q^2,\qquad p^2/2\le f=P/2<q^2/2}.$$

Si $P$ impar dentro de esa banda es compuesto, tiene un factor primo menor o igual que $\sqrt P<q$; por consiguiente es uno de los relojes primos hasta $p$. Recíprocamente, un primo de la banda es mayor que todos los relojes cubiertos, y no colisiona con ninguno. Por lo tanto la ausencia simultánea de colisiones en **todos los relojes primos hasta $p$** caracteriza exactamente los primos de la banda. Esta es la condición de cobertura de la criba clásica; la FFT es su representación espectral.

| Último reloj $p$ | Siguiente $q$ | Banda de $P$ | Banda de $f$ |
|---:|---:|---:|---:|
| 3 | 5 | [9,25) | [4,5;12,5) |
| 7 | 11 | [49,121) | [24,5;60,5) |
| 19 | 23 | [361,529) | [180,5;264,5) |
| 29 | 31 | [841,961) | [420,5;480,5) |

## 3. Formación del peine y reconstrucción espectral

Si $P=2k+1$, el reloj $b$ colisiona cuando $P\equiv b\pmod{2b}$, es decir, cuando $k\equiv(b-1)/2\pmod b$. Cada reloj genera entonces un peine de exclusión de período $b$ en el índice de tonos (o en la frecuencia $f=k+1/2$). Para un conjunto de relojes activos $S$ se define

$$M(k)=\prod_{b\in S}\left(1-\mathbf 1_{\,k\equiv(b-1)/2\pmod b}\right).$$

La máscara es 1 para los tonos que sobreviven y 0 para los que colisionan. Para una reconstrucción local en la banda $p^2\le P<q^2$, hacemos $k_0=(p^2-1)/2$, $J=(q^2-p^2)/2$ y $L$ la menor potencia de dos mayor o igual que $J$. La secuencia $M_j=M(k_0+j)$, $0\le j<J$, se completa con ceros hasta $L$. Su señal compleja es

$$s_n=\frac1L\sum_{j=0}^{L-1}M_j e^{2\pi i jn/L},\qquad 0\le n<L.$$

Esta IFFT sintetiza el peine conjunto en banda base. La FFT de $s_n$ recupera $M_j$ (hasta precisión numérica); a cada bin se le asigna la frecuencia física $f_j=p^2/2+j$ y el entero $P_j=p^2+2j$. Es importante explicitar el desplazamiento de frecuencia y el sentido de la reconstrucción: las restricciones de los relojes construyen la máscara. La FFT no descubre primos independientemente de ellas ni reemplaza la criba. No se afirma que esta implementación sea idéntica al experimento histórico de grilla común.

Si se desactiva un reloj anterior a $q$, los compuestos que solo colisionaban con ese reloj pueden sobrevivir. Con los siete relojes hasta 19, aparecen los 27 primos de [361,529). Al desactivar el 19, sobreviven también 361 y 437; estos son falsos positivos de la firma incompleta. La garantía general termina antes del cuadrado del primer primo omitido. El ejemplo 907 cae en [841,961) y se muestra en $f=453,5$.

El [laboratorio interactivo, modo FFT por bandas](https://razolayer.github.io/prime-geometric/papers/04_spectral_sieve/#fft-bandas) permite elegir 24 bandas hasta la del reloj 97, activar o desactivar cada reloj, observar los peines, consultar la señal sintetizada, su FFT y los tonos verificados. El verificador contrasta 5096 posiciones impares, omisiones individuales y la transformada contra una DFT directa. La clasificación exacta de los tonos se comprueba por divisibilidad, y la reconstrucción visual se evalúa aparte.

## 4. Reproducibilidad y alcance

- [Laboratorio interactivo](https://razolayer.github.io/prime-geometric/papers/04_spectral_sieve/).
- [Modelo numérico](../../assets/js/spectral-math.js) y [verificador](../../tests/verify_spectral_lab.cjs): ejecutar `node tests/verify_spectral_lab.cjs`.
- La cobertura exacta es una propiedad de la criba de Eratóstenes. La FFT reconstruye una máscara ya construida; la comparación con la divisibilidad se conserva como control independiente.
- El costo de producir la máscara y de transformarla debe incluirse al comparar algoritmos. No se ha demostrado que el modelo supere a una criba clásica.
- La FFT de las tres curvas del [Paper V](../05_phase_synchronization/README.md) usa una señal distinta: allí se analizan muestras de curvas hiperbólicas, no una máscara de números impares.

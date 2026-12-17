# PRIME Geometric — Laboratorios interactivos

Los archivos `index.html` acompañan los manuscritos Markdown, que se mantienen como fuente de las afirmaciones matemáticas. No requieren bibliotecas JavaScript externas ni una compilación.

## Abrir localmente

Desde la raíz del repositorio:

```bash
python -m http.server 8000
```

Abrir `http://localhost:8000/`. También se puede abrir `index.html` directamente en un navegador. Los enlaces a los manuscritos apuntan al repositorio público y requieren conexión a Internet.

## Publicación

El [portal publicado](https://razolayer.github.io/prime-geometric/) usa GitHub Pages desde la carpeta raíz de la rama principal. La configuración de publicación está activada en el repositorio. El archivo `.nojekyll` conserva los archivos estáticos tal como se escribieron.

## Paper I — Colisiones enteras

- Entero P entre 2 y 1.000.000; ejemplos de primo, compuesto y cuadrado perfecto.
- Plano de factores y plano de Fermat; relación exacta entre las coordenadas.
- Escala geométrica 1:1 activada inicialmente; puede desactivarse para ajustar cada eje por separado.
- Retícula de impares para P impar o retícula completa; los pares para P par se comprueban en la completa.
- Selección y reproducción del recorrido, zoom, desplazamiento y lista de impactos.
- Exportación CSV con valores racionales exactos.
- La clasificación recorre los candidatos mediante enteros: las muestras y los píxeles del dibujo no certifican primalidad.

No se atribuye a la representación una mejora de complejidad respecto de división de prueba.

## Prueba reproducible

```bash
node tests/verify_collision_lab.cjs
```

La prueba contrasta pares de factores, coeficientes racionales, la identidad de Fermat, restos, distancias y CSV para P entre 2 y 2500. Los valores se calculan con enteros dentro del límite seguro definido por el laboratorio. Las coordenadas de visualización se representan en punto flotante.

## Paper II — PrimeWalk

- Entero impar P entre 3 y 99.999. La vista de parábolas muestra las dos ramas y sus vértices; el semiplano y < 0 no forma parte de la caminata histórica.
- Caminata unitaria, saltos agrupados sobre la misma recta, evaluación directa de las intersecciones superiores por familia.
- Navegación temporal, reproducción, zoom, escala 1:1 opcional, seguimiento de estado, selección de puntos y CSV.
- Historial del error, tabla de estados y comparación de cantidades. Para 907 son 137 movimientos unitarios, 26 movimientos agrupados y 15 familias examinadas (incluye la inicial n=31; n=1 es límite, no evaluación).

Para verificar el modelo y la equivalencia de sus estados terminales, ejecutar:

```bash
node tests/verify_walk_lab.cjs
```

La prueba cubre los 5000 impares de 3 a 10001; la modalidad directa usa división entera por familia, y no demuestra una mejora asintótica frente a la división de prueba.

## Paper III — Relojes modulares

- P impar de 3 a 99.999; relojes impares hasta la raíz o rangos de exploración hasta 999. La clasificación se calcula únicamente con candidatos hasta la raíz y residuos exactos.
- Vistas en b y z=1/b, bandas de residuos de magnitud 2, 4, 6 y 8, señal continua con límite de densidad visual y gráfico del residuo firmado.
- Reloj circular seleccionado, avance de P de dos en dos, un período del reloj y firma conjunta con períodos mínimos y finos diferenciados. La firma fina incluye módulo 4 y los módulos b² seleccionados; 1807 y 907 comparten firma fina para 2, 3 y 5, pero no primalidad.
- Zoom centrado, selección de reloj, ejemplos y CSV. Los gráficos de onda no sustituyen la comprobación entera.

```bash
node tests/verify_clock_lab.cjs
```

Verifica 5000 enteros impares (161.749 relojes), períodos, simetrías de amplitud, frecuencias y contraejemplos de firmas.

## Paper IV — Criba espectral de primos por bandas naturales

- 24 bandas entre cuadrados de primos consecutivos, desde 3→5 hasta 97→101; 5096 posiciones impares. Cada reloj primo activo elimina un peine de período b en el índice de frecuencia.
- Selección de relojes, cobertura de la banda, máscara de supervivencia, síntesis compleja por IFFT, recuperación de tonos por FFT, inspección de candidato, verificación entera y CSV. Las frecuencias físicas se recuperan por desplazamiento desde la banda base; no se confunde este espectro con la FFT de las curvas del Paper V.
- Ejemplos 367 y 907; al omitir el 19 en la banda 19→23 aparecen los compuestos 361 y 437. La certificación depende de la cobertura de los relojes, no de los picos FFT por sí solos.

```bash
node tests/verify_spectral_lab.cjs
```

## Paper V — Sincronización de fases

- P impar de 11 a 99.999 y D=0,2,4. Se distingue P base de N=P−D; dominio no trivial 3≤u≤√P, mitad por simetría. No se incluye P=9 porque su ventana tiene longitud cero para FFT.
- Ecuaciones gris, azul corregida y naranja del manuscrito. Se resuelve w por bisección monotónica: D(w) crece de 0 a u+v−1, por lo que las tres opciones tienen solución única en el dominio.
- Ventanas ajustables en u y |t|, zoom, dos fases, factores exactos de P y máximos interiores de la gris aproximados; selección de punto y valores corregidos.
- FFT radix-2 real sobre 512–8192 muestras uniformes de la coordenada activa; ventana Hann o rectangular, quitar media, amplitud unilateral corregida por ganancia coherente, escala dB, superposición F/B/G, cursores, picos locales y CSV. La resolución y Nyquist dependen de la ventana. No es PSD ni prueba de primalidad.
- Ejemplo inicial P=93,D=2: máximo interior cercano a u=7,1183 y altura 0,955856, rama corregida 7 y 13. Se distingue esta coincidencia numérica de la comprobación entera N=91=7×13; la equivalencia propuesta sigue abierta.

```bash
node tests/verify_phase_lab.cjs
```

Prueba 15.045 puntos geométricos, restricciones de la naranja, colisiones exactas, reconstrucción de N=91, tonos sintéticos, normalización de ventanas, DFT directa y muestreo uniforme. Los Papers II, III y V conectan explícitamente el residuo normalizado con los vértices del PrimeWalk y la fase de la gris.

## Papers VI–XII — Primera versión bilingüe

- [Paper VI — Primoides y grillas](papers/06_primoids/index.html) ([EN](papers/06_primoids/index.en.html)): escala, colisiones y áreas discretas.
- [Paper VII — Impactos históricos](papers/07_hyperbolic_impacts/index.html) ([EN](papers/07_hyperbolic_impacts/index.en.html)): direcciones racionales y primera aparición.
- [Paper VIII — Invariantes modulares](papers/08_modular_invariants/index.html) ([EN](papers/08_modular_invariants/index.en.html)): intervalos exactos y MCD.
- [Paper IX — Geometría de Wilson](papers/09_geometric_wilson/index.html) ([EN](papers/09_geometric_wilson/index.en.html)): áreas, fases, tangentes y secantes.
- [Paper X — Geometría factorial](papers/10_factorial_geometry/index.html) ([EN](papers/10_factorial_geometry/index.en.html)): rectángulos de área 1 y límite de Wallis.
- [Paper XI — Compactación factorial](papers/11_factorial_information_compression/index.html) ([EN](papers/11_factorial_information_compression/index.en.html)): firmas modulares y extracción de cuadrados.
- [Paper XII — Aliases y criba parabólica](papers/12_aliasing_parabolic_sieve/index.html) ([EN](papers/12_aliasing_parabolic_sieve/index.en.html)): ramas enteras y relojes por banda.

Gráficos Canvas y controles independientes, con matemáticas compartidas en `assets/js/research-math.js`. Las áreas factoriales, MCM y extracciones se calculan con BigInt; el resto exacto se conserva antes de convertir valores para el gráfico. Las visualizaciones no constituyen algoritmos de primalidad competitivos.

```bash
node tests/verify_research_labs.cjs
```

9.533 comprobaciones de áreas discretas, primera aparición, invariante modular, Wilson, Wallis, conservación de restos y criba parabólica; más los verificadores de los cinco laboratorios originales.

## Plantilla para laboratorios sucesivos

- `papers/NN_tema/index.html`: interfaz y explicación del experimento.
- `assets/css/prime.css`: diseño reutilizable y adaptable a pantallas pequeñas.
- `assets/js/`: modelo matemático separado de la visualización.
- `tests/`: validación del modelo, controles y contraejemplos.
- `index.html`: añadir enlace al laboratorio cuando esté disponible.

Un laboratorio debe distinguir los resultados demostrados, resultados experimentales e hipótesis; no sustituye el manuscrito ni una prueba matemática.





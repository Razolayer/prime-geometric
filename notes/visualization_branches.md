# Ramas de visualización recuperadas (13/12/2026)

## 1. Una sola grilla: 315 frente a 317

El archivo histórico interactivo_dx_homografica.html usa, para P impar, los conjuntos de posiciones sobre y=1/x:

$$X_A=\{a/\sqrt P: a\text{ impar},1\le a\le\sqrt P\},\qquad X_B=\{\sqrt P/b:b\text{ impar},\sqrt P\le b\le P\}.$$

Ordena la unión, elimina duplicados con tolerancia flotante y calcula diferencias horizontales consecutivas. Una coincidencia entre las familias equivale a ab=P. El número de colisiones reportado incluye el factor trivial a=1; se debe restar ese caso para contar colisiones no triviales. Este modelo NO es el estado histórico S_T del Paper VI.

Datos del CSV recuperado Resumen_histograma_intervalos_315_vs_317.csv:

| P | Verticales | Horizontales | Puntos únicos | Intervalos | Colisiones con trivial | Δx mínimo | Δx máximo |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 315 | 9 | 149 | 152 | 151 | 6 | 0.0003600231117054445 | 0.08896360576089657 |
| 317 | 9 | 150 | 158 | 157 | 1 | 0.0003566069563820662 | 0.08924558303140284 |

315=3²·5·7, 317 es primo. El contraste visual no establece un umbral universal de histogramas. La versión exacta puede trabajar con posiciones elevadas al cuadrado (a²/P y P/b²); esa métrica no es Δx.

## 2. Proyección óptica: banda 17–19

Se inspeccionaron tres SVG históricos: PRIME_banda_17_19.svg, PRIME_banda_17_19_cilindros.svg y PRIME_17_19_fotografia_homografica.svg. Sus diagramas cubren 289≤P<361, con a impar de 3 a 17. A partir del punto normalizado (a/√P,√P/a), el cociente x/y=a²/P define una dirección angular desde el eje Y.

$$\theta_1=\arctan(a^2/361),\qquad\theta_2=\arctan(a^2/289).$$

El modelo de cartón plano emplea una rendija entre d·a²/361 y d·a²/289, y una pantalla a distancia L entre L·a²/361 y L·a²/289. El dibujo usa d=1.4 y L=3; el corte cilíndrico usa radios 1.30 m y 2.95 m. El modelo es de óptica geométrica, sin difracción ni espesor del cartón. La fotografía homográfica utiliza escalas gráficas distintas en los ejes. La banda representa posibles direcciones continuas, no solamente colisiones enteras. Un rayo no certifica por sí solo que a divide a P.

Esta es una rama experimental de representación y no una demostración de un dispositivo físico que decida primalidad. Los SVG originales y el HTML no se han incorporado a este commit; se preservan en los archivos locales de la conversación.

## 3. Distinciones necesarias

- Impacto en una grilla individual: intersección vertical/horizontal para un P fijo.
- Impacto histórico: dirección de un par coprimo cuyo producto no supera T.
- Δx, Δq (q=x²), Δt (t=1/q) y longitud integral de arco son magnitudes distintas.
- Densidad de puntos o coincidencias de fase no equivale a certificación de primalidad sin una demostración de cobertura.

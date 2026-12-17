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

## Plantilla para laboratorios sucesivos

- `papers/NN_tema/index.html`: interfaz y explicación del experimento.
- `assets/css/prime.css`: diseño reutilizable y adaptable a pantallas pequeñas.
- `assets/js/`: modelo matemático separado de la visualización.
- `tests/`: validación del modelo, controles y contraejemplos.
- `index.html`: añadir enlace al laboratorio cuando esté disponible.

Un laboratorio debe distinguir los resultados demostrados, resultados experimentales e hipótesis; no sustituye el manuscrito ni una prueba matemática.

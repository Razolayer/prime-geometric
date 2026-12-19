# Último resultado — Q01

Validado en el entorno de cálculo de ChatGPT (no en la PC de Ariel). El script `../weighted_staircase.py` genera los PNG y el JSON.

- 1–10 columnas: enumera hasta 1.048.576 firmas en una dimensión, todas las alturas enteras esperadas y exactamente cuatro impactos uniformes por dimensión. No es una prueba general de unicidad de los impactos.
- m=3: 64 firmas, 28 alturas, rango 0–6,75.
- m=6: 4.096 firmas, 109 alturas, impactos 0, 1365, 2730, 4095.
- 30.948 coordenadas de ventanas verificadas con fracciones exactas.
- Ninguna decisión de colisión usa floats.
- [Datos](Q01.json), [diagonales](Q01.png), [ventanas](Q01_windows.png).

Q02 sigue pendiente. No se han ejecutado benchmarks de factorización.

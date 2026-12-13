# Reproducción — 2026-12-13, geometría factorial

Ejecutado en Python 3 con mpmath, 260 cifras de trabajo. Comando:
`python tests/verify_factorial_geometry.py`

```
Exact identities: OK
Wallis limit angle: 51.41417398639527701554896
P, absolute error, recovered
7 5.0603541893075e-7 True
11 0.00010957046723379 True
13 0.0045063334482455 True
14 0.034911303042943 True
15 0.3018210149528 True
16 2.88380541123 True
17 30.203285487855 False
23 195976913.78526 False
100 5.554346476355e+138 False
RSA-100 factorial exponent: 150354647082057176917008543992917689050019043560350702533666843816087419807489539717158510770848465079
RSA-100 leading log10 absolute Stirling error: 150354647082057176917008543992917689050019043560350702533666843816087419807489539717158510770848464381
```

Las pruebas de identidades se realizan con fracciones exactas; el redondeo y el exponente se evalúan numéricamente. El último exponente estima la magnitud del error a partir del primer término omitido; no es un cálculo del factorial completo. No se mide tiempo de ejecución ni se reclama mejora algorítmica.

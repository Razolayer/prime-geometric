1. Desde `local-test/`, ejecutá:

   ```bash
   python -m pip install numpy gmpy2
   python seven_families.py --self-test
   python rest_twelfths.py --self-test
   python rest_twelfths.py --scan-blocks 9 --binary-max 96 --digit-max 12 --validate-blocks 11 --validate-max-p 200000 --validate-top 12 --output results/local --revision $(git rev-parse HEAD)
   ```

2. Subí `results/local/Q11_rest_twelfths.json` a GitHub.

3. Ejecutá:

   ```bash
   python seven_families.py --max-n 1000000 --sieve-bound 200000 --workers 0 --chunk 16 --rounds 25 --hours 24 --output results/local --revision $(git rev-parse HEAD)
   ```

4. Conservá el proceso activo hasta que termine o alcance su límite de tiempo. Subí `results/local/Q10_seven_families.json` a GitHub al terminar. Si se interrumpe, volvé a ejecutar el mismo comando para reanudar desde el checkpoint.

5. Devolvé los tiempos, resultados, frontera alcanzada y errores. No avances a otra tarea.

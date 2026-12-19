1. Desde `local-test/`, ejecutá:

   ```bash
   python diagonal_factor_bridge.py --small-max 2000000 --grid-P-max 10000 --grid-cap 10000000 --grid-budget 1000000000 --samples 1024 --trial-bound 1000000 --workers 8 --output results/local --revision $(git rev-parse HEAD)
   ```

2. Conservá el proceso activo hasta que termine.
3. Subí todos los archivos `results/local/Q09*.json` a GitHub.
4. Devolvé tiempos, salida y errores. No avances a otra tarea.

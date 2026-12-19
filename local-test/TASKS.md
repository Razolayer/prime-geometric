1. Desde `local-test/`, ejecutá:

   ```bash
   python rational_families.py --deep-d 511 --deep-k 10 --deep-r 200000 --deep-radius 64 --wide-d 127 --wide-k 8 --wide-r 20000 --wide-radius 2048 --workers 8 --reference results/local/Q05.json --output results/local --revision $(git rev-parse HEAD)
   ```

2. Devolvé la salida de consola, tiempo y errores.
3. Subí todos los archivos `results/local/Q06*.json` a GitHub.
4. No avances a otra tarea.

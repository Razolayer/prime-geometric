1. Desde `local-test/`, ejecutá:

   ```powershell
   python -m pip install numpy
   python parabolic_families.py --self-test
   python parabolic_families.py --max-mod 1200 --max-a 128 --score-bound 97 --top 120 --per-size 6 --min-p 100000 --max-p 999999999 --holdout-min 1000000000 --holdout-max 9999999999 --vertex-cap 5000000 --chunk 250000 --sieve-bound 997 --samples 1024 --workers 0 --hours 12 --output results/local --revision $(git rev-parse HEAD)
   ```

2. Conservá el proceso activo hasta que termine o alcance su límite de tiempo. Si se interrumpe, repetí el mismo comando para reanudar.

3. Comprimí los perfiles:

   ```powershell
   python -c "import gzip,pathlib; [(p.with_suffix('.json.gz').write_bytes(gzip.compress(p.read_bytes(),compresslevel=6))) for p in pathlib.Path('results/local').glob('Q12_profiles_*.json')]"
   ```

4. Subí `results/local/Q12_parabolic_families.json` y `results/local/Q12_profiles_*.json.gz` a GitHub. Conservá los checkpoints localmente.

5. Devolvé los tiempos, cantidad de familias, trabajos completados, resultados y errores. No avances a otra tarea.

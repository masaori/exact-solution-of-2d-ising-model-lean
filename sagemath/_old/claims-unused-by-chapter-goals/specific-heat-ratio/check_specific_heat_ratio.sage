# 参照用: 係数 8/π の極限の数値検算。本文の到達点には使わない。
import os
_dir = os.path.dirname(os.path.abspath(__file__)) if '__file__' in dir() else '.'
load(os.path.join(_dir, '../../../check/055_claim_critical_point/_prelude.sage'))
print()
print("=== 臨界点への近づき方を変えても対数発散: f''/log(1/|K-K_c|) -> 8/pi ===")
print(f"  8/pi = {mp.nstr(8/PI, 12)}")
print("  注: mpmath の作業精度は dps=40 なので |K-K_c| は 1e-24 までしか下げない")
print("      （それ以上下げると K_c +- dK が K_c と区別できず、値が壊れる）。")
ok = True
prev_ratio = None
for e in [3, 6, 12, 18, 24]:
    dK = mp.mpf(10) ** (-e)
    row = []
    for s in [1, -1]:
        K = KC + s * dK
        row.append(mp.diff(f_free, K, 2) / mp.log(1 / dK))
    bound = 49 / mp.log(1 / dK)     # specific_heat_log_divergence から出る誤差限界
    good = all(abs(r - 8 / PI) <= bound for r in row)
    inc = prev_ratio is None or min(row) > prev_ratio
    print(f"  |K-K_c|=1e-{e:<3}: 比 (K>K_c) {mp.nstr(row[0], 12)}, (K<K_c) {mp.nstr(row[1], 12)}, "
          f"|比 - 8/pi| <= 49/log(1/|K-K_c|) = {mp.nstr(bound, 6)}: {good}, 単調増加: {inc}")
    ok = ok and good and inc
    prev_ratio = min(row)
print(f"  すべての段で理論限界内かつ 8/pi へ単調に近づく  -> {'PASS' if ok else 'FAIL'}")

print("RESULT: PASS" if ok else "RESULT: FAIL")

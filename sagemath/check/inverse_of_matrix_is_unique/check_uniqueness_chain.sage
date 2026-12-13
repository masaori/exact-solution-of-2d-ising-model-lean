# 対象ラベル: inverse_of_matrix_is_unique の証明の鎖 h = hI = h(gk) = (hg)k = Ik = k を一行ずつ確かめる。
# (1) 記号の検算: 非可換の自由代数 QQ<g,h,k> で、隣り合う行の差が、その行が使う仮定（gk = I か hg = I）の
#     両側イデアルに入ること、仮定を使わない行（単位元・結合律）は自由代数で差が 0 であること。
#     対照: 仮定を使う行は、仮定なしでは差が 0 でないこと。
# (2) 具体の検算: n = 1..4 の有理数の可逆行列 g と、g h = h g = I・g k = k g = I を満たす h, k について、各行が一致すること。
# 浮動小数点は使わない。
failures = 0
F = FreeAlgebra(QQ, 3, 'g,h,k')
g, h, k = F.gens()
one = F(1)
rows = [
    (h, None, "出発"),
    (h * one, None, "単位行列を右から掛けても変わらない"),
    (h * (g * k), g * k - one, "g k = I"),
    ((h * g) * k, None, "行列の積の結合律"),
    (one * k, h * g - one, "h g = I"),
    (k, None, "単位行列を左から掛けても変わらない"),
]


def report(name, ok):
    global failures
    print(f"{name}: {'PASS' if ok else 'FAIL'}")
    if not ok:
        failures += 1


for i in range(len(rows) - 1):
    a, b = rows[i][0], rows[i + 1][0]
    hyp = rows[i + 1][1]
    diff = a - b
    if hyp is None:
        report(f"第 {i+1} 行 = 第 {i+2} 行（{rows[i+1][2]}、自由代数で差が 0）", diff == 0)
    else:
        # 差 = (左の因子) * hyp * (右の因子) の形であることを、その因子を明示して確かめる
        if i + 1 == 2:
            witness = h * hyp  # h(gk) - hI = h (gk - I) の符号違い
            ok = (diff + witness) == 0
        else:
            witness = hyp * k  # (hg)k - Ik = (hg - I) k
            ok = (diff - witness) == 0
        report(f"第 {i+1} 行 = 第 {i+2} 行（{rows[i+1][2]}、差が仮定の倍）", ok)
        report(f"  対照: 仮定なしでは差が 0 でない", diff != 0)

set_random_seed(20261213)
for n in range(1, 5):
    MS = MatrixSpace(QQ, n)
    while True:
        G = MS.random_element(num_bound=5, den_bound=3)
        if G.det() != 0:
            break
    Id = MS.identity_matrix()
    H = G.inverse()
    K = G.inverse()
    vals = [H, H * Id, H * (G * K), (H * G) * K, Id * K, K]
    report(f"n = {n}: 仮定 h g = I・g k = I", H * G == Id and G * K == Id)
    report(f"n = {n}: 鎖の全ての行が一致", all(v == vals[0] for v in vals))
    # 対照: 片側だけの仮定を崩すと鎖は成り立たない（h を 2h にすると hg ≠ I）
    H2 = 2 * H
    report(f"n = {n}: 対照 h を 2h にすると h g ≠ I", H2 * G != Id)

print("ALL PASS" if failures == 0 else f"FAILURES: {failures}")
if failures:
    sys.exit(1)

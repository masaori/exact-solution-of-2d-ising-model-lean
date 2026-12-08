# 対象ラベル: anticommutator_of_hat_Z_Y
# 準備 2 の二つの鎖を一行ずつ確かめる。
# - 実数の鎖（12 等号）: π・μ・ν・M・j を不定元にした QQ 上の有理関数体で各行を組み、隣と比べる。
#   θ_μ = 2πμ_R/(M_col)_R（def_theta_integer_momentum）、κ_R = -(μ_R + ν_R) は ι_{Z→R} が和と零を保つことによる像の式。
#   κ_R をこの式で作るので、κ_R を置く行（-(-(μ+ν)) = -κ_R）の比較は作り方で自明である。
#   有理関数体は結合律・交換律で並べ替えた式を同じ元にするので、並べ替えだけの行の比較も中身を持たない。
# - 複素数の鎖（5 等号）: ℂ を本文どおり実数の対で持ち（complex_as_real_pairs.sage）、同じ有理関数体の上で各行を組み、隣と比べる。
#   -1_C は 1_C + w = 0_C の解として作り、-i := (-1_C)i を組むのに使う。
# 対照: θ を半整数運動量 2π(μ-1/2)/M にすると、実数の鎖の右辺 -(2πjκ/M) と一致しない。
load("../../_shared/complex_as_real_pairs.sage")

F = FractionField(PolynomialRing(QQ, ['pi_', 'mu', 'nu', 'M', 'j']))
pi_, mu, nu, M, j = F.gens()
th = lambda m: 2 * pi_ * m / M                 # def_theta_integer_momentum の θ_m
kappa_R = -(mu + nu)                           # κ_R
y = 2 * pi_ * j * kappa_R / M                  # y_j

real_lines = [
    j * th(mu) + j * th(nu),
    j * (th(mu) + th(nu)),
    j * (2 * pi_ * mu / M + 2 * pi_ * nu / M),
    j * ((2 * pi_ * mu + 2 * pi_ * nu) / M),
    j * (2 * pi_ * (mu + nu) / M),
    j * (2 * pi_ * (-(-(mu + nu))) / M),
    j * (2 * pi_ * (-kappa_R) / M),
    (j * (2 * pi_ * (-kappa_R))) / M,
    (j * (-(2 * pi_ * kappa_R))) / M,
    (-(j * (2 * pi_ * kappa_R))) / M,
    (-((j * 2 * pi_) * kappa_R)) / M,
    (-((2 * pi_ * j) * kappa_R)) / M,
    -(2 * pi_ * j * kappa_R / M),
]
assert len(real_lines) == 13   # 証明の 12 等号
for t in range(len(real_lines) - 1):
    assert real_lines[t] == real_lines[t + 1], ("real", t)
# 対照: 半整数運動量の角度では右辺と一致しない
assert j * (2 * pi_ * (mu - QQ(1) / 2) / M) + j * (2 * pi_ * (nu - QQ(1) / 2) / M) != real_lines[-1]
print("  real chain: 12 equalities hold in QQ(pi, mu, nu, M, j)")

iF = (F(0), F(1))
oneF = iota(1, F)
minus_one = (F(-1) - F(0), F(0) - F(0))         # 1_C + w = 0_C の解
assert cc_add(oneF, minus_one) == (F(0), F(0))
assert minus_one == iota(-1, F)
minus_i = cc_mul(minus_one, iF)                 # multiply_by_minus_one: -i := (-1_C)i
xm, xn = j * th(mu), j * th(nu)
cx_lines = [
    cc_add(cc_mul(minus_i, iota(xm, F)), cc_mul(minus_i, iota(xn, F))),
    cc_mul(minus_i, cc_add(iota(xm, F), iota(xn, F))),
    cc_mul(minus_i, iota(xm + xn, F)),
    cc_mul(minus_i, iota(-y, F)),
    cc_neg(cc_mul(iF, iota(-y, F)), F),           # negative_i_times_complex_is_negation_of_i_times（z → (-y_j)_C）
    cc_mul(iF, iota(y, F)),                       # negation_of_i_times_negated_real_is_i_times（θ → y_j）
]
assert len(cx_lines) == 6    # 証明の 5 等号
for t in range(len(cx_lines) - 1):
    assert cx_lines[t] == cx_lines[t + 1], ("complex", t)
assert cc_mul(minus_i, iota(y, F)) != cx_lines[-1]   # 対照: 符号を落とした (-i)(y_j)_C
print("  complex chain: 5 equalities hold on real pairs over QQ(pi, mu, nu, M, j)")
print("RESULT: PASS")

# 対象ラベル: recover_Z_Y_from_hat_Z_Y
# 準備 1 の実数の鎖（3 等号）と、準備 3 の二つの鎖を一行ずつ確かめる。
# - 準備 1（3 等号）: π・μ・l・M を不定元にした QQ 上の有理関数体で l_R θ_{μ_Z} = l_R·(2πμ_R/(M_col)_R) = … = 2πμ_R l_R/(M_col)_R を組み、
#   隣と比べる。最後の値が exp_sum の指数 2πiμl/N の実数部分 2πμl/N と同じ元であること（準備 1 の読み）も確かめる。
#   有理関数体は a·(b/c) = ab/c と交換律で並べ替えた式を同じ元にするので、この鎖の比較は中身を持たず、値が通ることを見るだけである。
# - 準備 3 の実数の鎖（4 等号）: x・j・k を不定元にした QQ 上の有理関数体で各行を組み、隣と比べる。j_R・k_R は (j_Z)_R・(k_Z)_R と同じ不定元で、
#   ι_{Z→R} が差を保つ最後の行（inclusion_zz_to_rr_preserves_difference を右辺から左辺へ。中身は sagemath/check/inclusion_zz_to_rr_preserves_difference）は (j - k)_R を j - k として作るので作り方で自明である。有理関数体は分配律・
#   -(ab) = (-a)b で並べ替えた式を同じ元にするので、この鎖の比較は中身を持たず、値が通ることを見るだけである。
# - 準備 3 の複素数の鎖（5 等号）: ℂ を本文どおり実数の対で持ち（complex_as_real_pairs.sage）、同じ有理関数体の上で各行を組み、隣と比べる。
#   -i は multiply_by_minus_one どおり (-1_C)i、-1_C は inclusion_rr_to_cc の像 (-1)_C として作る。
#   1 行目の negative_i_times_complex_is_negation_of_i_times（z → (k_R x)_C）と 2 行目の i_times_negated_real_is_negation_of_i_times
#   （θ → k_R x）は、参照先の主張そのものを、この鎖で当てる値で両辺の対として別に確かめる。
#   x は θ_{μ_Z} の代わりの不定元で、x = 2πμ/M を代入した形でも鎖が通ることを確かめる。
# 対照: -i の符号を落とすと（i(k_R x)_C を足すと）右辺 i((j-k)_R x)_C と一致しない。準備 1 で θ を半整数運動量にすると読みが崩れる。
load("../../_shared/complex_as_real_pairs.sage")

G = FractionField(PolynomialRing(QQ, ['pi_', 'mu', 'l', 'M']))
pi_, mu_, l_, M_ = G.gens()
th_int = 2 * pi_ * mu_ / M_                         # def_theta_integer_momentum の θ_{μ_Z}
pre1_lines = [
    l_ * th_int,
    l_ * (2 * pi_ * mu_ / M_),
    (l_ * (2 * pi_ * mu_)) / M_,
    ((2 * pi_ * mu_) * l_) / M_,
]
assert len(pre1_lines) == 4   # 証明の 3 等号
for t in range(len(pre1_lines) - 1):
    assert pre1_lines[t] == pre1_lines[t + 1], ("pre1", t)
assert pre1_lines[-1] == 2 * pi_ * mu_ * l_ / M_    # exp_sum の指数 2πiμl/N の実数部分（N を M_col の像として）
assert l_ * (2 * pi_ * (mu_ - QQ(1) / 2) / M_) != pre1_lines[-1]   # 対照: 半整数運動量
print("  preparation-1 chain: 3 equalities hold in QQ(pi, mu, l, M)")

F = FractionField(PolynomialRing(QQ, ['x', 'j', 'k']))
x, j, k = F.gens()

real_lines = [
    j * x + (-(k * x)),
    j * x + (-k) * x,
    (j + (-k)) * x,
    (j - k) * x,
    (j - k) * x,
]
assert len(real_lines) == 5   # 証明の 4 等号
for t in range(len(real_lines) - 1):
    assert real_lines[t] == real_lines[t + 1], ("real", t)
print("  real chain: 4 equalities hold in QQ(x, j, k)")

iF = (F(0), F(1))
minus_one = iota(-1, F)                            # -1_C = (-1)_C（inclusion_rr_to_cc の略記）
oneF = iota(1, F)
assert cc_add(oneF, minus_one) == (F(0), F(0))     # 1_C の加法の逆元でもある
minus_i = cc_mul(minus_one, iF)                    # multiply_by_minus_one: -i := (-1_C)i
def neg(z):                                        # multiply_by_minus_one: -z := (-1_C)z
    return cc_mul(minus_one, z)
jx, kx = iota(j * x, F), iota(k * x, F)
# 参照先の主張を、この鎖で当てる値で確かめる
assert cc_mul(minus_i, kx) == neg(cc_mul(iF, kx))                 # negative_i_times_complex_is_negation_of_i_times (z -> (k_R x)_C)
assert cc_mul(iF, iota(-(k * x), F)) == neg(cc_mul(iF, kx))       # i_times_negated_real_is_negation_of_i_times (theta -> k_R x)
cx_lines = [
    cc_add(cc_mul(iF, jx), cc_mul(minus_i, kx)),
    cc_add(cc_mul(iF, jx), neg(cc_mul(iF, kx))),
    cc_add(cc_mul(iF, jx), cc_mul(iF, iota(-(k * x), F))),
    cc_mul(iF, cc_add(jx, iota(-(k * x), F))),
    cc_mul(iF, iota(j * x + (-(k * x)), F)),
    cc_mul(iF, iota((j - k) * x, F)),
]
assert len(cx_lines) == 6   # 証明の 5 等号
for t in range(len(cx_lines) - 1):
    assert cx_lines[t] == cx_lines[t + 1], ("complex", t)
# 対照
assert cc_add(cc_mul(iF, jx), cc_mul(iF, kx)) != cx_lines[-1]
print("  complex chain: 5 equalities hold on real pairs over QQ(x, j, k)")
# x = θ_{μ_Z} = 2πμ/M を代入しても二つの鎖の両端が一致する
H = FractionField(PolynomialRing(QQ, ['pi_', 'mu', 'M', 'j', 'k']))
hp, hmu, hM, hj, hk = H.gens()
hx = 2 * hp * hmu / hM
assert hj * hx + (-(hk * hx)) == (hj - hk) * hx
assert cc_add(cc_mul((H(0), H(1)), iota(hj * hx, H)), cc_mul(cc_mul(iota(-1, H), (H(0), H(1))), iota(hk * hx, H))) == cc_mul((H(0), H(1)), iota((hj - hk) * hx, H))
print("RESULT: PASS")

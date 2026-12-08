# 対象ラベル: integer_momentum_special_values
# (3) の二つの式を確かめる。
# 厳密（π・M・j を不定元にした有理関数体の上の実数の対）:
# - 第一の式の第 1 等号: (-i)(j_R θ_M)_C = (-i)(2πj_R)_C。
# - 第二の式のための指数の鎖 (-i)(2π(-j)_R)_C = (-i)(-(2πj_R))_C = (-i)((-1_R)(2πj_R))_C = (-i)((-1_R)_C(2πj_R)_C)
#   = ((-1_C)i)((-1_C)(2πj_R)_C) = ((-1_C)(-1_C))(i(2πj_R)_C) = 1_C(i(2πj_R)_C) = i(2πj_R)_C の 7 等号。
#   (-j)_R = -(j_R) は不定元 j の符号反転、-1_C は 1_C + w = 0_C を解いた対で、(-1_R)_C と比べる。
#   (-1_C)(-1_C) = 1_C、a_C b_C = (ab)_C（real_inclusion_preserves_product）も一般の対で見る。
#   対照: 符号を落とした (-i)(2πj_R)_C は i(2πj_R)_C と違う。
# - 第二の式の第 1・2 等号の指数: i(j_R θ_M)_C = i(2πj_R)_C = (-i)(2π(-j)_R)_C。
# 第一・第二の式の最後の等号（exp_of_negative_i_two_pi_integer_is_one を n → j、n → -j で）: E(-j) = E(j) = 1 を厳密に。
# ℝ への脱出: M = 2..8、j = -2M..2M で、θ_M を定義の式のまま π のボールで組み、本文の exp(-i(j_R θ_M)_C)・exp(i(j_R θ_M)_C)
#   のボールが 1 を含む。
# 対照: θ_M を θ_{M-1} に替えると、M ∤ j の組で exp(i(j_R θ_{M-1})_C) のボールは 1 と交わらない。
load("_prelude.sage")
x = 2 * pi_ * j_
first = [cc_mul(minus_iF, iota(j_ * theta_int_formula(M_, M_), F)), cc_mul(minus_iF, iota(x, F))]
assert first[0] == first[1]
print("  第一の式の第 1 等号の指数が厳密に一致する")

one = iota(1, F)
w = (-one[0], -one[1])
assert cc_add(one, w) == iota(0, F)
neg1 = w
assert iota(-1, F) == neg1
assert cc_mul(neg1, neg1) == one
R.<a, b, c, d> = PolynomialRing(QQ)
assert cc_mul(iota(a, R), iota(b, R)) == iota(a * b, R)
assert cc_mul(iota(1, R), (c, d)) == (c, d)
lines = [
    ("(-i)(2π(-j)_R)_C", cc_mul(minus_iF, iota(2 * pi_ * (-j_), F))),
    ("(-i)(-(2πj_R))_C", cc_mul(minus_iF, iota(-(2 * pi_ * j_), F))),
    ("(-i)((-1_R)(2πj_R))_C", cc_mul(minus_iF, iota((-1) * (2 * pi_ * j_), F))),
    ("(-i)((-1_R)_C(2πj_R)_C)", cc_mul(minus_iF, cc_mul(iota(-1, F), iota(x, F)))),
    ("((-1_C)i)((-1_C)(2πj_R)_C)", cc_mul(cc_mul(neg1, iF), cc_mul(neg1, iota(x, F)))),
    ("((-1_C)(-1_C))(i(2πj_R)_C)", cc_mul(cc_mul(neg1, neg1), cc_mul(iF, iota(x, F)))),
    ("1_C(i(2πj_R)_C)", cc_mul(one, cc_mul(iF, iota(x, F)))),
    ("i(2πj_R)_C", cc_mul(iF, iota(x, F))),
]
check_adjacent(lines, "第二の式の指数の鎖")
assert cc_mul(minus_iF, iota(x, F)) != lines[-1][1]
second = [cc_mul(iF, iota(j_ * theta_int_formula(M_, M_), F)), cc_mul(iF, iota(x, F)), lines[0][1]]
check_adjacent(list(zip(["i(j_R θ_M)_C", "i(2πj_R)_C", "(-i)(2π(-j)_R)_C"], second)), "第二の式の指数")
print("  第二の式の指数の鎖の 7 等号と、第二の式の第 1・2 等号の指数が厳密に一致する。対照: 符号を落とすと崩れる")

broke = 0
for M in range(2, 9):
    for j in range(-2 * M, 2 * M + 1):
        assert E(-j) == 1 and E(j) == 1
        assert E(-QQ(j) * theta_int_over_2pi(M, M)) == 1 and E(QQ(j) * theta_int_over_2pi(M, M)) == 1
        t = RB(j) * theta_int_ball(M, M)
        assert body_exp_i_ball(-t).contains_exact(1) and body_exp_i_ball(t).contains_exact(1)
        assert body_exp_i_ball(t).overlaps(body_exp_i_ball(-(2 * PI * RB(-j))))
        if j % M != 0:
            assert not body_exp_i_ball(RB(j) * theta_int_ball(M, M - 1)).overlaps(CB(1))
            broke += 1
print("  M = 2..8、j = -2M..2M で、E(±j) = 1、本文の exp(∓i(j_R θ_M)_C) のボールが 1 を含む")
print(f"  対照: θ_M を θ_{{M-1}} に替えると {broke} 組で 1 と交わらない")
print("RESULT: PASS")

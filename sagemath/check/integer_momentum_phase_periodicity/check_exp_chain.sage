# 対象ラベル: integer_momentum_phase_periodicity
# 主張の左辺からの 2 等号を確かめる。
# - 第 1 等号（直前の鎖）: 両辺の exp の中の (-i)((M)_R θ_μ)_C と (-i)(2πμ_R)_C を、π・μ・M を不定元にした有理関数体の
#   上の実数の対として組み、厳密に比べる。
# - 第 2 等号（exp_of_negative_i_two_pi_integer_is_one を n → μ で）: 1 の冪根 E(-μ) = 1 を厳密に、
#   本文の exp((-i)(2πμ_R)_C) のボールが 1 を含むことを Arb で見る。
# - 主張: θ_μ を定義の式のまま π のボールで組み、本文の exp((-i)((M)_R θ_μ)_C) のボールが 1 を含み、第 1 行のボールと重なる。
#   M = 2..8、μ = -2M..2M。
# 対照: 半整数運動量 θ̃_μ = 2π(μ_R - 1/2)/(M)_R に替えると、値は -1 になり 1 と交わらない（half_integer_phase_antiperiodicity）。
load("_prelude.sage")
e0 = cc_mul(minus_iF, iota(M_ * theta_int_formula(mu_, M_), F))
e1 = cc_mul(minus_iF, iota(2 * pi_ * mu_, F))
assert e0 == e1
print("  第 1 等号の両辺の指数が、実数の対の有理関数体で厳密に一致する")
for M in range(2, 9):
    for mu in range(-2 * M, 2 * M + 1):
        assert E(-QQ(M) * theta_int_over_2pi(M, mu)) == 1 and E(-mu) == 1
        lhs = body_exp_i_ball(-(RB(M) * theta_int_ball(M, mu)))
        mid = body_exp_i_ball(-(2 * PI * RB(mu)))
        assert lhs.overlaps(mid) and mid.contains_exact(1) and lhs.contains_exact(1)
        th_half = 2 * PI * (RB(mu) - RB(1) / 2) / RB(M)
        assert not body_exp_i_ball(-(RB(M) * th_half)).overlaps(CB(1))
print("  M = 2..8、μ = -2M..2M で、E(-μ) = 1、本文の exp のボールが 1 を含み、第 0 行と第 1 行のボールが重なる")
print("  対照: 半整数運動量 θ̃_μ では 1 と交わらない")
print("RESULT: PASS")

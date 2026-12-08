# 対象ラベル: integer_momentum_phase_periodicity
# 指数の中の実数の鎖 (M)_R θ_μ = ⋯ = 2πμ_R の 5 等号を、π・μ・M を不定元にした QQ 上の有理関数体で、
# 各行をその行の式の形のまま組んで隣と比べる（商の行は def_real_quotient の y z^{-1} の形のまま）。
# 乗法の逆元の行の (M)_R (M)_R^{-1} = 1_R も直接見る（(M)_R ≠ 0_R は不定元 M が 0 でないこと）。
# 具体の点: M = 2..8、μ = -2M..2M で各行の 角度/2π が μ に一致することも見る。
# 対照: 乗法の逆元の行で (M)_R (M)_R^{-1} を 1_R でなく (M)_R^{-1} と誤ると、次の行と崩れる。
load("_prelude.sage")
lines = [
    ("(M)_R θ_μ", M_ * theta_int_formula(mu_, M_)),
    ("(M)_R·2πμ_R/(M)_R", M_ * (2 * pi_ * mu_ / M_)),
    ("(M)_R((2πμ_R)(M)_R^{-1})", M_ * ((2 * pi_ * mu_) * M_**(-1))),
    ("(2πμ_R)((M)_R(M)_R^{-1})", (2 * pi_ * mu_) * (M_ * M_**(-1))),
    ("(2πμ_R)·1_R", (2 * pi_ * mu_) * 1),
    ("2πμ_R", 2 * pi_ * mu_),
]
assert M_ != 0 and M_ * M_**(-1) == 1
check_adjacent(lines, "指数の中の実数の鎖")
assert (2 * pi_ * mu_) * M_**(-1) != lines[4][1]
print("  5 等号が有理関数体で成り立つ。(M)_R(M)_R^{-1} を (M)_R^{-1} と誤ると崩れる")
for M in range(2, 9):
    for mu in range(-2 * M, 2 * M + 1):
        vals = [x.subs(pi_=1, mu=mu, M=M) / 2 for _, x in lines]
        assert len(set(vals)) == 1 and vals[0] == QQ(M) * theta_int_over_2pi(M, mu) == mu
print("  M = 2..8、μ = -2M..2M で、各行の 角度/2π が μ に一致する")
print("RESULT: PASS")

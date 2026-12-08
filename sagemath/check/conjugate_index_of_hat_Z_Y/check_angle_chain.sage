# 対象ラベル: conjugate_index_of_hat_Z_Y
# 実数の二つの鎖を、π・μ・M・j を不定元にした QQ 上の有理関数体で、各行をその行の式の形のまま組んで隣と比べる。
# - (1) θ_{M-μ} = ⋯ = 2π - θ_μ の 10 等号（商の行は def_real_quotient の y z^{-1} の形のまま組む）。
#   前置きの (M-μ)_R = (M)_R + (-μ_R)（inclusion_zz_to_rr_preserves_difference と def_real_difference）は、
#   有理関数体では両辺が同じ式になり、検算は中身を持たない。
# - (2) の準備の第一の鎖 j_R θ_{μ̄} = j_R(2π - θ_μ) = j_R·2π - j_R θ_μ = 2πj_R - j_R θ_μ = 2πj_R + (-(j_R θ_μ)) の 4 等号
#   （μ ∈ M̂° で μ̄ = M-μ）。
# 具体の点: M = 2..8、μ = -2M..2M で (1) の各行の 角度/2π が一致し 1 - μ/M に等しいこと、μ ∈ M̂° で j = -2M..2M の
#   第一の鎖の各行の 角度/2π が一致することを見る。
# 対照: (1) の右辺を π - θ_μ にすると崩れる。半整数運動量の側の共役 M+1-μ では θ_{M+1-μ} ≠ 2π - θ_μ。
load("_prelude.sage")
th = lambda m: theta_int_formula(m, M_)
lines1 = [
    ("θ_{M-μ}", th(M_ - mu_)),
    ("2π(M-μ)_R/(M)_R", 2 * pi_ * (M_ - mu_) / M_),
    ("2π((M)_R + (-μ_R))/(M)_R", 2 * pi_ * (M_ + (-mu_)) / M_),
    ("(2π(M)_R + 2π(-μ_R))(M)_R^{-1}", (2 * pi_ * M_ + 2 * pi_ * (-mu_)) * M_**(-1)),
    ("(2π(M)_R)(M)_R^{-1} + (2π(-μ_R))(M)_R^{-1}", (2 * pi_ * M_) * M_**(-1) + (2 * pi_ * (-mu_)) * M_**(-1)),
    ("2π((M)_R(M)_R^{-1}) + (-(2πμ_R))(M)_R^{-1}", 2 * pi_ * (M_ * M_**(-1)) + (-(2 * pi_ * mu_)) * M_**(-1)),
    ("2π·1_R + (-(2πμ_R))(M)_R^{-1}", 2 * pi_ * 1 + (-(2 * pi_ * mu_)) * M_**(-1)),
    ("2π + (-((2πμ_R)(M)_R^{-1}))", 2 * pi_ + (-((2 * pi_ * mu_) * M_**(-1)))),
    ("2π + (-(2πμ_R/(M)_R))", 2 * pi_ + (-(2 * pi_ * mu_ / M_))),
    ("2π + (-θ_μ)", 2 * pi_ + (-th(mu_))),
    ("2π - θ_μ", 2 * pi_ - th(mu_)),
]
assert M_ != 0 and M_ * M_**(-1) == 1
assert 2 * pi_ * (-mu_) == -(2 * pi_ * mu_)                    # real_times_negation_is_negation_of_product
assert (-(2 * pi_ * mu_)) * M_**(-1) == -((2 * pi_ * mu_) * M_**(-1))   # real_negation_times_is_negation_of_product
check_adjacent(lines1, "(1) の鎖")
assert th(M_ - mu_) != pi_ - th(mu_)
assert th(M_ + 1 - mu_) != 2 * pi_ - th(mu_)
print("  (1) の 10 等号が有理関数体で成り立つ。対照: 右辺を π - θ_μ にすると、共役を M+1-μ にすると崩れる")
mubar = M_ - mu_
lines2 = [
    ("j_R θ_{μ̄}", j_ * th(mubar)),
    ("j_R(2π - θ_μ)", j_ * (2 * pi_ - th(mu_))),
    ("j_R·2π - j_R θ_μ", j_ * (2 * pi_) - j_ * th(mu_)),
    ("2πj_R - j_R θ_μ", 2 * pi_ * j_ - j_ * th(mu_)),
    ("2πj_R + (-(j_R θ_μ))", 2 * pi_ * j_ + (-(j_ * th(mu_)))),
]
check_adjacent(lines2, "(2) の準備の第一の鎖")
print("  (2) の準備の第一の鎖の 4 等号が有理関数体で成り立つ")
n = 0
for M in range(2, 9):
    for mu in range(-2 * M, 2 * M + 1):
        v1 = [x.subs(pi_=1, mu=mu, M=M) / 2 for _, x in lines1]
        assert len(set(v1)) == 1 and v1[0] == theta_int_over_2pi(M, M - mu) == 1 - theta_int_over_2pi(M, mu)
    for mu in range(1, M):
        for j in range(-2 * M, 2 * M + 1):
            v2 = [x.subs(pi_=1, mu=mu, M=M, j=j) / 2 for _, x in lines2]
            assert len(set(v2)) == 1
            n += 1
print(f"  M = 2..8 の具体の点で (1) の各行の 角度/2π が 1 - μ/M に一致し、{n} 組の (M, μ ∈ M̂°, j) で第一の鎖の各行が一致する")
print("RESULT: PASS")

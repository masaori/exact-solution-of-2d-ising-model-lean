# 対象ラベル: conjugate_index_of_hat_Z_Y
# (2) の主張の左辺からの 7 等号と、μ = M の場合と、主張そのものを確かめる。
# 厳密:
# - 第 1〜4 等号（exp の中の複素数の書き換え）: 各行の指数を実数の対として、π・μ・M・j を不定元にした有理関数体の上で組み、
#   隣と比べる（μ ∈ M̂° で μ̄ = M-μ）。
# - 第 5〜7 等号: exp(i(2πq)_C) を 1 の冪根 E(q)（QQbar）で持ち、M = 2..6、μ ∈ M̂°、j = -M..2M で、
#   E(-j + jμ/M) = E(-j)E(jμ/M)（scalar_exp_product）= 1·E(jμ/M)（exp_of_negative_i_two_pi_integer_is_one、n → j）= E(jμ/M)。
# - μ = M: μ̄ = M で、両辺の E が 1（integer_momentum_special_values (3)）。
# - 主張: μ ∈ M̂ の全てで E(-jθ_{μ̄}/2π) = E(jθ_μ/2π)。
# ℝ への脱出（π と本文の exp の値。512 bit のボール）: 第 0 行と第 4 行の本文の exp のボールが重なる、第 5 等号の exp の和の
#   ボールと二つの exp のボールの積が重なる、exp((-i)(2πj_R)_C) のボールが 1 を含む、主張の両辺のボールが重なり両端の E を含む。
# 対照: 左辺の共役を半整数運動量の側の M+1-μ にすると、M ∤ j の組で右辺と交わらない。
load("_prelude.sage")
th = lambda m: theta_int_formula(m, M_)
x = j_ * th(mu_)
expo = [
    ("(-i)(j_R θ_{M-μ})_C", cc_mul(minus_iF, iota(j_ * th(M_ - mu_), F))),
    ("(-i)(2πj_R + (-(j_R θ_μ)))_C", cc_mul(minus_iF, iota(2 * pi_ * j_ + (-x), F))),
    ("(-i)((2πj_R)_C + (-(j_R θ_μ))_C)", cc_mul(minus_iF, cc_add(iota(2 * pi_ * j_, F), iota(-x, F)))),
    ("(-i)(2πj_R)_C + (-i)(-(j_R θ_μ))_C", cc_add(cc_mul(minus_iF, iota(2 * pi_ * j_, F)), cc_mul(minus_iF, iota(-x, F)))),
    ("(-i)(2πj_R)_C + i(j_R θ_μ)_C", cc_add(cc_mul(minus_iF, iota(2 * pi_ * j_, F)), cc_mul(iF, iota(x, F)))),
]
check_adjacent(expo, "指数の書き換え")
assert iota(2 * pi_ * j_ + (-x), F) == cc_add(iota(2 * pi_ * j_, F), iota(-x, F))   # real_inclusion_preserves_sum
print("  第 1〜4 等号の指数が、実数の対の有理関数体で厳密に一致する")


def bar(mu, M):
    return M - mu if 1 <= mu <= M - 1 else M


n = 0
broke = 0
for M in range(2, 7):
    for j in range(-M, 2 * M + 1):
        # μ = M
        assert bar(M, M) == M
        assert E(-QQ(j) * theta_int_over_2pi(M, M)) == 1 and E(QQ(j) * theta_int_over_2pi(M, M)) == 1
        for mu in range(1, M + 1):
            q = QQ(j) * theta_int_over_2pi(M, mu)
            lhs_q = -QQ(j) * theta_int_over_2pi(M, bar(mu, M))
            assert E(lhs_q) == E(q)                                   # 主張（厳密）
            tj = RB(j) * theta_int_ball(M, mu)
            X = body_exp_i_ball(tj)
            b0 = body_exp_i_ball(-(RB(j) * theta_int_ball(M, bar(mu, M))))
            assert b0.overlaps(X)
            assert qqbar_ball(E(lhs_q)).overlaps(b0) and qqbar_ball(E(q)).overlaps(X)
            if mu <= M - 1:
                vals = [E(-j + q), E(-j) * E(q), 1 * E(q), E(q)]
                assert all(v == vals[0] for v in vals)
                assert E(lhs_q) == vals[0]
                b4 = body_exp_i_ball(-(2 * PI * RB(j)) + tj)
                e2pij = body_exp_i_ball(-(2 * PI * RB(j)))
                assert b0.overlaps(b4) and b4.overlaps(e2pij * X) and e2pij.contains_exact(1)
            if j % M != 0:
                assert not body_exp_i_ball(-(RB(j) * theta_int_ball(M, M + 1 - mu))).overlaps(X)
                broke += 1
            n += 1
print(f"  {n} 組の (M, μ ∈ M̂, j) で主張が厳密（E）に成り立ち、μ ∈ M̂° で第 5〜7 等号が E で成り立つ。μ = M で両辺は 1")
print("  同じ組で、指数の書き換え・指数法則・exp((-i)(2πj_R)_C) ∋ 1・主張が本文の exp のボールで重なる")
print(f"  対照: 左辺の共役を M+1-μ にすると {broke} 組で右辺と交わらない")
print("RESULT: PASS")

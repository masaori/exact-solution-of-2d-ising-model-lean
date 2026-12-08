# 対象ラベル: nesting_of_commutator_of_H_minus_and_hat_Z
# 証明が引く前提: (A)〜(D)（commutator_of_H_minus_and_hat_Z_Y）を、この検算で作った H_1^{(-)}・H_2・Ẑ_μ・Ŷ_μ について厳密に確かめ、
# 準備の exp(-iθ)exp(iθ) = 1_C の鎖（scalar_exp_product・scalar_exp_zero）を位相の値で厳密に、本文の exp のボールで補助に確かめる。
# 対照: (A) の位相の符号を逆にした式は θ_μ ∉ {0, π} の μ で一致しない。H_1^{(-)} を (+) の側の H_1^{(+)}（境界の項 -Y_M Z_1）に
#       替えると、整数運動量の Ẑ_μ について (A) が成り立たない。
load("_prelude.sage")

# 指数の鎖用: i を QQ(i) の生成元、π を不定元 PHASE_PI に置いた有理関数体
_PHASE_RING = PolynomialRing(QuadraticField(-1, 'iu'), 'PHASE_PI')
PHASE_FIELD = _PHASE_RING.fraction_field()
PHASE_I = PHASE_FIELD(_PHASE_RING.base_ring().gen())
PHASE_PI = PHASE_FIELD(_PHASE_RING.gen())

for M in range(2, 6):
    S = MinusSetting(M)
    for mu in range(1, M + 1):
        Zc, Yc = S.hatZ(mu), S.hatY(mu)
        # 位相の表し方の照合（円分体の値 = QQbar の 1 の冪根の値）
        for s in (-1, 1):
            report(int_phase_qqbar_crosscheck(S.L, S.zeta, M, mu, s), f"M={M} mu={mu}: exp({s}iθ) の円分体の値が E と一致")
        # (A)〜(D)
        A_l, A_r = comm_body(S.H1, Zc), body_scalar(2 * S.ph(mu, -1), Yc)
        B_l, B_r = comm_body(S.H1, Yc), body_scalar(-2 * S.ph(mu, 1), Zc)
        C_l, C_r = comm_body(S.H2, Zc), body_scalar(-2, Yc)
        D_l, D_r = comm_body(S.H2, Yc), body_scalar(2, Zc)
        report(A_l == A_r == comm_sage(S.H1, Zc), f"M={M} mu={mu}: (A) [H_1^(-), Ẑ] = 2exp(-iθ)Ŷ")
        report(B_l == B_r == comm_sage(S.H1, Yc), f"M={M} mu={mu}: (B) [H_1^(-), Ŷ] = -2exp(iθ)Ẑ")
        report(C_l == C_r == comm_sage(S.H2, Zc), f"M={M} mu={mu}: (C) [H_2, Ẑ] = -2Ŷ")
        report(D_l == D_r == comm_sage(S.H2, Yc), f"M={M} mu={mu}: (D) [H_2, Ŷ] = 2Ẑ")
        # 対照: (A) の位相の符号を逆にすると、θ ∉ {0, π} の μ では一致しない
        if (2 * mu) % M != 0:
            report(A_l != body_scalar(2 * S.ph(mu, 1), Yc), f"M={M} mu={mu}: 対照 [H_1^(-), Ẑ] ≠ 2exp(+iθ)Ŷ")
        # 対照: H_1^(+)（境界の項 -Y_M Z_1）では整数運動量の (A) が成り立たない
        report(comm_body(S.H1_plus_control, Zc) != A_r, f"M={M} mu={mu}: 対照 [H_1^(+), Ẑ] ≠ 2exp(-iθ)Ŷ")
        # 準備 exp(-iθ)exp(iθ) = exp((-i)θ + iθ) = exp(-(iθ) + iθ) = exp(0_C) = 1_C
        th = 2 * pi_ * mu / M
        report((-th) + th == 0, f"M={M} mu={mu}: 指数 -iθ + iθ = 0（π を不定元にした有理関数体）")
        # 指数の 2→3 行（negative_i_times_complex_is_negation_of_i_times）と 3→4 行（negation_plus_self_is_zero_in_cc）を、
        # i を QQ(i) の元、π を不定元に置いた有理関数体で行の式どおりに組んで確かめる
        thc = 2 * PHASE_PI * mu / M
        neg_i = (-1) * PHASE_I
        x2 = neg_i * thc + PHASE_I * thc
        x3 = -(PHASE_I * thc) + PHASE_I * thc
        report(neg_i * thc == -(PHASE_I * thc) and x2 == x3, f"M={M} mu={mu}: 指数 (-i)θ + iθ = -(iθ) + iθ")
        report(x3 == 0, f"M={M} mu={mu}: 指数 -(iθ) + iθ = 0_C")
        report(S.ph(mu, -1) * S.ph(mu, 1) == 1, f"M={M} mu={mu}: exp(-iθ)exp(iθ) = 1_C（円分体で厳密）")
        thb = 2 * PI * RB(theta_over_2pi_int(M, mu))
        em, ep, e0 = body_exp_i_ball(-thb), body_exp_i_ball(thb), body_exp_i_ball(RB(0))
        report((em * ep).contains_exact(1) and e0.contains_exact(1), f"M={M} mu={mu}: 本文の exp のボールで exp(-iθ)exp(iθ) ∋ 1、exp(0) ∋ 1")
        report(em.overlaps(qqbar_ball(E(-theta_over_2pi_int(M, mu)))), f"M={M} mu={mu}: 本文の exp(-iθ) のボールが 1 の冪根の値と重なる")

print("RESULT: PASS")

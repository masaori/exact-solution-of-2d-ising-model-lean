# 対象ラベル: gamma_2_at_zero_mode_is_i_sinh_zero_mode_energy
#  結合定数（e(0) = 0、> 0、< 0）と M_col = 2..6 で、厳密計算（QQ と円分体 Q(ζ_{4M})）により
#   - 準備: cos θ_M = 1、sin θ_M = 0、exp(±iθ_M) = 1。
#   - 準備の実数の鎖: 各行の値が隣の行と等しく、c_2^* = s_2^* c_2（duality_c2_star_eq_s2_star_c2）が成り立ち、最後が sinh e(0) = (r - 1/r)/2（r = exp e(0) = X/Y）。
#   - (2) の鎖の第 2・3 行の指数の書き換え i(-θ) = -(iθ) = (-i)θ と、その値 exp(i(-θ_M)) = exp((-i)θ_M)。
#   - (1)(2): def_gamma1_gamma2_of_theta の定義どおりの γ_2(±θ_M) が i (sinh e(0)) に等しい。
#  対照: e(0) ≠ 0 では -i sinh e(0) と異なる（符号を保つ）。μ ≠ M_col の γ_2(θ_μ) は i sinh e(0) と異なる組がある。
load("../gamma_2_theta_integer_momentum_nonzero/_prelude.sage")
rep = Report("gamma_2_at_zero_mode_is_i_sinh_zero_mode_energy")
# (2) の鎖の第 2・3 行の指数の書き換え: i(-θ) = -(iθ)（i_times_negated_real_is_negation_of_i_times）、-(iθ) = (-i)θ（negative_i_times_complex_is_negation_of_i_times を右辺から左辺へ）
Kq.<iq> = QuadraticField(-1)
Pt.<th> = PolynomialRing(Kq)
rep.check(iq*(-th) == -(iq*th) and -(iq*th) == (-iq)*th and iq*(-th) != iq*th, "(2) の鎖の第 2・3 行: i(-θ) = -(iθ) = (-i)θ（QQ(i)[θ]。対照: iθ とは異なる）")
for (Yv, Zv) in ZERO_MODE_COUPLINGS:
    k = couplings(Yv, Zv)
    c1, s1, c2, c2s, s2s, r = k['c1'], k['s1'], k['c2'], k['c2s'], k['s2s'], k['r']
    sh = (r - 1/r) / 2                      # sinh e(0)
    sgn = sign(r - 1)
    rows = [s2s*(c1 - s1*c2), s2s*c1 - s2s*(s1*c2), s2s*c1 - s1*(s2s*c2), s2s*c1 - s1*c2s, s2s*c1 - c2s*s1, sh]
    rep.check(c2s == s2s*c2, f"(Y,Z)=({Yv},{Zv}): c_2^* = s_2^* c_2")
    rep.check(all(rows[j] == rows[j+1] for j in range(len(rows)-1)), f"(Y,Z)=({Yv},{Zv}): 準備の実数の鎖の各行が等しく sinh e(0) に着く（e(0) の符号 {sgn}）")
    for M in range(2, 7):
        F, I_, Ep, Em, co, si = integer_angle(M, M)
        rep.check(co == 1 and si == 0 and Ep == 1 and Em == 1, f"M={M}: cos θ_M = 1, sin θ_M = 0, exp(±iθ_M) = 1")
        g2p = gamma2_by_definition(I_, Ep, co, si, k)
        F2, I2, Ep2, Em2, co2, si2 = integer_angle(M, -M)
        g2m = gamma2_by_definition(I2, Ep2, co2, si2, k)
        rep.check(g2p == I_*sh, f"(Y,Z)=({Yv},{Zv}), M={M}: (1) γ_2(θ_M) = i sinh e(0)")
        rep.check(g2m == I2*sh, f"(Y,Z)=({Yv},{Zv}), M={M}: (2) γ_2(-θ_M) = i sinh e(0)")
        rep.check(Ep2 == Em, f"M={M}: (2) の鎖の第 2・3 行: exp(i(-θ_M)) と exp((-i)θ_M) の値が一致")
        chain1 = [I_*Ep*s2s*(c1*co - I_*si - s1*c2), I_*1*s2s*(c1*1 - I_*0 - s1*c2), I_*s2s*(c1 - s1*c2), I_*(s2s*(c1 - s1*c2)), I_*sh]
        rep.check(all(chain1[j] == chain1[j+1] for j in range(len(chain1)-1)), f"(Y,Z)=({Yv},{Zv}), M={M}: (1) の鎖の要所（位相と cos・sin の値の代入、積の結合律、実数の鎖）")
        if sgn != 0:
            rep.check(g2p != -I_*sh, f"対照 (Y,Z)=({Yv},{Zv}), M={M}: γ_2(θ_M) ≠ -i sinh e(0)")
    M = 4
    F, I_, Ep, Em, co, si = integer_angle(M, 1)
    rep.check(gamma2_by_definition(I_, Ep, co, si, k) != I_*sh, f"対照 (Y,Z)=({Yv},{Zv}): μ = 1（M=4）では γ_2(θ_1) ≠ i sinh e(0)")
rep.finish()

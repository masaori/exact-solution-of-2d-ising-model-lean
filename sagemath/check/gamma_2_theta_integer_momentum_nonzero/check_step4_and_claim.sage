# Step 4 と主張: μ ∈ M̂° で γ_2(θ_μ) ≠ 0。
#  - Step 4: sin θ_μ = 0 となる組で、連立条件の第 1 式（c_1 cos θ = s_1 c_2）が s_1 c_2 = -c_1 を要求し、s_1 c_2 > 0 > -c_1 と矛盾すること。
#  - 主張: M_col = 2..16 の全 μ ∈ M̂° と結合定数の組（臨界点を含む）で、γ_2(θ_μ) を def_gamma1_gamma2_of_theta の式から
#    円分体で厳密に作り、0 でないこと。あわせて Step 1 の同値（γ_2 = 0 ⟺ w = 0 ⟺ 連立条件）の両辺の真偽が一致すること。
#  - 対照: 零モード μ = M_col では、臨界点 (Y,Z) = (2,3) で γ_2(θ_M) = 0 になる（主張が M̂° に限られることが効いている）。
load("_prelude.sage")
load("../../_shared/defs.sage")   # def_A_theta の (1,2) 成分 gamma_2 を、略記を cosh・sinh・tanh・log の記号式で持つ形で使う
rep = Report("Step 4 と主張 γ_2(θ_μ) ≠ 0（μ ∈ M̂°）")
for (Yq, Zq) in COUPLINGS:
    k = couplings(Yq, Zq)
    tag = f"(Y,Z)=({Yq},{Zq})"
    rep.check(k['s1'] * k['c2'] > 0 and -k['c1'] < 0 and k['s1'] * k['c2'] != -k['c1'],
              f"{tag} Step 4: 0 < s_1c_2 = {k['s1']*k['c2']}、-c_1 = {-k['c1']} < 0、よって s_1c_2 ≠ -c_1")
    allnz = True
    n_sin0 = 0
    for M in range(2, 17):
        for mu in range(1, M):
            F, I_, Ep, Em, co, si = integer_angle(M, mu)
            g = gamma2_by_definition(I_, Ep, co, si, k)
            w = k['c1'] * co - I_ * si - k['s1'] * k['c2']
            a = I_ * Ep * k['s2s']
            b = (-I_) * Em * (1 / k['s2s'])
            cond = (si == 0) and (k['c1'] * co == k['s1'] * k['c2'])
            ok = (g != 0) and (a != 0) and (a * b == 1) and (g == a * w) and ((g == 0) == (w == 0) == cond)
            if si == 0:
                n_sin0 += 1
                # Step 4 の鎖: c_1 cos θ_μ = c_1·(-1) = (-1)·c_1（ℝ の乗法の可換律）= -c_1（real_minus_one_times_is_negation）
                ok = ok and co == -1 and k['c1'] * co == k['c1'] * (-1) == (-1) * k['c1'] == -k['c1']
            if not ok:
                allnz = False
                rep.check(False, f"{tag} M={M} μ={mu}: γ_2 = {g}")
    rep.check(allnz and n_sin0 > 0,
              f"{tag} M_col = 2..16 の全 μ ∈ M̂° で γ_2(θ_μ) ≠ 0、γ_2 = a w、a b = 1、Step 1 の三つの条件の真偽が一致（sin θ_μ = 0 の組 {n_sin0} 個で Step 4 の鎖）")
# 同値の鎖の第 1 行 γ_2 = a w を、別の作り方の γ_2 と比べる: defs.sage の A_theta の (1,2) 成分（def_gamma1_gamma2_of_theta の式。
# K_1 = (1/2) log Y、K_2 = (1/2) log Z を代入し、双対結合定数も defs.sage が tanh と log から作る記号式）を QQbar へ移し、
# 円分体で本文の a(θ)・w(θ) の定義から別々に作った積 a w と比べる。記号式の QQbar への変換が重いので範囲を絞る。
for (Yq, Zq) in [(2, 3), (4, 3), (3/2, 5)]:
    k = couplings(Yq, Zq)
    ok = True
    for M in range(2, 7):
        for mu in range(1, M):
            F, I_, Ep, Em, co, si = integer_angle(M, mu)
            a_ = I_ * Ep * k['s2s']
            w_ = k['c1'] * co - I_ * si - k['s1'] * k['c2']
            th = 2 * pi * mu / M
            sym = A_theta(th)[0, 1].subs({K1: log(QQ(Yq))/2, K2: log(QQ(Zq))/2})
            lhs = QQbar(sym.maxima_methods().exponentialize().simplify_full())   # 双曲線関数・三角関数を exp で書き直してから代数的数へ
            ok = ok and (lhs == to_QQbar(a_ * w_, M))
    rep.check(ok, f"(Y,Z)=({Yq},{Zq}) M_col = 2..6 の全 μ ∈ M̂° で、def_A_theta の (1,2) 成分（記号式）= a(θ_μ) w(θ_μ)（円分体）")
# 対照: 零モード μ = M_col（θ_M = 2π）。臨界点 (2,3)（K_1 = K_2^*）では γ_2(θ_M) = 0、臨界点でない (4,3) では ≠ 0
for M in [2, 3, 5, 8]:
    F, I_, Ep, Em, co, si = integer_angle(M, M)
    k = couplings(2, 3)
    g_crit = gamma2_by_definition(I_, Ep, co, si, k)
    k2 = couplings(4, 3)
    g_non = gamma2_by_definition(I_, Ep, co, si, k2)
    rep.check(k['s1'] * k['s2'] == 1 and g_crit == 0 and g_non != 0,
              f"対照: M_col = {M} の零モードで、臨界点 (2,3) では γ_2(θ_M) = 0、(4,3) では γ_2(θ_M) ≠ 0（主張は M̂° に限る）")
rep.finish()

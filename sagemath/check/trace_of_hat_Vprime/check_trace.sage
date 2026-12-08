# 対象ラベル: trace_of_hat_Vprime。
#  Step 1・Step 3: tr V̂' = Σ_ε exp(ĝ(ε))、tr (V̂')^{-1} = Σ_ε exp(−ĝ(ε)) をボールで確かめる（V̂'・exp(−X̂) は def_exp のボール）。
#  Step 2（積への展開と cosh）: Σ_ε Π_μ (√w_μ)^{2ε_μ−1} = Π_μ (√w_μ + 1/√w_μ) = Π_μ 2cosh(ε̂_μ/2) を AA で厳密に確かめる
#   （exp(ε̂_μ/2) = √w_μ、def_cosh_sinh）。Step 3 の cosh の偶性: Σ_ε Π_μ (√w_μ)^{1−2ε_μ} も同じ値。
#  Step 4: Π_μ 2cosh(ε̂_μ/2) ∈ ℝ_{>0}。e(0) < 0 でも 2cosh(e(0)/2) = 2cosh(|e(0)|/2) なので同じ形で通ることを確かめる。
load("../eigenvalues_of_V_minus/_prelude.sage")

rep = Report("trace_of_hat_Vprime")
for (M, Yq) in SETTINGS:
    H = HatSetting(M, Yq); E = ExactV(M, Yq)
    tb = prod(2 * (H.eps[m] / 2).cosh() for m in range(1, M + 1))
    t = E.t()
    rep.check(tb.overlaps(RB(t)), f"{H.tag()}: Π_μ 2cosh(ε̂_μ/2) のボールが厳密な Π_μ(√w_μ + 1/√w_μ) を含む")
    rep.check(ball_trace(H.Vp).overlaps(CB(t)), f"{H.tag()}: Step 1・2: tr V̂' = (Π_μ 2cosh(ε̂_μ/2))_C")
    rep.check(ball_trace(H.Vm).overlaps(CB(t)), f"{H.tag()}: Step 3: tr (V̂')^(−1) = (Π_μ 2cosh(ε̂_μ/2))_C")
    s_plus = sum(E.exp_g(eps) for eps in eps_list(M))
    s_minus = sum(1 / E.exp_g(eps) for eps in eps_list(M))
    rep.check(s_plus == t and s_minus == t, f"{H.tag()}: Step 2・3: Σ_ε exp(±ĝ(ε)) = Π_μ 2cosh(ε̂_μ/2)（AA で厳密）")
    rep.check(t > 0 and all(E.sw[m] + 1 / E.sw[m] >= 2 for m in E.sw), f"{H.tag()}: Step 4: 各因子 2cosh(ε̂_μ/2) ≥ 2、積 > 0")
    rep.check(E.sw[M] + 1 / E.sw[M] == E.w[M]**(-1/2) + E.w[M]**(1/2), f"{H.tag()}: 零モードの因子 2cosh(e(0)/2) = 2cosh(−e(0)/2)", quiet=True)
rep.finish()

# 対象ラベル: trace_of_epsilon_V_minus_via_hat_eigenvalues。
# V^{(−)} を数体 F の上で厳密に作り（eigenvalues_of_V_minus の準備の ExactV）、ε を F の行列に移して tr(εV^{(−)}) を QQbar で厳密に求める。
# η̂_ϵ は数体 K の上の厳密な ε・Q̂_ϵ から、Λ̂_ϵ・ϰ̂ は AA で厳密に（exp(ε̂_μ/2) = √w_μ）求める。M_col = 2, 3, 4、e(0) > 0・< 0・= 0。
#  Step 1: tr(εV^{(−)}) = Σ_ϵ η̂_ϵ Λ̂_ϵ。
#  Step 2: Π_μ û^{(ϵ_μ)} = (−1)^{M−|ϵ|}（û^{(1)} = 1、û^{(0)} = −1）。
#  Step 3: η̂_ϵΛ̂_ϵ = t̂_ϵ ĥ（t̂_ϵ := (Π_μ û^{(ϵ_μ)})Λ̂_ϵ、ĥ = η̂_(1,…,1)）。
#  Step 4: t̂_ϵ = (Π_μ ŵ_μ^{(ϵ_μ)})P（ŵ_μ^{(e)} := û^{(e)}exp(ε̂_μ(e − 1/2))）、Σ_ϵ t̂_ϵ = (Π_μ(ŵ_μ^{(1)} + ŵ_μ^{(0)}))P、
#          ŵ_μ^{(1)} + ŵ_μ^{(0)} = 2sinh(ε̂_μ/2)、Σ_ϵ t̂_ϵ = ϰ̂。
#  Step 5（主張）: tr(εV^{(−)}) = η̂_(1,…,1) ϰ̂。対照として trace_of_epsilon_V_minus の右辺 A^M − B^M とも一致する。
load("../../_shared/minus_sector_selection_rule.sage")

rep = Report("trace_of_epsilon_V_minus_via_hat_eigenvalues")
for S in all_sel():
    M = S.M; ones = tuple([1] * M); h = S.eta[ones]
    E = ExactV(M, S.Yq)
    Eg = epsilon(M)
    epsF = matrix(E.F, S.n, S.n, lambda r_, c_: E.F(QQ(Eg[r_, c_])))
    tr = QQbar(E.embF((epsF * E.V).trace()))
    ok_lam = all(E.Lam(e) == S.Lam(e) for e in S.words)
    rep.check(ok_lam, f"{S.tag()}: 準備: ExactV の Λ̂_ϵ と同じ値")
    rep.check(tr == QQbar(sum(S.eta[e] * S.Lam(e) for e in S.words)), f"{S.tag()}: Step 1 tr(εV^(−)) = Σ_ϵ η̂_ϵ Λ̂_ϵ")
    u = {1: 1, 0: -1}
    rep.check(all(prod(u[x] for x in e) == (-1)**(M - sum(e)) for e in S.words), f"{S.tag()}: Step 2 Π_μ û^(ϵ_μ) = (−1)^(M−|ϵ|)")
    t = {e: prod(u[x] for x in e) * S.Lam(e) for e in S.words}
    rep.check(all(S.eta[e] * S.Lam(e) == t[e] * h for e in S.words), f"{S.tag()}: Step 3 η̂_ϵΛ̂_ϵ = t̂_ϵ ĥ")
    wh = lambda m, x: u[x] * S.sw[m]**(2 * x - 1)
    ok4 = all(t[e] == prod(wh(m + 1, e[m]) for m in range(M)) * S.P for e in S.words)
    ok4 = ok4 and sum(t.values()) == prod(wh(m, 1) + wh(m, 0) for m in range(1, M + 1)) * S.P
    ok4 = ok4 and all(wh(m, 1) + wh(m, 0) == S.two_sinh_half(m) for m in range(1, M + 1))
    ok4 = ok4 and sum(t.values()) == S.kappa()
    rep.check(ok4, f"{S.tag()}: Step 4 t̂_ϵ = (Π ŵ)P、Σ t̂ = Π(ŵ^(1) + ŵ^(0))P = ϰ̂")
    rep.check(tr == QQbar(h * S.kappa()), f"{S.tag()}: 主張 tr(εV^(−)) = η̂_(1,…,1) ϰ̂")
    hv = hyperbolic_values(S.Yq)
    rep.check(tr == QQbar(hv['A']**M - hv['B']**M), f"{S.tag()}: 対照: trace_of_epsilon_V_minus の A^M − B^M と一致")
rep.finish()

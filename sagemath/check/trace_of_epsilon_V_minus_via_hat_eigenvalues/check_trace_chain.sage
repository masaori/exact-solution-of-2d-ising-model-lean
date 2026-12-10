# 対象ラベル: trace_of_epsilon_V_minus_via_hat_eigenvalues。
# V^{(−)} を数体 F の上で厳密に作り（eigenvalues_of_V_minus の準備の ExactV）、ε を F の行列に移して tr(εV^{(−)}) を QQbar で厳密に求める。
# η̂_ϵ は数体 K の上の厳密な ε・Q̂_ϵ から、Λ̂_ϵ・ϰ̂ は AA で厳密に（exp(ε̂_μ/2) = √w_μ）求める。M_col = 2, 3, 4、e(0) > 0・< 0・= 0。
#  Step 1: tr(εV^{(−)}) = Σ_ϵ η̂_ϵ Λ̂_ϵ。
#  Step 2: Π_μ û^{(ϵ_μ)} = (−1)^{M−|ϵ|}（û^{(1)} = 1、û^{(0)} = −1）。帰納法の四つの鎖の全ての行を確かめる。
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
    m1 = QQbar(-1); ok2 = True
    for e in S.words:
        nk = lambda k: sum(e[:k])                                  # |ϵ|_k
        if e[0] == 1:
            ok2 = ok2 and chain_ok([QQbar(prod(u[x] for x in e[:1])), QQbar(u[e[0]]), QQbar(u[1]), QQbar(1), QQbar(1), m1**0, m1**(1 - nk(1))])
        else:
            ok2 = ok2 and chain_ok([QQbar(prod(u[x] for x in e[:1])), QQbar(u[e[0]]), QQbar(u[0]), QQbar(-1), QQbar(-1), 1 * m1, m1**0 * m1, m1**1, m1**(1 - nk(1))])
        for k in range(1, M):
            pk = prod(u[x] for x in e[:k]); x1 = e[k]
            if x1 == 1:
                rows = [QQbar(pk * u[x1]), QQbar(pk) * QQbar(u[x1]), m1**(k - nk(k)) * QQbar(u[x1]), m1**(k - nk(k)) * QQbar(u[1]),
                        m1**(k - nk(k)) * QQbar(1), m1**(k - nk(k)) * 1, m1**(k - nk(k)), m1**((k + 1) - nk(k + 1))]
            else:
                rows = [QQbar(pk * u[x1]), QQbar(pk) * QQbar(u[x1]), m1**(k - nk(k)) * QQbar(u[x1]), m1**(k - nk(k)) * QQbar(u[0]),
                        m1**(k - nk(k)) * QQbar(-1), m1**(k - nk(k)) * m1, m1**((k - nk(k)) + 1), m1**((k + 1) - nk(k + 1))]
            ok2 = ok2 and chain_ok(rows)
    rep.check(ok2, f"{S.tag()}: Step 2 の帰納法の各鎖の全ての行（k = 1 の二つの場合と、k → k+1 の二つの場合、全 ϵ）")
    t = {e: prod(u[x] for x in e) * S.Lam(e) for e in S.words}
    pu = {e: prod(u[x] for x in e) for e in S.words}
    rep.check(all(chain_ok([QQbar(S.eta[e] * S.Lam(e)), QQbar((h * m1**(M - sum(e))) * S.Lam(e)), QQbar((h * pu[e]) * S.Lam(e)),
                            QQbar((h * pu[e]) * S.Lam(e)), QQbar((h * pu[e]) * S.Lam(e)), QQbar((h * pu[e]) * S.Lam(e)),
                            QQbar((pu[e] * S.Lam(e)) * h), QQbar(t[e] * h)]) for e in S.words), f"{S.tag()}: Step 3 の 7 行 η̂_ϵΛ̂_ϵ = … = t̂_ϵ ĥ")
    wh = lambda m, x: u[x] * S.sw[m]**(2 * x - 1)
    ok4 = all(t[e] == prod(wh(m + 1, e[m]) for m in range(M)) * S.P for e in S.words)
    ok4 = ok4 and sum(t.values()) == prod(wh(m, 1) + wh(m, 0) for m in range(1, M + 1)) * S.P
    ok4 = ok4 and all(wh(m, 1) + wh(m, 0) == S.two_sinh_half(m) for m in range(1, M + 1))
    ok4 = ok4 and sum(t.values()) == S.kappa()
    rep.check(ok4, f"{S.tag()}: Step 4 t̂_ϵ = (Π ŵ)P、Σ t̂ = Π(ŵ^(1) + ŵ^(0))P = ϰ̂")
    rows5 = [tr, QQbar(sum(S.eta[e] * S.Lam(e) for e in S.words)), QQbar(sum(t[e] * h for e in S.words)), QQbar(sum(t[e] * h for e in S.words)),
             QQbar(sum(t.values()) * h), QQbar(S.kappa() * h), QQbar(h * S.kappa()), QQbar(h) * QQbar(S.kappa()), QQbar(S.eta[ones]) * QQbar(S.kappa())]
    rep.check(chain_ok(rows5), f"{S.tag()}: Step 5 の 8 行（主張 tr(εV^(−)) = η̂_(1,…,1) ϰ̂）")
    hv = hyperbolic_values(S.Yq)
    rep.check(tr == QQbar(hv['A']**M - hv['B']**M), f"{S.tag()}: 対照: trace_of_epsilon_V_minus の A^M − B^M と一致")
rep.finish()

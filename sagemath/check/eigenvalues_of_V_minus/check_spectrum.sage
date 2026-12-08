# 対象ラベル: eigenvalues_of_V_minus。
#  (a) 厳密: V^{(−)} の固有多項式（F の上）を QQbar へ移したものが Π_ε (x − Λ̂_ε) に等しい。すなわち V^{(−)} の固有値の全体は
#      重複度を込めて 2^{M_col} 個の Λ̂_ε である。Λ̂_ε = (2s_2)^{M/2} Π_μ (√w_μ)^{2ε_μ−1}（w_μ = exp(ε̂_μ) ∈ AA）。
#  (b) ボール: 証明の二つの鎖の結論 V^{(−)}Q̂_ε = Q̂_εV^{(−)} = (Λ̂_ε)_C Q̂_ε を、厳密な V^{(−)}・Q̂_ε・Λ̂_ε をボールへ移して確かめる。
#  (c) 対照: 零モードの係数を符号つきの e(0) でなく |e(0)| にした値 Λ̂^{abs}_ε でも、固有値の多重集合は同じである
#      （ε_{M} ↦ 1 − ε_{M} で e(0)(ε_M − 1/2) の符号が入れ替わるため）。違いは、どの Q̂_ε にどの値が付くかに出る:
#      e(0) < 0 のとき V^{(−)}Q̂_ε = (Λ̂^{abs}_ε)_C Q̂_ε は成り立たない ε がある。
load("_prelude.sage")

rep = Report("eigenvalues_of_V_minus")
Rx = PolynomialRing(QQbar, 'x'); x = Rx.gen()
for (M, Yq) in SETTINGS:
    E = ExactV(M, Yq); N = NumOps(M, Yq)
    cp = Rx([E.embF(c) for c in E.V.charpoly().list()])
    P = prod(x - QQbar(E.Lam(eps)) for eps in eps_list(M))
    rep.check(cp == P, f"{E.tag()}: (a) 固有多項式 = Π_ε (x − Λ̂_ε)（2^{M} 個、重複度込み）")
    wabs = dict(E.w); wabs[M] = max(E.w[M], 1 / E.w[M])
    Pabs = prod(x - QQbar(E.Lam(eps, wabs)) for eps in eps_list(M))
    rep.check(cp == Pabs, f"{E.tag()}: (c) 対照: |e(0)| にした値でも固有値の多重集合は同じ")
    gcb = CB(E.embF(E.F.gen()))
    Vb = matrix(CB, E.n, E.n, lambda r_, c_: E.V[r_, c_].polynomial()(gcb) if E.V[r_, c_] != 0 else CB(0))
    ok = True
    for eps in eps_list(M):
        Qb = N.mcb(N.Q(eps)); L = CB(E.Lam(eps))
        ok = ok and balls_overlap(body_product(Vb, Qb), body_scalar(L, Qb)) and balls_overlap(body_product(Qb, Vb), body_scalar(L, Qb))
    rep.check(ok, f"{E.tag()}: (b) 全 ε で V^(−)Q̂_ε = Q̂_εV^(−) = (Λ̂_ε)_C Q̂_ε（ボール）")
    okabs = all(balls_overlap(body_product(Vb, N.mcb(N.Q(eps))), body_scalar(CB(E.Lam(eps, wabs)), N.mcb(N.Q(eps)))) for eps in eps_list(M))
    if E.r0 < 1:
        rep.check(not okabs, f"{E.tag()}: (c) 対照: e(0) < 0 では V^(−)Q̂_ε = (Λ̂^abs_ε)_C Q̂_ε が成り立たない ε がある")
    else:
        rep.check(okabs, f"{E.tag()}: (c) 対照: e(0) ≥ 0 では |e(0)| = e(0) なので Λ̂^abs_ε = Λ̂_ε")
rep.finish()

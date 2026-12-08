# 対象ラベル: eigenvalues_of_hat_Vprime。全ての ε ∈ {0,1}^{M̂} について、証明の各段の結論をボールで確かめる。
#  Q̂_ε は数体で厳密に作ってボールへ移したもの、X̂・V̂' は HatSetting のボール、ĝ(ε) は ε̂_μ のボールの和。
#  exp(ĝ(ε)) は実指数関数（ℝ への脱出）なので、ボールの exp と、厳密な Π_μ (√w_μ)^{2ε_μ−1}（w_μ = exp(ε̂_μ) ∈ AA）の両方と照合する。
load("../eigenvalues_of_V_minus/_prelude.sage")

rep = Report("eigenvalues_of_hat_Vprime")
for (M, Yq) in SETTINGS:
    H = HatSetting(M, Yq); N = NumOps(M, Yq); E = ExactV(M, Yq)
    ok1 = ok2 = ok3 = ok3e = ok4 = True; bad_abs = False
    for eps in eps_list(M):
        Q = N.Q(eps); Qb = N.mcb(Q)
        g = sum(H.eps[m + 1] * (eps[m] - RB(1) / 2) for m in range(M))
        ok1 = ok1 and balls_overlap(body_product(H.Xb, Qb), body_scalar(CB(g), Qb)) and balls_overlap(body_product(Qb, H.Xb), body_scalar(CB(g), Qb))
        Xk = H.Ib
        for kk in range(4):
            ok2 = ok2 and balls_overlap(body_product(Xk, Qb), body_scalar(CB(g)**kk, Qb))
            Xk = body_product(Xk, H.Xb)
        eg = g.exp()
        ok3e = ok3e and eg.overlaps(RB(E.exp_g(eps)))
        ok3 = ok3 and balls_overlap(body_product(H.Vp, Qb), body_scalar(CB(eg), Qb)) and balls_overlap(body_product(Qb, H.Vp), body_scalar(CB(eg), Qb))
        j = next(c for c in range(Q.ncols()) if Q.column(c) != 0)
        v = Qb.matrix_from_columns([j])
        ok4 = ok4 and balls_overlap(body_product(H.Vp, v), body_scalar(CB(eg), v)) and Q.rank() == 1
        ga = sum((H.eps[m + 1] if m + 1 < M else abs(H.eps[m + 1])) * (eps[m] - RB(1) / 2) for m in range(M))
        if not balls_overlap(body_product(H.Vp, Qb), body_scalar(CB(ga.exp()), Qb)):
            bad_abs = True
    rep.check(ok1, f"{H.tag()}: Step 1: X̂Q̂_ε = Q̂_εX̂ = ĝ(ε)Q̂_ε（全 ε）")
    rep.check(ok2, f"{H.tag()}: Step 2: X̂^kQ̂_ε = ĝ(ε)^kQ̂_ε（k = 0..3、全 ε）")
    rep.check(ok3e, f"{H.tag()}: exp(ĝ(ε)) のボールが厳密な Π_μ(√w_μ)^(2ε_μ−1) を含む（全 ε）")
    rep.check(ok3, f"{H.tag()}: Step 3・3′: V̂'Q̂_ε = Q̂_εV̂' = (exp ĝ(ε))_C Q̂_ε（全 ε）")
    rep.check(ok4, f"{H.tag()}: Step 4: im Q̂_ε（1 次元）の 0 でない元は V̂' の固有値 (exp ĝ(ε))_C の固有ベクトル")
    rep.check(bad_abs == (H.r0 < 1), f"{H.tag()}: 対照: 零モードを |e(0)| にした ĝ では、e(0) < 0 のときに限り成り立たない ε がある")
rep.finish()

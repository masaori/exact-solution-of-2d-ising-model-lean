# 対象ラベル: eigenvalues_of_inverse_of_hat_Vprime。(V̂')^{-1} = exp(−X̂)（def_hat_Vprime (2)。HatSetting.Vm のボール）について、
# 全ての ε で (V̂')^{-1}Q̂_ε = (exp(−ĝ(ε)))_C Q̂_ε をボールで確かめ、exp(−ĝ(ε)) = exp(ĝ(ε))^{-1} を厳密な値（AA）と照合する。
load("../eigenvalues_of_V_minus/_prelude.sage")

rep = Report("eigenvalues_of_inverse_of_hat_Vprime")
for (M, Yq) in SETTINGS:
    H = HatSetting(M, Yq); N = NumOps(M, Yq); E = ExactV(M, Yq)
    rep.check(balls_overlap(body_product(H.Vm, H.Vp), H.Ib) and balls_overlap(body_product(H.Vp, H.Vm), H.Ib), f"{H.tag()}: exp(−X̂) は V̂' の逆元")
    ok = okx = True
    for eps in eps_list(M):
        Qb = N.mcb(N.Q(eps))
        g = sum(H.eps[m + 1] * (eps[m] - RB(1) / 2) for m in range(M))
        ok = ok and balls_overlap(body_product(H.Vm, Qb), body_scalar(CB((-g).exp()), Qb))
        okx = okx and (-g).exp().overlaps(RB(1 / E.exp_g(eps)))
    rep.check(ok, f"{H.tag()}: (V̂')^(−1)Q̂_ε = (exp(−ĝ(ε)))_C Q̂_ε（全 ε）")
    rep.check(okx, f"{H.tag()}: exp(−ĝ(ε)) = exp(ĝ(ε))^(−1) の厳密な値と重なる（全 ε）")
rep.finish()

# 対象ラベル: hat_X_in_number_operators。
#  def_hat_Vprime の X̂（ψ̂†_μ ψ̂_{μ̄} のボールで組んだもの。HatSetting.Xb）と、def_hat_number_operator の n̂_μ（数体で厳密に作り、
#  ボールへ移したもの）で組んだ Σ_μ (ε̂_μ)_C (n̂_μ − (1/2)_C I) が重なり、その exp（def_exp の部分和のボール）が V̂' と重なることを確かめる。
#  ε̂_μ は実対数なので、この照合はボールで行う。零モードの係数が符号つきの e(0) であることも確かめる。
load("../eigenvalues_of_V_minus/_prelude.sage")

rep = Report("hat_X_in_number_operators")
for (M, Yq) in SETTINGS:
    H = HatSetting(M, Yq); N = NumOps(M, Yq)
    nb = {m: N.mcb(N.nop[m]) for m in range(1, M + 1)}
    rep.check(all(balls_overlap(H.Pb[m], nb[m]) for m in range(1, M + 1)), f"{H.tag()}: n̂_μ = ψ̂†_μ ψ̂_μ̄（全 μ。ボール）")
    Xn = body_finite_sum([body_scalar(CB(H.eps[m]), body_difference(nb[m], H.half)) for m in range(1, M + 1)])
    rep.check(balls_overlap(H.Xb, Xn), f"{H.tag()}: 第一の鎖: X̂ = Σ_μ (ε̂_μ)_C (n̂_μ − (1/2)_C I)")
    rep.check(balls_overlap(H.Vp, body_exp_ball(Xn)), f"{H.tag()}: V̂' = exp(X̂)")
    rep.check(H.eps[M].overlaps(RB(H.r0).log()) and (sign(H.r0 - 1) == 0 or sign(H.eps[M]) == sign(H.r0 - 1)),
              f"{H.tag()}: 零モードの係数 ε̂_M = e(0) = log(X/Y)（符号つき）")
    if H.r0 < 1:
        Xa = body_finite_sum([body_scalar(CB(H.eps[m] if m < M else abs(H.eps[m])), body_difference(nb[m], H.half)) for m in range(1, M + 1)])
        rep.check(not balls_overlap(H.Xb, Xa), f"{H.tag()}: 対照: 零モードの係数を |e(0)| にした和は X̂ と重ならない")
rep.finish()

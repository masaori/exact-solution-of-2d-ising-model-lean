# 対象ラベル: action_of_T_hat_Vprime_on_hat_psi
#  (a) 証明の冒頭の共役添字の性質: μ̄̄ = μ、ν̄ = μ̄ ⇒ ν = μ、ν̄ = μ ⇒ ν = μ̄（M_col = 2..8 の全組。厳密）。
#  (b) Step 1・Step 1'（QQbar の行列で厳密、M_col = 2, 3）: [P_ν, ψ̂†_μ] = δ_{μ,ν} ψ̂†_ν、[P_ν, ψ̂_μ] = -(δ_{μ,ν̄} ψ̂_ν̄)（全 μ, ν）。
#  (c) Step 2' の g_μ̄ = g_μ: μ ∈ 𝓜̂° で γ_1(θ_μ̄) = γ_1(θ_μ)（円分体で厳密。γ = arccosh γ_1 なので γ も等しい）、零モードは μ̄ = μ。
#  (d) 準備 5・Step 2・Step 2'（ボール、M_col = 2, 3, 4）: [X̂, W] = Σ_ν g_ν[P_ν, W]（W = ψ̂†_μ, ψ̂_μ）、
#      [X̂, ψ̂†_μ] = g_μ ψ̂†_μ、[X̂, ψ̂_μ] = (-g_μ) ψ̂_μ。
#  (e) 準備 7・Step 5・Step 6（ボール）: exp(cI) = exp(c) I、exp(X̂)W = W exp(X̂ + cI)、T(W) = exp(c) W（(W, c) = (ψ̂†_μ, g_μ), (ψ̂_μ, -g_μ)）。
#  (f) 主張（ボール）: T_{(V̂')}(ψ̂†_μ) = exp(ε̂_μ) ψ̂†_μ、T_{(V̂')}(ψ̂_μ) = exp(-ε̂_μ) ψ̂_μ（全 μ ∈ 𝓜̂）。
#  対照: e(0) < 0 で零モードの係数を |e(0)| にした V̂' では T(ψ̂†_M) が exp(e(0)) ψ̂†_M と重ならない。
#  ℝ への脱出（ε̂ の実対数、行列の exp）はボールで囲む（../def_hat_Vprime/_prelude.sage）。
load("../def_hat_Vprime/_prelude.sage")
rep = Report("action_of_T_hat_Vprime_on_hat_psi")
comm = lambda A, B: body_difference(body_product(A, B), body_product(B, A))

for M in range(2, 9):
    J = range(1, M + 1)
    ok = all(hat_bar(M, hat_bar(M, v)) == v for v in J)
    ok &= all((hat_bar(M, v) != hat_bar(M, u)) or v == u for u in J for v in J)
    ok &= all((hat_bar(M, v) != u) or v == hat_bar(M, u) for u in J for v in J)
    rep.check(ok, f"(a) M={M}: μ̄̄ = μ、ν̄ = μ̄ ⇒ ν = μ、ν̄ = μ ⇒ ν = μ̄")

for M in MS:
    for Yq in YS:
        k = couplings(Yq, XQ**2)
        ok = True
        for m in range(1, M):
            mb = hat_bar(M, m)
            ok &= gamma1_by_definition(integer_angle(M, mb)[4], k) == gamma1_by_definition(integer_angle(M, m)[4], k)
        rep.check(ok and hat_bar(M, M) == M, f"(c) M={M}, Y={Yq}: γ_1(θ_μ̄) = γ_1(θ_μ)（μ ∈ 𝓜̂°）、零モードは μ̄ = μ")

for M in MS:
    for Yq in YS:
        s = HatSetting(M, Yq, exact_qqbar=(M in [2, 3]))
        tg = s.tag(); J = s.J; n = s.n
        if M in [2, 3]:
            Pq = {v: s.psidQ[v] * s.psiQ[hat_bar(M, v)] for v in J}
            cq = lambda A, B: A*B - B*A
            ok1 = ok2 = True
            for m in J:
                for v in J:
                    d1 = 1 if m == v else 0
                    d2 = 1 if m == hat_bar(M, v) else 0
                    ok1 &= cq(Pq[v], s.psidQ[m]) == d1 * s.psidQ[v]
                    ok2 &= cq(Pq[v], s.psiQ[m]) == -(d2 * s.psiQ[hat_bar(M, v)])
            rep.check(ok1, f"(b) {tg}: Step 1 [P_ν, ψ̂†_μ] = δ_{{μ,ν}} ψ̂†_ν（全 μ, ν。QQbar で厳密）")
            rep.check(ok2, f"(b) {tg}: Step 1' [P_ν, ψ̂_μ] = -(δ_{{μ,ν̄}} ψ̂_ν̄)（全 μ, ν。QQbar で厳密）")
        g = {v: CB(s.eps[v]) for v in J}
        ok_p5 = ok_s2 = ok_s2p = ok_p7 = ok_s5 = ok_s6 = ok_c = True
        for m in J:
            for (W, c) in ((s.psidb[m], g[m]), (s.psib[m], -g[m])):
                lhs = comm(s.Xb, W)
                ok_p5 &= balls_overlap(lhs, body_finite_sum([body_scalar(g[v], comm(s.Pb[v], W)) for v in J]))
                if W is s.psidb[m]:
                    ok_s2 &= balls_overlap(lhs, body_scalar(c, W))
                else:
                    ok_s2p &= balls_overlap(lhs, body_scalar(c, W))
                cI = body_scalar(c, s.Ib)
                ok_p7 &= balls_overlap(body_exp_ball(cI), body_scalar(c.exp(), s.Ib))
                ok_s5 &= balls_overlap(body_product(s.Vp, W), body_product(W, body_exp_ball(body_sum(s.Xb, cI))))
                ok_s6 &= balls_overlap(s.Tvp(W), body_scalar(c.exp(), W))
            ok_c &= balls_overlap(s.Tvp(s.psidb[m]), body_scalar(CB(s.eps[m].exp()), s.psidb[m]))
            ok_c &= balls_overlap(s.Tvp(s.psib[m]), body_scalar(CB((-s.eps[m]).exp()), s.psib[m]))
        rep.check(ok_p5, f"(d) {tg}: 準備 5 [X̂, W] = Σ_ν g_ν[P_ν, W]（W = ψ̂†_μ, ψ̂_μ、全 μ）")
        rep.check(ok_s2, f"(d) {tg}: Step 2 [X̂, ψ̂†_μ] = g_μ ψ̂†_μ（全 μ）")
        rep.check(ok_s2p, f"(d) {tg}: Step 2' [X̂, ψ̂_μ] = (-g_μ) ψ̂_μ（全 μ）")
        rep.check(ok_p7, f"(e) {tg}: 準備 7 exp(cI) = exp(c) I（c = ±g_μ）")
        rep.check(ok_s5, f"(e) {tg}: Step 5 exp(X̂)W = W exp(X̂ + cI)")
        rep.check(ok_s6, f"(e) {tg}: Step 6 T(W) = exp(c) W")
        rep.check(ok_c, f"(f) {tg}: 主張 T_(V̂')(ψ̂†_μ) = exp(ε̂_μ) ψ̂†_μ、T_(V̂')(ψ̂_μ) = exp(-ε̂_μ) ψ̂_μ（全 μ ∈ 𝓜̂）")
        if s.r0 < 1:
            alt = body_finite_sum([body_scalar(CB(abs(s.eps[v]) if v == M else s.eps[v]), body_difference(s.Pb[v], s.half)) for v in J])
            Va, Vai = body_exp_ball(alt), body_exp_ball(body_negation(alt))
            T_alt = body_product(body_product(Va, s.psidb[M]), Vai)
            rep.check(not balls_overlap(T_alt, body_scalar(CB(s.eps[M].exp()), s.psidb[M])),
                      f"対照 {tg}: 零モードの係数を |e(0)| にすると T(ψ̂†_M) は exp(e(0)) ψ̂†_M と重ならない")
rep.finish()

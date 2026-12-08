# 対象ラベル: def_hat_Vprime
#  (a) 主張 (3) の分解とその証明の鎖 9 行（行ごとにボールが重なる）: 𝓜̂ 全体の和で定めた X̂ が、Σ_{μ∈𝓜̂°}(γ(θ_μ))_C(ψ̂†_μψ̂_{μ̄} - ½I) + (e(0))_C(ψ̂†_Mψ̂_M - ½I) と一致する（ボール）。
#      零モードの共役添字が M_col であること、ε̂_M = e(0) が符号つきで γ(θ_M) = |e(0)| と e(0) < 0 で異なることも確かめる。
#  (b) 証明 (1) の鎖: 各 μ で μ̄ ∈ 𝓜̂、各項が 2^M 次の正方行列、ε̂_μ が実数（ボールの虚部 0）。
#  (c) 証明 (2) の鎖: V̂' exp(-X̂) = I（exp(-(-X̂)) = exp(X̂) を経る）、exp(-X̂) V̂' = I。V̂'・exp(-X̂) のボールを Sage の行列の exp とも比べる。
#  対照: e(0) < 0 で零モードの係数を |e(0)| にした X̂ は、主張の X̂ と重ならない。
#  ℝ への脱出（ε̂ の実対数、行列の exp）はボールで囲む（_prelude.sage）。
load("_prelude.sage")
rep = Report("def_hat_Vprime")
for M in MS:
    rep.check(all(hat_bar(M, m) in range(1, M + 1) for m in range(1, M + 1)) and hat_bar(M, M) == M,
              f"(b) M={M}: μ ∈ 𝓜̂ ⇒ μ̄ ∈ 𝓜̂、零モードの共役添字は M_col")
    for Yq in YS:
        s = HatSetting(M, Yq)
        tg = s.tag()
        J = s.J; n = s.n
        rep.check(all(s.Pb[m].nrows() == n and s.Pb[m].ncols() == n for m in J) and all(s.eps[m].imag() == 0 if hasattr(s.eps[m], 'imag') else True for m in J),
                  f"(b) {tg}: 各項 ψ̂†_μψ̂_μ̄ - ½I が 2^M 次の正方行列、ε̂_μ ∈ ℝ")
        # (a) 分解
        gam = {m: s.eps[m] for m in J if m < M}
        split = body_sum(body_finite_sum([body_scalar(CB(gam[m]), body_difference(s.Pb[m], s.half)) for m in J if m < M]),
                         body_scalar(CB(RB(s.r0).log()), body_difference(body_product(s.psidb[M], s.psib[M]), s.half)))
        rep.check(balls_overlap(s.Xb, split), f"(a) {tg}: X̂ = Σ_{{𝓜̂°}} γ(θ_μ)(…) + e(0)(ψ̂†_Mψ̂_M - ½I)")
        # (3) の鎖を一行ずつ: B_μ := ψ̂†_μψ̂_μ̄ - ½I
        B = {m: body_difference(s.Pb[m], s.half) for m in J}
        BMbar = body_difference(body_product(s.psidb[M], s.psib[hat_bar(M, M)]), s.half)   # ψ̂†_M ψ̂_{M̄} - ½I
        BM = body_difference(body_product(s.psidb[M], s.psib[M]), s.half)                  # ψ̂†_M ψ̂_M - ½I
        e0 = RB(s.r0).log()
        head = lambda coef: body_finite_sum([body_scalar(CB(coef(m)), B[m]) for m in J if m < M])
        rows3 = [
            s.Xb,                                                                              # X̂ の定義
            body_finite_sum([body_scalar(CB(s.eps[m]), B[m]) for m in J]),                      # Σ_{μ=1}^{M}
            body_sum(head(lambda m: s.eps[m]), body_scalar(CB(s.eps[M]), B[M])),                # r+1 の式（r → M-1）
            body_sum(head(lambda m: s.eps[m]), body_scalar(CB(s.eps[M]), B[M])),                # 𝓜̂° = {1..M-1}
            body_sum(head(lambda m: gam[m]), body_scalar(CB(s.eps[M]), B[M])),                  # def_hat_epsilon（𝓜̂°）
            body_sum(head(lambda m: gam[m]), body_scalar(CB(e0), B[M])),                        # def_hat_epsilon（μ = M）
            body_sum(head(lambda m: gam[m]), body_scalar(CB(e0), BMbar)),                       # B_μ の定め方（μ → M）
            body_sum(head(lambda m: gam[m]), body_scalar(CB(e0), BM)),                          # M̄ = M
            split,                                                                              # B_μ を各項へ
        ]
        rep.check(all(balls_overlap(rows3[j], rows3[j + 1]) for j in range(len(rows3) - 1)),
                  f"(a) {tg}: (3) の鎖 9 行の隣り合う行のボールが重なる")
        rep.check(hat_bar(M, M) == M and all(gam[m].overlaps(s.eps[m]) for m in J if m < M) and s.eps[M].overlaps(e0),
                  f"(a) {tg}: (3) の鎖の根拠: ε̂_μ = γ(θ_μ)（μ ∈ 𝓜̂°）、ε̂_M = e(0)、M̄ = M")
        g1M = AA(to_QQbar(gamma1_by_definition(integer_angle(M, M)[4], s.k), M))
        gM = RB(arccosh_w(g1M)).log()
        rep.check(gM.overlaps(abs(s.eps[M])), f"(a) {tg}: γ(θ_M) = arccosh γ_1(θ_M) = |e(0)|")
        if s.r0 < 1:
            alt = body_finite_sum([body_scalar(CB(gM if m == M else s.eps[m]), body_difference(s.Pb[m], s.half)) for m in J])
            rep.check(not balls_overlap(s.Xb, alt), f"対照 {tg}: 零モードの係数を |e(0)| にした X̂ は主張の X̂ と重ならない")
        # (c)
        rows1 = [body_product(s.Vp, s.Vm), body_product(body_exp_ball(body_negation(body_negation(s.Xb))), s.Vm)]
        rep.check(balls_overlap(rows1[0], rows1[1]) and balls_overlap(rows1[1], s.Ib), f"(c) {tg}: V̂' exp(-X̂) = exp(-(-X̂)) exp(-X̂) = I")
        rep.check(balls_overlap(body_product(s.Vm, s.Vp), s.Ib), f"(c) {tg}: exp(-X̂) V̂' = I")
        rep.check(balls_overlap(s.Vp, s.Xb.exp()) and balls_overlap(s.Vm, (-s.Xb).exp()), f"(c) {tg}: V̂'・exp(-X̂) のボールが Sage の行列の exp と重なる")
rep.finish()

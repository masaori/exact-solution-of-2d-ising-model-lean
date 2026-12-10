# 対象ラベル: trace_of_W_power_four_term_formula。
# 主張: Y = (11/10)^4・16・5/3（e(0) > 0・< 0・= 0）、K_2 = log 2、M_col = 2, 3, 4、n = 1, 2, 3 で、tr(W^n)（W は数体 F の上で厳密）が
#   (1/2)((2 sinh 2K_2)^{M/2})^n(Π2cosh(nγ(θ̃)/2) + Π2sinh(nγ(θ̃)/2) + Π2cosh(nε̂/2) − Π2sinh(nε̂/2)) に等しい。
#   M_col = 2, 3 は厳密（QQbar）、M_col = 4 は 512 ビットの実数のボールが重なること（理由は _shared/full_spectrum_of_transfer_matrix.sage の
#   「浮動小数点（ボール）を使う所と理由」）。
# 証明の Step 1〜8 の鎖の各行を M_col = 2, 3 で AA・QQbar の厳密な値で比べる。実数の値の持ち方:
#   exp(Σ_μ y_μ(ϵ_μ − 1/2)) を Π_μ t_μ^{k(2ϵ_μ − 1)}（t_μ = exp(x_μ/2) は代数的数、y_μ = kx_μ）で、
#   2cosh(y/2) = t^k + t^{−k}、2sinh(y/2) = t^k − t^{−k} で持つ（x_μ は γ(θ̃_μ) か ε̂_μ）。
# Step 5 の η_ϵ = ((−1)^{M−|ϵ|})_ℂ は y が有理数の点で MaxSetting の η_ϵ と、η̂_ϵ は e(0) ≠ 0 で Sel の η̂_ϵ と比べる。
# 否定コントロール: 最後の項の符号を + にする（e(0) ≠ 0 で崩れる）、½ を落とす。
load("../../_shared/full_spectrum_of_transfer_matrix.sage")

rep = FSReport("trace_of_W_power_four_term_formula")


def mpow(A, k):
    t = identity_matrix(A.base_ring(), A.nrows())
    for _ in range(k):
        t = t * A
    return t


def expo(t, e, k):
    """exp(Σ_μ (k x_μ)(ϵ_μ − 1/2)) = Π_μ t_μ^{k(2ϵ_μ − 1)}（t_μ = exp(x_μ/2)）。"""
    return prod(t[m + 1]**(k * (2 * e[m] - 1)) for m in range(len(e)))


def cosh2(t, k, m):
    return t[m]**k + t[m]**(-k)


def sinh2(t, k, m):
    return t[m]**k - t[m]**(-k)


plus_eta = {}
for s in plus_settings():
    plus_eta[(s.M, Y_RATIONAL[s.y])] = {w: s.to_qqbar(s.eta[w]) for w in s.words}

for M in [2, 3, 4]:
    for Yq in YS:
        S = Sel(M, Yq); cw = check_w(M, Yq); tag = f"M={M}, {y_tag(Yq)}"
        for n in [1, 2, 3]:
            if M == 4:
                E = ExactV(M, Yq); W = W_over(M, E.yF, E.F)
                trb = cb(E.embF(mpow(W, n).trace())).real()
                rep.check(trb.overlaps(four_term_Z_ball(M, n, Yq)), f"{tag}, n={n}: 主張 tr(W^n) ≈ 4 項の式（ボールが重なる）")
                if S.r0 != 1:
                    rep.check(not trb.overlaps(four_term_Z_ball(M, n, Yq, sign_last=1)), f"{tag}, n={n}: 否定コントロール: 最後の項の符号を + にすると交わらない")
                continue
            P = S.P; Pn = P**n
            tc = {m: cw[m].sqrt() for m in cw}; th = S.sw
            words = S.words
            # Step 1（x_μ → γ(θ̃_μ) と x_μ → ε̂_μ の両方）
            ok1 = True
            for t in [tc, th]:
                for e in words:
                    E1 = expo(t, e, 1)
                    rows = [(P * E1)**n, Pn * E1**n, Pn * prod([E1] * n), Pn * E1**n, Pn * expo(t, e, n), Pn * expo(t, e, n), Pn * expo(t, e, n)]
                    ok1 = ok1 and chain_ok(rows)
            rep.check(ok1, f"{tag}, n={n}: Step 1 の鎖の各行（x_μ → γ(θ̃_μ)、ε̂_μ）")
            # Step 2（y_μ → a_μ と b_μ）
            ok2 = True
            for t in [tc, th]:
                r1 = [bw_sum(M, lambda e: Pn * expo(t, e, n)), bw_sum(M, lambda e: expo(t, e, n) * Pn), bw_sum(M, lambda e: expo(t, e, n)) * Pn,
                      prod(cosh2(t, n, m) for m in range(1, M + 1)) * Pn, Pn * prod(cosh2(t, n, m) for m in range(1, M + 1))]
                r2 = [bw_sum(M, lambda e: parity(M, e) * (Pn * expo(t, e, n))), bw_sum(M, lambda e: (parity(M, e) * expo(t, e, n)) * Pn),
                      bw_sum(M, lambda e: parity(M, e) * expo(t, e, n)) * Pn,
                      prod(sinh2(t, n, m) for m in range(1, M + 1)) * Pn, Pn * prod(sinh2(t, n, m) for m in range(1, M + 1))]
                ok2 = ok2 and chain_ok(r1) and chain_ok(r2)
            rep.check(ok2, f"{tag}, n={n}: Step 2 の二つの鎖の各行（y_μ → a_μ、b_μ）")
            Cp = Pn * prod(cosh2(tc, n, m) for m in range(1, M + 1)); Sp = Pn * prod(sinh2(tc, n, m) for m in range(1, M + 1))
            Cm = Pn * prod(cosh2(th, n, m) for m in range(1, M + 1)); Sm = Pn * prod(sinh2(th, n, m) for m in range(1, M + 1))
            # Step 3
            ok3 = all(chain_ok([check_Lam(M, Yq, e, cw)**n, (P * expo(tc, e, 1))**n, Pn * expo(tc, e, n)]) for e in words) \
                and all(chain_ok([S.Lam(e)**n, (P * expo(th, e, 1))**n, Pn * expo(th, e, n)]) for e in words)
            rep.check(ok3, f"{tag}, n={n}: Step 3 の Λ̌_ϵ^n・Λ̂_ϵ^n の鎖の各行")
            # Step 4
            ok4 = chain_ok([bw_sum(M, lambda e: check_Lam(M, Yq, e, cw)**n), bw_sum(M, lambda e: Pn * expo(tc, e, n)), Cp]) \
                and chain_ok([bw_sum(M, lambda e: parity(M, e) * check_Lam(M, Yq, e, cw)**n), bw_sum(M, lambda e: parity(M, e) * (Pn * expo(tc, e, n))), Sp]) \
                and chain_ok([bw_sum(M, lambda e: S.Lam(e)**n), bw_sum(M, lambda e: Pn * expo(th, e, n)), Cm]) \
                and chain_ok([bw_sum(M, lambda e: parity(M, e) * S.Lam(e)**n), bw_sum(M, lambda e: parity(M, e) * (Pn * expo(th, e, n))), Sm])
            rep.check(ok4, f"{tag}, n={n}: Step 4 の四つの鎖の各行")
            # Step 5
            if (M, Yq) in plus_eta:
                rep.check(all(plus_eta[(M, Yq)][e] == QQbar((-1)**(M - sum(e))) for e in words), f"{tag}: Step 5 η_ϵ = ((−1)^(M−|ϵ|))_ℂ（MaxSetting の η_ϵ）")
            if S.r0 != 1:
                rep.check(all(S.eta[e] == (-1)**(M - sum(e)) for e in words), f"{tag}: Step 5 e(0) ≠ 0 で η̂_ϵ = ((−1)^(M−|ϵ|))_ℂ")
            # Step 6
            Lh = {e: S.Lam(e)**n for e in words}
            if S.r0 != 1:
                rows6 = [bw_sum(M, lambda e: QQbar(S.eta[e]) * QQbar(Lh[e])), bw_sum(M, lambda e: QQbar(parity(M, e)) * QQbar(Lh[e])),
                         bw_sum(M, lambda e: QQbar(parity(M, e) * Lh[e])), QQbar(bw_sum(M, lambda e: parity(M, e) * Lh[e])), QQbar(Sm)]
                rep.check(chain_ok(rows6), f"{tag}, n={n}: Step 6（e(0) ≠ 0）の鎖の各行")
            else:
                eh = lambda e: QQbar(S.eta[e])
                h = lambda ep: eh(ep + (0,)) * QQbar(Lh[ep + (0,)])
                M1 = M - 1
                rows6 = [bw_sum(M, lambda e: eh(e) * QQbar(Lh[e])),
                         bw_sum(M1, lambda ep: eh(ep + (1,)) * QQbar(Lh[ep + (1,)]) + h(ep)),
                         bw_sum(M1, lambda ep: (-eh(ep + (0,))) * QQbar(Lh[ep + (1,)]) + eh(ep + (0,)) * QQbar(Lh[ep + (0,)])),
                         bw_sum(M1, lambda ep: (-eh(ep + (0,))) * QQbar(Lh[ep + (1,)]) + h(ep)),
                         bw_sum(M1, lambda ep: (-eh(ep + (0,))) * QQbar(Lh[ep + (0,)]) + h(ep)),
                         bw_sum(M1, lambda ep: -(eh(ep + (0,)) * QQbar(Lh[ep + (0,)])) + h(ep)),
                         bw_sum(M1, lambda ep: (-h(ep)) + h(ep)), bw_sum(M1, lambda ep: QQbar(0)),
                         bw_sum(M1, lambda ep: QQbar(0) + QQbar(0)),
                         bw_sum(M1, lambda ep: QQbar(0) * 0 + QQbar(0) * 0), 0 * bw_sum(M1, lambda ep: QQbar(0)) + 0 * bw_sum(M1, lambda ep: QQbar(0)),
                         QQbar(0) + QQbar(0), QQbar(0)]
                rep.check(chain_ok(rows6), f"{tag}, n={n}: Step 6（e(0) = 0）の和の鎖の各行")
                sM = th[M]**n
                rows_sh = [sM - 1 / sM, sM - 1 / sM, sM - 1 / sM, AA(1)**n - AA(1)**(-n), AA(1)**n - AA(1)**(-n), AA(1) - AA(1), 2 * ((AA(1) - AA(1)) / 2), 2 * ((AA(1) - AA(1)) / 2), 2 * (AA(0) / 2), 2 * AA(0), AA(0)]
                rep.check(th[M] == 1 and chain_ok(rows_sh), f"{tag}, n={n}: Step 6 の 2sinh(b_M/2) = 0 の鎖（exp(e(0)/2) = 1）")
                rows_S = [QQbar(Sm), QQbar(Pn) * QQbar(prod(sinh2(th, n, m) for m in range(1, M + 1))),
                          QQbar(Pn) * prod(QQbar(sinh2(th, n, m)) for m in range(1, M + 1)), QQbar(Pn) * 0, QQbar(0)]
                rep.check(chain_ok(rows_S), f"{tag}, n={n}: Step 6 の (S_−)_ℂ = 0_ℂ の鎖の各行")
            # Step 7
            h_ = QQ(1) / 2
            chip = {e: (1 + parity(M, e)) / 2 for e in words}; chim = {e: (1 - S.eta[e]) / 2 for e in words}
            Lc = {e: check_Lam(M, Yq, e, cw)**n for e in words}
            rows7p = [bw_sum(M, lambda e: QQbar(chip[e]) * QQbar(Lc[e])), bw_sum(M, lambda e: QQbar(h_ * (1 + parity(M, e))) * QQbar(Lc[e])),
                      bw_sum(M, lambda e: (h_ * 1 + h_ * QQbar(parity(M, e))) * QQbar(Lc[e])),
                      bw_sum(M, lambda e: (h_ * 1) * QQbar(Lc[e]) + (h_ * QQbar(parity(M, e))) * QQbar(Lc[e])),
                      bw_sum(M, lambda e: h_ * (1 * QQbar(Lc[e])) + h_ * (QQbar(parity(M, e)) * QQbar(Lc[e]))),
                      bw_sum(M, lambda e: h_ * QQbar(Lc[e]) + h_ * (QQbar(parity(M, e)) * QQbar(Lc[e]))),
                      h_ * bw_sum(M, lambda e: QQbar(Lc[e])) + h_ * bw_sum(M, lambda e: QQbar(parity(M, e)) * QQbar(Lc[e])),
                      h_ * QQbar(bw_sum(M, lambda e: Lc[e])) + h_ * bw_sum(M, lambda e: QQbar(parity(M, e)) * QQbar(Lc[e])),
                      h_ * QQbar(bw_sum(M, lambda e: Lc[e])) + h_ * bw_sum(M, lambda e: QQbar(parity(M, e)) * QQbar(Lc[e])),
                      h_ * QQbar(bw_sum(M, lambda e: Lc[e])) + h_ * bw_sum(M, lambda e: QQbar(parity(M, e) * Lc[e])),
                      h_ * QQbar(bw_sum(M, lambda e: Lc[e])) + h_ * QQbar(bw_sum(M, lambda e: parity(M, e) * Lc[e])),
                      h_ * QQbar(Cp) + h_ * QQbar(bw_sum(M, lambda e: parity(M, e) * Lc[e])), h_ * QQbar(Cp) + h_ * QQbar(Sp)]
            sum_eta_m = bw_sum(M, lambda e: QQbar(S.eta[e]) * QQbar(Lh[e]))
            et = lambda e: QQbar(S.eta[e])
            rows7m = [bw_sum(M, lambda e: QQbar(chim[e]) * QQbar(Lh[e])), bw_sum(M, lambda e: QQbar(h_ * (1 - S.eta[e])) * QQbar(Lh[e])),
                      bw_sum(M, lambda e: (h_ * (1 + (-et(e)))) * QQbar(Lh[e])),
                      bw_sum(M, lambda e: (h_ * 1 + h_ * (-et(e))) * QQbar(Lh[e])),
                      bw_sum(M, lambda e: (h_ * 1) * QQbar(Lh[e]) + (h_ * (-et(e))) * QQbar(Lh[e])),
                      bw_sum(M, lambda e: h_ * (1 * QQbar(Lh[e])) + (h_ * (-et(e))) * QQbar(Lh[e])),
                      bw_sum(M, lambda e: h_ * QQbar(Lh[e]) + (h_ * (-et(e))) * QQbar(Lh[e])),
                      bw_sum(M, lambda e: h_ * QQbar(Lh[e]) + ((-h_) * et(e)) * QQbar(Lh[e])),
                      bw_sum(M, lambda e: h_ * QQbar(Lh[e]) + (-h_) * (QQbar(S.eta[e]) * QQbar(Lh[e]))),
                      h_ * bw_sum(M, lambda e: QQbar(Lh[e])) + (-h_) * sum_eta_m, h_ * QQbar(bw_sum(M, lambda e: Lh[e])) + (-h_) * sum_eta_m,
                      h_ * QQbar(Cm) + (-h_) * sum_eta_m, h_ * QQbar(Cm) + (-h_) * QQbar(Sm)]
            rep.check(chain_ok(rows7p) and chain_ok(rows7m), f"{tag}, n={n}: Step 7 の二つの鎖の各行")
            # Step 8
            E = ExactV(M, Yq); W = W_over(M, E.yF, E.F)
            tr = QQbar(E.embF(mpow(W, n).trace()))
            rhs = four_term_Z(M, n, Yq)
            pc = prod(cosh2(tc, n, m) for m in range(1, M + 1)); ps = prod(sinh2(tc, n, m) for m in range(1, M + 1))
            pcm = prod(cosh2(th, n, m) for m in range(1, M + 1)); psm = prod(sinh2(th, n, m) for m in range(1, M + 1))
            rows8 = [tr, rows7p[0] + rows7m[0], (h_ * QQbar(Cp) + h_ * QQbar(Sp)) + rows7m[0], (h_ * QQbar(Cp) + h_ * QQbar(Sp)) + (h_ * QQbar(Cm) + (-h_) * QQbar(Sm)),
                     (QQbar(h_ * Cp) + QQbar(h_ * Sp)) + (QQbar(h_ * Cm) + QQbar((-h_) * Sm)), QQbar((h_ * Cp + h_ * Sp) + (h_ * Cm + (-h_) * Sm)),
                     QQbar(((h_ * Cp + h_ * Sp) + h_ * Cm) + (-h_) * Sm), QQbar((h_ * (Cp + Sp) + h_ * Cm) + (-h_) * Sm),
                     QQbar(h_ * ((Cp + Sp) + Cm) + (-h_) * Sm), QQbar(h_ * ((Cp + Sp) + Cm) + h_ * (-Sm)),
                     QQbar(h_ * (((Cp + Sp) + Cm) + (-Sm))), QQbar(h_ * (Cp + Sp + Cm - Sm)),
                     QQbar(h_ * (Pn * pc + Pn * ps + Pn * pcm - Pn * psm)), QQbar(h_ * (Pn * pc + Pn * ps + Pn * pcm + (-(Pn * psm)))),
                     QQbar(h_ * (Pn * pc + Pn * ps + Pn * pcm + Pn * (-psm))), QQbar(h_ * Pn * (pc + ps + pcm + (-psm))),
                     QQbar(h_ * Pn * (pc + ps + pcm - psm)), QQbar(rhs)]
            rep.check(chain_ok(rows8), f"{tag}, n={n}: Step 8 の鎖の各行（第 1 行 tr(W^n) は数体 F の上で厳密に計算した W から）")
            if S.r0 != 1:
                rep.check(tr != QQbar(four_term_Z(M, n, Yq, sign_last=1)), f"{tag}, n={n}: 否定コントロール: 最後の項の符号を + にすると一致しない")
            rep.check(tr != QQbar(four_term_Z(M, n, Yq, half=1)), f"{tag}, n={n}: 否定コントロール: ½ を落とすと一致しない")
rep.finish()

# 対象ラベル: W_on_weighted_check_Q。
# MaxSetting（(x, y) = (2, 11/10)・(2, 2)、M_col = 2, 3）で、W = (BV_2)B（成分は QQ、E_1 へ移す）、V^(+)、P^(+)、Q̌_ϵ、χ^(+)_ϵ を E_1 で持ち、
# 左から掛けた鎖（9 行）と右から掛けた鎖（11 行）の各行を隣と比べる。Λ̌_ϵ は V^(+)Q̌_ϵ = Λ̌_ϵQ̌_ϵ の比（E_1）で、
# QQbar へ移すと Λ̌_ϵ の式 (2 sinh 2K_2)^{M/2} Π (√w̌_μ)^{2ϵ_μ − 1}（AA）に一致することも見る。
# 否定コントロール: χ^(+)_ϵ = 0 の ϵ では WQ̌_ϵ は Λ̌_ϵQ̌_ϵ と違う（重みを外すと主張が崩れる）。
load("../../_shared/full_spectrum_of_transfer_matrix.sage")

rep = FSReport("W_on_weighted_check_Q")
for s in plus_settings():
    M = s.M; Pp, Pm, E, I = plus_projector(M, s.F); W = plus_W(s); V = s.V
    rep.check(W * Pp == V * Pp and Pp * W == W * Pp and Pp * V == V * Pp, f"{s.tag}: 前提 WP^(+) = V^(+)P^(+)、P^(+)W = WP^(+)、P^(+)V^(+) = V^(+)P^(+)")
    okL = okR = okLam = True; neg = False
    for w in s.words:
        Q = s.Q[w]; chi = (1 + s.eta[w]) / 2; lam = s.lam[w]
        okLam = okLam and s.to_qqbar(lam) == QQbar(check_Lam(M, Y_RATIONAL[s.y], w))
        L = [W * (chi * Q), W * (Pp * Q), (W * Pp) * Q, (V * Pp) * Q, V * (Pp * Q), V * (chi * Q), chi * (V * Q), chi * (lam * Q), (chi * lam) * Q]
        R_ = [(chi * Q) * W, (Q * Pp) * W, Q * (Pp * W), Q * (W * Pp), Q * (V * Pp), Q * (Pp * V), (Q * Pp) * V, (chi * Q) * V,
              chi * (Q * V), chi * (lam * Q), (chi * lam) * Q]
        okL = okL and chain_ok(L); okR = okR and chain_ok(R_)
        if chi == 0:
            neg = neg or (W * Q != lam * Q)
    rep.check(okL, f"{s.tag}: 左から掛けた鎖の各行が隣と等しい（全ての ϵ）")
    rep.check(okR, f"{s.tag}: 右から掛けた鎖の各行が隣と等しい（全ての ϵ）")
    rep.check(okLam, f"{s.tag}: Λ̌_ϵ（E_1 の比）が Λ̌_ϵ の式（AA）に一致")
    rep.check(neg, f"{s.tag}: 否定コントロール: χ^(+)_ϵ = 0 の ϵ に WQ̌_ϵ ≠ Λ̌_ϵQ̌_ϵ のものがある")
rep.finish()

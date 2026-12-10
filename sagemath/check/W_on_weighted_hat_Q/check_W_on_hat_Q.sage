# 対象ラベル: W_on_weighted_hat_Q。
# FullSel（Sel と同じ ε・Q̂_ϵ を y = Y^{1/4} も含む数体 K で作り、W = (BV_2)B と V^(−) = ((V_1^(−))^{1/2}V_2)(V_1^(−))^{1/2} を同じ K に置く）で、
# Y = (11/10)^4・16・5/3（e(0) > 0・< 0・= 0）、M_col = 2, 3。左から掛けた鎖と右から掛けた鎖の各行を隣と比べる。
# Λ̂_ϵ は V^(−)Q̂_ϵ = Λ̂_ϵQ̂_ϵ の比（K）で、QQbar へ移すと Sel の Λ̂_ϵ（AA）に一致することも見る。
# 否定コントロール: χ^(−)_ϵ = 0 の ϵ では WQ̂_ϵ は Λ̂_ϵQ̂_ϵ と違う。
load("../../_shared/full_spectrum_of_transfer_matrix.sage")

rep = FSReport("W_on_weighted_hat_Q")
for S in full_sels([2, 3]):
    M = S.M; Pp, Pm, W, V = S.Pp, S.Pm, S.W, S.Vminus()
    rep.check(W * Pm == V * Pm and Pm * W == W * Pm and Pm * V == V * Pm, f"{S.tag()}: 前提 WP^(−) = V^(−)P^(−)、P^(−)W = WP^(−)、P^(−)V^(−) = V^(−)P^(−)")
    okL = okR = okLam = True; neg = False
    for e in S.words:
        Q = S.Qs[e]; chi = (1 - S.eta[e]) / 2; lam = S.ratio(V, Q)
        okLam = okLam and lam is not None and S.emb(lam) == QQbar(S.Lam(e))
        L = [W * (chi * Q), W * (Pm * Q), (W * Pm) * Q, (V * Pm) * Q, V * (Pm * Q), V * (chi * Q), chi * (V * Q), chi * (lam * Q), (chi * lam) * Q]
        R_ = [(chi * Q) * W, (Q * Pm) * W, Q * (Pm * W), Q * (W * Pm), Q * (V * Pm), Q * (Pm * V), (Q * Pm) * V, (chi * Q) * V,
              chi * (Q * V), chi * (lam * Q), (chi * lam) * Q]
        okL = okL and chain_ok(L); okR = okR and chain_ok(R_)
        if chi == 0:
            neg = neg or (W * Q != lam * Q)
    rep.check(okL, f"{S.tag()}: 左から掛けた鎖の各行が隣と等しい（全ての ϵ）")
    rep.check(okR, f"{S.tag()}: 右から掛けた鎖の各行が隣と等しい（全ての ϵ）")
    rep.check(okLam, f"{S.tag()}: V^(−)Q̂_ϵ = Λ̂_ϵQ̂_ϵ の比が Λ̂_ϵ（AA）に一致")
    rep.check(neg, f"{S.tag()}: 否定コントロール: χ^(−)_ϵ = 0 の ϵ に WQ̂_ϵ ≠ Λ̂_ϵQ̂_ϵ のものがある")
rep.finish()

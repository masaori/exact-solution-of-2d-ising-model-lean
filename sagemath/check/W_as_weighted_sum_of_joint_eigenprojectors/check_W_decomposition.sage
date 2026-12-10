# 対象ラベル: W_as_weighted_sum_of_joint_eigenprojectors。
# Q̌_ϵ（E_1）と Q̂_ϵ（K）は別の数体に住むので、W = WI = W(P^(+) + P^(−)) = WP^(+) + WP^(−) と分け、
#   WP^(+) = Σ(χ^(+)_ϵΛ̌_ϵ)Q̌_ϵ を E_1 で（MaxSetting、(x, y) = (2, 11/10)・(2, 2)、M_col = 2, 3）、
#   WP^(−) = Σ(χ^(−)_ϵΛ̂_ϵ)Q̂_ϵ を K で（FullSel、同じ (K_1, K_2) と臨界点 Y = 5/3、M_col = 2, 3）、
#   W = WP^(+) + WP^(−) を QQ で（y が有理数の点）
# 確かめる。証明の鎖の第 2〜4 行（WI・W(Σχ^(+)Q̌ + Σχ^(−)Q̂) の各和・ΣW(χQ)）も各側で確かめる。
# M_col = 2 では両側を QQbar へ移して等式そのものを比べる。
# 否定コントロール: 重み χ を 1 − χ に替えると等式が崩れる。
load("../../_shared/full_spectrum_of_transfer_matrix.sage")

rep = FSReport("W_as_weighted_sum_of_joint_eigenprojectors")
for s in plus_settings():
    M = s.M; Yq = Y_RATIONAL[s.y]
    PpE = plus_projector(M, s.F)[0]; WE = plus_W(s)
    chi_p = {w: (1 + s.eta[w]) / 2 for w in s.words}
    sumQ = bw_sum(M, lambda w: chi_p[w] * s.Q[w])
    rows_p = [WE * PpE, WE * sumQ, bw_sum(M, lambda w: WE * (chi_p[w] * s.Q[w])), bw_sum(M, lambda w: (chi_p[w] * s.lam[w]) * s.Q[w])]
    rep.check(chain_ok(rows_p), f"{s.tag}: (+) の側 WP^(+) = WΣχ^(+)Q̌ = ΣW(χ^(+)Q̌) = Σ(χ^(+)Λ̌)Q̌")
    S = FullSel(M, Yq)
    chi_m = {e: (1 - S.eta[e]) / 2 for e in S.words}
    sumQm = bw_sum(M, lambda e: chi_m[e] * S.Qs[e])
    lamm = {e: S.ratio(S.Vminus(), S.Qs[e]) for e in S.words}
    rows_m = [S.W * S.Pm, S.W * sumQm, bw_sum(M, lambda e: S.W * (chi_m[e] * S.Qs[e])), bw_sum(M, lambda e: (chi_m[e] * lamm[e]) * S.Qs[e])]
    rep.check(chain_ok(rows_m), f"{S.tag()}: (−) の側 WP^(−) = WΣχ^(−)Q̂ = ΣW(χ^(−)Q̂) = Σ(χ^(−)Λ̂)Q̂")
    WQ = W_over(M, s.y, QQ); PpQ, PmQ, EQ, IQ = plus_projector(M, QQ)
    rep.check(chain_ok([WQ, WQ * IQ, WQ * (PpQ + PmQ), WQ * PpQ + WQ * PmQ]), f"{s.tag}: W = WI = W(P^(+) + P^(−)) = WP^(+) + WP^(−)（QQ）")
    if M == 2:
        lhs = WQ.change_ring(QQbar)
        rhs = rows_p[-1].apply_map(s.to_qqbar, QQbar) + rows_m[-1].apply_map(S.emb, QQbar)
        rep.check(lhs == rhs, f"{s.tag}: QQbar で W = Σ(χ^(+)Λ̌)Q̌ + Σ(χ^(−)Λ̂)Q̂")
        bad = bw_sum(M, lambda w: ((1 - chi_p[w]) * s.lam[w]) * s.Q[w]).apply_map(s.to_qqbar, QQbar) + rows_m[-1].apply_map(S.emb, QQbar)
        rep.check(lhs != bad, f"{s.tag}: 否定コントロール: (+) の側の重みを 1 − χ に替えると W に等しくない")
for M in [2, 3]:
    S = FullSel(M, YS[2])
    chi_m = {e: (1 - S.eta[e]) / 2 for e in S.words}
    V = S.Vminus()
    rhs = bw_sum(M, lambda e: (chi_m[e] * S.ratio(V, S.Qs[e])) * S.Qs[e])
    rep.check(S.W * S.Pm == rhs, f"{S.tag()}: 臨界点で WP^(−) = Σ(χ^(−)Λ̂)Q̂")
    bad = bw_sum(M, lambda e: ((1 - chi_m[e]) * S.ratio(V, S.Qs[e])) * S.Qs[e])
    rep.check(S.W * S.Pm != bad, f"{S.tag()}: 否定コントロール: 重みを 1 − χ に替えると WP^(−) に等しくない")
rep.finish()

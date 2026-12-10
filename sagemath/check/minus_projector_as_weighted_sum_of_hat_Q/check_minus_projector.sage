# 対象ラベル: minus_projector_as_weighted_sum_of_hat_Q。
# Sel（K_2 = log 2、Y = (11/10)^4・16・5/3（e(0) > 0・< 0・= 0）、M_col = 2, 3, 4。ε・Q̂_ϵ・η̂_ϵ は数体 K で厳密）で、
# (1) P^(−)Q̂_ϵ = Q̂_ϵP^(−) = χ^(−)_ϵQ̂_ϵ（χ^(−)_ϵ = (1/2)(1 − η̂_ϵ)）、その前提 εQ̂_ϵ = Q̂_ϵε = η̂_ϵQ̂_ϵ、
# (2) の鎖の各行を確かめる。臨界点も同じ形で通ることを見る。
# 否定コントロール: 重みを (1/2)(1 + η̂_ϵ) に替えた和は P^(−) と違う（P^(+) になる）。
load("../../_shared/full_spectrum_of_transfer_matrix.sage")

rep = FSReport("minus_projector_as_weighted_sum_of_hat_Q")
for S in all_sel():
    M = S.M; Pp, Pm, E, I = plus_projector(M, S.K)
    chi = {e: (1 - S.eta[e]) / 2 for e in S.words}
    rep.check(all(E * S.Qs[e] == S.Qs[e] * E == S.eta[e] * S.Qs[e] for e in S.words), f"{S.tag()}: 前提 εQ̂_ϵ = Q̂_ϵε = η̂_ϵQ̂_ϵ")
    rep.check(all(Pm * S.Qs[e] == S.Qs[e] * Pm == chi[e] * S.Qs[e] for e in S.words), f"{S.tag()}: (1) P^(−)Q̂_ϵ = Q̂_ϵP^(−) = χ^(−)_ϵQ̂_ϵ")
    rows = [Pm, Pm * I, Pm * bw_sum(M, lambda e: S.Qs[e]), bw_sum(M, lambda e: Pm * S.Qs[e]), bw_sum(M, lambda e: chi[e] * S.Qs[e])]
    rep.check(chain_ok(rows), f"{S.tag()}: (2) の鎖の各行が隣と等しい")
    rep.check(bw_sum(M, lambda e: ((1 + S.eta[e]) / 2) * S.Qs[e]) == Pp != Pm, f"{S.tag()}: 否定コントロール: 重み (1/2)(1 + η̂) の和は P^(+) で P^(−) と違う")
rep.finish()

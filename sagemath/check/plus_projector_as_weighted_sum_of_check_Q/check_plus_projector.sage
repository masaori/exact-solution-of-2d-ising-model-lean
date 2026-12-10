# 対象ラベル: plus_projector_as_weighted_sum_of_check_Q。
# MaxSetting（(x, y) = (2, 11/10)・(2, 2)、M_col = 2, 3。ε・Q̌_ϵ・η_ϵ は数体 E_1 で厳密）で、
# (1) の左右の鎖 P^(+)Q̌_ϵ = (1/2)(1 + η_ϵ)Q̌_ϵ = χ^(+)_ϵQ̌_ϵ・Q̌_ϵP^(+) = (1/2)(1 + η_ϵ)Q̌_ϵ = χ^(+)_ϵQ̌_ϵ の各行、その前提 εQ̌_ϵ = Q̌_ϵε = η_ϵQ̌_ϵ、
# (2) の鎖 P^(+) = P^(+)I = P^(+)ΣQ̌_ϵ = ΣP^(+)Q̌_ϵ = Σχ^(+)_ϵQ̌_ϵ の各行（和は def_sum_over_binary_words の再帰）を確かめる。
# 否定コントロール: 重みを (1/2)(1 − η_ϵ) に替えた和は P^(+) と違う（P^(−) になる）。
load("../../_shared/full_spectrum_of_transfer_matrix.sage")

rep = FSReport("plus_projector_as_weighted_sum_of_check_Q")
for s in plus_settings():
    M = s.M; Pp, Pm, E, I = plus_projector(M, s.F)
    chi = {w: (1 + s.eta[w]) / 2 for w in s.words}
    ok_pre = all(E * s.Q[w] == s.Q[w] * E == s.eta[w] * s.Q[w] for w in s.words)
    rep.check(ok_pre, f"{s.tag}: 前提 εQ̌_ϵ = Q̌_ϵε = η_ϵQ̌_ϵ（全ての ϵ）")
    ok1 = all(chain_ok([Pp * s.Q[w], ((1 + s.eta[w]) / 2) * s.Q[w], chi[w] * s.Q[w]])
              and chain_ok([s.Q[w] * Pp, ((1 + s.eta[w]) / 2) * s.Q[w], chi[w] * s.Q[w]]) for w in s.words)
    rep.check(ok1, f"{s.tag}: (1) P^(+)Q̌_ϵ = Q̌_ϵP^(+) = χ^(+)_ϵQ̌_ϵ（全ての ϵ）")
    rows = [Pp, Pp * I, Pp * bw_sum(M, lambda w: s.Q[w]), bw_sum(M, lambda w: Pp * s.Q[w]), bw_sum(M, lambda w: chi[w] * s.Q[w])]
    rep.check(chain_ok(rows), f"{s.tag}: (2) の鎖の各行が隣と等しい")
    rep.check(bw_sum(M, lambda w: ((1 - s.eta[w]) / 2) * s.Q[w]) == Pm != Pp, f"{s.tag}: 否定コントロール: 重み (1/2)(1 − η) の和は P^(−) で P^(+) と違う")
rep.finish()

# 対象ラベル: count_of_plus_sector_weights。
# MaxSetting（(x, y) = (2, 11/10)・(2, 2)、M_col = 2, 3。η_ϵ は E_1 の上の厳密な εQ̌_ϵ = η_ϵQ̌_ϵ から取る）で、
# 準備 η_{(ϵ',1)} = −η_{(ϵ',0)}、対ごとの和 χ^(+)_{(ϵ',1)} + χ^(+)_{(ϵ',0)} = 1 の鎖、本体の鎖
# Σ_ϵ χ^(+)_ϵ = Σ_{ϵ'} (χ_{(ϵ',1)} + χ_{(ϵ',0)}) = Σ_{ϵ'} 1 = 2^{M−1} の各行を確かめる（和は def_sum_over_binary_words の再帰）。
# 否定コントロール: 重みの ½ を落とした Σ(1 + η_ϵ) は 2^{M−1} でない。
load("../../_shared/full_spectrum_of_transfer_matrix.sage")

rep = FSReport("count_of_plus_sector_weights")
for s in plus_settings():
    M = s.M; chi = {w: (1 + s.eta[w]) / 2 for w in s.words}
    ok_pair = all(s.eta[e + (1,)] == -s.eta[e + (0,)] for e in bw_words(M - 1))
    rep.check(ok_pair, f"{s.tag}: 準備 η_(ϵ',1) = −η_(ϵ',0)（全ての ϵ'）")
    ok_pc = all(chain_ok([chi[e + (1,)] + chi[e + (0,)], (1 - s.eta[e + (0,)]) / 2 + (1 + s.eta[e + (0,)]) / 2, 1]) for e in bw_words(M - 1))
    rep.check(ok_pc, f"{s.tag}: 対ごとの和の鎖 χ_(ϵ',1) + χ_(ϵ',0) = 1")
    rows = [bw_sum(M, lambda w: chi[w]), bw_sum(M - 1, lambda e: chi[e + (1,)] + chi[e + (0,)]), bw_sum(M - 1, lambda e: s.F(1)), s.F(2**(M - 1))]
    rep.check(chain_ok(rows), f"{s.tag}: 本体の鎖 Σχ^(+) = 2^(M−1) の各行")
    rep.check(bw_sum(M, lambda w: 1 + s.eta[w]) != 2**(M - 1), f"{s.tag}: 否定コントロール: ½ を落とすと 2^(M−1) でない")
rep.finish()

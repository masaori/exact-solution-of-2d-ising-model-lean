# 対象ラベル: count_of_minus_sector_weights。
# Sel（Y = (11/10)^4・16・5/3（e(0) > 0・< 0・= 0）、M_col = 2, 3, 4。η̂_ϵ は数体 K の上の厳密な εQ̂_ϵ = η̂_ϵQ̂_ϵ から取る）で、
# 準備 η̂_{(ϵ',1)} = −η̂_{(ϵ',0)}、対ごとの和の鎖、本体の鎖 Σ_ϵ χ^(−)_ϵ = 2^{M−1} の各行を確かめる。臨界点も含む。
# 否定コントロール: 重みの ½ を落とした Σ(1 − η̂_ϵ) は 2^{M−1} でない。
load("../../_shared/full_spectrum_of_transfer_matrix.sage")

rep = FSReport("count_of_minus_sector_weights")
for S in all_sel():
    M = S.M; chi = {e: (1 - S.eta[e]) / 2 for e in S.words}
    rep.check(all(S.eta[e + (1,)] == -S.eta[e + (0,)] for e in bw_words(M - 1)), f"{S.tag()}: 準備 η̂_(ϵ',1) = −η̂_(ϵ',0)")
    ok_pc = all(chain_ok([chi[e + (1,)] + chi[e + (0,)], (1 - (-S.eta[e + (0,)])) / 2 + (1 - S.eta[e + (0,)]) / 2, (1 + (-(-S.eta[e + (0,)]))) / 2 + (1 - S.eta[e + (0,)]) / 2, (1 + S.eta[e + (0,)]) / 2 + (1 - S.eta[e + (0,)]) / 2, 1]) for e in bw_words(M - 1))
    rep.check(ok_pc, f"{S.tag()}: 対ごとの和の鎖 χ_(ϵ',1) + χ_(ϵ',0) = 1")
    rows = [bw_sum(M, lambda e: chi[e]), bw_sum(M - 1, lambda e: chi[e + (1,)] + chi[e + (0,)]), bw_sum(M - 1, lambda e: QQ(1)), QQ(2**(M - 1))]
    rep.check(chain_ok(rows), f"{S.tag()}: 本体の鎖 Σχ^(−) = 2^(M−1) の各行")
    rep.check(bw_sum(M, lambda e: 1 - S.eta[e]) != 2**(M - 1), f"{S.tag()}: 否定コントロール: ½ を落とすと 2^(M−1) でない")
rep.finish()

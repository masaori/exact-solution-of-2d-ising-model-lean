# 対象ラベル: sum_of_plus_and_minus_sector_weights。
# Y = (11/10)^4・16・5/3（e(0) > 0・< 0・= 0）、M_col = 2, 3, 4 で、χ^(+)_ϵ = (1 + (−1)^{M−|ϵ|})/2（explicit_values_of_sector_weights (1)）、
# χ^(−)_ϵ = (1 − η̂_ϵ)/2（Sel の η̂_ϵ。数体 K で厳密）として、証明の鎖の 7 行を QQ で比べる（冪は def_power_of_real_number の再帰）。
# 否定コントロール: 2^{M−1} とは違う。
load("../../_shared/full_spectrum_of_transfer_matrix.sage")

rep = FSReport("sum_of_plus_and_minus_sector_weights")


def rpow(a, m):
    t = QQ(1)
    for _ in range(m):
        t = t * a
    return t


for M in [2, 3, 4]:
    for Yq in YS:
        S = Sel(M, Yq)
        sp = sum(QQ((1 + parity(M, e)) / 2) for e in S.words)
        sm = sum(QQ((1 - S.eta[e]) / 2) for e in S.words)
        h = rpow(QQ(2), M - 1)
        rows = [sp + sm, h + sm, h + h, h + h, 2 * h, h * 2, rpow(QQ(2), M)]
        rep.check(sp == h and sm == h and chain_ok(rows), f"M={M}, {y_tag(Yq)}: 鎖の各行（Σχ^(+) = Σχ^(−) = {h}、合わせて {rows[-1]}）")
        rep.check(rows[0] != h, f"M={M}, {y_tag(Yq)}: 否定コントロール: 2^(M−1) とは違う")
rep.finish()

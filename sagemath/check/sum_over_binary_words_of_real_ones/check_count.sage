# 対象ラベル: sum_over_binary_words_of_real_ones。
# r = 1, …, 10 で、def_sum_over_binary_words_of_real_numbers の再帰で作った Σ_ϵ 1 が 2^r（def_power_of_real_number の再帰）に等しい。
# 帰納法の段の鎖 Σ_{r+1} 1 = Σ_r (1+1) = Σ_r 1·2 = (Σ_r 1)·2 = 2^r·2 = 2^{r+1} の各行を QQ で比べる。
# 否定コントロール: 2^{r+1} とは一致しない。
load("../../_shared/full_spectrum_of_transfer_matrix.sage")

rep = FSReport("sum_over_binary_words_of_real_ones")


def rpow(a, m):
    t = QQ(1)
    for _ in range(m):
        t = t * a
    return t


for r in range(1, 11):
    s = bw_sum(r, lambda e: QQ(1))
    rep.check(s == rpow(QQ(2), r), f"r={r}: Σ_ϵ 1 = 2^r（= {s}）")
    rows = [bw_sum(r + 1, lambda e: QQ(1)), bw_sum(r, lambda e: QQ(1) + QQ(1)), bw_sum(r, lambda e: QQ(2)), bw_sum(r, lambda e: QQ(1) * 2),
            bw_sum(r, lambda e: QQ(1)) * 2, rpow(QQ(2), r) * 2, rpow(QQ(2), r + 1)]
    rep.check(chain_ok(rows), f"r={r} → r+1: 帰納法の段の鎖の各行が隣と等しい")
    rep.check(s != rpow(QQ(2), r + 1), f"r={r}: 否定コントロール: 2^(r+1) とは違う")
rep.finish()

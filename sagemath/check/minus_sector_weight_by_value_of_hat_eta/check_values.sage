# 対象ラベル: minus_sector_weight_by_value_of_hat_eta。
# 証明の行:
#  η̂_ϵ = −1 の鎖: χ^(−)_ϵ = ½(1 − η̂_ϵ) = ½(1 + (−η̂_ϵ)) = ½(1 + (−(−1))) = ½(1 + 1) = ½·1 + ½·1 = ½ + ½ = 1。
#  η̂_ϵ = 1 の鎖: χ^(−)_ϵ = ½(1 − η̂_ϵ) = ½(1 + (−η̂_ϵ)) = ½(1 + (−1)) = ½((−1) + 1) = ½·0 = 0。
#  対象: Sel（M_col = 2, 3, 4、K_2 = log 2、Y = (11/10)^4・16・5/3。臨界点 e(0) = 0 を含む）の全ての ϵ。
#        η̂_ϵ は数体 K の上の厳密な εQ̂_ϵ = η̂_ϵQ̂_ϵ から取る。
#  否定コントロール: 差を和に取り違えた ½(1 + η̂_ϵ) は η̂_ϵ = −1 で 0 になり、1 にならない。
load("../../_shared/full_spectrum_of_transfer_matrix.sage")

rep = FSReport("minus_sector_weight_by_value_of_hat_eta")
h = QQ(1) / 2


def chain(rows):
    return all(a == b for a, b in zip(rows, rows[1:]))


for S in all_sel():
    one, zero = S.K(1), S.K(0)
    E = S.eta
    rep.check(all(E[e] in (one, -one) for e in S.words), f"{S.tag()}: η̂_ϵ ∈ {{1, −1}}（全 ϵ）")
    neg = [e for e in S.words if E[e] == -one]
    pos = [e for e in S.words if E[e] == one]
    ok_n = len(neg) > 0 and all(chain([h * (one - E[e]), h * (one + (-E[e])), h * (one + (-(-one))), h * (one + one), h * one + h * one, h + h, one]) for e in neg)
    rep.check(ok_n, f"{S.tag()}: η̂_ϵ = −1 の鎖の 7 項（{len(neg)} 個の ϵ）")
    ok_p = len(pos) > 0 and all(chain([h * (one - E[e]), h * (one + (-E[e])), h * (one + (-one)), h * ((-one) + one), h * zero, zero]) for e in pos)
    rep.check(ok_p, f"{S.tag()}: η̂_ϵ = 1 の鎖の 6 項（{len(pos)} 個の ϵ）")
    rep.check(all(h * (one + E[e]) != one for e in neg), f"{S.tag()}: 否定コントロール: ½(1 + η̂_ϵ) は η̂_ϵ = −1 で 1 にならない")
rep.finish()

# 対象ラベル: plus_sector_weight_by_value_of_eta。
# 証明の行:
#  η_ϵ = 1 の鎖: χ^(+)_ϵ = ½(1 + η_ϵ) = ½(1 + 1) = ½·1 + ½·1 = ½ + ½ = 1。
#  η_ϵ = −1 の鎖: χ^(+)_ϵ = ½(1 + η_ϵ) = ½(1 + (−1)) = ½((−1) + 1) = ½·0 = 0。
#  対象: MaxSetting（(x, y) = (2, 11/10)・(2, 2)、M_col = 2, 3）の全ての ϵ。η_ϵ は数体の上の厳密な εQ̌_ϵ = η_ϵQ̌_ϵ から取る。
#  否定コントロール: 係数 ½ を落とした 1 + η_ϵ は η_ϵ = 1 で 1 にならない。
load("../../_shared/full_spectrum_of_transfer_matrix.sage")

rep = FSReport("plus_sector_weight_by_value_of_eta")
h = QQ(1) / 2


def chain(rows):
    return all(a == b for a, b in zip(rows, rows[1:]))


for s in plus_settings():
    one, zero = s.F(1), s.F(0)
    ok_dom = all(s.eta[w] in (one, -one) for w in s.words)
    rep.check(ok_dom, f"{s.tag}: η_ϵ ∈ {{1, −1}}（全 ϵ）")
    plus = [w for w in s.words if s.eta[w] == one]
    minus = [w for w in s.words if s.eta[w] == -one]
    ok_p = len(plus) > 0 and all(chain([h * (one + s.eta[w]), h * (one + one), h * one + h * one, h + h, one]) for w in plus)
    rep.check(ok_p, f"{s.tag}: η_ϵ = 1 の鎖の 5 項 ½(1 + η_ϵ) = ½(1 + 1) = ½·1 + ½·1 = ½ + ½ = 1（{len(plus)} 個の ϵ）")
    ok_m = len(minus) > 0 and all(chain([h * (one + s.eta[w]), h * (one + (-one)), h * ((-one) + one), h * zero, zero]) for w in minus)
    rep.check(ok_m, f"{s.tag}: η_ϵ = −1 の鎖の 5 項 ½(1 + η_ϵ) = ½(1 + (−1)) = ½((−1) + 1) = ½·0 = 0（{len(minus)} 個の ϵ）")
    rep.check(any(one + s.eta[w] != one for w in plus), f"{s.tag}: 否定コントロール: ½ を落とした 1 + η_ϵ は η_ϵ = 1 で 1 にならない")
rep.finish()

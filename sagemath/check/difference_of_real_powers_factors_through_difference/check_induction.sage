# 対象ラベル: difference_of_real_powers_factors_through_difference。
# 帰納法で作る S_1 := 1、S_{m+1} := aS_m + Π_{j=1}^m b が a^m − b^m = (a − b)S_m と S_m > 0 を満たすことと、帰納の始まりの鎖の 3 行と、帰納の段の鎖の 8 行と正値性の 3 行を、
# 正の有理数の組と、選択則で使う底 A = 2exp(−K_2)cosh K_1、B = 2exp(K_2)sinh K_1（AA。e(0) > 0・< 0・= 0）で、m = 1..8 について厳密に確かめる。
# 否定コントロール: a < b のとき S_m は正のまま a^m − b^m < 0（符号は a − b が担う）。
load("../../_shared/minus_sector_selection_rule.sage")

rep = Report("difference_of_real_powers_factors_through_difference")
pairs = [(QQ(3), QQ(2)), (QQ(2), QQ(3)), (QQ(5) / 7, QQ(5) / 7), (QQ(1) / 3, QQ(9) / 2)]
for Yq in YS:
    hv = hyperbolic_values(Yq)
    pairs.append((hv['A'], hv['B']))
for (a, b) in pairs:
    S = 1
    ok = chain_ok([a - b, a - b, (a - b) * 1, (a - b) * S]) and S > 0
    for m in range(1, 9):
        A = a**m; B = b**m
        ok = ok and S > 0 and A - B == (a - b) * S
        S1 = a * S + B
        rows = [a**(m + 1) - b**(m + 1), A * a - B * b, A * a - B * b, (a * A - a * B) + (a * B - b * B), a * (A - B) + (a - b) * B,
                a * ((a - b) * S) + (a - b) * B, (a - b) * (a * S) + (a - b) * B, (a - b) * (a * S + B), (a - b) * S1]
        ok = ok and chain_ok(rows) and a * S > 0 and B > 0 and S1 > 0
        S = S1
    rep.check(ok, f"a={a}, b={b}: m = 1..8 で a^m − b^m = (a − b)S_m、S_m > 0、帰納の始まりの 3 行、帰納の段の 8 行と正値性の 3 行")
    if a < b:
        rep.check(a**5 - b**5 < 0, f"a={a}, b={b}: 否定コントロール: a < b なら a^m − b^m < 0")
rep.finish()

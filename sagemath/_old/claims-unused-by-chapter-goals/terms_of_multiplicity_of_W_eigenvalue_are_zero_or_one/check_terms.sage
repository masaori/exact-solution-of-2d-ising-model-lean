# 対象ラベル: terms_of_multiplicity_of_W_eigenvalue_are_zero_or_one（F^(+) の側の項）。
# 証明の行:
#  χ^(+)_ϵ ∈ {0, 1}（plus_sector_weight_by_value_of_eta と η_ϵ ∈ {1, −1}）、δ_λ(λ̌_ϵ) ∈ {0, 1}。
#  四つの場合の積: 0·0 = 0、0·1 = 0、1·0 = 0、1·1 = 1（QQbar で厳密）。
#  結論: χ^(+)_ϵ δ_λ(λ̌_ϵ) ∈ {0, 1}。
#  対象: SpectrumQQbar（M_col = 2, 3、(x, y) = (2, 11/10)・(2, 2)。λ は固有値の全て・固有値でない λ̌_ϵ・0）。
#  否定コントロール: 重みを (1 + η)/2 でなく 1 + η にすると {0, 1} に入らない項がある。
load("../../_shared/full_spectrum_of_transfer_matrix.sage")

rep = FSReport("terms_of_multiplicity_of_W_eigenvalue_are_zero_or_one")
z, o = QQbar(0), QQbar(1)
rep.check(z * z == z and z * o == z and o * z == z and o * o == o, "四つの場合の積 0·0 = 0、0·1 = 0、1·0 = 0、1·1 = 1")
B = {z, o}
for D in spectrum_settings((2, 3)):
    rep.check(all(D.s.eta[w] in (1, -1) and D.chic[w] in B for w in D.wc), f"{D.tag}: η_ϵ ∈ {{1, −1}} と χ^(+)_ϵ ∈ {{0, 1}}（全 ϵ）")
    ok_t = True
    for lam in D.test_lams():
        ok_t = ok_t and all(D.delta(lam, D.lc[w]) in B and D.cc(lam, w) in B for w in D.wc)
    rep.check(ok_t, f"{D.tag}: δ_λ(λ̌_ϵ) ∈ {{0, 1}} と χ^(+)_ϵ δ_λ(λ̌_ϵ) ∈ {{0, 1}}（λ は固有値の全て・固有値でない λ̌_ϵ・0）")
    rep.check(any(QQbar(D.s.to_qqbar(1 + D.s.eta[w])) not in B for w in D.wc), f"{D.tag}: 否定コントロール: 重みを 1 + η にすると {{0, 1}} に入らない項がある")
rep.finish()

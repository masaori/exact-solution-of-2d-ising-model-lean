# 対象ラベル: minus_terms_of_multiplicity_of_W_eigenvalue_are_zero_or_one。
# 証明の行:
#  χ^(−)_ϵ ∈ {0, 1}（minus_sector_weight_by_value_of_hat_eta と η̂_ϵ ∈ {1, −1}）、δ_λ(λ̂_ϵ) ∈ {0, 1}。
#  四つの場合の積: 0·0 = 0、0·1 = 0、1·0 = 0、1·1 = 1。
#  結論: χ^(−)_ϵ δ_λ(λ̂_ϵ) ∈ {0, 1}。
#  対象: SpectrumQQbar（M_col = 2, 3、(x, y) = (2, 11/10)・(2, 2)。λ は固有値の全て・固有値でない λ̌_ϵ・0）と、
#        臨界点を含む Sel（M_col = 2, 3, 4、Y = (11/10)^4・16・5/3）の η̂_ϵ と χ^(−)_ϵ = (1 − η̂_ϵ)/2。
#  否定コントロール: 重みを (1 − η̂)/2 でなく 1 − η̂ にすると {0, 1} に入らない項がある。
load("../../_shared/full_spectrum_of_transfer_matrix.sage")

rep = FSReport("minus_terms_of_multiplicity_of_W_eigenvalue_are_zero_or_one")
z, o = QQbar(0), QQbar(1)
B = {z, o}
rep.check(z * z == z and z * o == z and o * z == z and o * o == o, "四つの場合の積 0·0 = 0、0·1 = 0、1·0 = 0、1·1 = 1")
for D in spectrum_settings((2, 3)):
    rep.check(all(D.S.eta[e] in (1, -1) and D.chih[e] in B for e in D.wh), f"{D.tag}: η̂_ϵ ∈ {{1, −1}} と χ^(−)_ϵ ∈ {{0, 1}}（全 ϵ）")
    ok_t = True
    for lam in D.test_lams():
        ok_t = ok_t and all(D.delta(lam, D.lh[e]) in B and D.ch(lam, e) in B for e in D.wh)
    rep.check(ok_t, f"{D.tag}: δ_λ(λ̂_ϵ) ∈ {{0, 1}} と χ^(−)_ϵ δ_λ(λ̂_ϵ) ∈ {{0, 1}}（λ は固有値の全て・固有値でない λ̌_ϵ・0）")
    rep.check(any((1 - D.S.eta[e]) not in B for e in D.wh), f"{D.tag}: 否定コントロール: 重みを 1 − η̂ にすると {{0, 1}} に入らない項がある")
for S in all_sel():
    rep.check(all(S.eta[e] in (1, -1) and ((1 - S.eta[e]) / 2) in (0, 1) for e in S.words), f"{S.tag()}: η̂_ϵ ∈ {{1, −1}} と χ^(−)_ϵ = (1 − η̂_ϵ)/2 ∈ {{0, 1}}（全 ϵ。臨界点を含む）")
rep.finish()

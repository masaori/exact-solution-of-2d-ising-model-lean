# 対象ラベル: terms_of_multiplicity_of_W_eigenvalue_are_zero_or_one。
# 証明の行:
#  四つの場合の積: 0·0 = 0、0·1 = 0、1·0 = 0、1·1 = 1（QQbar で厳密）。
#  (+) の側: χ^(+)_ϵ ∈ {0, 1}（explicit_values_of_sector_weights (1)）と δ_λ ∈ {0, 1} から、各項 χ^(+)_ϵ δ_λ(λ̌_ϵ) ∈ {0, 1}。
#  (−) の側: χ^(−)_ϵ ∈ {0, 1}（同 (2)・(3)。臨界点 e(0) = 0 を含む）と δ_λ ∈ {0, 1} から、各項 χ^(−)_ϵ δ_λ(λ̂_ϵ) ∈ {0, 1}。
#  とくに: m_λ は、重み 1 で固有値が λ に等しい項の個数（の C への像）。
#  対象: SpectrumQQbar（M_col = 2, 3、(x, y) = (2, 11/10)・(2, 2)。λ は固有値の全て・固有値でない λ̌_ϵ・0）と、
#        臨界点を含む Sel（M_col = 2, 3, 4、Y = (11/10)^4・16・5/3）の χ^(−)_ϵ = (1 − η̂_ϵ)/2。
#  否定コントロール: 重みを (1 + η)/2 でなく 1 + η にすると項が 2 になる。
load("../../_shared/full_spectrum_of_transfer_matrix.sage")

rep = FSReport("terms_of_multiplicity_of_W_eigenvalue_are_zero_or_one")
z, o = QQbar(0), QQbar(1)
rep.check(z * z == z and z * o == z and o * z == z and o * o == o, "四つの場合の積 0·0 = 0、0·1 = 0、1·0 = 0、1·1 = 1")
B = {z, o}
for D in spectrum_settings((2, 3)):
    ok_w = all(D.chic[w] in B for w in D.wc) and all(D.chih[e] in B for e in D.wh)
    rep.check(ok_w, f"{D.tag}: 重み χ^(±)_ϵ ∈ {{0, 1}}（全 ϵ）")
    ok_t = True; ok_cnt = True
    for lam in D.test_lams():
        ok_t = ok_t and all(D.delta(lam, D.lc[w]) in B and D.cc(lam, w) in B for w in D.wc)
        ok_t = ok_t and all(D.delta(lam, D.lh[e]) in B and D.ch(lam, e) in B for e in D.wh)
        cnt = len([w for w in D.wc if D.chic[w] == 1 and D.lc[w] == lam]) + len([e for e in D.wh if D.chih[e] == 1 and D.lh[e] == lam])
        ok_cnt = ok_cnt and D.m(lam) == QQbar(cnt)
    rep.check(ok_t, f"{D.tag}: δ_λ ∈ {{0, 1}} と各項 ∈ {{0, 1}}（λ は固有値の全て・固有値でない λ̌_ϵ・0）")
    rep.check(ok_cnt, f"{D.tag}: m_λ = 重み 1 で固有値が λ に等しい項の個数")
    rep.check(any((1 + D.S.eta[e]) not in B for e in D.wh), f"{D.tag}: 否定コントロール: 重みを 1 + η̂ にすると {{0, 1}} に入らない項がある")
for S in all_sel():
    rep.check(all(((1 - S.eta[e]) / 2) in (0, 1) for e in S.words), f"{S.tag()}: χ^(−)_ϵ = (1 − η̂_ϵ)/2 ∈ {{0, 1}}（全 ϵ。臨界点を含む）")
rep.finish()

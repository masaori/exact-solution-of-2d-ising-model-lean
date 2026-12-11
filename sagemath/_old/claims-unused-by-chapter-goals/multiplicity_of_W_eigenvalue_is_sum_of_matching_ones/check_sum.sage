# 対象ラベル: multiplicity_of_W_eigenvalue_is_sum_of_matching_ones。
# 証明の行:
#  準備（重みと固有値の一致の判定）: χ ∈ {0, 1}、μ ∈ C、c = 1（χ = 1 かつ μ = λ）・0（それ以外）について
#    χ = 1 かつ μ = λ: χδ_λ(μ) = 1·δ_λ(μ) = 1·1 = 1 = c、
#    χ = 0: χδ_λ(μ) = 0·δ_λ(μ) = 0 = c、
#    χ = 1 かつ μ ≠ λ: χδ_λ(μ) = χ·0 = 0 = c。
#  当てはめ: χ^(+)_ϵ δ_λ(λ̌_ϵ) = č^λ_ϵ、χ^(−)_ϵ δ_λ(λ̂_ϵ) = ĉ^λ_ϵ（全 ϵ）。
#  本体の鎖: m_λ = Σ χ^(+)δ + Σ χ^(−)δ = Σ č + Σ χ^(−)δ = Σ č + Σ ĉ。
#  対象: SpectrumQQbar（M_col = 2, 3、(x, y) = (2, 11/10)・(2, 2)。λ は固有値の全て・固有値でない λ̌_ϵ・0）。QQbar で厳密。
#  否定コントロール: c から重みの条件 χ = 1 を落とすと、固有値でない λ̌_ϵ で和が m_λ = 0 と一致しない。
load("../../_shared/full_spectrum_of_transfer_matrix.sage")

rep = FSReport("multiplicity_of_W_eigenvalue_is_sum_of_matching_ones")
z, o = QQbar(0), QQbar(1)


def chain(rows):
    return all(a == b for a, b in zip(rows, rows[1:]))


def cval(chi, mu, lam):
    return o if (chi == o and mu == lam) else z


for D in spectrum_settings((2, 3)):
    ok_r1 = [True, True, True]
    mus = list(D.lc.values()) + list(D.lh.values()) + [z]
    for lam in D.test_lams():
        for mu in mus:
            dl = D.delta(lam, mu)
            if mu == lam:
                ok_r1[0] = ok_r1[0] and chain([o * dl, o * dl, o * o, o, cval(o, mu, lam)])
            ok_r1[1] = ok_r1[1] and chain([z * dl, z * dl, z, cval(z, mu, lam)])
            if mu != lam:
                ok_r1[2] = ok_r1[2] and chain([o * dl, o * z, z, cval(o, mu, lam)])
    rep.check(ok_r1[0], f"{D.tag}: 準備の χ = 1 かつ μ = λ の鎖 χδ_λ(μ) = 1·δ_λ(μ) = 1·1 = 1 = c")
    rep.check(ok_r1[1], f"{D.tag}: 準備の χ = 0 の鎖 χδ_λ(μ) = 0·δ_λ(μ) = 0 = c")
    rep.check(ok_r1[2], f"{D.tag}: 準備の χ = 1 かつ μ ≠ λ の鎖 χδ_λ(μ) = χ·0 = 0 = c")
    ok_app = True; ok_main = True; ok_neg = False
    for lam in D.test_lams():
        cc = {w: cval(D.chic[w], D.lc[w], lam) for w in D.wc}
        ch = {e: cval(D.chih[e], D.lh[e], lam) for e in D.wh}
        ok_app = ok_app and all(D.chic[w] in (z, o) and D.cc(lam, w) == cc[w] for w in D.wc)
        ok_app = ok_app and all(D.chih[e] in (z, o) and D.ch(lam, e) == ch[e] for e in D.wh)
        s_cc = sum((D.cc(lam, w) for w in D.wc), z); s_ch = sum((D.ch(lam, e) for e in D.wh), z)
        s_c = sum(cc.values(), z); s_h = sum(ch.values(), z)
        ok_main = ok_main and chain([D.m(lam), s_cc + s_ch, s_c + s_ch, s_c + s_h])
        bad = sum((o if D.lc[w] == lam else z for w in D.wc), z) + sum((o if D.lh[e] == lam else z for e in D.wh), z)
        ok_neg = ok_neg or bad != D.m(lam)
    rep.check(ok_app, f"{D.tag}: 当てはめ χ^(±)_ϵ ∈ {{0, 1}}、χ^(+)_ϵ δ_λ(λ̌_ϵ) = č^λ_ϵ、χ^(−)_ϵ δ_λ(λ̂_ϵ) = ĉ^λ_ϵ（全 ϵ、全ての試す λ）")
    rep.check(ok_main, f"{D.tag}: 本体の鎖の 4 項 m_λ = Σχ^(+)δ + Σχ^(−)δ = Σč + Σχ^(−)δ = Σč + Σĉ（全ての試す λ）")
    rep.check(ok_neg, f"{D.tag}: 否定コントロール: c から χ = 1 の条件を落とすと m_λ と一致しない λ がある")
rep.finish()

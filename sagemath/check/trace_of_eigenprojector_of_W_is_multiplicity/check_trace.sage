# 対象ラベル: trace_of_eigenprojector_of_W_is_multiplicity。
# M_col = 2・3、(x, y) = (2, 11/10)・(2, 2) で SpectrumQQbar（QQbar）に置き、λ を固有値の全て・固有値でない λ̌_ϵ・0 にして、証明の鎖の各行を厳密に比べる。
# あわせて m_λ = dim ker(W − λI)（W は実対称）を見る。否定コントロール: δ_λ を落とすと tr は 2^M で m_λ と違う。
load("../../_shared/full_spectrum_of_transfer_matrix.sage")

rep = FSReport("trace_of_eigenprojector_of_W_is_multiplicity")
for D in spectrum_settings((2, 3)):
    for lam in D.test_lams():
        Sc = D.msum([D.cc(lam, w) * D.Qc[w] for w in D.wc]); Sh = D.msum([D.ch(lam, e) * D.Qh[e] for e in D.wh])
        one = QQbar(1)
        rows = [D.Pi(lam).trace(), (Sc + Sh).trace(), (one * Sc + one * Sh).trace(), one * Sc.trace() + one * Sh.trace(), Sc.trace() + Sh.trace(),
                sum(((D.cc(lam, w) * D.Qc[w]).trace() for w in D.wc), QQbar(0)) + sum(((D.ch(lam, e) * D.Qh[e]).trace() for e in D.wh), QQbar(0)),
                sum((D.cc(lam, w) * D.Qc[w].trace() for w in D.wc), QQbar(0)) + sum((D.ch(lam, e) * D.Qh[e].trace() for e in D.wh), QQbar(0)),
                sum((D.cc(lam, w) * 1 for w in D.wc), QQbar(0)) + sum((D.ch(lam, e) * D.Qh[e].trace() for e in D.wh), QQbar(0)),
                sum((D.cc(lam, w) * 1 for w in D.wc), QQbar(0)) + sum((D.ch(lam, e) * 1 for e in D.wh), QQbar(0)),
                sum((D.cc(lam, w) for w in D.wc), QQbar(0)) + sum((D.ch(lam, e) for e in D.wh), QQbar(0)),
                sum((D.chic[w] * D.delta(lam, D.lc[w]) for w in D.wc), QQbar(0)) + sum((D.chih[e] * D.delta(lam, D.lh[e]) for e in D.wh), QQbar(0)),
                D.m(lam)]
        kd = (D.W - lam * D.I).right_kernel_matrix().nrows()
        rep.check(chain_ok(rows) and D.m(lam) == kd, f"{D.tag}, λ={lam}: 鎖の各行、tr Π_λ = m_λ = dim ker(W − λI) = {kd}")
    lam = D.lams[0]
    Pbad = D.msum([D.chic[w] * D.Qc[w] for w in D.wc]) + D.msum([D.chih[e] * D.Qh[e] for e in D.wh])
    rep.check(Pbad.trace() != D.m(lam), f"{D.tag}: 否定コントロール: δ_λ を落とすと tr = {Pbad.trace()} で m_λ と違う")
rep.finish()

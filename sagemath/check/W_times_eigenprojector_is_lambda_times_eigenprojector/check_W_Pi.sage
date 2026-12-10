# 対象ラベル: W_times_eigenprojector_is_lambda_times_eigenprojector。
# M_col = 2・3、(x, y) = (2, 11/10)・(2, 2)（MaxSetting と同じ (K_1, K_2) の FullSel）で、W・Q̌_ϵ・Q̂_ϵ・λ̌_ϵ・λ̂_ϵ・χ^(±)_ϵ を QQbar に置き
# （SpectrumQQbar）、λ を固有値の全て・固有値でない λ̌_ϵ・0 にして、証明の (P1)・(P2)・(P3)・(P4) と最後の鎖の各行を厳密に比べる。
# 否定コントロール: δ_λ を落とした（全ての重みの項を残した）和 P では WP ≠ λP。
load("../../_shared/full_spectrum_of_transfer_matrix.sage")

rep = FSReport("W_times_eigenprojector_is_lambda_times_eigenprojector")
for D in spectrum_settings((2, 3)):
    W, I = D.W, D.I
    for lam in D.test_lams():
        d = lambda z: D.delta(lam, z)
        ok1 = all(chain_ok([d(z) * z, d(z) * lam]) if z == lam else chain_ok([d(z) * z, 0 * z, QQbar(0), 0 * lam, d(z) * lam])
                  for z in list(D.lc.values()) + list(D.lh.values()) + [lam])
        ok2 = True
        for Q, chi, mu in [(D.Qc[w], D.chic[w], D.lc[w]) for w in D.wc] + [(D.Qh[e], D.chih[e], D.lh[e]) for e in D.wh]:
            ok2 = ok2 and W * (chi * Q) == (chi * mu) * Q
            de = d(mu)
            rows = [W * ((chi * de) * Q), W * ((de * chi) * Q), W * (de * (chi * Q)), de * (W * (chi * Q)), de * ((chi * mu) * Q),
                    (de * (chi * mu)) * Q, (de * (mu * chi)) * Q, ((de * mu) * chi) * Q, ((de * lam) * chi) * Q, ((lam * de) * chi) * Q,
                    (lam * (de * chi)) * Q, (lam * (chi * de)) * Q, lam * ((chi * de) * Q)]
            ok2 = ok2 and chain_ok(rows)
        X = D.Qc[D.wc[0]] + 2 * D.W
        ok4 = chain_ok([(lam * I) * X, lam * (I * X), lam * X])
        Sc = D.msum([D.cc(lam, w) * D.Qc[w] for w in D.wc]); Sh = D.msum([D.ch(lam, e) * D.Qh[e] for e in D.wh])
        Pi = D.Pi(lam)
        rows = [W * Pi, W * (Sc + Sh), W * Sc + W * Sh,
                D.msum([W * (D.cc(lam, w) * D.Qc[w]) for w in D.wc]) + D.msum([W * (D.ch(lam, e) * D.Qh[e]) for e in D.wh]),
                D.msum([lam * (D.cc(lam, w) * D.Qc[w]) for w in D.wc]) + D.msum([W * (D.ch(lam, e) * D.Qh[e]) for e in D.wh]),
                D.msum([lam * (D.cc(lam, w) * D.Qc[w]) for w in D.wc]) + D.msum([lam * (D.ch(lam, e) * D.Qh[e]) for e in D.wh]),
                D.msum([(lam * I) * (D.cc(lam, w) * D.Qc[w]) for w in D.wc]) + D.msum([(lam * I) * (D.ch(lam, e) * D.Qh[e]) for e in D.wh]),
                (lam * I) * Sc + (lam * I) * Sh, (lam * I) * (Sc + Sh), (lam * I) * Pi, lam * Pi]
        rep.check(ok1 and ok2 and ok4 and chain_ok(rows) and Pi == Sc + Sh,
                  f"{D.tag}, λ={lam}: (P1)・(P2)（(P3) の (+)・(−) の全ての ϵ、仮定 W(χQ) = (χμ)Q も）・(P4)・最後の鎖の各行")
    lam = D.lams[0]
    Pbad = D.msum([D.chic[w] * D.Qc[w] for w in D.wc]) + D.msum([D.chih[e] * D.Qh[e] for e in D.wh])
    rep.check(W * Pbad != lam * Pbad, f"{D.tag}: 否定コントロール: δ_λ を落とした和 P では WP ≠ λP")
rep.finish()

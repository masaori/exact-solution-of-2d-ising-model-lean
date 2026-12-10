# 対象ラベル: eigenprojector_fixes_eigenvectors_of_W。
# M_col = 2・3、(x, y) = (2, 11/10)・(2, 2) で SpectrumQQbar（QQbar）に置き、各固有値 λ と x（ker(W − λI) の基底の各ベクトルとその和）について、
# 証明の (P1)・(P2)（μ = λ と μ ≠ λ の二つの鎖。(P3) の (+)・(−) の全ての ϵ）と最後の鎖の各行を厳密に比べる。
# 否定コントロール: Wx ≠ λx の x（第 1 基底ベクトル）では x ≠ Π_λx になる λ がある。
load("../../_shared/full_spectrum_of_transfer_matrix.sage")

rep = FSReport("eigenprojector_fixes_eigenvectors_of_W")
for D in spectrum_settings((2, 3)):
    W, I, n = D.W, D.I, D.n
    O1 = zero_matrix(QQbar, n, 1)
    for lam in D.lams:
        K = (W - lam * I).right_kernel_matrix()
        xs = [K.row(i).column() for i in range(K.nrows())]
        xs.append(sum(xs[1:], xs[0]))
        ok = True
        for x in xs:
            ok = ok and W * x == lam * x
            for Q, chi, mu in [(D.Qc[w], D.chic[w], D.lc[w]) for w in D.wc] + [(D.Qh[e], D.chih[e], D.lh[e]) for e in D.wh]:
                ok = ok and (chi * Q) * W == (chi * mu) * Q
                v = (chi * Q) * x
                ok = ok and chain_ok([mu * v, mu * ((chi * Q) * x), (mu * (chi * Q)) * x, ((mu * chi) * Q) * x, ((chi * mu) * Q) * x,
                                      ((chi * Q) * W) * x, (chi * Q) * (W * x), (chi * Q) * (lam * x), lam * ((chi * Q) * x), lam * v])
                de = D.delta(lam, mu)
                if mu == lam:
                    ok = ok and chain_ok([(chi * Q) * x, ((chi * 1) * Q) * x, ((chi * de) * Q) * x])
                else:
                    a, b = mu, lam
                    ok = ok and a * v == b * v
                    ok = ok and chain_ok([(a - b) * v, a * v - b * v, O1])
                    ok = ok and chain_ok([v, 1 * v, ((a - b)**(-1) * (a - b)) * v, (a - b)**(-1) * ((a - b) * v), (a - b)**(-1) * O1, O1])
                    ok = ok and chain_ok([(chi * Q) * x, v, O1, zero_matrix(QQbar, n) * x, (0 * Q) * x, ((chi * 0) * Q) * x, ((chi * de) * Q) * x])
            Sc = D.msum([D.chic[w] * D.Qc[w] for w in D.wc]); Sh = D.msum([D.chih[e] * D.Qh[e] for e in D.wh])
            Tc = D.msum([D.cc(lam, w) * D.Qc[w] for w in D.wc]); Th = D.msum([D.ch(lam, e) * D.Qh[e] for e in D.wh])
            sm = lambda L: sum(L[1:], L[0])
            rows = [x, I * x, (Sc + Sh) * x, Sc * x + Sh * x,
                    sm([(D.chic[w] * D.Qc[w]) * x for w in D.wc]) + sm([(D.chih[e] * D.Qh[e]) * x for e in D.wh]),
                    sm([(D.cc(lam, w) * D.Qc[w]) * x for w in D.wc]) + sm([(D.chih[e] * D.Qh[e]) * x for e in D.wh]),
                    sm([(D.cc(lam, w) * D.Qc[w]) * x for w in D.wc]) + sm([(D.ch(lam, e) * D.Qh[e]) * x for e in D.wh]),
                    Tc * x + Th * x, (Tc + Th) * x, D.Pi(lam) * x]
            ok = ok and chain_ok(rows)
        rep.check(ok, f"{D.tag}, λ={lam}: (P1)・(P2)・(P3) と最後の鎖の各行（ker(W − λI) の基底 {len(xs) - 1} 本とその和）")
    e1 = matrix(QQbar, n, 1, lambda i, j: 1 if i == 0 else 0)
    rep.check(any(D.Pi(lam) * e1 != e1 for lam in D.lams), f"{D.tag}: 否定コントロール: 固有ベクトルでない x では x ≠ Π_λx になる λ がある")
rep.finish()

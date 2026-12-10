# 対象ラベル: full_spectrum_of_symmetrized_transfer_matrix（W の固有値の全体）。
# 主張そのもの: Y = (11/10)^4・16・5/3（e(0) > 0・< 0・= 0）で、W = (BV_2)B を数体 F = Q(ζ_{4M}, Y^{1/4}) の上で厳密に作る。
#   M_col = 2, 3: W の固有多項式（QQbar へ移す）が Π_{χ^(+)_ϵ = 1}(x − Λ̌_ϵ) Π_{χ^(−)_ϵ = 1}(x − Λ̂_ϵ) に等しい（厳密）。根の集合が主張の和集合である。
#   M_col = 4: F^(±) = ker(ε ∓ I) の基底 B_± を F で取り、WB_± = B_±C_± を満たす C_± を解く（厳密）。charpoly(W) = charpoly(C_+)charpoly(C_−) を F で、
#     charpoly(C_±) と Π(x − Λ̌_ϵ)・Π(x − Λ̂_ϵ) の係数を 512 ビットの複素数のボールで比べる
#     （理由は _shared/full_spectrum_of_transfer_matrix.sage の「浮動小数点（ボール）を使う所と理由」）。
#   χ^(−)_ϵ は Sel の η̂_ϵ から、χ^(+)_ϵ は explicit_values_of_sector_weights (1) の (−1)^{M−|ϵ|} から取る。W は実対称なので、固有多項式の根の重複度は固有空間の次元に等しい。
# 証明の行: M_col = 2, 3、(x, y) = (2, 11/10)・(2, 2) で、W・Q̌_ϵ・Q̂_ϵ・λ̌_ϵ・λ̂_ϵ・χ^(±)_ϵ を QQbar に置き（SpectrumQQbar）、
#   (P1) の仮定、引いた idempotent_with_trace_one_has_nonzero_fixed_column の結論（零でない列 q、Qq = q。その tr・(Qq)_{i1} の鎖も重ねて見る）と Wq の鎖、(P2) の鎖、⊇ の当てはめ（重み 1 の全ての Q̌_ϵ・Q̂_ϵ）、⊆ の Π_λ = O の鎖（固有値でない λ）とその結論を比べる。
# 否定コントロール: (−) の側の選択を η̂_ϵ = +1 に替えた積は固有多項式と違う（e(0) ≠ 0 の点）。
load("../../_shared/full_spectrum_of_transfer_matrix.sage")

rep = FSReport("full_spectrum_of_symmetrized_transfer_matrix")
Rx = PolynomialRing(QQbar, 'x'); x = Rx.gen()
Rb = PolynomialRing(CBB, 'x'); xb = Rb.gen()


def balls_match(p, q):
    a, b = p.list(), q.list()
    return len(a) == len(b) and all(u.overlaps(v) for u, v in zip(a, b))


for M in [2, 3, 4]:
    for Yq in YS:
        S = Sel(M, Yq); E = ExactV(M, Yq)
        W = W_over(M, E.yF, E.F)
        cw = check_w(M, Yq)
        plus = [check_Lam(M, Yq, e, cw) for e in S.words if parity(M, e) == 1]
        minus = [S.Lam(e) for e in S.words if S.eta[e] == -1]
        wrong_minus = [S.Lam(e) for e in S.words if S.eta[e] == 1]
        rep.check(len(plus) == len(minus) == 2**(M - 1), f"{S.tag()}: 重み 1 の項がそれぞれ 2^(M−1) 個")
        if M <= 3:
            cp = Rx([E.embF(c) for c in W.charpoly().list()])
            target = prod(x - QQbar(v) for v in plus) * prod(x - QQbar(v) for v in minus)
            rep.check(cp == target, f"{S.tag()}: (3) W の固有多項式 = Π_(χ^(+)=1)(x − Λ̌_ϵ) Π_(χ^(−)=1)(x − Λ̂_ϵ)（厳密）")
            if S.r0 != 1:
                wrong = prod(x - QQbar(v) for v in plus) * prod(x - QQbar(v) for v in wrong_minus)
                rep.check(cp != wrong, f"{S.tag()}: 否定コントロール: (−) の側を η̂ = +1 で選ぶと固有多項式と違う")
        else:
            Eg = epsilon(M)
            epsF = matrix(E.F, 2**M, 2**M, lambda r_, c_: E.F(QQ(Eg[r_, c_])))
            Cs = {}
            for sg in [1, -1]:
                B = (epsF - sg * E.I).right_kernel_matrix().transpose()
                C = B.solve_right(W * B)
                assert W * B == B * C and B.ncols() == 2**(M - 1)
                Cs[sg] = C
            rep.check(W.charpoly() == Cs[1].charpoly() * Cs[-1].charpoly(), f"{S.tag()}: charpoly(W) = charpoly(W|_F^(+)) charpoly(W|_F^(−))（F で厳密）")
            cpb = {sg: Rb([cb(E.embF(c)) for c in Cs[sg].charpoly().list()]) for sg in [1, -1]}
            rep.check(balls_match(cpb[1], prod(xb - CBB(rb(v)) for v in plus)), f"{S.tag()}: (3) W|_F^(+) の固有多項式 ≈ Π_(χ^(+)=1)(x − Λ̌_ϵ)（ボールが重なる）")
            rep.check(balls_match(cpb[-1], prod(xb - CBB(rb(v)) for v in minus)), f"{S.tag()}: (3) W|_F^(−) の固有多項式 ≈ Π_(χ^(−)=1)(x − Λ̂_ϵ)（ボールが重なる）")
            if S.r0 != 1:
                rep.check(not balls_match(cpb[-1], prod(xb - CBB(rb(v)) for v in wrong_minus)), f"{S.tag()}: 否定コントロール: (−) の側を η̂ = +1 で選ぶとボールが交わらない係数がある")
for D in spectrum_settings((2, 3)):
    W, I, n = D.W, D.I, D.n
    cols = lambda L: block_matrix([L], nrows=1, subdivide=False)
    # (P1) と ⊇ の当てはめ: 重み 1 の全ての Q̌_ϵ・Q̂_ϵ（μ は λ̌_ϵ・λ̂_ϵ）
    ok3 = True
    for Q, mu in [(D.Qc[w], D.lc[w]) for w in D.wc if D.chic[w] == 1] + [(D.Qh[e], D.lh[e]) for e in D.wh if D.chih[e] == 1]:
        ok3 = ok3 and Q * Q == Q and Q.trace() == 1 and W * Q == mu * Q
        qs = [Q.column(k).column() for k in range(n)]
        ok3 = ok3 and cols(qs) == Q
        ok3 = ok3 and chain_ok([Q.trace(), sum((Q[i, i] for i in range(n)), QQbar(0))])
        k = next(kk for kk in range(n) if qs[kk] != 0)
        q = qs[k]
        QQs = cols([Q * qq for qq in qs])
        ok3 = ok3 and all(chain_ok([(Q * q)[i, 0], QQs[i, k], (Q * cols(qs))[i, k], (Q * Q)[i, k], Q[i, k], q[i, 0]]) for i in range(n))
        ok3 = ok3 and chain_ok([W * q, W * (Q * q), (W * Q) * q, (mu * Q) * q, mu * (Q * q), mu * q]) and q != 0
    rep.check(ok3, f"{D.tag}: (P1) の仮定（QQ = Q、tr Q = 1、WQ = μQ）、引いた補題の結論（零でない列 q で Qq = q）、Wq の鎖の各行（重み 1 の全ての Q̌_ϵ・Q̂_ϵ）")
    # (P2)
    X = D.Qc[D.wc[0]] + 2 * W
    rep.check(chain_ok([(0 * I) * X, 0 * (I * X), 0 * X]), f"{D.tag}: (P2) の鎖の各行")
    # ⊆: 固有値でない λ（固有値でない λ̌_ϵ と 0）では全ての č_ϵ・ĉ_ϵ が 0 で Π_λ = O、ker(W − λI) = {0}
    ok4 = True
    for lam in D.non[:1] + [QQbar(0)]:
        if lam in D.lams:
            continue
        ok4 = ok4 and all(D.cc(lam, w) == 0 for w in D.wc) and all(D.ch(lam, e) == 0 for e in D.wh)
        Sc = D.msum([D.cc(lam, w) * D.Qc[w] for w in D.wc]); Sh = D.msum([D.ch(lam, e) * D.Qh[e] for e in D.wh])
        Z0 = QQbar(0)
        rows = [D.Pi(lam), Sc + Sh, D.msum([Z0 * D.Qc[w] for w in D.wc]) + D.msum([Z0 * D.Qh[e] for e in D.wh]),
                D.msum([(Z0 * I) * D.Qc[w] for w in D.wc]) + D.msum([(Z0 * I) * D.Qh[e] for e in D.wh]),
                (Z0 * I) * D.msum([D.Qc[w] for w in D.wc]) + (Z0 * I) * D.msum([D.Qh[e] for e in D.wh]),
                D.O * D.msum([D.Qc[w] for w in D.wc]) + D.O * D.msum([D.Qh[e] for e in D.wh]), D.O + D.O, D.O]
        ok4 = ok4 and chain_ok(rows) and (W - lam * I).right_kernel_matrix().nrows() == 0
    rep.check(ok4, f"{D.tag}: ⊆ の Π_λ = O の鎖の各行（固有値でない λ）と ker(W − λI) = {{0}}")
    # ⊆ の結論: 各固有値 λ について、č_ϵ ≠ 0 か ĉ_ϵ ≠ 0 の ϵ があり、そのとき χ = 1 かつ λ = λ̌_ϵ・λ̂_ϵ
    ok5 = True
    for lam in D.lams:
        hits = [(D.chic[w], D.lc[w]) for w in D.wc if D.cc(lam, w) != 0] + [(D.chih[e], D.lh[e]) for e in D.wh if D.ch(lam, e) != 0]
        ok5 = ok5 and len(hits) > 0 and all(c == 1 and l == lam for c, l in hits)
    rep.check(ok5, f"{D.tag}: ⊆ の結論（各固有値 λ で č_ϵ ≠ 0 か ĉ_ϵ ≠ 0 の ϵ があり、χ = 1 かつ λ が λ̌_ϵ か λ̂_ϵ）")
rep.finish()

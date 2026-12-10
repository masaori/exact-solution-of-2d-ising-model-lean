# 対象ラベル: full_spectrum_of_symmetrized_transfer_matrix。
# (3)(4) と重複度: Y = (11/10)^4・16・5/3（e(0) > 0・< 0・= 0）で、W = (BV_2)B を数体 F = Q(ζ_{4M}, Y^{1/4}) の上で厳密に作る。
#   M_col = 2, 3: W の固有多項式（QQbar へ移す）が Π_{χ^(+)_ϵ = 1}(x − Λ̌_ϵ) Π_{χ^(−)_ϵ = 1}(x − Λ̂_ϵ) に等しい（厳密）。
#   M_col = 4: F^(±) = ker(ε ∓ I) の基底 B_± を F で取り、WB_± = B_±C_± を満たす C_± を解く（厳密。固有多項式は charpoly(W) = charpoly(C_+)charpoly(C_−) も F で厳密に確かめる）。
#     charpoly(C_+) と Π_{χ^(+)=1}(x − Λ̌_ϵ)、charpoly(C_−) と Π_{χ^(−)=1}(x − Λ̂_ϵ) の係数を 512 ビットの複素数のボールで比べる
#     （理由は _shared/full_spectrum_of_transfer_matrix.sage の「浮動小数点（ボール）を使う所と理由」）。
#   χ^(−)_ϵ は Sel の η̂_ϵ（数体 K の厳密な εQ̂_ϵ = η̂_ϵQ̂_ϵ）から、χ^(+)_ϵ は explicit_values_of_sector_weights (1) の (−1)^{M−|ϵ|}（全ての K で成り立つ。
#   検算は explicit_values_of_sector_weights）から取り、Λ̌_ϵ・Λ̂_ϵ は AA の式で持つ。W は実対称なので、固有多項式の根の重複度は固有空間の次元に等しい。
#   重みの個数 Σχ^(+) = Σχ^(−) = 2^{M−1} も見る。
# (1)(2): y が有理数の点（Y = (11/10)^4・16）、M_col = 2, 3 で、Π_λ を (+) の側の Π^(+)_λ := Σ(χ^(+)δ_λ(Λ̌))Q̌（数体 E_1）と (−) の側の
#   Π^(−)_λ := Σ(χ^(−)δ_λ(Λ̂))Q̂（W と同じ数体 K。FullSel）に分け、各固有値 λ で WΠ^(±)_λ = λΠ^(±)_λ、tr Π^(+)_λ + tr Π^(−)_λ = m_λ、
#   dim ker(W − λI) = m_λ（λ の属する数体で厳密）を見る。M_col = 2 では Q̌・Q̂ を QQbar へ移して Π_λ そのものを組み、WΠ_λ = λΠ_λ、
#   Π_λ が ker(W − λI) の基底を固定すること（ker ⊆ im Π_λ）、rank Π_λ = m_λ も見る。
# (5)(6): 同じ点で、各固有値 λ について Π^(+)_λΠ^(+)_λ = Π^(+)_λ・Π^(−)_λΠ^(−)_λ = Π^(−)_λ（各数体で厳密）、M_col = 2 では QQbar で Π_λΠ_λ = Π_λ、
#   相異なる固有値の全体にわたる Σ_λ m_λ = 2^{M_col} を見る。固有値でない Λ̌_ϵ（χ^(+) = 0）では Π_λ = O、ker(W − λI) = {0}。
# (3) の ⊇: 同じ点で、重み 1 の各 Q̌_ϵ・Q̂_ϵ について tr = 1、零でない列 q を取り、Qq = q の成分の鎖（Q の列ごとの QQ = Q）と
#   Wq = λq の鎖の各行を各数体で厳密に比べる。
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
        rep.check(len(plus) == len(minus) == 2**(M - 1), f"{S.tag()}: (4) 重み 1 の項がそれぞれ 2^(M−1) 個")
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
for s in plus_settings():
    M = s.M; Yq = Y_RATIONAL[s.y]; S = FullSel(M, Yq)
    WE = plus_W(s); WK = S.W; n = 2**M
    VmK = S.Vminus()
    lam_p = {w: s.lam[w] for w in s.words}; lam_m = {e: S.ratio(VmK, S.Qs[e]) for e in S.words}
    qp = {w: s.to_qqbar(lam_p[w]) for w in s.words}; qm = {e: S.emb(lam_m[e]) for e in S.words}
    chi_p = {w: (1 + s.eta[w]) / 2 for w in s.words}; chi_m = {e: (1 - S.eta[e]) / 2 for e in S.words}
    ok3 = True
    for Q_, W_, l_ in [(s.Q[w], WE, lam_p[w]) for w in s.words if chi_p[w] == 1] + [(S.Qs[e], WK, lam_m[e]) for e in S.words if chi_m[e] == 1]:
        ok3 = ok3 and Q_.trace() == 1
        k = next(kk for kk in range(n) if Q_.column(kk) != 0)
        q = Q_.column(k)
        ok3 = ok3 and chain_ok([Q_ * q, (Q_ * Q_).column(k), Q_.column(k), q])
        ok3 = ok3 and chain_ok([W_ * q, W_ * (Q_ * q), (W_ * Q_) * q, (l_ * Q_) * q, l_ * (Q_ * q), l_ * q]) and q != 0
    rep.check(ok3, f"{s.tag}: (3) の ⊇ の鎖（tr Q = 1、零でない列 q、Qq = q の成分の鎖、Wq = λq の鎖）の各行（重み 1 の全ての Q̌_ϵ・Q̂_ϵ）")
    lams = []
    for w in s.words:
        if chi_p[w] == 1 and qp[w] not in lams:
            lams.append(qp[w])
    for e in S.words:
        if chi_m[e] == 1 and qm[e] not in lams:
            lams.append(qm[e])
    ok = True
    ok_idem = True
    m_total = 0
    for lam in lams:
        Pp = sum((chi_p[w] * (1 if qp[w] == lam else 0)) * s.Q[w] for w in s.words)
        Pm = sum((chi_m[e] * (1 if qm[e] == lam else 0)) * S.Qs[e] for e in S.words)
        m = sum(chi_p[w] * (1 if qp[w] == lam else 0) for w in s.words) + sum(chi_m[e] * (1 if qm[e] == lam else 0) for e in S.words)
        wp = [w for w in s.words if chi_p[w] == 1 and qp[w] == lam]; wm = [e for e in S.words if chi_m[e] == 1 and qm[e] == lam]
        if wp:
            lE = lam_p[wp[0]]
            ok = ok and WE * Pp == lE * Pp and (WE - lE * identity_matrix(s.F, n)).right_kernel_matrix().nrows() == m
        if wm:
            lK = lam_m[wm[0]]
            ok = ok and WK * Pm == lK * Pm and (WK - lK * S.I).right_kernel_matrix().nrows() == m
        ok = ok and QQ(s.to_qqbar(Pp.trace())) + QQ(S.emb(Pm.trace())) == m
        m_total += m
        ok_idem = ok_idem and Pp * Pp == Pp and Pm * Pm == Pm
        if M == 2:
            Pi = Pp.apply_map(s.to_qqbar, QQbar) + Pm.apply_map(S.emb, QQbar)
            WQ = WE.apply_map(s.to_qqbar, QQbar)
            ker = (WQ - lam * identity_matrix(QQbar, n)).right_kernel_matrix()
            ok = ok and WQ * Pi == lam * Pi and Pi.rank() == m == ker.nrows() and Pi * ker.transpose() == ker.transpose()
            ok_idem = ok_idem and Pi * Pi == Pi
    rep.check(ok, f"{s.tag}: (1)(2) 各固有値 λ で WΠ^(±)_λ = λΠ^(±)_λ、tr Π_λ = m_λ = dim ker(W − λI)" + ("、QQbar で Π_λ が ker を固定し rank Π_λ = m_λ" if M == 2 else ""))
    rep.check(ok_idem, f"{s.tag}: (5) 各固有値 λ で Π^(+)_λΠ^(+)_λ = Π^(+)_λ、Π^(−)_λΠ^(−)_λ = Π^(−)_λ（各数体で厳密）" + ("、QQbar で Π_λΠ_λ = Π_λ" if M == 2 else ""))
    rep.check(m_total == 2**M, f"{s.tag}: (6) 相異なる固有値 λ の全体にわたる Σ m_λ = 2^M（固有値は {len(lams)} 個）")
    non = [w for w in s.words if chi_p[w] == 0 and qp[w] not in lams]
    ok0 = all((WE - lam_p[w] * identity_matrix(s.F, n)).right_kernel_matrix().nrows() == 0 for w in non)
    rep.check(len(non) > 0 and ok0, f"{s.tag}: 固有値でない Λ̌_ϵ（χ^(+) = 0）では ker(W − λI) = {{0}}（Π_λ の各項の係数は 0）")
rep.finish()

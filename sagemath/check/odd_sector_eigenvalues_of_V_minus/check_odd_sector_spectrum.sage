# 対象ラベル: odd_sector_eigenvalues_of_V_minus。
# M_col = 2, 3, 4、Y = (11/10)^4・16・5/3（e(0) > 0・< 0・= 0）で確かめる。
#  (1) 厳密: F^(−) = ker(ε + I) の基底 B（数体 F）を取り、V^(−)B = BC を満たす C（V^(−) の F^(−) への制限）を解く。
#      C の固有多項式（QQbar へ移す）が Π_{η̂_ϵ = −1} (x − Λ̂_ϵ) に等しい。根の集合が E^(−) なので、E^(−) = {Λ̂_ϵ | η̂_ϵ = −1}。
#      η̂_ϵ は数体 K の上の厳密な εQ̂_ϵ = η̂_ϵQ̂_ϵ から取る。
#  (2) e(0) ≠ 0: {Λ̂_ϵ | η̂_ϵ = −1} = {Λ̂_ϵ | (−1)^{M−|ϵ|} = −1}（集合として）。
#  (3) e(0) = 0: {Λ̂_ϵ | η̂_ϵ = −1} = {Λ̂_ϵ | ϵ 全て}（集合として）。
#  証明の行: 準備（ay = by, y ≠ O ⇒ a = b）の鎖の 7 行は代数的数の例で確かめる。Step 2 の Σ_ϵ Q̂_ϵ = I、Step 4 の εQ̂_ϵ = Q̂_ϵε を数体 K で確かめる。
#  否定コントロール: e(0) ≠ 0 では Π_{η̂_ϵ = +1}(x − Λ̂_ϵ) は C の固有多項式と違う（F^(+) の側の値）。
load("../../_shared/minus_sector_selection_rule.sage")

rep = Report("odd_sector_eigenvalues_of_V_minus")
Rx = PolynomialRing(QQbar, 'x'); x = Rx.gen()
for S in all_sel():
    M = S.M
    E = ExactV(M, S.Yq)
    Eg = epsilon(M)
    epsF = matrix(E.F, S.n, S.n, lambda r_, c_: E.F(QQ(Eg[r_, c_])))
    B = (epsF + E.I).right_kernel_matrix().transpose()
    C = B.solve_right(E.V * B)
    ok_restr = E.V * B == B * C and B.ncols() == S.n // 2
    cp = Rx([E.embF(c) for c in C.charpoly().list()])
    odd = [e for e in S.words if S.eta[e] == -1]
    P_odd = prod(x - QQbar(S.Lam(e)) for e in odd)
    rep.check(ok_restr and cp == P_odd, f"{S.tag()}: (1) V^(−)|_(F^(−)) の固有多項式 = Π_(η̂_ϵ = −1)(x − Λ̂_ϵ)")
    rep.check(sum(S.Qs[e] for e in S.words) == S.I and all(S.eps * S.Qs[e] == S.Qs[e] * S.eps for e in S.words),
              f"{S.tag()}: 証明の Step 2・Step 4 の Σ Q̂_ϵ = I、εQ̂_ϵ = Q̂_ϵε")
    set_odd = set(S.Lam(e) for e in odd)
    if S.r0 != 1:
        par = set(S.Lam(e) for e in S.words if (-1)**(M - sum(e)) == -1)
        rep.check(set_odd == par, f"{S.tag()}: (2) e(0) ≠ 0 で {{Λ̂ | η̂ = −1}} = {{Λ̂ | (−1)^(M−|ϵ|) = −1}}")
        P_even = prod(x - QQbar(S.Lam(e)) for e in S.words if S.eta[e] == 1)
        rep.check(cp != P_even, f"{S.tag()}: 否定コントロール: η̂ = +1 の側の値の積は制限の固有多項式と違う")
    else:
        rep.check(set_odd == set(S.Lam(e) for e in S.words), f"{S.tag()}: (3) e(0) = 0 で {{Λ̂ | η̂ = −1}} = 全ての Λ̂_ϵ")
# 準備の鎖の 7 行: a = a·1 = a(y_i y_i^{−1}) = (a y_i) y_i^{−1} = (b y_i) y_i^{−1} = b(y_i y_i^{−1}) = b·1 = b（a y_i = b y_i、y_i ≠ 0）。
okp = True
for (av, yv) in [(QQbar(3) - QQbar.zeta(8), QQbar(2) + QQbar.zeta(3)), (QQbar(-5) / 7, QQbar(1) / 3)]:
    bv = (av * yv) / yv
    rows = [av, av * 1, av * (yv * yv**-1), (av * yv) * yv**-1, (bv * yv) * yv**-1, bv * (yv * yv**-1), bv * 1, bv]
    okp = okp and av * yv == bv * yv and yv != 0 and chain_ok(rows)
rep.check(okp, "準備の鎖の 7 行（a y_i = b y_i、y_i ≠ 0 なら a = b）")
rep.finish()

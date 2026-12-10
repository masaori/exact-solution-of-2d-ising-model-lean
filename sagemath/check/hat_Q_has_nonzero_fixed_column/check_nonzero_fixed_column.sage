# 対象ラベル: hat_Q_has_nonzero_fixed_column。
# 厳密な Q̂_ϵ（数体 K の上の行列）で、証明の行を確かめる。M_col = 2, 3, 4、e(0) > 0・< 0・= 0、全ての ϵ。
#  冒頭: q_k を Q̂_ϵ の第 k 列とおくと Q̂_ϵ = [q_1 … q_N]。
#  トレースの鎖: tr Q̂_ϵ = Σ_i (Q̂_ϵ)_ii（= 1）。全ての列が零なら Σ_i (Q̂_ϵ)_ii = Σ_i 0 = 0 で、tr Q̂_ϵ = 1 ≠ 0 に反する。
#  列の鎖: q = q_k（零でない列）について、各 i で
#    (Q̂_ϵ q)_i = ([Q̂_ϵq_1 … Q̂_ϵq_N])_ik = (Q̂_ϵ[q_1 … q_N])_ik = (Q̂_ϵQ̂_ϵ)_ik = (Q̂_ϵ)_ik = (q)_i。
#  否定コントロール: 冪等でない 2Q̂_ϵ の零でない列 q' では (2Q̂_ϵ)q' = q' は成り立たない。
#                    全ての列が零の行列（零行列）ではトレースは 0 で 1 ではない。
load("../../_shared/minus_sector_selection_rule.sage")

rep = Report("hat_Q_has_nonzero_fixed_column")
for S in all_sel():
    n = S.n
    ok_cols = True; ok_tr = True; ok_chain = True; ok_neg = True
    for e in S.words:
        Q = S.Qs[e]
        cols = [Q.column(k).column() for k in range(n)]
        B = block_matrix([cols], nrows=1, subdivide=False)
        ok_cols = ok_cols and B == Q
        ok_tr = ok_tr and Q.trace() == sum(Q[i, i] for i in range(n)) and Q.trace() == 1 and S.K(1) != S.K(0)
        nz = [k for k in range(n) if cols[k] != 0]
        ok_tr = ok_tr and len(nz) > 0
        k = nz[0]; q = cols[k]
        QB = block_matrix([[Q * c for c in cols]], nrows=1, subdivide=False)
        for i in range(n):
            rows = [(Q * q)[i, 0], QB[i, k], (Q * B)[i, k], (Q * Q)[i, k], Q[i, k], q[i, 0]]
            ok_chain = ok_chain and chain_ok(rows)
        ok_chain = ok_chain and q != 0 and Q * q == q
        Q2 = 2 * Q
        q2 = Q2.column(k).column()
        ok_neg = ok_neg and q2 != 0 and Q2 * q2 != q2
    Z0 = S.O
    ok_neg = ok_neg and sum(Z0[i, i] for i in range(n)) == 0 and sum(Z0[i, i] for i in range(n)) != 1
    rep.check(ok_cols, f"{S.tag()}: 冒頭: Q̂_ϵ = [q_1 … q_N]（全 ϵ）")
    rep.check(ok_tr, f"{S.tag()}: トレースの鎖: tr Q̂_ϵ = Σ_i (Q̂_ϵ)_ii = 1 ≠ 0、零でない列がある（全 ϵ）")
    rep.check(ok_chain, f"{S.tag()}: 列の鎖の 6 項（零でない列 q、全 ϵ、全 i）と q ≠ O、Q̂_ϵ q = q")
    rep.check(ok_neg, f"{S.tag()}: 否定コントロール: 2Q̂_ϵ の列は固定されない、零行列のトレースは 0")
rep.finish()

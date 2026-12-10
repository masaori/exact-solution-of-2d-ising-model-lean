# 対象ラベル: hat_Q_has_nonzero_fixed_column。
# 厳密な Q̂_ϵ（数体 K の上の行列）で、証明の行を確かめる。M_col = 2, 3, 4、e(0) > 0・< 0・= 0、全ての ϵ。
#  証明: hat_joint_eigenspace_decomposition (1) の Q̂_ϵQ̂_ϵ = Q̂_ϵ と (4) の tr Q̂_ϵ = 1 が
#        idempotent_with_trace_one_has_nonzero_fixed_column の仮定であり、その結論の列 q_k（q_k ≠ O、Q̂_ϵq_k = q_k）を q とおく。
#  主張: q ≠ O、Q̂_ϵq = q、q は Q̂_ϵ の列、q ∈ im Q̂_ϵ（q = Q̂_ϵq）。
#  否定コントロール: 冪等でない 2Q̂_ϵ の零でない列 q' では (2Q̂_ϵ)q' = q' は成り立たない。
load("../../_shared/minus_sector_selection_rule.sage")

rep = Report("hat_Q_has_nonzero_fixed_column")
for S in all_sel():
    n = S.n
    ok_hyp = True; ok_concl = True; ok_neg = True
    for e in S.words:
        Q = S.Qs[e]
        ok_hyp = ok_hyp and Q * Q == Q and Q.trace() == 1
        cols = [Q.column(k).column() for k in range(n)]
        nz = [k for k in range(n) if cols[k] != 0 and Q * cols[k] == cols[k]]
        ok_concl = ok_concl and len(nz) > 0
        q = cols[nz[0]]
        ok_concl = ok_concl and q != 0 and Q * q == q and q == Q * q and q in [Q.column(k).column() for k in range(n)]
        q2 = (2 * Q).column(nz[0]).column()
        ok_neg = ok_neg and q2 != 0 and (2 * Q) * q2 != q2
    rep.check(ok_hyp, f"{S.tag()}: 引いた補題の仮定 Q̂_ϵQ̂_ϵ = Q̂_ϵ、tr Q̂_ϵ = 1（全 ϵ）")
    rep.check(ok_concl, f"{S.tag()}: 結論: Q̂_ϵ の列 q で q ≠ O、Q̂_ϵq = q、q = Q̂_ϵq（全 ϵ）")
    rep.check(ok_neg, f"{S.tag()}: 否定コントロール: 2Q̂_ϵ の列は固定されない")
rep.finish()

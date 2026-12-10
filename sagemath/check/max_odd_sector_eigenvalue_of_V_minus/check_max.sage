# 対象ラベル: max_odd_sector_eigenvalue_of_V_minus。
# M_col = 2, 3, 4、Y = (11/10)^4・16・5/3（e(0) > 0・< 0・= 0）で確かめる。ϵ° = (1, …, 1, 0)。
#  (1) η̂_{ϵ°} = −1（数体 K の上の厳密な εQ̂_{ϵ°}）、|ϵ°| = M − 1、(−1)^{M−|ϵ°|} = −1。
#  (2) η̂_ϵ = −1 の全ての ϵ で、Step 1 の ĝ(ϵ°) − ĝ(ϵ) = S° − e(0)ϵ_M を exp を取った形
#      exp(ĝ(ϵ°))/exp(ĝ(ϵ)) = Π_{μ<M} w_μ^{1−ϵ_μ} · w_M^{−ϵ_M}（w_μ = exp(ε̂_μ)）で確かめ、Step 2 の三つの場合
#      （ϵ_M = 0 / ϵ_M = 1 かつ e(0) ≤ 0 / ϵ_M = 1 かつ e(0) > 0。最後は ϵ_{μ0} = 0 の μ0 < M があり w_{μ0} > w_M）
#      と、Step 3 の Λ̂_ϵ ≤ Λ̂_{ϵ°} を確かめる。全体として max{Λ̂_ϵ | η̂_ϵ = −1} = Λ̂_{ϵ°}。
#  否定コントロール: e(0) > 0 では F^(−) に入らない ϵ = (1, …, 1) の Λ̂ が Λ̂_{ϵ°} より大きい（F^(−) への制限が効いている）。
load("../../_shared/minus_sector_selection_rule.sage")

rep = Report("max_odd_sector_eigenvalue_of_V_minus")
for S in all_sel():
    M = S.M
    ec = tuple([1] * (M - 1) + [0]); e1 = tuple([1] * M)
    rep.check(S.eta[ec] == -1 and sum(ec) == M - 1 and (-1)**(M - sum(ec)) == -1, f"{S.tag()}: (1) η̂_(ϵ°) = −1")
    expg = lambda e: prod(S.sw[m + 1]**(2 * e[m] - 1) for m in range(M))
    odd = [e for e in S.words if S.eta[e] == -1]
    ok1 = True; ok2 = True; ok3 = True; cases = set()
    for e in odd:
        expS = prod(S.w[m]**(1 - e[m - 1]) for m in range(1, M))
        D = expg(ec) / expg(e)
        ok1 = ok1 and D == expS * S.w[M]**(-e[M - 1])
        # Step 2 の各行を exp を取った形で（exp(S°) = expS、exp(e(0)) = r0、exp(a_μ) = w_μ^{1−ϵ_μ}、exp(|e(0)|) = max(r0, 1/r0)）
        r0 = AA(S.r0)
        if e[M - 1] == 0:
            cases.add("ϵ_M = 0")
            rows = [D, expS * r0**(-e[M - 1]), expS * r0**(-0), expS * r0**0, expS]
            ok2 = ok2 and chain_ok(rows) and expS >= 1
        elif S.r0 <= 1:
            cases.add("ϵ_M = 1, e(0) ≤ 0")
            rows = [D, expS * r0**(-e[M - 1]), expS * r0**(-1), expS / r0]
            ok2 = ok2 and chain_ok(rows) and rows[-1] >= 1 / r0 and chain_ok([1 / r0, 1 * (1 / r0), 1 / r0]) and 1 / r0 >= 1
        else:
            cases.add("ϵ_M = 1, e(0) > 0")
            mus = [m for m in range(1, M) if e[m - 1] == 0]
            rows = [D, expS * r0**(-e[M - 1]), expS * r0**(-1), expS / r0]
            ok2 = ok2 and chain_ok(rows) and e != e1 and len(mus) > 0
            for m0 in mus:
                rows2 = [S.w[m0]**(1 - e[m0 - 1]) / r0, S.w[m0]**(1 - 0) / r0, S.w[m0]**1 / r0, S.w[m0] / r0]
                Rm = max(r0, 1 / r0)
                rows3 = [Rm / r0, r0 / r0, r0 * (1 / r0), AA(1)]
                ok2 = ok2 and expS / r0 >= rows2[0] and chain_ok(rows2) and rows2[-1] > Rm / r0 and chain_ok(rows3)
        ok3 = ok3 and D >= 1 and S.Lam(e) <= S.Lam(ec)
    rep.check(ok1, f"{S.tag()}: (2) Step 1 exp(ĝ(ϵ°) − ĝ(ϵ)) = exp(S°)·exp(−e(0)ϵ_M)（η̂ = −1 の全 ϵ）")
    rep.check(ok2, f"{S.tag()}: (2) Step 2 の三つの場合の鎖の各行（exp の形。現れた場合: {', '.join(sorted(cases))}）で D ≥ 0")
    rep.check(ok3 and max(S.Lam(e) for e in odd) == S.Lam(ec), f"{S.tag()}: (2) Step 3 Λ̂_ϵ ≤ Λ̂_(ϵ°)、最大は Λ̂_(ϵ°)")
    if S.r0 > 1:
        rep.check(S.eta[e1] == 1 and S.Lam(e1) > S.Lam(ec), f"{S.tag()}: 否定コントロール: e(0) > 0 では F^(−) の外の Λ̂_(1,…,1) が Λ̂_(ϵ°) より大きい")
# 1_C ≠ −1_C の鎖。2_C = 1_C + 1_C（one_plus_one_is_two_in_cc）、(−1_C) + 1_C = 0_C（negation_plus_self_is_zero_in_cc）、
# 2_C ≠ 0_C（ι の単射性と 2 ≠ 0）。仮定 1_C = −1_C を第 1 項へ当てる行は仮定のもとでだけ成り立ち、実際には外れる（否定コントロール）。
one_c = QQbar(1); two_c = QQbar(2)
ok_one = two_c == one_c + one_c and (-one_c) + one_c == 0 and two_c != 0 and QQ(2) != QQ(0)
ok_one = ok_one and one_c + one_c != (-one_c) + one_c and one_c != -one_c
rep.check(ok_one, "(2) Step 2 の ϵ_M = 1 かつ e(0) > 0 の場合 の 1_C ≠ −1_C の鎖 2_C = 1_C + 1_C、(−1_C) + 1_C = 0_C、2_C ≠ 0_C（否定コントロール: 仮定 1_C = −1_C の行は外れる）")
rep.finish()

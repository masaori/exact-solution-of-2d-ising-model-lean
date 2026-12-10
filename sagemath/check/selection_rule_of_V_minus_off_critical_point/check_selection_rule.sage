# 対象ラベル: selection_rule_of_V_minus_off_critical_point。
# e(0) > 0（Y = (11/10)^4）と e(0) < 0（Y = 16）、M_col = 2, 3, 4 で、証明の準備と Step 1〜6 を厳密に確かめる。
# V^{(−)} は数体 F の上で厳密に作り（ExactV）、ε・Q̂_ϵ は数体 K の上で、実数は AA で持つ。
#  準備: A > 0、B > 0、S > 0（A^M − B^M = (A − B)S）、q = 4cosh K_2 exp(−K_2^*) S > 0、ϰ̂° > 0。
#  Step 1: s = sinh(e(0)/2) ≠ 0（符号は e(0) の符号）。
#  Step 2: A^M − B^M = (A − B)S = (4cosh K_2 exp(−K_2^*) s)S = qs。
#  Step 3: (qs)_C = (A^M − B^M)_C = tr(εV^{(−)}) = η̂_(1,…,1) ϰ̂ = (ĥϰ̂°·2s) = (2ĥϰ̂°)s、よって q = 2ĥϰ̂°。
#  Step 4: ĥ = 1（ĥ = −1 なら q = −2ϰ̂° < 0）。Step 5: η̂_ϵ = (−1)^{M−|ϵ|}。
#  Step 6: im Q̂_ϵ ⊆ F^{(−)} ⟺ (−1)^{M−|ϵ|} = −1、⊆ F^{(+)} ⟺ = +1（Q̂_ϵ の全ての列で εy = ∓y を判定）。
#  否定コントロール: e(0) = 0（Y = 5/3）では s = 0 で qs = 0 = (2ĥϰ̂°)s が ĥ = ±1 のどちらでも成り立ち、Step 3 から ĥ は決まらない。
load("../../_shared/minus_sector_selection_rule.sage")

rep = Report("selection_rule_of_V_minus_off_critical_point")
for S in all_sel():
    M = S.M; ones = tuple([1] * M)
    hv = hyperbolic_values(S.Yq); A, B, s = hv['A'], hv['B'], hv['s']
    if S.r0 == 1:
        kc = S.kappa_circ(); qq = 4 * hv['coshK2'] / hv['eK2s']
        rep.check(s == 0 and all((qq * s) == (2 * h * kc) * s for h in (1, -1)), f"{S.tag()}: 否定コントロール: s = 0 で ĥ = ±1 のどちらでも Step 3 の等式が成り立つ")
        continue
    Sm = 1
    for m in range(1, M):
        Sm = A * Sm + B**m
    q = 4 * hv['coshK2'] * (1 / hv['eK2s']) * Sm
    rep.check(A > 0 and B > 0 and Sm > 0 and A**M - B**M == (A - B) * Sm and q > 0 and S.kappa_circ() > 0, f"{S.tag()}: 準備 A, B, S, q, ϰ̂° > 0")
    rep.check(s != 0 and sign(s) == sign(S.r0 - 1), f"{S.tag()}: Step 1 s = sinh(e(0)/2) ≠ 0")
    rows2 = [A**M - B**M, (A - B) * Sm, (2 * (1 / hv['eK2']) * hv['coshK1'] - 2 * hv['eK2'] * hv['sinhK1']) * Sm, (4 * hv['coshK2'] * (1 / hv['eK2s']) * s) * Sm, (4 * hv['coshK2'] * (1 / hv['eK2s']) * Sm) * s, q * s]
    rep.check(chain_ok(rows2), f"{S.tag()}: Step 2 の 6 行")
    E = ExactV(M, S.Yq); Eg = epsilon(M)
    epsF = matrix(E.F, S.n, S.n, lambda r_, c_: E.F(QQ(Eg[r_, c_])))
    tr = QQbar(E.embF((epsF * E.V).trace()))
    h = S.eta[ones]; kc = S.kappa_circ()
    Ab = 2 * (1 / hv['eK2']) * hv['coshK1']; Bb = 2 * hv['eK2'] * hv['sinhK1']
    rows3 = [QQbar(q * s), QQbar(A**M - B**M), QQbar(A**M - B**M), QQbar(Ab**M - Bb**M), tr, QQbar(h * S.kappa()), QQbar(h * S.kappa()),
             QQbar(h * (kc * (2 * s))), QQbar(h * (kc * (2 * s))), QQbar((2 * h * kc) * s)]
    rep.check(chain_ok(rows3), f"{S.tag()}: Step 3 の鎖の 9 行（tr(εV^(−)) は F の上で厳密）")
    rows3b = [q, q * 1, q * (s * s**-1), (q * s) * s**-1, ((2 * h * kc) * s) * s**-1, (2 * h * kc) * (s * s**-1), (2 * h * kc) * 1, 2 * h * kc]
    rep.check(q * s == (2 * h * kc) * s and chain_ok(rows3b), f"{S.tag()}: Step 3 の qs = (2ĥϰ̂°)s と、q = 2ĥϰ̂° の鎖の 7 行")
    hm = -1; rows4 = [2 * hm * kc, 2 * (-1) * kc, (-1) * (2 * kc), -(2 * kc)]
    rep.check(h == 1 and chain_ok(rows4) and rows4[-1] < 0 and 0 < 2 and 2 * kc > 0, f"{S.tag()}: Step 4 (1) η̂_(1,…,1) = +1（ĥ = −1 なら q = 2(−1)ϰ̂° = (−1)(2ϰ̂°) = −(2ϰ̂°) < 0、2ϰ̂° > 0）")
    rep.check(all(S.eta[e] == (-1)**(M - sum(e)) for e in S.words), f"{S.tag()}: Step 5 (2) η̂_ϵ = (−1)^(M−|ϵ|)")
    ok6 = True
    for e in S.words:
        cols = [S.Qs[e].column(j).column() for j in range(S.n)]
        in_minus = all(S.eps * y == -y for y in cols)
        in_plus = all(S.eps * y == y for y in cols)
        ok6 = ok6 and in_minus == ((-1)**(M - sum(e)) == -1) and in_plus == ((-1)**(M - sum(e)) == 1)
    rep.check(ok6, f"{S.tag()}: Step 6 (3) im Q̂_ϵ ⊆ F^(−) ⟺ (−1)^(M−|ϵ|) = −1、⊆ F^(+) ⟺ = +1（全 ϵ）")
rep.finish()

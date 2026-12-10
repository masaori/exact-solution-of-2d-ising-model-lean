# 対象ラベル: selection_rule_of_V_minus_at_critical_point。
# 臨界点 e(0) = 0（Y = 5/3 = X）、M_col = 2, 3, 4 で、ϵ_M = 0 の全ての ϵ と ϵ^♯ = ϵ[M→1] について確かめる。
#  (1) の鎖: g(ϵ^♯) = R + ε̂_M(1 − 1/2) = R + 0·(1/2) = R + 0 = R + 0·(0 − 1/2) = g(ϵ)（ε̂_M = e(0) = 0、w_M = 1）と Λ̂_{ϵ^♯} = Λ̂_ϵ
#      （g は exp(g) = Π_μ (√w_μ)^{2ϵ_μ−1} の形で AA で比べる）。
#  (2) η̂_{ϵ^♯} = −η̂_ϵ（数体 K の上の厳密な ε・Q̂_ϵ から）。
#  (3) im Q̂_ϵ ⊆ F^(−) と im Q̂_{ϵ^♯} ⊆ F^(−) のちょうど一方が成り立つ（Q̂ の全ての列で εy = −y を判定）。
#  (4): 全ての ϵ' に、ϵ' か第 M 成分だけ違う ϵ'' で Λ̂_{ϵ''} = Λ̂_{ϵ'} かつ im Q̂_{ϵ''} ⊆ F^(−) のものがある。
#  否定コントロール: e(0) ≠ 0 では Λ̂_{ϵ^♯} ≠ Λ̂_ϵ（零モードの項が消えない）。
load("../../_shared/minus_sector_selection_rule.sage")

rep = Report("selection_rule_of_V_minus_at_critical_point")
for S in all_sel():
    M = S.M
    pairs = [(e, flip_last(e, 1)) for e in S.words if e[-1] == 0]
    if S.r0 != 1:
        rep.check(all(S.Lam(a) != S.Lam(b) for (a, b) in pairs), f"{S.tag()}: 否定コントロール: e(0) ≠ 0 では Λ̂_(ϵ♯) ≠ Λ̂_ϵ")
        continue
    in_minus = lambda e: all(S.eps * S.Qs[e].column(j).column() == -S.Qs[e].column(j).column() for j in range(S.n))
    ok1 = S.w[M] == 1 and S.sw[M] == 1
    for (a, b) in pairs:
        R = prod(S.sw[m + 1]**(2 * a[m] - 1) for m in range(M - 1))          # exp(R)
        # exp を取った形。exp(ε̂_M(t)) = sw_M^{2t}、ε̂_M = 0 は sw_M = 1、0·t の項は exp(0) = 1。
        Rs = prod(S.sw[m + 1]**(2 * b[m] - 1) for m in range(M - 1))
        rows = [prod(S.sw[m + 1]**(2 * b[m] - 1) for m in range(M)),
                Rs * S.sw[M]**(2 * b[-1] - 1),
                R * S.sw[M]**(2 * b[-1] - 1),
                R * S.sw[M]**(2 * b[-1] - 1),
                R * S.sw[M]**(2 * 1 - 1),
                R * AA(1)**(2 * 1 - 1),
                R * AA(1),
                R * AA(1)**(2 * 0 - 1),
                R * S.sw[M]**(2 * 0 - 1),
                R * S.sw[M]**(2 * a[-1] - 1),
                prod(S.sw[m + 1]**(2 * a[m] - 1) for m in range(M - 1)) * S.sw[M]**(2 * a[-1] - 1),
                prod(S.sw[m + 1]**(2 * a[m] - 1) for m in range(M))]
        ok1 = ok1 and Rs == R and b[-1] == 1 and a[-1] == 0
        ok1 = ok1 and chain_ok([S.Lam(b), S.Lam(b), S.Lam(a)])
        ok1 = ok1 and chain_ok(rows) and S.Lam(a) == S.Lam(b)
    rep.check(ok1, f"{S.tag()}: (1) exp(g(ϵ♯)) = exp(g(ϵ)) の鎖の 11 行と Λ̂_(ϵ♯) = Λ̂_ϵ の鎖の 3 行（ϵ_M = 0 の全 ϵ）")
    rep.check(all(S.eta[b] == -S.eta[a] for (a, b) in pairs), f"{S.tag()}: (2) η̂_(ϵ♯) = −η̂_ϵ")
    rep.check(all(chain_ok([S.eta[b], -S.eta[a], -(-1) if S.eta[a] == -1 else -1]) for (a, b) in pairs) and all(S.eta[a] in (1, -1) for (a, b) in pairs), f"{S.tag()}: (3) の二つの鎖 η̂_(ϵ♯) = −η̂_ϵ = −(−1) = 1、η̂_(ϵ♯) = −η̂_ϵ = −1")
    rep.check(all(in_minus(a) != in_minus(b) for (a, b) in pairs), f"{S.tag()}: (3) ちょうど一方が F^(−) に入る")
    ok4 = all(any(in_minus(x) and S.Lam(x) == S.Lam(e) for x in (e, flip_last(e, 1 - e[-1]))) for e in S.words)
    rep.check(ok4, f"{S.tag()}: (4) 全 ϵ' で同じ固有値を持ち F^(−) に入る ϵ'' がある")
# 1_C ≠ −1_C の鎖。2_C = 1_C + 1_C（one_plus_one_is_two_in_cc）、(−1_C) + 1_C = 0_C（negation_plus_self_is_zero_in_cc）、
# 2_C ≠ 0_C（ι の単射性と 2 ≠ 0）。仮定 1_C = −1_C を第 1 項へ当てる行は仮定のもとでだけ成り立ち、実際には外れる（否定コントロール）。
one_c = QQbar(1); two_c = QQbar(2)
ok_one = two_c == one_c + one_c and (-one_c) + one_c == 0 and two_c != 0 and QQ(2) != QQ(0)
ok_one = ok_one and one_c + one_c != (-one_c) + one_c and one_c != -one_c
rep.check(ok_one, "(3) の 1_C ≠ −1_C の鎖 2_C = 1_C + 1_C、(−1_C) + 1_C = 0_C、2_C ≠ 0_C（否定コントロール: 仮定 1_C = −1_C の行は外れる）")
rep.finish()

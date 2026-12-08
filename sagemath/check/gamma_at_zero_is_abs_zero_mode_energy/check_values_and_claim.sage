# 対象ラベル: gamma_at_zero_is_abs_zero_mode_energy
# 具体の結合定数（e(0) = 0、e(0) > 0、e(0) < 0 の三通り）で、証明の全行と主張を確かめる。
#  - e(0) は exp(e(0)) = r := X/Y ∈ QQ_{>0} で持つ（X = exp(2K_2^*)、Y = exp(2K_1)）。e(0) ≥ 0 ⟺ r ≥ 1（exp の単調性）。
#  - t := |e(0)| も exp(t) = T ∈ QQ で持つ: e(0) ≥ 0 なら T = r、e(0) < 0 なら T = exp(-e(0)) = 1/r（def_real_absolute_value）。
#  - 第一の等式の鎖の各行を QQ で、arccosh の当てはめを AA で厳密に確かめる。
#  - ℝ への脱出: e(0)・t・γ(0) の値そのもの（実対数）は RealBallField（200 ビット）で囲んで照合するだけに使う。
load("_prelude.sage")
rep = Report("gamma_at_zero_is_abs_zero_mode_energy: 具体値")
RB = RealBallField(200)
signs_seen = set()
for (Yq, Zq) in ZERO_MODE_COUPLINGS:
    k = couplings(Yq, Zq)
    tag = f"(Y,Z)=({Yq},{Zq})"
    r = k['r']
    sgn = 0 if r == 1 else (1 if r > 1 else -1)
    signs_seen.add(sgn)
    cosh_e = lambda E: (E + 1/E) / 2                  # def_cosh_sinh: cosh u = (exp u + exp(-u))/2
    sinh_e = lambda E: (E - 1/E) / 2
    # 第一の等式の鎖 9 行（cos 0 = 1 は Q(i) の円分体で別に作る）
    F4 = CyclotomicField(4); one_exp = F4(1)          # exp(i·0) = 1
    co0 = (one_exp + 1/one_exp) / 2                   # euler_formula_cos_sin で cos 0
    rows = [
        gamma1_by_definition(co0, k),                                  # 1 定義（θ → 0）
        k['c1']*k['c2s'] - k['s1']*k['s2s']*1,                         # 2 cosine_zero
        k['c1']*k['c2s'] - k['s1']*k['s2s'],                           # 3 単位元
        cosh_e(k['Y'])*cosh_e(k['X']) - sinh_e(k['Y'])*sinh_e(k['X']), # 4 略記の値 cosh 2K_1 = cosh_e(exp 2K_1) など
        cosh_e(k['Y'] / k['X']),                                       # 5 cosh(2K_1 - 2K_2^*)、exp(2K_1 - 2K_2^*) = Y/X
        cosh_e(1 / (k['Y'] / k['X'])),                                 # 6 cosh(-(2K_1 - 2K_2^*))
        cosh_e(k['X'] / k['Y']),                                       # 7 cosh(2K_2^* - 2K_1)
        cosh_e((k['X'] / k['Y'])),                                     # 8 cosh(2(K_2^* - K_1))
        cosh_e(r),                                                     # 9 cosh e(0)
    ]
    rep.check(co0 == 1 and all(rows[j] == rows[j+1] for j in range(8)), f"{tag} 第一の等式の鎖 9 行が隣どうし一致（QQ）。γ_1(0) = {rows[0]}")
    rep.check(k['c1'] == cosh_e(k['Y']) and k['s2s'] == sinh_e(k['X']) and k['c2s'] == cosh_e(k['X']),
              f"{tag} 略記 c_1, c_2^*, s_2^* が def_cosh_sinh の値と一致")
    rep.check(bool(SR(cosh(log(r))).maxima_methods().exponentialize().simplify_full() == cosh_e(r)), f"{tag} 組み込みの cosh(log r)（exp で書き直して簡約）とも一致")
    g = rows[0]
    rep.check(g >= 1, f"{tag} gamma1_lower_bound_all_theta の当てはめ: γ_1(0) = {g} ≥ 1")
    # t = |e(0)|、exp(t) = T
    T = r if sgn >= 0 else 1 / r
    if sgn < 0:
        rep.check(cosh_e(T) == cosh_e(1 / r) == cosh_e(r), f"{tag} e(0) < 0: cosh t = cosh(-e(0)) = cosh e(0)（exp(-e(0)) = 1/r）")
    else:
        rep.check(T == r, f"{tag} e(0) ≥ 0: t = e(0)（exp t = r）")
    rep.check(T >= 1 and cosh_e(T) == g, f"{tag} 含意の前件: t ≥ 0（exp t = {T} ≥ 1）かつ cosh t = γ_1(0)")
    w = arccosh_w(g)
    rep.check(w == AA(T), f"{tag} arccosh_properties (3): arccosh(γ_1(0)) = log w の w = γ_1(0) + √(γ_1(0)^2 - 1) が exp t と一致（AA）")
    gam = RB(w).log()                                 # γ(0) = arccosh(γ_1(0))（def_gamma_theta, θ → 0）
    abs_e = RB(r).log().abs()                         # |e(0)|
    rep.check(gam.overlaps(abs_e) and RB(T).log().overlaps(gam), f"{tag} 主張: γ(0) = |e(0)|（ボールで照合。厳密な根拠は上の AA の一致）")
    if sgn < 0:
        # 対照: t の代わりに e(0) そのものを置くと、cosh e(0) = γ_1(0) は成り立つが e(0) < 0 で、exp e(0) = r ≠ w
        rep.check(cosh_e(r) == g and r < 1 and AA(r) != w, f"{tag} 対照: e(0) < 0 では cosh e(0) = γ_1(0) でも e(0) ≠ γ(0)（絶対値が要る）")
rep.check(signs_seen == {-1, 0, 1}, "結合定数の組は e(0) < 0、= 0、> 0 の三通りを全て含む")
rep.finish()

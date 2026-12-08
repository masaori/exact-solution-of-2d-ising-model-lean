# 対象ラベル: gamma_2_at_zero_mode_nonzero_iff
# 具体の結合定数（e(0) = 0、> 0、< 0）と M_col = 2..12 の零モード θ_M で、
#  - 準備: g := γ_1(θ_M)、r^2 = |γ_2(θ_M)|^2 = γ_2 conj(γ_2) が g^2 = 1 + r^2（det_A_general_theta）を満たし、g = cosh e(0) = (ρ + 1/ρ)/2
#    （ρ := exp e(0) = X/Y。gamma_at_zero_mode）であること。円分体 Q(ζ_{4M}) と QQ で厳密。
#  - (⇐): e(0) = 0（ρ = 1）なら g = 1、r^2 = 0、γ_2(θ_M) = 0。
#  - (⇒): γ_2(θ_M) = 0 なら r = 0、g^2 = 1、g = 1、exp|e(0)| = exp γ(θ_M) = w(g) = w(1) = 1（AA）で e(0) = 0。
#  - 主張: γ_2(θ_M) ≠ 0 ⟺ e(0) ≠ 0 の両辺の真偽が全組で一致すること。
#  - 対照: 零モードでない μ ∈ M̂° では、e(0) = 0 でも γ_2(θ_μ) ≠ 0（同値は零モードに固有）。
load("_prelude.sage")
rep = Report("gamma_2_at_zero_mode_nonzero_iff: 具体値と主張")
n = 0
for (Yq, Zq) in ZERO_MODE_COUPLINGS:
    k = couplings(Yq, Zq)
    tag = f"(Y,Z)=({Yq},{Zq})"
    rho = k['r']
    e_zero = (rho == 1)
    ok_prep = ok_left = ok_right = ok_claim = ok_ctrl = True
    for M in range(2, 13):
        n += 1
        F, I_, Ep, Em, co, si = integer_angle(M, M)
        g2 = gamma2_by_definition(I_, Ep, co, si, k)
        g2m = gamma2_by_definition(I_, Em, co, -si, k)        # γ_2(-θ_M)（cos は偶、sin は奇）
        g = gamma1_by_definition(co, k)
        r2 = g2 * conj_cyc(g2)
        ok_prep = ok_prep and g**2 + g2 * g2m == 1 and g2 * g2m == -r2 and g**2 == 1 + r2 and g == (rho + 1/rho) / 2
        if e_zero:
            ok_left = ok_left and g == 1 and r2 == 0 and g2 == 0
        if g2 == 0:
            gq = QQ(g)
            ok_right = ok_right and r2 == 0 and gq**2 == 1 and gq >= 1 and gq == 1 and arccosh_w(gq) == 1 \
                       and AA(max(rho, 1/rho)) == arccosh_w(gq) and rho == 1
        ok_claim = ok_claim and ((g2 != 0) == (not e_zero))
        for mu in range(1, M):
            F, I_, Ep, Em, co, si = integer_angle(M, mu)
            ok_ctrl = ok_ctrl and gamma2_by_definition(I_, Ep, co, si, k) != 0
    rep.check(ok_prep, f"{tag} 準備: γ_1^2 + γ_2(θ_M)γ_2(-θ_M) = 1、γ_2(θ_M)γ_2(-θ_M) = -|γ_2|^2、g^2 = 1 + r^2、g = cosh e(0)（M_col = 2..12）")
    if e_zero:
        rep.check(ok_left, f"{tag} (⇐) e(0) = 0: g = 1、r^2 = 0、γ_2(θ_M) = 0")
    rep.check(ok_right, f"{tag} (⇒) γ_2(θ_M) = 0 の組では r = 0、g^2 = 1、g = 1、exp|e(0)| = w(1) = 1 で e(0) = 0")
    rep.check(ok_claim, f"{tag} 主張: γ_2(θ_M) ≠ 0 ⟺ e(0) ≠ 0（e(0) {'= 0' if e_zero else ('> 0' if rho > 1 else '< 0')}）")
    rep.check(ok_ctrl, f"{tag} 対照: μ ∈ M̂° では γ_2(θ_μ) ≠ 0（e(0) の値によらない）")
rep.check(n == len(ZERO_MODE_COUPLINGS) * 11, f"組の数 {n}")
rep.finish()

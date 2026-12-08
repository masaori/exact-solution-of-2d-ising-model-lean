# 対象ラベル: relation_of_gamma_2_general_theta
# 具体の結合定数と、一般の実数 θ の見本としての角度 θ = 2πp/N で、準備の鎖の値と主張 (1)(2) を厳密に確かめる。
# 臨界点 K_1 = K_2^* の θ = 0 で γ_2(θ) = 0_C になる組を含め、主張がその場合も成り立つことを見る。
# γ_2 は円分体 Q(ζ_n) の元、|γ_2| は AA の中の非負の平方根。浮動小数点なし。
load("_prelude.sage")

rep = Report("relation_of_gamma_2_general_theta: 具体の値と主張")

n_cases = 0
n_zero = 0
fail_lines = {}
def tick(ok, key):
    if not ok:
        fail_lines[key] = fail_lines.get(key, 0) + 1

for (Yv, Zv) in COUPLINGS:
    k = couplings(Yv, Zv)
    for (N, p) in ANGLES:
        n_cases += 1
        F, I_, Ep, Em, co, si = cyclotomic_angle(N, p, 1)
        _, _, Ep_m, Em_m, co_m, si_m = cyclotomic_angle(N, p, -1)   # φ = -θ
        # 準備の第一
        tick(co_m == co, "cos(-θ) = cos θ（cos_of_negated_real の値）")
        tick(si_m == -si, "sin(-θ) = -sin θ（sin_of_negated_real の値）")
        tick(Ep_m == Em, "exp(i(-θ)) = exp(-iθ)")
        tick(co + I_ * si == Ep, "cos θ + i sin θ = exp(iθ)")
        tick(QQbar(co) == QQbar(cos(theta_sym(N, p))) and QQbar(si) == QQbar(sin(theta_sym(N, p))),
             "euler の式の cos・sin は Sage 組み込みの cos・sin と一致")
        # 準備の第二
        tick(I_.conjugate() == -I_, "ī = -i（円分体の共役）")
        tick(Ep.conjugate() == Em, "conj(exp(iθ)) = exp(-iθ)")
        tick(cc_conj(to_pair(Ep)) == to_pair(Em), "conj(exp(iθ)) = exp(-iθ)（def_complex_conjugate の対で）")
        # 準備の第三: γ_2(-θ) の表示
        g = gamma2_by_definition(I_, Ep, co, si, k)
        gm = gamma2_by_definition(I_, Ep_m, co_m, si_m, k)
        w = k['c1'] * co - I_ * si - k['s1'] * k['c2']
        wp = k['c1'] * co + I_ * si - k['s1'] * k['c2']
        gm_lines = [
            I_ * Ep_m * k['s2s'] * (k['c1'] * co_m - I_ * si_m - k['s1'] * k['c2']),
            I_ * Em * k['s2s'] * (k['c1'] * co_m - I_ * si_m - k['s1'] * k['c2']),
            I_ * Em * k['s2s'] * (k['c1'] * co - I_ * si_m - k['s1'] * k['c2']),
            I_ * Em * k['s2s'] * (k['c1'] * co - I_ * (-si) - k['s1'] * k['c2']),
            I_ * Em * k['s2s'] * (k['c1'] * co - (-(I_ * si)) - k['s1'] * k['c2']),
            I_ * Em * k['s2s'] * wp,
        ]
        tick(gm == gm_lines[0], "γ_2(-θ) の鎖 第 1 行は定義を -θ で")
        for j in range(len(gm_lines) - 1):
            tick(gm_lines[j] == gm_lines[j + 1], f"γ_2(-θ) の鎖 第 {j+1} 行 = 第 {j+2} 行")
        # 準備の第四: conj(γ_2(θ)) の鎖を円分体の共役で
        s2s = F(k['s2s']); cj = lambda a: F(a).conjugate()
        cg_lines = [
            cj(g),
            cj(I_ * Ep * s2s) * cj(w),
            cj(I_ * Ep) * cj(s2s) * cj(w),
            cj(I_) * cj(Ep) * cj(s2s) * cj(w),
            (-I_) * cj(Ep) * cj(s2s) * cj(w),
            (-I_) * Em * cj(s2s) * cj(w),
            (-I_) * Em * s2s * cj(w),
            (-I_) * Em * s2s * (cj(k['c1'] * co - I_ * si) - cj(k['s1'] * k['c2'])),
            (-I_) * Em * s2s * (cj(k['c1'] * co) - cj(I_ * si) - cj(k['s1'] * k['c2'])),
            (-I_) * Em * s2s * (cj(k['c1'] * co) - cj(I_) * cj(si) - cj(k['s1'] * k['c2'])),
            (-I_) * Em * s2s * (k['c1'] * co - cj(I_) * si - k['s1'] * k['c2']),
            (-I_) * Em * s2s * (k['c1'] * co - (-I_) * si - k['s1'] * k['c2']),
            (-I_) * Em * s2s * (k['c1'] * co - (-(I_ * si)) - k['s1'] * k['c2']),
            (-I_) * Em * s2s * wp,
            (-(I_ * Em)) * s2s * wp,
            (-(I_ * Em * s2s)) * wp,
            -(I_ * Em * s2s * wp),
            -gm,
        ]
        for j in range(len(cg_lines) - 1):
            tick(cg_lines[j] == cg_lines[j + 1], f"conj(γ_2(θ)) の鎖 第 {j+1} 行 = 第 {j+2} 行")
        tick(cj(co) == co and cj(si) == si and cj(k['c1'] * co) == k['c1'] * co, "cos θ・sin θ・c_1 cos θ は実数（共役で不変）")
        # (1)
        tick(gm == -(-gm) and -(-gm) == -cj(g), "(1) γ_2(-θ) = -(-γ_2(-θ)) = -conj(γ_2(θ))")
        # (2)
        gp = to_pair(g)
        abs2 = gp[0]**2 + gp[1]**2                      # abs_basic_properties (2)
        absg = cc_abs_aa(gp)                            # |γ_2(θ)|
        tick(absg >= 0 and absg**2 == abs2, "(2) |γ|（def_abs_arg）は非負で |γ|^2 は abs_basic_properties (2) の x^2+y^2")
        m1 = F(-1)
        two_lines = [g * gm, g * (-cj(g)), g * (m1 * cj(g)), (g * m1) * cj(g), (m1 * g) * cj(g),
                     m1 * (g * cj(g)), m1 * (cj(g) * g)]
        for j in range(len(two_lines) - 1):
            tick(two_lines[j] == two_lines[j + 1], f"(2) の鎖 第 {j+1} 行 = 第 {j+2} 行")
        tick(to_pair(cj(g) * g) == (abs2, AA(0)), "(2) complex_conjugate_times_self: conj(γ)γ = (|γ|^2)_C")
        tick(cc_mul(iota(-1, AA), iota(abs2, AA)) == iota((-1) * abs2, AA), "(2) real_inclusion_preserves_product: (-1_C)(|γ|^2)_C = ((-1)|γ|^2)_C")
        tick((-1) * absg**2 == -(absg**2), "(2) の鎖 最後の行: ((-1)|γ|^2)_C = (-|γ|^2)_C（ℝ で (-1)a = -a の a → |γ|^2）")
        tick(to_pair(g * gm) == (-abs2, AA(0)), "主張 (2): γ_2(θ)γ_2(-θ) = (-|γ_2(θ)|^2)_C")
        if g == 0:
            n_zero += 1
            tick(k['critical'] and N == 1 and p == 0, "γ_2(θ) = 0_C となるのは臨界点の θ = 0 だけ")
            tick(gm == 0 and g * gm == 0, "γ_2(θ) = 0_C の場合: (1)(2) の両辺は 0_C")
        else:
            tick(gm != cj(g), "(1) 対照: γ_2(θ) ≠ 0_C の点で γ_2(-θ) ≠ +conj(γ_2(θ))")
            tick(to_pair(g * gm) != (abs2, AA(0)), "(2) 対照: γ_2(θ) ≠ 0_C の点で右辺の符号を + にすると成り立たない")

rep.check(n_cases == len(COUPLINGS) * len(ANGLES), f"具体の組の数: 結合定数 {len(COUPLINGS)} 組 × 角度 {len(ANGLES)} 個 = {n_cases} 組")
rep.check(n_zero == 2, f"γ_2(θ) = 0_C の組（臨界点 (2,3)・(3,2) の θ = 0）を {n_zero} 組含む")
rep.check(not fail_lines, "全ての組で全ての行が一致")
for key, cnt in sorted(fail_lines.items()):
    print(f"  不一致: {key}: {cnt} 組")
rep.finish()

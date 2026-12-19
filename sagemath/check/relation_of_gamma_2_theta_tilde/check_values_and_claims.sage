# 対象ラベル: relation_of_gamma_2_theta_tilde
# 現本文の負角共役・積・絶対値の正値性と負角の非零性を、具体の結合定数と全ての μ で検算する。
# γ_2 は円分体 Q(ζ_{4M}) の元として厳密に計算する。
load("_prelude.sage")

rep = Report("relation_of_gamma_2_theta_tilde: 具体の値と主張")


n_cases = 0
fail_lines = {}
def tick(ok, key):
    if not ok:
        fail_lines[key] = fail_lines.get(key, 0) + 1

for (Yv, Zv) in COUPLINGS:
    k = couplings(Yv, Zv)
    for M in M_RANGE:
        for mu in range(1, M + 1):
            n_cases += 1
            F, I_, Ep, Em, co, si = cyclotomic_angle(M, mu, 1)
            _, _, Ep_m, Em_m, co_m, si_m = cyclotomic_angle(M, mu, -1)   # φ = -θ
            # 準備の第一
            tick(co_m == co, "cos(-θ) = cos θ")
            tick(si_m == -si, "sin(-θ) = -sin θ")
            tick(Ep_m == Em, "exp(i(-θ)) = exp(-iθ)")
            tick(co + I_ * si == Ep, "cos θ + i sin θ = exp(iθ)")
            tick(QQbar(co) == QQbar(cos(pi * (2 * mu - 1) / M)) and QQbar(si) == QQbar(sin(pi * (2 * mu - 1) / M)),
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
            tick(gm == gm_lines[0], "γ_2(-θ) の鎖 第 1 行は定義")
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
            tick(gm == -(-gm) == -cj(g), "(1) γ_2(-θ) = -(-γ_2(-θ)) = -conj(γ_2(θ))")
            tick(gm != cj(g), "(1) 対照: γ_2(-θ) ≠ +conj(γ_2(θ))")
            # (2)
            gp = to_pair(g)
            abs2 = gp[0]**2 + gp[1]**2                      # abs_basic_properties (2)
            absg = cc_abs_aa(gp)                            # |γ_2(θ)|
            m1 = F(-1)
            two_lines = [g * gm, g * (-cj(g)), g * (m1 * cj(g)), (g * m1) * cj(g), (m1 * g) * cj(g),
                         m1 * (g * cj(g)), m1 * (cj(g) * g)]
            for j in range(len(two_lines) - 1):
                tick(two_lines[j] == two_lines[j + 1], "(2) の鎖 左辺 = 第 1 行" if j == 0 else f"(2) の鎖 第 {j} 行 = 第 {j+1} 行")
            tick(to_pair(cj(g) * g) == (abs2, AA(0)), "(2) complex_conjugate_times_self: conj(γ)γ = (|γ|^2)_C")
            tick(to_pair(g * gm) == (-abs2, AA(0)), "(2) γ_2(θ)γ_2(-θ) = (-|γ_2(θ)|^2)_C")
            tick((-1) * absg**2 == -(absg**2), "(2) の鎖 最後の行: ((-1)|γ|^2)_C = (-|γ|^2)_C（ℝ で (-1)a = -a の a → |γ|^2）")
            tick((-1) * absg**2 != absg**2, "(2) の鎖 最後の行 否定の対照: (-1)a を a に取り違えると等号が崩れる（|γ| > 0）")
            tick(g != 0 and absg != 0 and absg > 0, "(3) |γ| ≠ 0、|γ| > 0")
            tick(absg**2 == abs2, "(2) |γ|^2（def_power_of_real_number の冪）は abs_basic_properties (2) の x^2+y^2")
            tick(gm != 0, "(2) γ_2(-θ) ≠ 0_C")
            tick(cc_conj(cc_conj(gp)) == gp, "(2) 背理の鎖の二重の共役")
rep.check(n_cases > 0, f"具体の組の数: 結合定数 {len(COUPLINGS)} 組 × M_col = {M_RANGE[0]}..{M_RANGE[-1]} の全 μ = {n_cases} 組")
rep.check(not fail_lines, "全ての組で全ての行が一致")
for key, cnt in sorted(fail_lines.items()):
    print(f"  不一致: {key}: {cnt} 組")
rep.finish()

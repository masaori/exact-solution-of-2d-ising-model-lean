# 対象ラベル: relation_of_gamma_2_nonzero_general_theta
# 具体の結合定数と、一般の実数 θ の見本としての角度 θ = 2πp/N のうち γ_2(θ) ≠ 0_C を満たすもので、
# 主張の不等式・γ_2(-θ) ≠ 0_C・(3)〜(5) とその鎖の各行を厳密に確かめる。
# 仮定 γ_2(θ) ≠ 0_C を満たさない組（臨界点の θ = 0）は対照として、そこで主張が崩れることを見る。
# γ_2 は円分体 Q(ζ_n) の元、偏角・平方根は AA × AA の対と角度 a + bπ（_shared/polar_trigonometry_exact.sage）で計算する。
load("_prelude.sage")

rep = Report("relation_of_gamma_2_nonzero_general_theta: 具体の値と主張")

# ---- (5) の主の鎖が引く sin(π/2) = 1・cos(π/2) = 0（主張 sine_of_half_pi_is_one・cosine_of_half_pi_is_zero の参照。鎖の検算は同名のラベルのディレクトリ）、(3)(4)(5) が引く角度 0・π の整数（arctan 0 = 0 は主張 arctan_zero の検算 sagemath/check/arctan_zero/） ----
rep.check(cos_sin(pi_ / 2) == (AA(0), AA(1)), "cos(π/2) = 0、sin(π/2) = 1（cosine_of_half_pi_is_zero・sine_of_half_pi_is_one の値。1 の 4 乗根の実部・虚部）")
rep.check(cos_sin(Ang(0)) == (AA(1), AA(0)), "cos 0 = 1、sin 0 = 0")
rep.check(bool(pi > 0) and RealBallField(256)(0) < RealBallField(256).pi(), "0 < π（angle_section_integer_of_pi_is_zero が引く pi_is_positive の値。鎖の検算は sagemath/check/pi_is_positive/）")
rep.check(Ang(0) + pi_ == pi_, "(3) φ_polar((-r)_C) の鎖 第 12 行: [(r, 0+π)] = [(r, π)]（ℝ で 0 + a = a の a → π。第 11 行 arctan 0 = 0 は sagemath/check/arctan_zero/）")
rep.check(Ang(1) + pi_ != pi_, "(3) φ_polar((-r)_C) の鎖 第 12 行 否定の対照: 0 を 1 に取り違えると 1 + π ≠ π")
rep.check(n_of_section(Ang(0)) == 0 and n_of_section(pi_) == 0, "(3)(4)(5) が引く角度 0 と π の angle_section_existence_uniqueness の整数は 0（主張 angle_section_integer_of_zero_is_zero・angle_section_integer_of_pi_is_zero の参照。鎖の検算はそれぞれのラベルのディレクトリ）")
rep.check(QQ(1) + QQ(1) == QQ(2), "(4) の主の鎖 0/2 = 0 の行: 2 = 1 + 1（def_real_two）")
rep.check(QQ(2) != 0, "(4) の主の鎖 0/2 = 0 の行: 2 ≠ 0（real_two_is_nonzero。real_zero_divided_is_zero の前提 x ≠ 0 の x → 2）")


n_cases = 0
n_skip = 0
fail_lines = {}
def tick(ok, key):
    if not ok:
        fail_lines[key] = fail_lines.get(key, 0) + 1

for (Yv, Zv) in COUPLINGS:
    k = couplings(Yv, Zv)
    for (N, p) in ANGLES:
        F, I_, Ep, Em, co, si = cyclotomic_angle(N, p, 1)
        _, _, Ep_m, Em_m, co_m, si_m = cyclotomic_angle(N, p, -1)   # φ = -θ
        g = gamma2_by_definition(I_, Ep, co, si, k)
        gm = gamma2_by_definition(I_, Ep_m, co_m, si_m, k)
        cj = lambda a: F(a).conjugate()
        gp = to_pair(g)
        abs2 = gp[0]**2 + gp[1]**2                      # abs_basic_properties (2)
        absg = cc_abs_aa(gp)                            # |γ_2(θ)|
        if g == 0:
            # 対照: 仮定 γ_2(θ) ≠ 0_C を外すと、主張の不等式・γ_2(-θ) ≠ 0_C・(3) が崩れる
            n_skip += 1
            tick(k['critical'] and N == 1 and p == 0, "対照: γ_2(θ) = 0_C となるのは臨界点の θ = 0 だけ")
            tick(not (-(absg**2) < 0), "対照: γ_2(θ) = 0_C では -|γ_2(θ)|^2 < 0 が成り立たない")
            tick(gm == 0, "対照: γ_2(θ) = 0_C では γ_2(-θ) = 0_C（γ_2(-θ) ≠ 0_C が成り立たない）")
            continue
        n_cases += 1
        # 準備: (1) から conj(γ_2(θ)) = -γ_2(-θ)
        tick(gm == -cj(g) and cj(g) == -gm, "準備: (1) γ_2(-θ) = -conj(γ_2(θ)) から conj(γ_2(θ)) = -γ_2(-θ)")
        tick(to_pair(g * gm) == (-abs2, AA(0)), "relation_of_gamma_2_general_theta (2): γ_2(θ)γ_2(-θ) = (-|γ_2(θ)|^2)_C")
        # 主張の不等式の段落と 0 < |γ|^2 の鎖 3 行・-|γ|^2 < 0 の鎖 2 行
        tick(g != 0 and absg != 0 and absg > 0, "|γ| ≠ 0（abs_basic_properties (3)）、|γ| > 0")
        tick(absg**2 == abs2, "|γ|^2（def_power_of_real_number の冪）は abs_basic_properties (2) の x^2+y^2")
        tick(AA(0) == AA(0) * absg, "0 < |γ|^2 の鎖 第 1 行: 0 = 0·|γ|（real_zero_times_is_zero の x → |γ| を右辺から左辺へ）")
        tick(AA(0) * absg != absg, "0 < |γ|^2 の鎖 第 1 行 否定の対照: 0·x を x に取り違えると 0 にならない（|γ| > 0）")
        tick(AA(0) * absg < absg * absg, "0 < |γ|^2 の鎖 第 2 行: 0·|γ| < |γ||γ|")
        tick(absg * absg == absg**2, "0 < |γ|^2 の鎖 第 3 行: |γ||γ| = |γ|^2（square_of_real_number_is_product を右辺から左辺へ）")
        tick(-(absg**2) < -AA(0), "-|γ|^2 < 0 の鎖 第 1 行: -|γ|^2 < -0")
        tick(-AA(0) == AA(0), "-|γ|^2 < 0 の鎖 第 2 行: -0 = 0（real_negation_of_zero_is_zero）")
        tick(-(absg**2) < 0, "主張: -|γ_2(θ)|^2 < 0")
        # γ_2(-θ) ≠ 0 の背理の鎖（具体値で）
        tick(cc_conj(cc_conj(gp)) == gp, "背理の鎖の二重の共役")
        tick(cj(cj(g)) == cj(-gm), "背理の鎖 第 5 行 = 第 6 行: conj(conj(γ)) = conj(-γ_2(-θ))")
        tick(gm != 0, "主張: γ_2(-θ) ≠ 0_C")
        # (3)
        r = abs2
        # (3) φ_polar((-r)_C) の鎖 第 2〜9 行（根号の中身と arctan の引数の対）
        three_polar = [
            ((-r)**2 + 0**2, AA(0) / (-r)),
            ((-r) * (-r) + 0**2, AA(0) / (-r)),   # square_of_real_number_is_product (r → -r)
            (r * r + 0**2, AA(0) / (-r)),         # (-a)(-b) = ab (a, b → r)
            (r**2 + 0**2, AA(0) / (-r)),          # square_of_real_number_is_product (r → r) を右辺から左辺へ
            (r**2 + 0 * 0, AA(0) / (-r)),         # square_of_real_number_is_product (r → 0)
            (r**2 + 0, AA(0) / (-r)),             # real_zero_times_is_zero (x → 0)
            (r**2, AA(0) / (-r)),                 # a + 0 = a (a → r^2)
            (r**2, AA(0)),                        # real_zero_divided_is_zero (x → -r, -r ≠ 0)
        ]
        for j in range(len(three_polar) - 1):
            tick(three_polar[j] == three_polar[j + 1], f"(3) φ_polar((-r)_C) の鎖 第 {j+2} 行 = 第 {j+3} 行")
        tick(-r < 0 and -r != 0, "(3) φ_polar((-r)_C) の鎖 第 9 行の前提: -r < 0 より -r ≠ 0")
        tick((-r) * (-r) != -(r * r), "(3) φ_polar((-r)_C) の鎖 第 4 行 否定の対照: (-a)(-b) を -(ab) に取り違えると等号が崩れる")
        tick(sqrt_aa(r**2) == r, "(3) φ_polar((-r)_C) の鎖 第 10 行: √(r^2) = r（r ≥ 0、r^2 = r^2）")
        tick(phi_polar_equals((-r, AA(0)), (r, pi_)), "(3) φ_polar((-r)_C) = [(r, π)]")
        t2 = pi_ if r != 0 else Ang(0)                 # first_and_second_projections
        tick(section(t2) == pi_ and section_by_floor(t2) == pi_, "(3) arg = s_{[0,2π)}([π]) = π - 2·0·π = π")
        three_main = [pi_ - (2 * 0) * pi_, pi_ - 0 * pi_, pi_ - Ang(0), pi_]
        for j in range(len(three_main) - 1):
            tick(three_main[j] == three_main[j + 1], f"(3) 主張の鎖 第 {j+5} 行 = 第 {j+6} 行（real_times_zero_is_zero、real_zero_times_is_zero、real_minus_zero_is_self）")
        tick(pi_ - (2 * 1) * pi_ != pi_, "(3) 主張の鎖 否定の対照: 整数 n を 1 に取り違えると π - 2·1·π ≠ π")
        # (4)
        tick(-(g * gm) == F(-1) * (g * gm), "(4) 準備 第 1 行: -z = (-1_C) z")
        tick(to_pair(F(-1) * (g * gm)) == cc_mul(iota(-1, AA), (-r, AA(0))) == (r, AA(0)), "(4) -γ_2(θ)γ_2(-θ) = (-1_C)(-r)_C = r_C（relation_of_gamma_2_general_theta (2)）")
        tick((-1) * (-r) == 1 * r and 1 * r == r, "(4) -γγ' の鎖 第 4・5 行: ((-1)(-r))_C = (1·r)_C = r_C（(-a)(-b) = ab、1·x = x）")
        tick((-1) * (-r) != -r, "(4) -γγ' の鎖 否定の対照: (-1)(-r) を -r に取り違えると等号が崩れる")
        four_polar = [
            (r**2 + 0**2, AA(0) / r),
            (r**2 + 0 * 0, AA(0) / r),            # square_of_real_number_is_product (r → 0)
            (r**2 + 0, AA(0) / r),                # real_zero_times_is_zero (x → 0)
            (r**2, AA(0) / r),                    # a + 0 = a (a → r^2)
            (r**2, AA(0)),                        # real_zero_divided_is_zero (x → r, r ≠ 0)
        ]
        for j in range(len(four_polar) - 1):
            tick(four_polar[j] == four_polar[j + 1], f"(4) φ_polar(r_C) の鎖 第 {j+2} 行 = 第 {j+3} 行")
        tick(AA(1) / r != AA(0), "(4) φ_polar(r_C) の鎖 第 6 行 否定の対照: 0/r を 1/r に取り違えると 0 にならない")
        tick(r > 0 and sqrt_aa(r**2) == r, "(4) φ_polar(r_C) の鎖 第 7 行: r ≥ 0、r^2 = r^2 なので √(r^2) = r")
        tick(sqrt_aa(r**2 + 0**2) == r and phi_polar_equals((r, AA(0)), (r, Ang(0))), "(4) φ_polar(r_C) = [(r, 0)]")
        four_lines = [
            phi_cartesian((sqrt_aa(r), Ang(0) / 2 - 0 * pi_)),
            phi_cartesian((absg, Ang(0) / 2 - 0 * pi_)),
            phi_cartesian((absg, Ang(0) - 0 * pi_)),     # real_zero_divided_is_zero (x → 2。2 は def_real_two の 1 + 1、2 ≠ 0 は real_two_is_nonzero)
            phi_cartesian((absg, Ang(0) - Ang(0))),      # real_zero_times_is_zero (x → π)
            phi_cartesian((absg, Ang(0))),               # real_minus_zero_is_self (a → 0)
            (absg * cos_sin(Ang(0))[0], absg * cos_sin(Ang(0))[1]),
            (absg * 1, absg * cos_sin(Ang(0))[1]),
            (absg * 1, absg * 0),
            (absg, absg * 0),                            # x·1 = x (x → |γ|)
            (absg, AA(0)),                               # real_times_zero_is_zero (x → |γ|)
            iota(absg, AA),
        ]
        tick(sqrt_aa(r) == absg, "(4)(5) √r = |γ|（|γ| ≥ 0、|γ|^2 = r）")
        for j in range(len(four_lines) - 1):
            tick(four_lines[j] == four_lines[j + 1], f"(4) の鎖 第 {j+2} 行 = 第 {j+3} 行")
        tick(Ang(0) / 2 - 0 * pi_ == Ang(0) - 0 * pi_ and Ang(0) - 0 * pi_ == Ang(0) - Ang(0) and Ang(0) - Ang(0) == Ang(0), "(4) の鎖 角度の 3 行（0/2 - 0·π = 0 - 0·π = 0 - 0 = 0）")
        tick(Ang(0) - 1 * pi_ != Ang(0), "(4) の鎖 角度 否定の対照: 0·π を 1·π に取り違えると 0 - π ≠ 0")
        tick(sqrt_cc_by_definition((r, AA(0)), (r, Ang(0))) == four_lines[0], "(4) 第 2 行: sqrt_expansion_via_polar の値が def_sqrt_cc の値と一致")
        tick(to_pair(QQbar(r).sqrt()) == (absg, AA(0)), "(4) 対照: Sage の QQbar の平方根とも一致")
        # (5)
        five_lines = [
            phi_cartesian((sqrt_aa(r), pi_ / 2 - 0 * pi_)),
            phi_cartesian((absg, pi_ / 2 - 0 * pi_)),
            phi_cartesian((absg, pi_ / 2 - Ang(0))),     # real_zero_times_is_zero (x → π)
            phi_cartesian((absg, pi_ / 2)),              # real_minus_zero_is_self (a → π/2)
            (absg * cos_sin(pi_ / 2)[0], absg * cos_sin(pi_ / 2)[1]),
            (absg * 0, absg * cos_sin(pi_ / 2)[1]),
            (absg * 0, absg * 1),
            (AA(0) * absg, 1 * absg),                    # 積の可換律を 2 成分へ
            (AA(0) * absg - 0, 1 * absg),                # real_minus_zero_is_self（a → 0·|γ| を右辺から左辺へ）
            (AA(0) * absg - 1 * AA(0), 1 * absg),        # real_times_zero_is_zero (x → 1)
            (AA(0) * absg - 1 * AA(0), 0 + 1 * absg),    # 0 + a = a
            (AA(0) * absg - 1 * AA(0), AA(0) * 0 + 1 * absg),      # real_zero_times_is_zero (x → 0)
            cc_mul((AA(0), AA(1)), (absg, AA(0))),
            cc_mul(to_pair(I_), (absg, AA(0))),
            cc_mul(to_pair(I_), iota(absg, AA)),
        ]
        for j in range(len(five_lines) - 1):
            tick(five_lines[j] == five_lines[j + 1], f"(5) の鎖 第 {j+2} 行 = 第 {j+3} 行")
        tick(pi_ / 2 - 0 * pi_ == pi_ / 2 - Ang(0) and pi_ / 2 - Ang(0) == pi_ / 2, "(5) の鎖 角度の 2 行（π/2 - 0·π = π/2 - 0 = π/2）")
        tick(pi_ / 2 - 1 * pi_ != pi_ / 2, "(5) の鎖 角度 否定の対照: 0·π を 1·π に取り違えると π/2 - π ≠ π/2")
        tick((AA(1) * absg - 0 * AA(0), AA(0) * 0 + 0 * absg) != (AA(0), absg), "(5) の鎖 (0,1)(|γ|,0) の成分 否定の対照: (1,0)(|γ|,0) の成分は (0,|γ|) にならない")
        tick(sqrt_cc_by_definition((-r, AA(0)), (r, pi_)) == five_lines[0], "(5) 第 2 行: sqrt_expansion_via_polar の値が def_sqrt_cc の値と一致")
        tick(to_pair(QQbar(-r).sqrt()) == (AA(0), absg), "(5) 対照: Sage の QQbar の平方根（主値）とも一致")
        tick(to_pair(QQbar(-r).sqrt()) == cc_mul(to_pair(I_), iota(absg, AA)), "主張 (5): √(γ_2(θ)γ_2(-θ)) = i|γ_2(θ)|")
        tick(sqrt_cc_by_definition((r, AA(0)), (r, Ang(0))) == iota(absg, AA) and absg > 0, "主張 (4): √(-γ_2(θ)γ_2(-θ)) = |γ_2(θ)| > 0")

rep.check(n_cases + n_skip == len(COUPLINGS) * len(ANGLES), f"具体の組の数: 結合定数 {len(COUPLINGS)} 組 × 角度 {len(ANGLES)} 個 のうち γ_2(θ) ≠ 0_C の {n_cases} 組")
rep.check(n_skip == 2, f"仮定を満たさない組（臨界点の θ = 0）{n_skip} 組を対照に使った")
rep.check(not fail_lines, "全ての組で全ての行が一致")
for key, cnt in sorted(fail_lines.items()):
    print(f"  不一致: {key}: {cnt} 組")
rep.finish()

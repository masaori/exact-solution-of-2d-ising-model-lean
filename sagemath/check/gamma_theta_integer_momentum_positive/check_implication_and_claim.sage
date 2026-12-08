# 対象ラベル: gamma_theta_integer_momentum_positive
# 証明は二行の含意 γ_2(θ_μ) ≠ 0（gamma_2_theta_integer_momentum_nonzero）⇒ γ(θ_μ) > 0（gamma_positive_general_theta, θ → θ_μ）。
# 具体の結合定数と M_col の全 μ ∈ M̂° で、
#  - 第 1 行: γ_2(θ_μ) ≠ 0 を円分体で厳密に。
#  - 第 2 行の当てはめの前提と中身: γ_1(θ_μ)^2 = 1 + |γ_2(θ_μ)|^2（det_A_general_theta。QQ(ζ) の実部分で厳密）から g := γ_1(θ_μ) > 1、
#    def_arccosh の w := g + √(g^2 - 1) ∈ AA が w > 1、cosh(log w) = (w + 1/w)/2 = g（AA で厳密）。
#  - 主張 γ(θ_μ) = log w > 0: 実対数なので RealBallField（200 ビット）で囲み、下端が正であること（ℝ への脱出）。
#  - 対照: 零モード μ = M_col で臨界点 (2,3) では γ_2(θ_M) = 0、g = 1、w = 1、γ = log 1 = 0 で狭義の不等号が成り立たない。
load("_prelude.sage")

rep = Report("gamma_theta_integer_momentum_positive: 含意と主張")
RB = RealBallField(200)
n_cases = 0
fail = {}
def tick(ok, key):
    fail[key] = fail.get(key, 0) + (0 if ok else 1)

M_RANGE = range(2, 9)
for (Yq, Zq) in COUPLINGS:
    k = couplings(Yq, Zq)
    for M in M_RANGE:
        for mu in range(1, M):
            n_cases += 1
            F, I_, Ep, Em, co, si = integer_angle(M, mu)
            g2 = gamma2_by_definition(I_, Ep, co, si, k)
            g1 = gamma1_by_definition(co, k)
            tick(g2 != 0, "第 1 行: γ_2(θ_μ) ≠ 0（gamma_2_theta_integer_momentum_nonzero の当てはめ。円分体）")
            tick(g1 == conj_cyc(g1), "γ_1(θ_μ) は実数（円分体の複素共役で不変）")
            abs2 = g2 * conj_cyc(g2)                     # |γ_2(θ_μ)|^2
            tick(g1**2 == 1 + abs2, "γ_1(θ_μ)^2 = 1 + |γ_2(θ_μ)|^2（det_A_general_theta の当てはめ。円分体）")
            g = AA(to_QQbar(g1, M))
            tick(AA(to_QQbar(abs2, M)) > 0 and g > 1, "|γ_2|^2 > 0 なので g = γ_1(θ_μ) > 1（AA）")
            w = arccosh_w(g)
            tick(w > 1 and (w + 1 / w) / 2 == g, "w = g + √(g^2 - 1) > 1、cosh(log w) = (w + 1/w)/2 = g（AA）")
            gam = RB(w).log()
            tick(gam.lower() > 0 and not gam.contains_zero(), "主張: γ(θ_μ) = log w > 0（ボールの下端が正）")

for key, nf in fail.items():
    rep.check(nf == 0, f"{key}（{n_cases} 組のうち不一致 {nf}）")
rep.check(n_cases == len(COUPLINGS) * sum(M - 1 for M in M_RANGE), f"組の数 {n_cases}（結合定数 {len(COUPLINGS)} 組 × M_col = 2..8 の μ ∈ M̂°）")

# 対照: 零モード μ = M_col（M̂° の外）で臨界点 (2,3)
k = couplings(2, 3)
for M in [2, 5]:
    F, I_, Ep, Em, co, si = integer_angle(M, M)
    g2 = gamma2_by_definition(I_, Ep, co, si, k)
    g = AA(to_QQbar(gamma1_by_definition(co, k), M))
    w = arccosh_w(g)
    rep.check(g2 == 0 and g == 1 and w == 1 and RB(w).log().is_zero(),
              f"対照: M_col = {M} の零モード、臨界点 (2,3) では γ_2(θ_M) = 0、g = 1、w = 1、γ = log 1 = 0（狭義の不等号は成り立たない）")
rep.finish()

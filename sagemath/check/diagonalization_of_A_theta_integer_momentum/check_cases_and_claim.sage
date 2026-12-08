# 対象ラベル: diagonalization_of_A_theta_integer_momentum
#  (a) 一般の点: γ_2(θ_μ) = 0 の場合の鎖 7 行を、exp γ(θ_μ)・exp(-γ(θ_μ))・exp 0・exp(-0) を不定元 eg・emg・e0・em0 に置いた QQ[eg, emg, e0, em0] 上の 2×2 行列で写し、
#      各行の根拠の関係だけが生成するイデアルを法として隣の行と成分ごとに一致し、関係なしでは異なること。
#  (b) 具体値: 結合定数（e(0) = 0、> 0、< 0）と M_col = 2..6、μ ∈ M̂ = {1,…,M_col} の全組で、
#      - 最後の文: γ_2(θ_μ) = 0 ⟺ (μ = M_col かつ e(0) = 0)（円分体 Q(ζ_{4M}) で厳密）。
#      - γ_2(θ_μ) ≠ 0 の場合: diagonalization_P_D_general_theta の P_A(θ_μ) を定義どおり QQbar で作り（|γ_2| = √(γ_2 conj γ_2)、
#        √M_col も QQbar）、det P_A = -|γ_2|/(2M_col γ_2(-θ_μ)) ≠ 0、鎖の 3 行（A = P_A D_A P_A^{-1}、D_A = diag(λ_+, λ_-)、
#        λ_± = γ_1 ± |γ_2| = exp(±γ(θ_μ))）。exp γ は def_arccosh の w = γ_1 + √(γ_1^2 - 1) ∈ AA で持つ（exp(-γ) = 1/w）。
#      - γ_2(θ_μ) = 0 の場合: Q_μ = I_2 が自分自身の逆元で、鎖の 6 行（exp γ = exp 0 = 1 は w = 1 で）と A(θ_μ) = I_2。
#  対照: γ_2(θ_μ) = 0 の組では γ_2(-θ_μ) = 0 で P_A(θ_μ) の分母が 0 になり作れない（場合分けが要る）。
#        γ_2 ≠ 0 の組で D_A の対角成分を入れ替えると A と一致しない。
load("_prelude.sage")
rep = Report("diagonalization_of_A_theta_integer_momentum")

# (a) γ_2(θ_μ) = 0 の場合の鎖
P = PolynomialRing(QQ, 'eg,emg,e0,em0')
eg, emg, e0, em0 = P.gens()
I2 = identity_matrix(P, 2)
rows = [
    (I2 * matrix(P, [[eg, 0], [0, emg]]) * I2, None),           # 0 Q_μ diag(exp γ, exp(-γ)) Q_μ^{-1}（Q_μ = Q_μ^{-1} = I_2 の値で）
    (I2 * matrix(P, [[e0, 0], [0, em0]]) * I2, [eg - e0, emg - em0]),   # 1 γ(θ_μ) = 0
    (I2 * matrix(P, [[e0, 0], [0, e0]]) * I2, [em0 - e0]),      # 2 real_negation_of_zero_is_zero（exp(-0) = exp 0）
    (I2 * matrix(P, [[1, 0], [0, 1]]) * I2, [e0 - 1]),          # 3 scalar_exp_zero（K = ℝ）
    (I2 * I2 * I2, None),                                       # 4 単位行列の定義
    (I2, None),                                                 # 5 identity_matrix_is_right_unit_of_mat_mult を 2 回
    (identity_matrix(P, 2), None),                              # 6 A(θ_μ) = I_2（A_theta_zero_mode_identity_when_zero_mode_energy_vanishes）
]
names = [None, "Q_μ = Q_μ^{-1} = I_2、γ(θ_μ) = 0", "real_negation_of_zero_is_zero", "scalar_exp_zero", "単位行列の定義", "右単位元を 2 回", "A_theta_zero_mode_identity_when_zero_mode_energy_vanishes"]
for j in range(1, len(rows)):
    prev, cur = rows[j-1][0], rows[j][0]
    rel = rows[j][1]
    if rel is None:
        rep.check(prev == cur, f"(a) γ_2 = 0 の鎖 第 {j} 行 = 第 {j+1} 行（{names[j]}。関係なしで一致）")
    else:
        Id = P.ideal(rel)
        rep.check(all((prev[a, b] - cur[a, b]) in Id for a in range(2) for b in range(2)) and prev != cur,
                  f"(a) γ_2 = 0 の鎖 第 {j} 行 = 第 {j+1} 行（{names[j]} の関係で一致し、関係なしでは異なる）")
rep.check(I2 * I2 == I2, "(a) Q_μ = I_2 は I_2 I_2 = I_2 により自分自身を逆元とする可逆元")

# (b) 具体値
n_cases = 0
fail = {}
def tick(ok, key):
    fail[key] = fail.get(key, 0) + (0 if ok else 1)
COUP = [(2, 3), (critical_Y(5), 5), (3/2, 3), (101/100, 7), (4, 3), (50, 21/20)]
for (Yq, Zq) in COUP:
    k = couplings(Yq, Zq)
    e_zero = (k['r'] == 1)
    for M in range(2, 7):
        sM = QQbar(M).sqrt()
        for mu in range(1, M + 1):
            n_cases += 1
            F, I_, Ep, Em, co, si = integer_angle(M, mu)
            g2 = gamma2_by_definition(I_, Ep, co, si, k)
            g2m = gamma2_by_definition(I_, Em, co, -si, k)
            g1 = gamma1_by_definition(co, k)
            Adef = A_by_definition(I_, Ep, Em, co, si, k)
            A_ = Adef.apply_map(lambda x: to_QQbar(x, M))
            tick((g2 == 0) == (mu == M and e_zero), "最後の文: γ_2(θ_μ) = 0 ⟺ μ = M_col かつ e(0) = 0")
            g1a = AA(to_QQbar(g1, M))
            w = arccosh_w(g1a)                                     # exp γ(θ_μ)
            if g2 != 0:
                nabs = QQbar(AA(to_QQbar(g2 * conj_cyc(g2), M)).sqrt())    # |γ_2(θ_μ)|
                G2m = to_QQbar(g2m, M)
                PA = matrix(QQbar, [[-nabs / (2 * sM * G2m), nabs / (2 * sM * G2m)], [1 / (2 * sM), 1 / (2 * sM)]])
                detP = PA.det()
                tick(detP == -nabs / (2 * M * G2m) and detP != 0, "γ_2 ≠ 0: det P_A(θ_μ) = -|γ_2|/(2M_col γ_2(-θ_μ)) ≠ 0（Q_μ は可逆）")
                lp = QQbar(g1a) + nabs; lm = QQbar(g1a) - nabs
                DA = diagonal_matrix(QQbar, [lp, lm])
                PAi = PA.inverse()
                tick(PA * PAi == identity_matrix(QQbar, 2), "γ_2 ≠ 0: P_A(θ_μ) P_A(θ_μ)^{-1} = I_2")
                tick(A_ == PA * DA * PAi, "γ_2 ≠ 0: 鎖の第 1 行 A(θ_μ) = P_A D_A P_A^{-1}（D_A = diag(λ_+, λ_-)、λ_± = γ_1 ± |γ_2|）")
                tick(lp == QQbar(w) and lm == QQbar(1 / w), "γ_2 ≠ 0: 鎖の第 3 行 λ_+ = exp γ(θ_μ) = w、λ_- = exp(-γ(θ_μ)) = 1/w（AA）")
                tick(A_ == PA * diagonal_matrix(QQbar, [QQbar(w), QQbar(1 / w)]) * PAi, "γ_2 ≠ 0: 主張の等式 A = Q_μ diag(exp γ, exp(-γ)) Q_μ^{-1}")
                tick(A_ != PA * diagonal_matrix(QQbar, [lm, lp]) * PAi, "対照: D_A の対角成分を入れ替えると A と一致しない")
            else:
                tick(g2m == 0, "対照: γ_2(θ_μ) = 0 では γ_2(-θ_μ) = 0 で P_A(θ_μ) の分母 2√M_col γ_2(-θ_μ) が 0（作れない）")
                Q = identity_matrix(QQbar, 2)
                tick(w == 1, "γ_2 = 0: γ(θ_μ) = 0（exp γ = w = 1。A_theta_zero_mode_identity_when_zero_mode_energy_vanishes）")
                tick(Q * Q == Q and Q * diagonal_matrix(QQbar, [QQbar(w), QQbar(1 / w)]) * Q == identity_matrix(QQbar, 2) == A_,
                     "γ_2 = 0: Q_μ = I_2 は自分自身の逆元で、Q_μ diag(exp 0, exp(-0)) Q_μ^{-1} = I_2 = A(θ_μ)")
for key, nf in fail.items():
    rep.check(nf == 0, f"{key}（不一致 {nf}）")
n_zero = sum(1 for (Yq, Zq) in COUP if couplings(Yq, Zq)['r'] == 1) * 5
rep.check(n_cases == len(COUP) * sum(range(2, 7)), f"組の数 {n_cases}（γ_2 = 0 の場合の組は {n_zero} 個）")
rep.finish()

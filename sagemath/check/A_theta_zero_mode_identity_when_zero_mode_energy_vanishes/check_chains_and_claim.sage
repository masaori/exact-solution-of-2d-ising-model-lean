# 対象ラベル: A_theta_zero_mode_identity_when_zero_mode_energy_vanishes
#  (a) 一般の点: 準備の (cosh 0)^2 の鎖と含意、γ_2(-θ) の鎖 5 行、γ_1(θ) の鎖 3 行、A(θ) の鎖 6 行を、値を不定元に置いた多項式で写し、各行の根拠の関係だけが生成する
#      イデアルを法として隣の行と一致し、関係なしでは異なること。係数体は QQ(i)。
#      不定元: p = γ_2(θ)、pb = conj(γ_2(θ))、zb = conj(0_C)、q = γ_2(-θ)、g1 = γ_1(θ)、cg = cosh γ(θ)、c0 = cosh 0、gm = γ(θ)。
#  (b) 具体値: e(0) = 0 となる結合定数（K_1 = K_2^*。Y = (Z+1)/(Z-1)）と M_col = 2..12 の零モード θ_M で、
#      準備の γ_2(θ_M) = 0・γ(θ_M) = |e(0)| = 0（exp γ = w(γ_1) = 1、AA）、二つの鎖の全行、A(θ_M) の表示の三行を
#      円分体 Q(ζ_{4M}) で厳密に。def_A_theta の四成分をそのまま書いた行列とも、_shared/defs.sage の記号式の A_theta(2π) を
#      QQbar へ移したものとも I_2 が一致すること。
#  対照: e(0) ≠ 0 の結合定数では A(θ_M) ≠ I_2（仮定 e(0) = 0 が効いている）。
load("_prelude.sage")
load("../../_shared/defs.sage")
rep = Report("A_theta_zero_mode_identity_when_zero_mode_energy_vanishes")

K.<ii> = QuadraticField(-1)
P = PolynomialRing(K, 'p,pb,zb,q,g1,cg,c0,gm')
p, pb, zb, q, g1, cg, c0, gm = P.gens()
chain_a = [
    (q, None),
    (-pb, q + pb),                             # relation_of_gamma_2_general_theta (1): γ_2(-θ) = -conj(γ_2(θ))
    (-zb, pb - zb),                            # γ_2(θ) = 0 を conj の中へ（conj(γ_2(θ)) = conj(0_C)）
    (-P(0), zb),                               # complex_conjugate_of_real_inclusion（r = 0）: conj(0_C) = 0_C
    (P(-1) * P(0), None),                      # multiply_by_minus_one（z → 0_C）: -0 = (-1)·0
    (P(0), None),                              # complex_times_zero_is_zero（z → -1_C）: (-1)·0 = 0
]
names_a = ["relation_of_gamma_2_general_theta (1)", "γ_2(θ) = 0", "complex_conjugate_of_real_inclusion (r = 0)",
           "multiply_by_minus_one", "complex_times_zero_is_zero"]
for j in range(1, len(chain_a)):
    prev, cur = chain_a[j-1][0], chain_a[j][0]
    rel = chain_a[j][1]
    if rel is None:
        rep.check(prev == cur and (-1) * P(0) == 0, f"(a) γ_2(-θ) の鎖 第 {j} 行 = 第 {j+1} 行（{names_a[j-1]}。関係なしで一致）")
    else:
        rep.check((prev - cur) in P.ideal([rel]) and prev != cur, f"(a) γ_2(-θ) の鎖 第 {j} 行 = 第 {j+1} 行（{names_a[j-1]} の関係で一致し、関係なしでは異なる）")
chain_b = [
    (g1, None),
    (cg, cg - g1),                             # def_gamma_theta の cosh γ(θ) = γ_1(θ) を右辺から左辺へ
    (c0, cg - c0),                             # γ(θ) = 0（cosh γ(θ) = cosh 0）
    (P(1), c0 - 1),                            # cosh_sinh_basic_properties (2)・(4)・sinh_zero による cosh 0 = 1
]
names_b = ["def_gamma_theta", "γ(θ) = 0", "cosh 0 = 1"]
for j in range(1, len(chain_b)):
    prev, cur = chain_b[j-1][0], chain_b[j][0]
    rel = chain_b[j][1]
    rep.check((prev - cur) in P.ideal([rel]) and prev != cur, f"(a) γ_1(θ) の鎖 第 {j} 行 = 第 {j+1} 行（{names_b[j-1]} の関係で一致し、関係なしでは異なる）")
# 準備の γ(θ) の鎖: γ(θ) = |e(0)| = |0| = 0（def_real_absolute_value の q ≥ 0 の場合）
rep.check((QQ(0) if QQ(0) >= 0 else -QQ(0)) == 0, "準備の γ(θ) の鎖 第 3 行: |0| = 0（q = 0 ≥ 0 の場合）")
# 準備の (cosh 0)^2 の鎖 6 行を、不定元 c0 = cosh 0、s0 = sinh 0 の多項式で写す。関係が None の行は環の恒等式。
Pc = PolynomialRing(QQ, 'cc0,ss0'); cc0, ss0 = Pc.gens()
chain_c = [
    (cc0**2, None),
    ((cc0**2 - ss0**2) + ss0**2, None),        # ℝ で a = (a - b) + b
    (1 + ss0**2, cc0**2 - ss0**2 - 1),         # cosh_sinh_basic_properties (2)（x → 0）
    (1 + Pc(0)**2, ss0),                       # sinh_zero
    (1 + Pc(0)*Pc(0), None),                   # square_of_real_number_is_product（0^2 = 0·0）
    (1 + Pc(0), None),                         # real_zero_times_is_zero（0·0 = 0）
    (Pc(1), None),                             # 0 は加法の単位元
    (Pc(1)**2, None),                          # 1·1 = 1 を右辺から左辺へ
]
names_c = ["a = (a - b) + b", "cosh_sinh_basic_properties (2)", "sinh_zero", "square_of_real_number_is_product", "real_zero_times_is_zero",
           "加法の単位元", "乗法の単位元を右辺から左辺へ"]
for j in range(1, len(chain_c)):
    prev, cur = chain_c[j-1][0], chain_c[j][0]
    rel = chain_c[j][1]
    if rel is None:
        rep.check(prev == cur, f"準備の (cosh 0)^2 の鎖 第 {j} 行 = 第 {j+1} 行（{names_c[j-1]}。多項式として等しい）")
    else:
        rep.check((prev - cur) in Pc.ideal([rel]) and prev != cur, f"準備の (cosh 0)^2 の鎖 第 {j} 行 = 第 {j+1} 行（{names_c[j-1]} の関係で一致し、関係なしでは異なる）")
# 含意: (cosh 0)^2 = 1^2、cosh 0 > 0、1 > 0 ⇒ cosh 0 = 1。def_cosh_sinh で exp 0 = 1 として (1+1)/2 = 1 とも照合
Gc = PolynomialRing(QQ, 'xx'); xx = Gc.gen()
rep.check([rt for rt, _ in (xx**2 - 1).roots(QQ) if rt > 0] == [1], "準備の含意: x^2 = 1^2 の正の根は x = 1 だけ（cosh_sinh_basic_properties (4)）")
rep.check((1 + 1) / 2 == 1 and (1 - 1) / 2 == 0 and (1 + 1) / 2 > 0, "中身: cosh 0 = (1 + 1)/2 = 1 > 0（cosh_sinh_basic_properties (1)）、sinh 0 = 0")
# A(θ) の表示の鎖: [[γ_1, γ_2], [-γ_2(-θ), γ_1]] に値を入れる
Mx = matrix(P, [[g1, p], [-q, g1]])
I_ideal = P.ideal([g1 - 1, p, q])
rep.check(all((Mx[a, b] - identity_matrix(P, 2)[a, b]) in I_ideal for a in range(2) for b in range(2)) and Mx != identity_matrix(P, 2),
          "(a) A(θ) の鎖: γ_1 = 1、γ_2(θ) = 0、γ_2(-θ) = 0 を法として [[γ_1, γ_2], [-γ_2(-θ), γ_1]] = I_2（法なしでは異なる）")
# A(θ) の鎖 6 行を一行ずつ: 代入は値ごとに 1 行
chain_A = [
    (Mx, None),
    (matrix(P, [[1, p], [-q, 1]]), [g1 - 1]),           # γ_1(θ) = 1 を対角の 2 か所へ
    (matrix(P, [[1, 0], [-q, 1]]), [p]),                # γ_2(θ) = 0
    (matrix(P, [[1, 0], [-P(0), 1]]), [q]),             # γ_2(-θ) = 0
    (matrix(P, [[1, 0], [0, 1]]), None),                # -0_C = 0_C
    (identity_matrix(P, 2), None),                      # (1)_C = 1_C
]
for j in range(1, len(chain_A)):
    prev, cur = chain_A[j-1][0], chain_A[j][0]
    rel = chain_A[j][1]
    if rel is None:
        rep.check(prev == cur, f"(a) A(θ) の鎖 第 {j} 行 = 第 {j+1} 行（関係なしで一致）")
    else:
        Ij = P.ideal(rel)
        rep.check(all((prev[a, b] - cur[a, b]) in Ij for a in range(2) for b in range(2)) and prev != cur,
                  f"(a) A(θ) の鎖 第 {j} 行 = 第 {j+1} 行（その行の値の関係だけで一致し、関係なしでは異なる）")

# (b) 具体値
crit = [(Yq, Zq) for (Yq, Zq) in ZERO_MODE_COUPLINGS if couplings(Yq, Zq)['r'] == 1]
rep.check(len(crit) >= 3, f"e(0) = 0 の結合定数 {len(crit)} 組（{crit}）")
for (Yq, Zq) in crit:
    k = couplings(Yq, Zq)
    tag = f"(Y,Z)=({Yq},{Zq})"
    ok = True
    for M in range(2, 13):
        F, I_, Ep, Em, co, si = integer_angle(M, M)
        g2 = gamma2_by_definition(I_, Ep, co, si, k)
        g2m = gamma2_by_definition(I_, Em, co, -si, k)
        g1v = gamma1_by_definition(co, k)
        wv = arccosh_w(AA(to_QQbar(g1v, M)))                 # exp γ(θ_M)
        prep = (g2 == 0) and wv == 1 and max(k['r'], 1 / k['r']) == 1
        ca = [g2m, -conj_cyc(g2), -conj_cyc(F(0)), -F(0), F(-1) * F(0), F(0)]
        cb = [g1v, (wv + 1 / wv) / 2, (AA(1) + 1) / 2, AA(1)]  # γ_1(θ) = cosh γ(θ) = cosh 0 = 1（cosh を exp γ = w で）
        Adef = A_by_definition(I_, Ep, Em, co, si, k)
        Arep = matrix(F, [[g1v, g2], [-g2m, g1v]])
        ok = ok and prep and all(ca[j] == ca[j+1] for j in range(5)) \
             and AA(to_QQbar(cb[0], M)) == cb[1] == cb[2] == cb[3] \
             and Adef == Arep and Arep == matrix(F, [[1, 0], [-0, 1]]) == identity_matrix(F, 2)
    rep.check(ok, f"{tag} M_col = 2..12: 準備（γ_2(θ_M) = 0、exp γ(θ_M) = 1）、二つの鎖、A(θ_M) の表示の三行がすべて一致し A(θ_M) = I_2")
    sym = A_theta(2 * pi).subs({K1: log(QQ(Yq))/2, K2: log(QQ(Zq))/2})
    Asym = matrix(QQbar, 2, 2, [QQbar(SR(e).maxima_methods().exponentialize().simplify_full()) for e in sym.list()])
    rep.check(Asym == identity_matrix(QQbar, 2), f"{tag} _shared/defs.sage の記号式 A_theta(2π) も QQbar で I_2")
# 対照
for (Yq, Zq) in [(4, 3), (3/2, 3)]:
    k = couplings(Yq, Zq)
    F, I_, Ep, Em, co, si = integer_angle(5, 5)
    Adef = A_by_definition(I_, Ep, Em, co, si, k)
    rep.check(k['r'] != 1 and Adef != identity_matrix(F, 2) and Adef[0, 1] != 0,
              f"対照: e(0) ≠ 0 の (Y,Z)=({Yq},{Zq}) では A(θ_M) ≠ I_2（(1,2) 成分 γ_2(θ_M) ≠ 0）")
rep.finish()

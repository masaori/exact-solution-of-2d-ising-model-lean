# 対象ラベル: epsilon_commutes_with_V1_minus_square_root
# 準備 ε(cH_1^(-)) = (cH_1^(-))ε（c := (i/2)(K_1)_C）を KG で厳密に、鎖 ε(V_1^(-))^{1/2} = ε exp(cH) = exp(cH)ε = (V_1^(-))^{1/2}ε の
# 3 等号を、exp を本文の部分和と尾の上界のボール（exp_ball）にして全成分の重なりで見る。M_col = 2..4、K_1 ∈ {1/4, 1/2, 1}。
# 第 1→2 行と第 3→4 行は def_V1_minus_square_root の書き換えなので同じ行列を並べるだけ。
# 第 2→3 行（commuting_matrix_commutes_with_exp）の厳密な裏付けとして、部分和 Σ_{p≤N}(1/p!)(cH)^p と ε の可換を KG で見る。
# 対照: ε を σ_1^z に替えると第 2→3 行のボールが交わらない成分を持つ。
load("_prelude.sage")
m = body_product
for M in range(2, 5):
    E = epsilon(M)
    H = H1_minus(M)
    Z1 = site(M, 1, 'z')
    for K1 in [QQ(1) / 4, QQ(1) / 2, QQ(1)]:
        c = (i_K / 2) * KG(K1)
        cH = body_scalar(c, H)
        assert m(E, cH) == m(cH, E)
        Pn = body_identity(KG, 2 ** M)
        Sn = matrix(KG, 2 ** M, 2 ** M, 0)
        for p in range(12):
            Sn = body_sum(Sn, body_scalar(KG(1) / factorial(p), Pn))
            Pn = m(Pn, cH)
            assert m(E, Sn) == m(Sn, E)
        C = exp_ball(cH)
        Eb = to_CB(E)
        assert balls_overlap(Eb * C, C * Eb)
        assert balls_disjoint_somewhere(to_CB(Z1) * C, C * to_CB(Z1))
    print(f"  M_col={M}: ε(V_1^(-))^(1/2) と (V_1^(-))^(1/2)ε のボールが全成分で重なる。σ_1^z では交わらない成分がある")
print("RESULT: PASS")

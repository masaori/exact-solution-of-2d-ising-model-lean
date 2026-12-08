# 対象ラベル: epsilon_minus_projector_commutes_with_V1_minus_square_root
# 一行 P^-(V_1^(-))^{1/2} = (V_1^(-))^{1/2}P^- を、M_col = 2..4、K_1 ∈ {1/4, 1/2, 1} で、(V_1^(-))^{1/2} を本文の部分和と尾の上界の
# ボールにして全成分の重なりで見る（P^- は KG で厳密）。厳密な裏付けとして、各部分和と P^- の可換を KG で見る。
# 対照: P^- の ε を σ_1^z に替えた (1/2)(I - σ_1^z) とは交わらない成分がある。
load("_prelude.sage")
m = body_product
for M in range(2, 5):
    n = 2 ** M
    H = H1_minus(M)
    P = projector_minus(M)
    Pc = body_scalar(KG(1) / 2, body_difference(body_identity(KG, n), site(M, 1, 'z')))
    for K1 in [QQ(1) / 4, QQ(1) / 2, QQ(1)]:
        cH = body_scalar((i_K / 2) * KG(K1), H)
        Pn = body_identity(KG, n)
        Sn = matrix(KG, n, n, 0)
        for p in range(12):
            Sn = body_sum(Sn, body_scalar(KG(1) / factorial(p), Pn))
            Pn = m(Pn, cH)
            assert m(P, Sn) == m(Sn, P)
        C = exp_ball(cH)
        assert balls_overlap(to_CB(P) * C, C * to_CB(P))
        assert balls_disjoint_somewhere(to_CB(Pc) * C, C * to_CB(Pc))
    print(f"  M_col={M}: P^(-)(V_1^(-))^(1/2) と (V_1^(-))^(1/2)P^(-) のボールが全成分で重なる")
print("RESULT: PASS")

# 対象ラベル: symmetrized_transfer_matrix_on_minus_sector
# 主張 WP^(-) = V^(-)P^(-) を、本文の行列そのもので確かめる。M_col = 2..4、(K_1, K_2) ∈ {(1/4,1/2), (1/2,1/4), (1,1)}。
# B = exp((1/2)K_1D)・C = exp((i/2)K_1H_1^(-)) は本文の部分和と尾の上界のボール、V_2 は def_transfer_matrix の成分の式で
# exp(K_2 n) を実数のボールにしたもの、P^(-) は KG で厳密。W := (BV_2)B、V^(-) := (CV_2)C。
# 対照: P^(-) を掛けない W と V^(-)、および P^(-) を P^(+) に替えた積は、交わらない成分を持つ。
load("_prelude.sage")
for M in range(2, 5):
    D = bond_sum(M)
    H = H1_minus(M)
    P = to_CB(projector_minus(M))
    Pp = to_CB(projector_plus(M))
    for K1, K2 in [(QQ(1) / 4, QQ(1) / 2), (QQ(1) / 2, QQ(1) / 4), (QQ(1), QQ(1))]:
        B = exp_ball(KG(K1 / 2) * D)
        C = exp_ball((i_K / 2) * KG(K1) * H)
        V2 = V2_by_components(M, lambda k: (RB(K2) * k).exp(), CB)
        W = (B * V2) * B
        Vm = (C * V2) * C
        assert balls_overlap(W * P, Vm * P)
        assert balls_disjoint_somewhere(W, Vm)
        assert balls_disjoint_somewhere(W * Pp, Vm * Pp)
    print(f"  M_col={M}: WP^(-) と V^(-)P^(-) のボールが全成分で重なる。P^(-) を外す・P^(+) に替えると交わらない成分がある")
print("RESULT: PASS")

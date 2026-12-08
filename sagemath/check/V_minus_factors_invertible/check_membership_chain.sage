# 対象ラベル: V_minus_factors_invertible
# 証明の二つの式 BV_2 ∈ R^× と V^{(-)} = (BV_2)B ∈ R^× を、本文の部分和の exp で確かめる補助（B := (V_1^{(-)})^{1/2}）。
# どちらも def_invertible_elements_of_R (ii) の当てはめで、(ii) が与える逆元 (g_1g_2)^{-1} = g_2^{-1}g_1^{-1} を使う:
#   (BV_2)^{-1} = V_2^{-1}B^{-1}、((BV_2)B)^{-1} = B^{-1}(V_2^{-1}B^{-1})。
# B・B^{-1} = exp(±X)（X := (i/2)(K_1)_C H_1^{(-)}、K_1 ∈ {1/4, 1/2}）は本文の部分和と尾の上界のボールで（ℝ への脱出: exp の極限）、
# V_2・V_2^{-1} は K_2 = log x（x ∈ {2, 3}）として V2_invertible の証明の h = (a^{-1})_C exp(-Y) とともに AA で厳密に作り、
# 256 ビットのボールへ移す。
# 対照: (ii) の順を入れ替えた B^{-1}V_2^{-1} は BV_2 の逆元にならず、I と交わらない成分がある（B と V_2 は可換でない）。
#       M_col = 2 では H_1^{(-)} = Y_1Z_2 + Y_2Z_1 が H_2 と可換なので B と V_2 も可換になり、順を入れ替えた対照は成り立たない。
#       そこで順の対照は、B と V_2 が可換でないこと（M_col ≥ 3 で確かめる）を条件に置く。
load("_prelude.sage")
for M in range(2, 5):
    n = 2**M
    Id = identity_CB(n)
    for x in [QQ(2), QQ(3)]:
        a = prefactor_exact(M, x)
        V2e = V2_components_exact(M, x)
        V2inv_e = body_scalar(a**(-1), exp_iK2star_H2_exact(M, x, -1))
        assert body_product(V2e, V2inv_e) == body_identity(AA, n) == body_product(V2inv_e, V2e)
        V2, V2inv = AA_to_CB(V2e), AA_to_CB(V2inv_e)
        for K1 in [QQ(1)/4, QQ(1)/2]:
            X = V1m_half_exponent(M, K1)
            B, Binv = exp_ball(X), exp_ball(body_negation(X))
            G = B * V2
            Ginv = V2inv * Binv
            assert balls_overlap(G * Ginv, Id) and balls_overlap(Ginv * G, Id)
            assert balls_overlap(G.inverse(), Ginv)
            if M >= 3:
                assert balls_disjoint_somewhere(G * (Binv * V2inv), Id)
            Vm = G * B
            assert balls_overlap(Vm, B * (V2 * B))
            Vminv = Binv * Ginv
            assert balls_overlap(Vm * Vminv, Id) and balls_overlap(Vminv * Vm, Id)
            assert balls_overlap(Vm.inverse(), Vminv)
    print(f"  M_col={M}: (ii) の逆元の候補が BV_2・(BV_2)B の両順で I と重なり、Sage の逆行列とも重なる。対照は I と交わらない成分がある")
print("RESULT: PASS")

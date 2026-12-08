# 対象ラベル: V1_restriction_to_odd_eigenspace
# M_col = 2..4、K_1 ∈ {1/4, 1/2, 1} で、証明の各段を確かめる。S := Σ Y_mZ_{m+1}、R := Y_MZ_1、c := i(K_1)_C（KG の元）、
# G := c(S - εR)、G^(-) := cH_1^(-)。
#   準備: V_1 = exp(G)。V_1 を def_transfer_matrix の成分の式（exp(K_1 n) を Sage の実数のボール）で組み、exp(G) のボールと重なる。
#   Step 1: εR = Rε、ε(εR) = (εR)ε（2 等号）、εG = Gε、εG^(-) = G^(-)ε を KG で厳密に。
#   Step 2: A ∈ {R, G, G^(-)} と F^(-) を張る全ての f で ε(Af) = (εA)f = (Aε)f = A(εf) = A(-f) = -(Af) の 5 等号を厳密に。
#   Step 3: Gf = ⋯ = G^(-)f の 11 等号を、各行を本文の定め方の演算で組んで厳密に。
#   Step 4: k = 0..6 で end(G)^k(f) = end(G^(-))^k(f) を、def_end_iso の文言どおりに組んだ end の合成で厳密に。g := end(G)f の 3 等号も。
#   Step 5: V_1f = end(V_1)(f) = end(exp G)(f) = end(exp G^(-))(f) = end(V_1^(-))(f) = V_1^(-)f の 5 等号を、exp をボールにして
#     全成分の重なりで見る（同じ部分和の極限の一意性の行は、部分和 T_N = T_N^(-) を N ≤ 12 で厳密に見る）。
# 対照: f を εf = f の数ベクトルに替えると、Step 3 の第 5 行（ε(Rf) = -(Rf) を引く行）が崩れ、主張のボールも交わらない成分を持つ。
load("_prelude.sage")
m = body_product
neg = body_negation


def col(v):
    return matrix(v.base_ring(), len(v), 1, list(v))


for M in range(2, 5):
    n = 2 ** M
    E = epsilon(M)
    S = bulk_sum(M)
    Rm = boundary_term(M)
    H = H1_minus(M)
    END = EndByDefinition(M)
    # Step 1
    assert m(E, Rm) == m(Rm, E)
    ER = m(E, Rm)
    check_chain([m(E, ER), m(E, m(Rm, E)), m(ER, E)], f"Step1 M={M}")
    for K1 in [QQ(1) / 4, QQ(1) / 2, QQ(1)]:
        c = i_K * KG(K1)
        G = body_scalar(c, body_difference(S, ER))
        Gm = body_scalar(c, H)
        assert m(E, G) == m(G, E) and m(E, Gm) == m(Gm, E)
        def step3(f):
            Rf = m(Rm, f)
            return [
                m(G, f), m(body_scalar(c, body_difference(S, ER)), f), body_scalar(c, m(body_difference(S, ER), f)),
                body_scalar(c, body_difference(m(S, f), m(ER, f))), body_scalar(c, body_difference(m(S, f), m(E, Rf))),
                body_scalar(c, body_difference(m(S, f), neg(Rf))), body_scalar(c, body_sum(m(S, f), neg(neg(Rf)))),
                body_scalar(c, body_sum(m(S, f), Rf)), body_scalar(c, m(body_sum(S, Rm), f)), body_scalar(c, m(H, f)),
                m(body_scalar(c, H), f), m(Gm, f),
            ]
        for fv in odd_vectors(M):
            f = col(fv)
            for A in [Rm, G, Gm]:
                check_chain([m(E, m(A, f)), m(m(E, A), f), m(m(A, E), f), m(A, m(E, f)), m(A, neg(f)), neg(m(A, f))], "Step2")
            check_chain(step3(f), f"Step3 M={M}")
            # Step 4（end の合成で冪を作る）
            g = END.apply(G, fv)
            check_chain([g, mat_vec(G, fv), mat_vec(Gm, fv), END.apply(Gm, fv)], "Step4 g")
            u, v = fv, fv
            for k in range(0, 7):
                assert u == v, (M, K1, k)
                u, v = END.apply(G, u), END.apply(Gm, v)
            # Step 5 の部分和
            Tn, Tm, u, v = vector(KG, n), vector(KG, n), fv, fv
            for p in range(13):
                Tn, Tm = Tn + u / factorial(p), Tm + v / factorial(p)
                assert Tn == Tm
                u, v = END.apply(G, u), END.apply(Gm, v)
        # 準備と Step 5（ボール）
        V1 = V1_by_components(M, lambda k: (RB(K1) * k).exp(), CB)
        expG = exp_ball(G)
        V1m = exp_ball(Gm)
        assert balls_overlap(V1, expG)
        for fv in odd_vectors(M):
            fc = fv.change_ring(CB)
            lines = [V1 * fc, END.apply(V1, fc), END.apply(expG, fc), END.apply(V1m, fc), END.apply(V1m, fc), V1m * fc]
            for k in range(1, len(lines)):
                assert vec_balls_overlap(lines[k - 1], lines[k]), (M, K1, k)
        # 対照
        fe = col(even_vectors(M)[0])
        assert 5 in broken_lines(step3(fe))
        assert any(vec_balls_disjoint_somewhere(V1 * f.change_ring(CB), V1m * f.change_ring(CB)) for f in even_vectors(M))
    print(f"  M_col={M}: Step 1〜5 の鎖が成り立つ（Step 5 はボールの重なり）。εf = f の f では Step 3 の第 4→5 行と主張が崩れる")
print("RESULT: PASS")

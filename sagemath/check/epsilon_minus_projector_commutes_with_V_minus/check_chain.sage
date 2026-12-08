# 対象ラベル: epsilon_minus_projector_commutes_with_V_minus
# 鎖 PV^(-) = P((CV_2)C) = ⋯ = ((CV_2)C)P = V^(-)P の 11 等号を、各行をその括弧の形どおりに mat_mult の成分の式で組んで
# 隣の行と厳密に比べる（P := P^(-)、C := (V_1^(-))^{1/2}）。仮定は PC = CP と PV_2 = V_2P の二つで、これを満たす一般の組として
# C := Y + εYε、V_2 := U + εUε（ε と可換なので P = (1/2)(I - ε) と可換）を取る。M_col = 2 は Y・U の成分を不定元に、
# M_col = 3, 4 は QQ(i) の乱数（種を固定）にする。
# 対照（仮定を一つずつ外す）: C を独立にすると PC = CP を引く第 3→4・8→9 行だけ、V_2 を独立にすると第 5→6 行だけが崩れる。
# 加えて、本文の行列そのもの（C は exp のボール、V_2 は成分の式で exp(K_2 n) を実数のボールにしたもの）で主張のボールの重なりを見る。
load("_prelude.sage")


def chain(C, V, P):
    m = body_product
    return [
        m(P, m(m(C, V), C)),        # 0: PV
        m(P, m(m(C, V), C)),        # 1: P((CV_2)C)
        m(m(P, m(C, V)), C),        # 2: (P(CV_2))C
        m(m(m(P, C), V), C),        # 3: ((PC)V_2)C
        m(m(m(C, P), V), C),        # 4: ((CP)V_2)C
        m(m(C, m(P, V)), C),        # 5: (C(PV_2))C
        m(m(C, m(V, P)), C),        # 6: (C(V_2P))C
        m(m(m(C, V), P), C),        # 7: ((CV_2)P)C
        m(m(C, V), m(P, C)),        # 8: (CV_2)(PC)
        m(m(C, V), m(C, P)),        # 9: (CV_2)(CP)
        m(m(m(C, V), C), P),        # 10: ((CV_2)C)P
        m(m(m(C, V), C), P),        # 11: VP
    ]


set_random_seed(20261208)
for M in [2, 3, 4]:
    n = 2 ** M
    if M == 2:
        R = PolynomialRing(KG, [f"{a}_{r}_{s}" for a in "yucv" for r in range(n) for s in range(n)])
        g = R.gens()
        Y, U, Cf, Vf = [matrix(R, n, n, g[k * n * n:(k + 1) * n * n]) for k in range(4)]
    else:
        R = KG
        Y, U, Cf, Vf = [random_KG_matrix(n) for _ in range(4)]
    E = epsilon(M).change_ring(R)
    P = projector_minus(M).change_ring(R)
    C = body_sum(Y, body_product(body_product(E, Y), E))
    V = body_sum(U, body_product(body_product(E, U), E))
    assert body_product(P, C) == body_product(C, P) and body_product(P, V) == body_product(V, P)
    check_chain(chain(C, V, P), f"M_col={M}")
    assert broken_lines(chain(Cf, V, P)) == [4, 9], broken_lines(chain(Cf, V, P))
    assert broken_lines(chain(C, Vf, P)) == [6], broken_lines(chain(C, Vf, P))
    # 本文の行列そのもの
    H = H1_minus(M)
    Pb = to_CB(projector_minus(M))
    for K1, K2 in [(QQ(1) / 4, QQ(1) / 2), (QQ(1), QQ(1))]:
        Cb = exp_ball((i_K / 2) * KG(K1) * H)
        V2 = V2_by_components(M, lambda k: (RB(K2) * k).exp(), CB)
        Vs = (Cb * V2) * Cb
        assert balls_overlap(Pb * Vs, Vs * Pb)
    print(f"  M_col={M}: 11 等号が成り立つ。仮定を一つずつ外すとその仮定を引く行だけが崩れる。本文の行列でも P V と V P のボールが重なる")
print("RESULT: PASS")

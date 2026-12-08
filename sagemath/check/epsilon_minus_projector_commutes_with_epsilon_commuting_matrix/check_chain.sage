# 対象ラベル: epsilon_minus_projector_commutes_with_epsilon_commuting_matrix
# 鎖 P^-X = ((1/2)(I - ε))X = ⋯ = XP^- の 13 等号を、各行の括弧の形どおりに本文の定め方（mat_mult・def_matrix_sum・
# def_matrix_difference・def_matrix_negation・def_matrix_scalar_multiple の成分の式）で組んで隣の行と厳密に比べる。
# 仮定 εX = Xε を満たす一般の X として X := Y + εYε を取る。M_col = 2 は Y の成分を不定元に、M_col = 3, 4 は QQ(i) の乱数（種を固定）。
# 対照: 仮定を外した X（Y そのもの）では第 6→7 行（仮定を引く行）だけが崩れる。
load("_prelude.sage")
m = body_product
neg = body_negation
h = KG(QQ(1) / 2)


def chain(X, E, I):
    nE = neg(E)
    J = body_sum(I, nE)
    return [
        m(body_scalar(h, body_difference(I, E)), X),           # 0: P^-X
        m(body_scalar(h, body_difference(I, E)), X),           # 1: ((1/2)(I - ε))X
        m(body_scalar(h, J), X),                               # 2: ((1/2)(I + (-ε)))X
        body_scalar(h, m(J, X)),                               # 3
        body_scalar(h, body_sum(m(I, X), m(nE, X))),           # 4
        body_scalar(h, body_sum(X, m(nE, X))),                 # 5
        body_scalar(h, body_sum(X, neg(m(E, X)))),             # 6
        body_scalar(h, body_sum(X, neg(m(X, E)))),             # 7: 仮定 εX = Xε
        body_scalar(h, body_sum(X, m(X, nE))),                 # 8
        body_scalar(h, body_sum(m(X, I), m(X, nE))),           # 9
        body_scalar(h, m(X, J)),                               # 10
        m(X, body_scalar(h, J)),                               # 11
        m(X, body_scalar(h, body_difference(I, E))),           # 12
        m(X, projector_minus_cached),                          # 13: XP^-
    ]


set_random_seed(20261208)
for M in [2, 3, 4]:
    n = 2 ** M
    if M == 2:
        R = PolynomialRing(KG, [f"y_{r}_{s}" for r in range(n) for s in range(n)])
        Y = matrix(R, n, n, R.gens())
    else:
        R = KG
        Y = random_KG_matrix(n)
    E = epsilon(M).change_ring(R)
    I = body_identity(R, n)
    projector_minus_cached = projector_minus(M).change_ring(R)
    X = body_sum(Y, m(m(E, Y), E))
    assert m(E, X) == m(X, E)
    check_chain(chain(X, E, I), f"M_col={M}")
    assert broken_lines(chain(Y, E, I)) == [7], broken_lines(chain(Y, E, I))
    print(f"  M_col={M}: 13 等号が成り立つ。仮定を外すと第 6→7 行だけが崩れる")
print("RESULT: PASS")

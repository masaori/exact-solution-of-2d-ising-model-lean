# 対象ラベル: epsilon_minus_projector_properties
# (1) の鎖 (P^-)^2 = P^-P^- = ⋯ = P^- の 19 等号、(2) の (⊆) の二つの鎖（P^-y = y の 4 等号と εy = ⋯ = -y の 16 等号）、
# (⊇) の鎖 P^-f = ⋯ = f の 11 等号を、各行の括弧の形どおりに本文の定め方（mat_mult・def_matrix_sum・def_matrix_difference・
# def_matrix_negation・def_matrix_scalar_multiple の成分の式）で組み、隣の行と厳密に比べる。M_col = 1..4。
# (⊆) の x は成分を不定元に置いた一般の数ベクトル、(⊇) の f は F^(-) を張る f_k := e_k - εe_k の全部。
# 対照: (⊇) の f を εf = f の数ベクトルに替えると第 4→5 行（仮定 εf = -f を引く行）だけが崩れる。
load("_prelude.sage")
m = body_product
neg = body_negation
sc = body_scalar
add = body_sum
h, q, two = KG(QQ(1) / 2), KG(QQ(1) / 4), KG(2)


def col(v):
    return matrix(v.base_ring(), len(v), 1, list(v))


for M in range(1, 5):
    n = 2 ** M
    E = epsilon(M)
    I = body_identity(KG, n)
    Pm = projector_minus(M)
    nE = neg(E)
    J = add(I, nE)
    assert body_difference(I, E) == J
    # (1)
    lines1 = [
        m(Pm, Pm), m(Pm, Pm), m(sc(h, J), sc(h, J)), sc(h, m(J, sc(h, J))), sc(h, sc(h, m(J, J))),
        sc(h * h, m(J, J)), sc(q, m(J, J)), sc(q, add(m(I, J), m(nE, J))),
        sc(q, add(add(m(I, I), m(I, nE)), add(m(nE, I), m(nE, nE)))),
        sc(q, add(add(I, nE), add(m(nE, I), m(nE, nE)))),
        sc(q, add(add(I, nE), add(nE, m(nE, nE)))),
        sc(q, add(add(I, nE), add(nE, neg(m(E, nE))))),
        sc(q, add(add(I, nE), add(nE, neg(neg(m(E, E)))))),
        sc(q, add(add(I, nE), add(nE, m(E, E)))),
        sc(q, add(add(I, nE), add(nE, I))),
        sc(q, add(add(I, nE), add(I, nE))),
        sc(q, sc(two, add(I, nE))),
        sc(q * two, add(I, nE)),
        sc(h, add(I, nE)),
        sc(h, body_difference(I, E)),
        Pm,
    ]
    check_chain(lines1, f"(1) M={M}")
    # (2) (⊆)
    R = PolynomialRing(KG, [f"x_{r}" for r in range(n)])
    x = col(vector(R, R.gens()))
    PmR, ER, IR = Pm.change_ring(R), E.change_ring(R), I.change_ring(R)
    nER = neg(ER)
    JR = add(IR, nER)
    y = m(PmR, x)
    check_chain([m(PmR, y), m(PmR, m(PmR, x)), m(m(PmR, PmR), x), m(m(PmR, PmR), x), m(PmR, x), y], f"(2a) M={M}")
    hR = R(h)
    lines2 = [
        m(ER, y), m(ER, m(PmR, y)), m(ER, m(sc(hR, JR), y)), m(ER, sc(hR, m(JR, y))), sc(hR, m(ER, m(JR, y))),
        sc(hR, m(m(ER, JR), y)), sc(hR, m(add(m(ER, IR), m(ER, nER)), y)), sc(hR, m(add(ER, m(ER, nER)), y)),
        sc(hR, m(add(ER, neg(m(ER, ER))), y)), sc(hR, m(add(ER, neg(IR)), y)), sc(hR, m(add(neg(IR), ER), y)),
        sc(hR, m(add(neg(IR), neg(neg(ER))), y)), sc(hR, m(neg(add(IR, nER)), y)), sc(hR, neg(m(JR, y))),
        neg(sc(hR, m(JR, y))), neg(m(sc(hR, JR), y)), neg(m(PmR, y)), neg(y),
    ]
    check_chain(lines2, f"(2b) M={M}")
    # (2) (⊇)
    def supset_lines(f, Ef):
        return [
            m(Pm, f), m(sc(h, body_difference(I, E)), f), sc(h, m(body_difference(I, E), f)),
            sc(h, body_difference(m(I, f), Ef)), sc(h, body_difference(f, Ef)), sc(h, body_difference(f, neg(f))),
            sc(h, add(f, neg(neg(f)))), sc(h, add(f, f)), sc(h, sc(two, f)), sc(h * two, f), sc(KG(1), f), f,
        ]
    for fv in odd_vectors(M):
        f = col(fv)
        check_chain(supset_lines(f, m(E, f)), f"(2c) M={M}")
    for fv in even_vectors(M):
        f = col(fv)
        assert broken_lines(supset_lines(f, m(E, f))) == [5], broken_lines(supset_lines(f, m(E, f)))
    print(f"  M_col={M}: (1) の 19 等号、(⊆) の 4 + 16 等号、(⊇) の 11 等号が成り立つ。εf = f の f では (⊇) の第 4→5 行だけが崩れる")
print("RESULT: PASS")

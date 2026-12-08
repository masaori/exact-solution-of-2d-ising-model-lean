# 対象ラベル: epsilon_commutes_with_H1_minus
# 全ての a, b で ε(Y_aZ_b) = (Y_aZ_b)ε、εS = Sε（S := Σ_{m=1}^{M-1} Y_mZ_{m+1}）、εR = Rε（R := Y_MZ_1）、
# 主の鎖 εH = ε(S + R) = εS + εR = Sε + εR = Sε + Rε = (S + R)ε = Hε の 6 等号を M_col = 2..5 で厳密に。
# 対照: 積をとらない一つの Y_1 は ε と可換でない（εY_1 = -Y_1ε）。可換になるのは Y_aZ_b の積にしたからである。
load("_prelude.sage")
P = body_product
for M in range(2, 6):
    E = epsilon(M)
    for a_ in range(1, M + 1):
        for b in range(1, M + 1):
            T = P(jw(M, a_, 'y'), jw(M, b, 'z'))
            assert P(E, T) == P(T, E)
    S = bulk_sum(M)
    R = boundary_term(M)
    H = H1_minus(M)
    assert P(E, S) == P(S, E) and P(E, R) == P(R, E)
    lines = [P(E, H), P(E, body_sum(S, R)), body_sum(P(E, S), P(E, R)), body_sum(P(S, E), P(E, R)),
             body_sum(P(S, E), P(R, E)), P(body_sum(S, R), E), P(H, E)]
    check_chain(lines, f"M={M}")
    Y1 = jw(M, 1, 'y')
    assert P(E, Y1) == -P(Y1, E) and P(E, Y1) != P(Y1, E)
    print(f"  M_col={M}: εH_1^(-) = H_1^(-)ε（6 等号）")
print("RESULT: PASS")

# 対象ラベル: epsilon_commutes_with_open_chain_Y_Z_bond_sum
# 証明の 2 文を M_col = 2..5 で厳密に確かめる。
# - 各 m ∈ {1..M_col-1} で m, m+1 ∈ {1..M_col} であり、ε(Y_mZ_{m+1}) = (Y_mZ_{m+1})ε
#   （epsilon_commutes_with_jordan_wigner_Y_Z_product を a → m、b → m+1 で）
# - εS = Sε（commuting_with_finite_sum を X_m → Y_mZ_{m+1}、r → M_col-1 で）。S は def_finite_sum_of_matrices の
#   左からの和（body_finite_sum）。commuting_with_finite_sum の中身にあたる εS = Σ_m ε(Y_mZ_{m+1}) = Σ_m (Y_mZ_{m+1})ε = Sε も並べて比べる。
# 主張の後の文（S は H_1^(-) から境界の項 Y_{M}Z_1 を除いた部分）も、H_1^(-) = S + Y_{M}Z_1 で確かめる。
# 対照: 項を Y_m だけにした和 Σ_{m=1}^{M-1} Y_m は ε と可換でない（ε と反可換）。
load("_prelude.sage")
P = body_product
for M in range(2, 6):
    E = epsilon(M)
    terms = []
    for m in range(1, M):
        assert 1 <= m <= M and 1 <= m + 1 <= M
        T = P(jw(M, m, 'y'), jw(M, m + 1, 'z'))
        assert P(E, T) == P(T, E)
        terms.append(T)
    assert M - 1 >= 1
    S = bulk_sum(M)
    assert S == body_finite_sum(terms)
    lines = [P(E, S), body_finite_sum([P(E, T) for T in terms]), body_finite_sum([P(T, E) for T in terms]), P(S, E)]
    check_chain(lines, f"M={M}")
    assert H1_minus(M) == body_sum(S, boundary_term(M))
    Ysum = body_finite_sum([jw(M, m, 'y') for m in range(1, M)])
    assert P(E, Ysum) != P(Ysum, E) and P(E, Ysum) == body_negation(P(Ysum, E))
    print(f"  M_col={M}: 各項が ε と可換で、εS = Sε。H_1^(-) = S + Y_MZ_1")
print("  対照: Σ_{m=1}^{M-1} Y_m は ε と可換でない（反可換）")
print("RESULT: PASS")

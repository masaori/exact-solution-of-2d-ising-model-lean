# 対象ラベル: epsilon_commutes_with_jordan_wigner_Y_Z_product
# 証明の 3 行を M_col = 1..5 の全ての a, b ∈ {1..M_col} で厳密に確かめる。
# - 第 1 行 εY_a = -(Y_aε)（epsilon_anticommutes_with_jordan_wigner_Y）
# - 第 2 行 εZ_b = -(Z_bε)（epsilon_anticommutes_with_jordan_wigner_Z）
# - 第 3 行 ε(Y_aZ_b) = (Y_aZ_b)ε（product_of_anticommuting_matrices_commutes を G → ε、X → Y_a、Y → Z_b で）
# 積は mat_mult の成分の式（body_product）、符号反転は def_matrix_negation の成分の式（body_negation）。
# ε・Y_a・Z_b は本文の経路と Sage の tensor_product・`*` の経路の二通りで作って一致を確かめてから使う
# （sagemath/_shared/pauli_sites_exact.sage）。
# 対照: 片方だけが ε と反可換な積 Y_aσ_b^x（σ_b^x は ε と可換）は ε と可換でなく、ε(Y_aσ_b^x) = -(Y_aσ_b^x)ε になる。
# 結論が成り立つのは二つの因子がどちらも反可換だからである。
load("_prelude.sage")
P = body_product
n = 0
for M in range(1, 6):
    E = epsilon(M)
    for a_ in range(1, M + 1):
        Ya = jw(M, a_, 'y')
        assert P(E, Ya) == body_negation(P(Ya, E))
        for b in range(1, M + 1):
            Zb = jw(M, b, 'z')
            assert P(E, Zb) == body_negation(P(Zb, E))
            T = P(Ya, Zb)
            assert T == Ya * Zb
            assert P(E, T) == P(T, E)
            # 対照
            Xb = site(M, b, 'x')
            assert P(E, Xb) == P(Xb, E)
            U = P(Ya, Xb)
            assert P(E, U) != P(U, E) and P(E, U) == body_negation(P(U, E))
            n += 1
    print(f"  M_col={M}: 全ての a, b で εY_a = -(Y_aε)、εZ_b = -(Z_bε)、ε(Y_aZ_b) = (Y_aZ_b)ε")
print(f"  {n} 組の (M_col, a, b) で成り立つ。対照: Y_aσ_b^x は ε と可換でない（ε(Y_aσ_b^x) = -(Y_aσ_b^x)ε）")
print("RESULT: PASS")

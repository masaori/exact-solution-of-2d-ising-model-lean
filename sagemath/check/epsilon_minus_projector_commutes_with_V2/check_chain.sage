# 対象ラベル: epsilon_minus_projector_commutes_with_V2
# 一行 P^-V_2 = V_2P^- を、V_2 を def_transfer_matrix の成分の式で組み、exp(K_2 n) を不定元 q の冪 q^n に置いて
# 体 QQ(i)(q) の中で厳密に確かめる（任意の K_2 の値をまとめて見る）。M_col = 1..4。
# 引いた仮定 εV_2 = V_2ε も同じ形で確かめる。対照: P^- の ε を σ_1^z に替えた (1/2)(I - σ_1^z) は V_2 と可換でない。
load("_prelude.sage")
m = body_product
Rq = FractionField(PolynomialRing(KG, 'q'))
q = Rq.gen()
for M in range(1, 5):
    n = 2 ** M
    V2 = V2_by_components(M, lambda k: q ** k, Rq)
    E = epsilon(M).change_ring(Rq)
    P = projector_minus(M).change_ring(Rq)
    assert m(E, V2) == m(V2, E)
    assert m(P, V2) == m(V2, P)
    Pc = body_scalar(Rq(1) / 2, body_difference(body_identity(Rq, n), site(M, 1, 'z').change_ring(Rq)))
    assert m(Pc, V2) != m(V2, Pc)
    print(f"  M_col={M}: P^(-)V_2 = V_2P^(-)（QQ(i)(q) で厳密）")
print("RESULT: PASS")

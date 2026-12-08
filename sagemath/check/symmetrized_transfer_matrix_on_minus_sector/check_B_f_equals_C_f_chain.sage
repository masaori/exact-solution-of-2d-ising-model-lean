# 対象ラベル: symmetrized_transfer_matrix_on_minus_sector
# 証明の最初の鎖（f ∈ F^{(-)} について Bf = Cf）の 9 等号を、M_col = 2..4、K_1 ∈ {1/4, 1/2, 1} で一行ずつ確かめる。
#   第 1 行 Bf、第 2 行 exp((1/2)K_1D)f、第 3 行 V_1'f、第 4 行 exp(i((1/2)K_1)H_1^(-))f、
#   第 5 行 exp((i((1/2)_C(K_1)_C))H_1^(-))f、第 6 行 exp(((i(1/2)_C)(K_1)_C)H_1^(-))f、第 7 行 exp(((i·2_C^{-1})(K_1)_C)H_1^(-))f、
#   第 8 行 exp(((i/2)(K_1)_C)H_1^(-))f、第 9 行 exp((i/2)K_1H_1^(-))f、第 10 行 Cf。
# 厳密: 第 2→3 行は exp((1/2)K_1 n) を不定元 q の冪に置き、exp((1/2)K_1D) を D の固有値ごとの射影子の和で、V_1' を def_transfer_matrix の
#   成分の式で組んで一致を見る。第 4→5・5→6・6→7・7→8 行のスカラーの等号は KG で厳密。
# ボール（ℝ への脱出）: exp の値は本文の部分和と尾の上界のボール。各行の数ベクトルのボールが全成分で隣の行と重なることを見る。
# 対照: f を εf = f の数ベクトルに替えると、第 3→4 行（V1_restriction_to_odd_eigenspace の仮定 f ∈ F^(-)）が交わらない成分を持つ。
load("_prelude.sage")
for M in range(2, 5):
    D = bond_sum(M)
    H = H1_minus(M)
    Rq = FractionField(PolynomialRing(KG, 'q'))
    q = Rq.gen()
    assert exp_by_spectral_projectors(D.change_ring(QQ), lambda lam: q ** lam, Rq) == V1_by_components(M, lambda k: q ** k, Rq)
    for K1 in [QQ(1) / 4, QQ(1) / 2, QQ(1)]:
        half_K1 = K1 / 2
        assert KG(QQ(1) / 2 * K1) == KG(QQ(1) / 2) * KG(K1)
        assert i_K * (KG(QQ(1) / 2) * KG(K1)) == (i_K * KG(QQ(1) / 2)) * KG(K1)
        assert (i_K * KG(QQ(1) / 2)) * KG(K1) == (i_K * KG(2)**(-1)) * KG(K1)
        assert (i_K * KG(2)**(-1)) * KG(K1) == (i_K / 2) * KG(K1)
        Bm = exp_ball(KG(half_K1) * D)
        V1p = V1_by_components(M, lambda k: (RB(half_K1) * k).exp(), CB)
        assert balls_overlap(Bm, V1p)
        R4 = exp_ball(i_K * KG(half_K1) * H)
        Cm = exp_ball((i_K / 2) * KG(K1) * H)
        for f in odd_vectors(M):
            fc = f.change_ring(CB)
            lines = [
                Bm * fc, Bm * fc, V1p * fc, R4 * fc,
                exp_ball(i_K * (KG(QQ(1) / 2) * KG(K1)) * H) * fc,
                exp_ball((i_K * KG(QQ(1) / 2)) * KG(K1) * H) * fc,
                exp_ball((i_K * KG(2)**(-1)) * KG(K1) * H) * fc,
                exp_ball(((i_K / 2) * KG(K1)) * H) * fc,
                Cm * fc, Cm * fc,
            ]
            for k in range(1, len(lines)):
                assert vec_balls_overlap(lines[k - 1], lines[k]), (M, K1, k)
        assert any(vec_balls_disjoint_somewhere(V1p * f.change_ring(CB), R4 * f.change_ring(CB)) for f in even_vectors(M))
    print(f"  M_col={M}: 9 等号のボールが F^(-) を張る全ての f で重なる（第 2→3・4→5・5→6・6→7・7→8 行は厳密に一致）。εf = f の f では第 3→4 行が崩れる")
print("RESULT: PASS")

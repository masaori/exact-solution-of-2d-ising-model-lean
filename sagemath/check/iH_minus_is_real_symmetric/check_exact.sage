# 対象ラベル: iH_minus_is_real_symmetric。QQ(i) の上で厳密に、M_col = 2, 3, 4, 5 について証明の各段を確かめる。
# S_1^{(−)} = i(K_1)_C H_1^{(−)} は iH_1^{(−)} の実数 K_1 倍なので、成分の実性と転置の対称性は iH_1^{(−)} で判定すれば足りる
# （K_1 ∈ ℝ は log を含むが、実数倍は実性と対称性を保つ: real_scalar_multiple_of_real_entry_matrix_has_real_entries・
# transpose_of_matrix_scalar_multiple）。浮動小数点は使わない。
load("../eigenvalues_of_V_minus/_prelude.sage")

rep = Report("iH_minus_is_real_symmetric")
mi = -i_K
# Step 0: 準備と Pauli 行列の積
rep.check(mi * i_K == 1 and mi * mi == -1, "Step 0: (−i)·i = 1、(−i)·(−i) = −1")
rep.check(SY * SX == mi * SZ, "Step 0: σ^yσ^x = (−i)σ^z")
rep.check(SX * SZ == mi * SY, "Step 0: σ^xσ^z = (−i)σ^y")
rep.check(SX * SX == I2, "Step 0: σ^xσ^x = I")
for M in [2, 3, 4, 5]:
    n = 2**M
    Y = {m: jw(M, m, 'y') for m in range(1, M + 1)}
    Z = {m: jw(M, m, 'z') for m in range(1, M + 1)}
    # Step 1: Z_m・Y_m のクロネッカー積の表示
    for m in range(1, M + 1):
        rep.check(Z[m] == kron([SX] * (m - 1) + [SZ] + [I2] * (M - m)) and Y[m] == kron([SX] * (m - 1) + [SY] + [I2] * (M - m)),
                  f"M={M}: Step 1: Z_{m}・Y_{m} = σ^x⊠…⊠σ^x⊠σ^(z/y)⊠I⊠…⊠I", quiet=True)
    # Step 2
    zz = {m: site(M, m, 'z') * site(M, m + 1, 'z') for m in range(1, M)}
    for m in range(1, M):
        rep.check(zz[m] == kron([I2] * (m - 1) + [SZ, SZ] + [I2] * (M - m - 1)), f"M={M}: Step 2: σ_{m}^zσ_{m+1}^z の表示", quiet=True)
        rep.check(Y[m] * Z[m + 1] == mi * zz[m], f"M={M}: Step 2: Y_{m}Z_{m+1} = (−i)σ_{m}^zσ_{m+1}^z", quiet=True)
    G = site(M, 1, 'y')
    for j in range(2, M):
        G = G * site(M, j, 'x')
    G = G * site(M, M, 'y')
    rep.check(G == kron([SY] + [SX] * (M - 2) + [SY]), f"M={M}: Step 2: G = σ^y⊠σ^x⊠…⊠σ^x⊠σ^y")
    rep.check(Y[M] * Z[1] == mi * G, f"M={M}: Step 2: Y_MZ_1 = (−i)G")
    rep.check((i_K * mi) * G == (mi * i_K) * G == G, f"M={M}: Step 2: i(−i) = (−i)i = 1_C（係数の段）", quiet=True)
    H1m = body_finite_sum([body_product(Y[m], Z[m + 1]) for m in range(1, M)])
    H1m = body_sum(H1m, body_product(Y[M], Z[1]))
    Szz = body_finite_sum([zz[m] for m in range(1, M)])
    S = i_K * H1m
    rep.check(S == Szz + G, f"M={M}: Step 2: iH_1^(−) = Σσ^zσ^z + G（S_1^(−) = (K_1)_C(Σσ^zσ^z) + (K_1)_C G の K_1 = 1 の形）")
    rep.check(S == iH1_minus_integer_matrix(M).change_ring(KG), f"M={M}: iH_1^(−) が検算の準備の iH1_minus_integer_matrix と一致", quiet=True)
    # 対照: (+) の側は G の項の符号が逆
    rep.check(i_K * H1_plus(M) == Szz - G and S != i_K * H1_plus(M), f"M={M}: 対照: iH_1^(+) = Σσ^zσ^z − G で、iH_1^(−) とは G の項の符号だけが違う")
    # Step 3
    rep.check(all(zz[m].transpose() == zz[m] for m in range(1, M)), f"M={M}: Step 3: (σ_m^zσ_{{m+1}}^z)^⊤ = σ_m^zσ_{{m+1}}^z")
    rep.check(G.transpose() == G, f"M={M}: Step 3: G^⊤ = G")
    Ry = matrix(KG, [[0, -1], [1, 0]])
    rep.check(SY == i_K * Ry and G == -kron([Ry] + [SX] * (M - 2) + [Ry]), f"M={M}: Step 3: G = (−1)(R^y⊠σ^x⊠…⊠σ^x⊠R^y)")
    real = lambda A: all(z.imag() == 0 for z in A.list())
    rep.check(real(G) and real(Szz) and real(S), f"M={M}: Step 3: G・Σσ^zσ^z・iH_1^(−) の成分は実数")
    rep.check(S.transpose() == S and S.conjugate_transpose() == S, f"M={M}: Step 3: iH_1^(−) は転置で不変でエルミート")
rep.finish()

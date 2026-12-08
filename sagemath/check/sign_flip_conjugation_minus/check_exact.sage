# 対象ラベル: sign_flip_conjugation_minus。QQ(i) の上で厳密に、M_col = 2, 3, 4, 5（偶数と奇数）について確かめる。
# S_1^{(−)} = (i(K_1)_C) H_1^{(−)} のスカラー i(K_1)_C は共役と可換なので、Step 4 は H_1^{(−)} の等式と同値である（K_1 は 1 に置く）。
load("../eigenvalues_of_V_minus/_prelude.sage")

rep = Report("sign_flip_conjugation_minus")
for M in [2, 3, 4, 5]:
    n = 2**M
    Em = [SX if m % 2 == 1 else I2 for m in range(1, M + 1)]
    E_ = kron(Em); F_ = kron([SZ] * M); U = E_ * F_
    In = identity_matrix(KG, n)
    # Step 0
    rep.check(F_ * F_ == In and E_ * E_ == In, f"M={M}: Step 0: FF = I、EE = I")
    Ui = F_ * E_
    rep.check(U * Ui == In and Ui * U == In, f"M={M}: Step 0: U^(−1) = FE")
    Y = {m: jw(M, m, 'y') for m in range(1, M + 1)}
    Z = {m: jw(M, m, 'z') for m in range(1, M + 1)}
    # Step 1
    for k in range(1, M + 1):
        sx, sy, sz = site(M, k, 'x'), site(M, k, 'y'), site(M, k, 'z')
        rep.check(U * sx * Ui == -sx and U * sz * Ui == (-sz if k % 2 == 1 else sz) and U * sy * Ui == (sy if k % 2 == 1 else -sy),
                  f"M={M}: Step 1: k={k} の σ_k^x・σ_k^y・σ_k^z の共役", quiet=True)
    # Step 2
    rep.check(all(U * Y[m] * Ui == Y[m] and U * Z[m] * Ui == -Z[m] for m in range(1, M + 1)), f"M={M}: Step 2: UY_mU^(−1) = Y_m、UZ_mU^(−1) = −Z_m（全 m）")
    # Step 3
    rep.check(all(U * (Y[j] * Z[k]) * Ui == -(Y[j] * Z[k]) for j in range(1, M + 1) for k in range(1, M + 1)),
              f"M={M}: Step 3: U(Y_jZ_k)U^(−1) = −(Y_jZ_k)（全 j, k）")
    bnd = Y[M] * Z[1]
    rep.check(U * bnd * Ui == -bnd, f"M={M}（{'偶数' if M % 2 == 0 else '奇数'}）: Step 3: 境界項 U(Y_MZ_1)U^(−1) = −Y_MZ_1")
    S_ = sum((Y[m] * Z[m + 1] for m in range(1, M)), matrix(KG, n, n, 0))
    H1m = S_ + bnd
    rows = [U * H1m * Ui,
            (U * S_ * Ui) + (U * bnd * Ui),
            sum((U * (Y[m] * Z[m + 1]) * Ui for m in range(1, M)), matrix(KG, n, n, 0)) + (U * bnd * Ui),
            sum((-(Y[m] * Z[m + 1]) for m in range(1, M)), matrix(KG, n, n, 0)) + (-bnd),
            (-S_) + (-bnd),
            -(S_ + bnd),
            -H1m]
    rep.check(all(rows[r] == rows[r + 1] for r in range(len(rows) - 1)), f"M={M}: Step 3: UH_1^(−)U^(−1) の鎖の各行が等しい")
    rep.check(H1m == H1_minus_body(M), f"M={M}: H_1^(−) が def_H1_minus の成分の式と一致", quiet=True)
    # Step 4（K_1 を任意の実数 κ に置いても同じ: スカラー倍は共役と可換）
    for kap in [1, QQ(3) / 7]:
        S1 = (i_K * kap) * H1m
        rep.check(U * S1 * Ui == -S1, f"M={M}: Step 4: US_1^(−)U^(−1) = −S_1^(−)（K_1 → {kap}）", quiet=True)
    # 対照: H_1^(−) は 0 でないので、符号の反転は自明な等式ではない
    rep.check(H1m != 0 and U * H1m * Ui != H1m, f"M={M}: 対照: UH_1^(−)U^(−1) ≠ H_1^(−)（H_1^(−) ≠ O）")
rep.finish()

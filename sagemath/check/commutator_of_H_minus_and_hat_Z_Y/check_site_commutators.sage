# 対象ラベル: commutator_of_H_minus_and_hat_Z_Y
# 証明の Step 1（サイトごとの交換関係）の全ての鎖を、行の式どおりに行列を組んで隣り合う行の一致で確かめる。
# Z_m・Y_m は _shared/pauli_sites_exact.sage の jw（def_jordan_wigner_Z_matrices・def_jordan_wigner_Y_matrices の成分の式）で QQ(i) に作り、
# H_1^{(-)} は _shared/minus_sector_exact.sage の H1_minus、H_2 は _shared/transfer_matrix_factor_inverses.sage の H2（いずれも本文の成分の式）。
# 鎖の先頭の交換子は本文の交換子（comm_body: def_ad_X_matrix の XW - WX を成分の式で）で、途中の行は Sage の `*`・`+`・`-` で組む。
# 周期的な延長: Y♯_0 := Y_M、Y♯_j := Y_j、Z♯_{M+1} := Z_1、Z♯_j := Z_j（1 ≤ j ≤ M）。
# 対照: 反周期的な延長（(+) の側の Y♭_0 := -Y_M、Z♭_{M+1} := -Z_1）では、境界の鎖の最後の行と H_1^{(-)} の鎖の最後の行が一致しない。
load("_prelude.sage")


def run_chain(lines, label):
    for (n0, v0), (n1, v1) in zip(lines, lines[1:]):
        report(v0 == v1, f"{label}: 「{n0}」=「{n1}」")


def msum(terms, n):
    out = matrix(KG, n, n, 0)
    for T in terms:
        out = out + T
    return out


for M in range(2, 6):
    n = 2**M
    I = identity_matrix(KG, n)
    O = matrix(KG, n, n, 0)
    Z = {m: jw(M, m, 'z') for m in range(1, M + 1)}
    Y = {m: jw(M, m, 'y') for m in range(1, M + 1)}
    H1m = H1_minus(M)
    H2m = H2(M)
    Ysh = lambda l: Y[M] if l == 0 else Y[l]
    Zsh = lambda l: Z[1] if l == M + 1 else Z[l]
    rng = range(1, M + 1)
    # 準備: 交換子の第 2 引数の加法性とスカラー倍の鎖（互いに交換しない行列と、実部・虚部とも 0 でない数で）
    iK = KG.gen()
    A, B, C, c = Z[1] * Y[1] + 2 * Y[2], (1 + 2 * iK) * Y[1] * Z[2] + Z[1], Z[1] + 3 * iK * Y[2], 2 - 3 * iK
    run_chain([
        ("[C,A+B]", comm_body(C, A + B)),
        ("C(A+B)-(A+B)C", C * (A + B) - (A + B) * C),
        ("(CA+CB)-(A+B)C", (C * A + C * B) - (A + B) * C),
        ("(CA+CB)-(AC+BC)", (C * A + C * B) - (A * C + B * C)),
        ("(CA+CB)+(-(AC+BC))", (C * A + C * B) + (-(A * C + B * C))),
        ("(CA+CB)+((-AC)+(-BC))", (C * A + C * B) + ((-(A * C)) + (-(B * C)))),
        ("(CA+(-AC))+(CB+(-BC))", (C * A + (-(A * C))) + (C * B + (-(B * C)))),
        ("(CA-AC)+(CB-BC)", (C * A - A * C) + (C * B - B * C)),
        ("[C,A]+[C,B]", comm_body(C, A) + comm_body(C, B)),
    ], f"M={M} 準備 [C,A+B]")
    run_chain([
        ("[C,cA]", comm_body(C, c * A)),
        ("C(cA)-(cA)C", C * (c * A) - (c * A) * C),
        ("c(CA)-(cA)C", c * (C * A) - (c * A) * C),
        ("c(CA)-c(AC)", c * (C * A) - c * (A * C)),
        ("c(CA-AC)", c * (C * A - A * C)),
        ("c[C,A]", c * comm_body(C, A)),
    ], f"M={M} 準備 [C,cA]")
    # 準備: 移項の前の式と、両辺を 2 で割る鎖
    half = KG(2)**(-1)
    for name, W in (("Z", Z), ("Y", Y)):
        for j in rng:
            for k in rng:
                if j != k:
                    run_chain([
                        ("W_jW_k+W_kW_j", W[j] * W[k] + W[k] * W[j]), ("(2·0)I", KG(2 * 0) * I), ("0I", KG(0) * I), ("O", O),
                    ], f"M={M} j={j} k={k} W={name} 移項の前の式")
            Q = W[j] * W[j]
            run_chain([
                ("W_jW_j", Q), ("1(W_jW_j)", KG(1) * Q), ("(2^{-1}·2)(W_jW_j)", (half * 2) * Q), ("2^{-1}(2(W_jW_j))", half * (2 * Q)),
                ("2^{-1}((2·1)I)", half * (KG(2 * 1) * I)), ("2^{-1}(2I)", half * (2 * I)), ("(2^{-1}·2)I", (half * 2) * I),
                ("1I", KG(1) * I), ("I", I),
            ], f"M={M} j={j} W={name} 両辺を 2 で割る")
    # 準備: anticommutator_of_Z_and_Y の 3 式（δ^{(M)}_{(j,k)} を合同式で作る）と、そこから従う 3 行
    for j in rng:
        for k in rng:
            d = 1 if (j - k) % M == 0 else 0
            report(Z[j] * Z[k] + Z[k] * Z[j] == 2 * d * I and Y[j] * Y[k] + Y[k] * Y[j] == 2 * d * I
                   and Z[j] * Y[k] + Y[k] * Z[j] == O, f"M={M} j={j} k={k}: anticommutator_of_Z_and_Y の 3 式")
            report(d == (1 if j == k else 0), f"M={M} j={j} k={k}: 1 ≤ j,k ≤ M では δ^(M)_(j,k) = δ_(j,k)")
            if j != k:
                report(Z[j] * Z[k] == -Z[k] * Z[j] and Y[j] * Y[k] == -Y[k] * Y[j], f"M={M} j={j} k={k}: Z_jZ_k = -Z_kZ_j、Y_jY_k = -Y_kY_j")
            report(Z[j] * Y[k] == -Y[k] * Z[j], f"M={M} j={j} k={k}: Z_jY_k = -Y_kZ_j")
            report(Y[j] * Z[k] == -Z[k] * Y[j], f"M={M} j={j} k={k}: Y_jZ_k = -Z_kY_j")
        report(Z[j] * Z[j] == I and Y[j] * Y[j] == I, f"M={M} j={j}: Z_jZ_j = I、Y_jY_j = I")
    # 相異なる添字の項が消える 4 本の鎖
    for a in rng:
        for j in rng:
            if a == j:
                continue
            Za, Ya, Zj, Yj = Z[a], Y[a], Z[j], Y[j]
            run_chain([
                ("[Z_aY_a, Z_j]", comm_body(Za * Ya, Zj)),
                ("(Z_aY_a)Z_j - Z_j(Z_aY_a)", (Za * Ya) * Zj - Zj * (Za * Ya)),
                ("Z_a(Y_aZ_j) - Z_j(Z_aY_a)", Za * (Ya * Zj) - Zj * (Za * Ya)),
                ("Z_a(-Z_jY_a) - …", Za * (-(Zj * Ya)) - Zj * (Za * Ya)),
                ("-(Z_aZ_j)Y_a - …", -((Za * Zj) * Ya) - Zj * (Za * Ya)),
                ("-(-Z_jZ_a)Y_a - …", -((-(Zj * Za)) * Ya) - Zj * (Za * Ya)),
                ("(Z_jZ_a)Y_a - …", (Zj * Za) * Ya - Zj * (Za * Ya)),
                ("Z_j(Z_aY_a) - Z_j(Z_aY_a)", Zj * (Za * Ya) - Zj * (Za * Ya)),
                ("O", O),
            ], f"M={M} a={a} j={j} [Z_aY_a, Z_j]")
            run_chain([
                ("[Z_aY_a, Y_j]", comm_body(Za * Ya, Yj)),
                ("(Z_aY_a)Y_j - Y_j(Z_aY_a)", (Za * Ya) * Yj - Yj * (Za * Ya)),
                ("Z_a(Y_aY_j) - …", Za * (Ya * Yj) - Yj * (Za * Ya)),
                ("Z_a(-Y_jY_a) - …", Za * (-(Yj * Ya)) - Yj * (Za * Ya)),
                ("-(Z_aY_j)Y_a - …", -((Za * Yj) * Ya) - Yj * (Za * Ya)),
                ("-(-Y_jZ_a)Y_a - …", -((-(Yj * Za)) * Ya) - Yj * (Za * Ya)),
                ("(Y_jZ_a)Y_a - …", (Yj * Za) * Ya - Yj * (Za * Ya)),
                ("Y_j(Z_aY_a) - Y_j(Z_aY_a)", Yj * (Za * Ya) - Yj * (Za * Ya)),
                ("O", O),
            ], f"M={M} a={a} j={j} [Z_aY_a, Y_j]")
            for b in rng:
                Zb = Z[b]
                # [Y_aZ_b, Y_j] = O（a ≠ j。b は任意）
                run_chain([
                    ("[Y_aZ_b, Y_j]", comm_body(Ya * Zb, Yj)),
                    ("(Y_aZ_b)Y_j - Y_j(Y_aZ_b)", (Ya * Zb) * Yj - Yj * (Ya * Zb)),
                    ("Y_a(Z_bY_j) - …", Ya * (Zb * Yj) - Yj * (Ya * Zb)),
                    ("Y_a(-Y_jZ_b) - …", Ya * (-(Yj * Zb)) - Yj * (Ya * Zb)),
                    ("-(Y_aY_j)Z_b - …", -((Ya * Yj) * Zb) - Yj * (Ya * Zb)),
                    ("-(-Y_jY_a)Z_b - …", -((-(Yj * Ya)) * Zb) - Yj * (Ya * Zb)),
                    ("(Y_jY_a)Z_b - …", (Yj * Ya) * Zb - Yj * (Ya * Zb)),
                    ("Y_j(Y_aZ_b) - Y_j(Y_aZ_b)", Yj * (Ya * Zb) - Yj * (Ya * Zb)),
                    ("O", O),
                ], f"M={M} a={a} b={b} j={j} [Y_aZ_b, Y_j]")
    for b in rng:
        for j in rng:
            if b == j:
                continue
            Zb, Zj = Z[b], Z[j]
            for a in rng:
                Ya = Y[a]
                # [Y_aZ_b, Z_j] = O（b ≠ j。a は任意）
                run_chain([
                    ("[Y_aZ_b, Z_j]", comm_body(Ya * Zb, Zj)),
                    ("(Y_aZ_b)Z_j - Z_j(Y_aZ_b)", (Ya * Zb) * Zj - Zj * (Ya * Zb)),
                    ("Y_a(Z_bZ_j) - …", Ya * (Zb * Zj) - Zj * (Ya * Zb)),
                    ("Y_a(-Z_jZ_b) - …", Ya * (-(Zj * Zb)) - Zj * (Ya * Zb)),
                    ("-(Y_aZ_j)Z_b - …", -((Ya * Zj) * Zb) - Zj * (Ya * Zb)),
                    ("-(-Z_jY_a)Z_b - …", -((-(Zj * Ya)) * Zb) - Zj * (Ya * Zb)),
                    ("(Z_jY_a)Z_b - …", (Zj * Ya) * Zb - Zj * (Ya * Zb)),
                    ("Z_j(Y_aZ_b) - Z_j(Y_aZ_b)", Zj * (Ya * Zb) - Zj * (Ya * Zb)),
                    ("O", O),
                ], f"M={M} a={a} b={b} j={j} [Y_aZ_b, Z_j]")
    # 同じ添字を含む項
    for j in rng:
        Zj, Yj = Z[j], Y[j]
        run_chain([
            ("[Z_jY_j, Z_j]", comm_body(Zj * Yj, Zj)),
            ("(Z_jY_j)Z_j - Z_j(Z_jY_j)", (Zj * Yj) * Zj - Zj * (Zj * Yj)),
            ("Z_j(Y_jZ_j) - (Z_jZ_j)Y_j", Zj * (Yj * Zj) - (Zj * Zj) * Yj),
            ("Z_j(-Z_jY_j) - (Z_jZ_j)Y_j", Zj * (-(Zj * Yj)) - (Zj * Zj) * Yj),
            ("-(Z_jZ_j)Y_j - (Z_jZ_j)Y_j", -((Zj * Zj) * Yj) - (Zj * Zj) * Yj),
            ("-IY_j - IY_j", -(I * Yj) - I * Yj),
            ("-Y_j - Y_j", -Yj - Yj),
            ("-2Y_j", -2 * Yj),
        ], f"M={M} j={j} [Z_jY_j, Z_j]")
        run_chain([
            ("[Z_jY_j, Y_j]", comm_body(Zj * Yj, Yj)),
            ("(Z_jY_j)Y_j - Y_j(Z_jY_j)", (Zj * Yj) * Yj - Yj * (Zj * Yj)),
            ("Z_j(Y_jY_j) - (Y_jZ_j)Y_j", Zj * (Yj * Yj) - (Yj * Zj) * Yj),
            ("Z_jI - (Y_jZ_j)Y_j", Zj * I - (Yj * Zj) * Yj),
            ("Z_j - (Y_jZ_j)Y_j", Zj - (Yj * Zj) * Yj),
            ("Z_j - (-Z_jY_j)Y_j", Zj - (-(Zj * Yj)) * Yj),
            ("Z_j + Z_j(Y_jY_j)", Zj + Zj * (Yj * Yj)),
            ("Z_j + Z_jI", Zj + Zj * I),
            ("Z_j + Z_j", Zj + Zj),
            ("2Z_j", 2 * Zj),
        ], f"M={M} j={j} [Z_jY_j, Y_j]")
    for m in range(1, M):
        Ym, Zm1 = Y[m], Z[m + 1]
        run_chain([
            ("[Y_mZ_{m+1}, Z_{m+1}]", comm_body(Ym * Zm1, Zm1)),
            ("(Y_mZ_{m+1})Z_{m+1} - Z_{m+1}(Y_mZ_{m+1})", (Ym * Zm1) * Zm1 - Zm1 * (Ym * Zm1)),
            ("Y_m(Z_{m+1}Z_{m+1}) - (Z_{m+1}Y_m)Z_{m+1}", Ym * (Zm1 * Zm1) - (Zm1 * Ym) * Zm1),
            ("Y_mI - (Z_{m+1}Y_m)Z_{m+1}", Ym * I - (Zm1 * Ym) * Zm1),
            ("Y_m - (Z_{m+1}Y_m)Z_{m+1}", Ym - (Zm1 * Ym) * Zm1),
            ("Y_m - (-Y_mZ_{m+1})Z_{m+1}", Ym - (-(Ym * Zm1)) * Zm1),
            ("Y_m + Y_m(Z_{m+1}Z_{m+1})", Ym + Ym * (Zm1 * Zm1)),
            ("Y_m + Y_mI", Ym + Ym * I),
            ("Y_m + Y_m", Ym + Ym),
            ("2Y_m", 2 * Ym),
        ], f"M={M} m={m} [Y_mZ_(m+1), Z_(m+1)]")
        run_chain([
            ("[Y_mZ_{m+1}, Y_m]", comm_body(Ym * Zm1, Ym)),
            ("(Y_mZ_{m+1})Y_m - Y_m(Y_mZ_{m+1})", (Ym * Zm1) * Ym - Ym * (Ym * Zm1)),
            ("Y_m(Z_{m+1}Y_m) - (Y_mY_m)Z_{m+1}", Ym * (Zm1 * Ym) - (Ym * Ym) * Zm1),
            ("Y_m(-Y_mZ_{m+1}) - (Y_mY_m)Z_{m+1}", Ym * (-(Ym * Zm1)) - (Ym * Ym) * Zm1),
            ("-(Y_mY_m)Z_{m+1} - (Y_mY_m)Z_{m+1}", -((Ym * Ym) * Zm1) - (Ym * Ym) * Zm1),
            ("-IZ_{m+1} - IZ_{m+1}", -(I * Zm1) - I * Zm1),
            ("-Z_{m+1} - Z_{m+1}", -Zm1 - Zm1),
            ("-2Z_{m+1}", -2 * Zm1),
        ], f"M={M} m={m} [Y_mZ_(m+1), Y_m]")
    # 境界項
    YM, Z1 = Y[M], Z[1]
    run_chain([
        ("[Y_MZ_1, Z_1]", comm_body(YM * Z1, Z1)),
        ("(Y_MZ_1)Z_1 - Z_1(Y_MZ_1)", (YM * Z1) * Z1 - Z1 * (YM * Z1)),
        ("Y_M(Z_1Z_1) - (Z_1Y_M)Z_1", YM * (Z1 * Z1) - (Z1 * YM) * Z1),
        ("Y_MI - (Z_1Y_M)Z_1", YM * I - (Z1 * YM) * Z1),
        ("Y_M - (Z_1Y_M)Z_1", YM - (Z1 * YM) * Z1),
        ("Y_M - (-Y_MZ_1)Z_1", YM - (-(YM * Z1)) * Z1),
        ("Y_M + Y_M(Z_1Z_1)", YM + YM * (Z1 * Z1)),
        ("Y_M + Y_MI", YM + YM * I),
        ("Y_M + Y_M", YM + YM),
        ("2Y_M", 2 * YM),
        ("2Y♯_0", 2 * Ysh(0)),
    ], f"M={M} [Y_MZ_1, Z_1]")
    run_chain([
        ("[Y_MZ_1, Y_M]", comm_body(YM * Z1, YM)),
        ("(Y_MZ_1)Y_M - Y_M(Y_MZ_1)", (YM * Z1) * YM - YM * (YM * Z1)),
        ("Y_M(Z_1Y_M) - (Y_MY_M)Z_1", YM * (Z1 * YM) - (YM * YM) * Z1),
        ("Y_M(-Y_MZ_1) - (Y_MY_M)Z_1", YM * (-(YM * Z1)) - (YM * YM) * Z1),
        ("-(Y_MY_M)Z_1 - (Y_MY_M)Z_1", -((YM * YM) * Z1) - (YM * YM) * Z1),
        ("-IZ_1 - IZ_1", -(I * Z1) - I * Z1),
        ("-Z_1 - Z_1", -Z1 - Z1),
        ("-2Z_1", -2 * Z1),
        ("-2Z♯_{M+1}", -2 * Zsh(M + 1)),
    ], f"M={M} [Y_MZ_1, Y_M]")
    # 対照: 反周期的な延長では境界の鎖の最後の行が一致しない
    report(comm_body(YM * Z1, Z1) != 2 * (-Y[M]) and comm_body(YM * Z1, YM) != -2 * (-Z[1]),
           f"M={M}: 対照 反周期的な延長 Y♭_0 = -Y_M、Z♭_(M+1) = -Z_1 では境界の等式が成り立たない")
    # 和へまとめる: H_2
    H2_sum = msum([Z[a] * Y[a] for a in rng], n)
    for j in rng:
        for W, nm, last in [(Z[j], "Z_j", -2 * Y[j]), (Y[j], "Y_j", 2 * Z[j])]:
            run_chain([
                (f"[H_2, {nm}]", comm_body(H2m, W)),
                (f"[Σ Z_aY_a, {nm}]", comm_body(H2_sum, W)),
                (f"Σ_a [Z_aY_a, {nm}]", msum([comm_body(Z[a] * Y[a], W) for a in rng], n)),
                ("[Z_jY_j, ·] + Σ_{a≠j}[Z_aY_a, ·]", comm_body(Z[j] * Y[j], W) + msum([comm_body(Z[a] * Y[a], W) for a in rng if a != j], n)),
                ("[Z_jY_j, ·] + Σ_{a≠j} O", comm_body(Z[j] * Y[j], W) + msum([O for a in rng if a != j], n)),
                ("[Z_jY_j, ·] + O", comm_body(Z[j] * Y[j], W) + O),
                ("[Z_jY_j, ·]", comm_body(Z[j] * Y[j], W)),
                ("右辺", last),
            ], f"M={M} j={j} [H_2, {nm}]")
    # 和へまとめる: H_1^{(-)}
    bulk = lambda W: msum([comm_body(Y[m] * Z[m + 1], W) for m in range(1, M)], n)
    H1_expr = msum([Y[m] * Z[m + 1] for m in range(1, M)], n) + Y[M] * Z[1]
    report(H1_expr == H1m, f"M={M}: def_H1_minus の式 (Σ Y_mZ_(m+1)) + Y_MZ_1 が H1_minus と一致")
    for j in range(2, M + 1):
        W = Z[j]
        run_chain([
            ("[H_1^(-), Z_j]", comm_body(H1m, W)),
            ("[(Σ Y_mZ_{m+1}) + Y_MZ_1, Z_j]", comm_body(H1_expr, W)),
            ("Σ[Y_mZ_{m+1}, Z_j] + [Y_MZ_1, Z_j]", bulk(W) + comm_body(Y[M] * Z[1], W)),
            ("Σ[Y_mZ_{m+1}, Z_j] + O", bulk(W) + O),
            ("Σ[Y_mZ_{m+1}, Z_j]", bulk(W)),
            ("[Y_{j-1}Z_j, Z_j] + Σ_{m≠j-1}", comm_body(Y[j - 1] * Z[j], W) + msum([comm_body(Y[m] * Z[m + 1], W) for m in range(1, M) if m != j - 1], n)),
            ("[Y_{j-1}Z_j, Z_j] + Σ_{m≠j-1} O", comm_body(Y[j - 1] * Z[j], W) + msum([O for m in range(1, M) if m != j - 1], n)),
            ("[Y_{j-1}Z_j, Z_j] + O", comm_body(Y[j - 1] * Z[j], W) + O),
            ("[Y_{j-1}Z_j, Z_j]", comm_body(Y[j - 1] * Z[j], W)),
            ("2Y_{j-1}", 2 * Y[j - 1]),
            ("2Y♯_{j-1}", 2 * Ysh(j - 1)),
        ], f"M={M} j={j} [H_1^(-), Z_j]（2 ≤ j ≤ M）")
    run_chain([
        ("[H_1^(-), Z_1]", comm_body(H1m, Z[1])),
        ("[(Σ Y_mZ_{m+1}) + Y_MZ_1, Z_1]", comm_body(H1_expr, Z[1])),
        ("Σ[Y_mZ_{m+1}, Z_1] + [Y_MZ_1, Z_1]", bulk(Z[1]) + comm_body(Y[M] * Z[1], Z[1])),
        ("Σ O + [Y_MZ_1, Z_1]", msum([O for m in range(1, M)], n) + comm_body(Y[M] * Z[1], Z[1])),
        ("O + [Y_MZ_1, Z_1]", O + comm_body(Y[M] * Z[1], Z[1])),
        ("[Y_MZ_1, Z_1]", comm_body(Y[M] * Z[1], Z[1])),
        ("2Y♯_0", 2 * Ysh(0)),
    ], f"M={M} [H_1^(-), Z_1]")
    for j in range(1, M):
        W = Y[j]
        run_chain([
            ("[H_1^(-), Y_j]", comm_body(H1m, W)),
            ("[(Σ Y_mZ_{m+1}) + Y_MZ_1, Y_j]", comm_body(H1_expr, W)),
            ("Σ[Y_mZ_{m+1}, Y_j] + [Y_MZ_1, Y_j]", bulk(W) + comm_body(Y[M] * Z[1], W)),
            ("Σ[Y_mZ_{m+1}, Y_j] + O", bulk(W) + O),
            ("Σ[Y_mZ_{m+1}, Y_j]", bulk(W)),
            ("[Y_jZ_{j+1}, Y_j] + Σ_{m≠j}", comm_body(Y[j] * Z[j + 1], W) + msum([comm_body(Y[m] * Z[m + 1], W) for m in range(1, M) if m != j], n)),
            ("[Y_jZ_{j+1}, Y_j] + Σ_{m≠j} O", comm_body(Y[j] * Z[j + 1], W) + msum([O for m in range(1, M) if m != j], n)),
            ("[Y_jZ_{j+1}, Y_j] + O", comm_body(Y[j] * Z[j + 1], W) + O),
            ("[Y_jZ_{j+1}, Y_j]", comm_body(Y[j] * Z[j + 1], W)),
            ("-2Z_{j+1}", -2 * Z[j + 1]),
            ("-2Z♯_{j+1}", -2 * Zsh(j + 1)),
        ], f"M={M} j={j} [H_1^(-), Y_j]（1 ≤ j ≤ M-1）")
    run_chain([
        ("[H_1^(-), Y_M]", comm_body(H1m, Y[M])),
        ("[(Σ Y_mZ_{m+1}) + Y_MZ_1, Y_M]", comm_body(H1_expr, Y[M])),
        ("Σ[Y_mZ_{m+1}, Y_M] + [Y_MZ_1, Y_M]", bulk(Y[M]) + comm_body(Y[M] * Z[1], Y[M])),
        ("Σ O + [Y_MZ_1, Y_M]", msum([O for m in range(1, M)], n) + comm_body(Y[M] * Z[1], Y[M])),
        ("O + [Y_MZ_1, Y_M]", O + comm_body(Y[M] * Z[1], Y[M])),
        ("[Y_MZ_1, Y_M]", comm_body(Y[M] * Z[1], Y[M])),
        ("-2Z♯_{M+1}", -2 * Zsh(M + 1)),
    ], f"M={M} [H_1^(-), Y_M]")
    # 対照: H_1^(+)（境界の項 -Y_M Z_1）では j = 1 の行 [H_1, Z_1] = 2Y♯_0 が成り立たない（反周期的な延長の -2Y_M になる）
    H1p = H1_plus(M)
    report(comm_body(H1p, Z[1]) != 2 * Ysh(0) and comm_body(H1p, Z[1]) == -2 * Y[M],
           f"M={M}: 対照 [H_1^(+), Z_1] = -2Y_M ≠ 2Y♯_0")
    print(f"M={M}: Step 1 の全ての鎖を確かめた")

print("RESULT: PASS")

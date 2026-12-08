# 対象ラベル: T_V_minus_hat_Z_Y
# 証明の (z)・(y) の 12 行の鎖と、2 列を並べる 8 行の鎖を、K_1 = 2 log y・K_2 = log x と選んで数体 F の中で厳密に確かめる
# （準備はこのフォルダの _prelude.sage。_shared/transfer_factor_actions_on_check_Z_Y.sage と整数運動量の側の IntFactors）。
# 4 行目・9 行目は linearity_of_T を g → V_2・S、X → Ẑ_μ、W → Ŷ_μ に当てる。その当てはめは、a, b を F 上の多項式環の不定元にして
# T_g(aẐ_μ + bŶ_μ) = aT_g(Ẑ_μ) + bT_g(Ŷ_μ) が多項式として成り立つことと、g ∈ R^×（左右の逆元）であることで別に確かめる。
# 共役 T_g(W) は def_T_g の (gW)g^{-1} を本文の積の成分の式（body_product）と Sage の inverse で作り、
# 行列の組と数の列の積・組と 2×2 行列の積は本文の二つの定義の成分の式で、Mat(2,ℂ) の元と数の列の積は mat_mult の成分の式で作る。
# 主張の左辺は、T_{(V^{(-)})} を経ずに V^{(-)} = S V_2 S（def_V_minus）の Sage の積と inverse で作った共役と比べる。
import sys
load("_prelude.sage")


def mat_mult_by_definition(P, v):
    """mat_mult の (Pv)_{ik} := Σ_j P_{ij} v_{jk}。"""
    return matrix(P.base_ring(), P.nrows(), v.ncols(),
                  lambda i, k: sum((P[i, j] * v[j, k] for j in range(P.ncols())), P.base_ring()(0)))


def col(w):
    return (w[0, 0], w[1, 0])


Ms = [int(a) for a in sys.argv[1:]] or [2, 3, 4]
samples = [(2, 2), (3, QQ(3) / 2)]

for M in Ms:
    for (x, y) in samples:
        f = IntFactors(M, x, y)
        F, i = f.F, f.i
        tag = f"M={M} x={x} y={y}"
        S, S_inv = f.expX, f.expX.inverse()
        V2, V2_inv = f.V2, f.V2.inverse()
        TS = lambda W: body_product(body_product(S, W), S_inv)
        TV2 = lambda W: body_product(body_product(V2, W), V2_inv)
        Vp = S * V2 * S                                   # def_V_minus（Sage の積）
        Vp_inv = Vp.inverse()
        B2 = B2_by_definition(f)
        Id = body_identity(F, f.n)
        report(body_product(S, S_inv) == Id == body_product(S_inv, S) and body_product(V2, V2_inv) == Id == body_product(V2_inv, V2),
               f"{tag}: S・V_2 は R^× の元（左右の逆元。linearity_of_T の仮定 g ∈ R^×）")
        Qab = PolynomialRing(F, ['a', 'b'])
        qa, qb = Qab.gens()
        toQ = lambda A: matrix(Qab, A)
        for mu in range(1, M + 1):
            Zq, Yq = toQ(f.Zc[mu]), toQ(f.Yc[mu])
            for (gname, g, gi) in [("V_2", toQ(V2), toQ(V2_inv)), ("S", toQ(S), toQ(S_inv))]:
                Tg = lambda W: body_product(body_product(g, W), gi)
                lhs = Tg(body_sum(body_scalar(qa, Zq), body_scalar(qb, Yq)))
                report(lhs == body_sum(body_scalar(qa, Tg(Zq)), body_scalar(qb, Tg(Yq))),
                       f"{tag} mu={mu}: linearity_of_T の当てはめ T_{gname}(aẐ + bŶ) = aT_{gname}(Ẑ) + bT_{gname}(Ŷ)（a, b は不定元）")
                report(lhs != body_sum(body_scalar(qb, Tg(Zq)), body_scalar(qa, Tg(Yq))),
                       f"{tag} mu={mu}: 対照 a と b を入れ替えた右辺とは一致しない")
        for mu in range(1, M + 1):
            Zc, Yc = f.Zc[mu], f.Yc[mu]
            ep, em = f.phase(mu, 1), f.phase(mu, -1)
            B1 = B1_by_definition(f, ep, em)
            beta = {1: matrix(F, 2, 1, [f.ch1, (i * em) * f.sh1]),           # 準備の β_1 の置き方
                    2: matrix(F, 2, 1, [((-i) * ep) * f.sh1, f.ch1])}       # 準備の β_2 の置き方
            lab = f"{tag} mu={mu}"
            for j in (1, 2):
                report(all(beta[j][l, 0] == B1[l, j - 1] for l in range(2)), f"{lab}: 準備 (β_{j})_{{l1}} = (B_1(θ))_{{l{j}}}")
            ends = {}
            for (name, X, j, t_actions) in [
                ("(z)", Zc, 1, body_sum(body_scalar(f.ch1, Zc), body_scalar((i * em) * f.sh1, Yc))),
                ("(y)", Yc, 2, body_sum(body_scalar(((-i) * ep) * f.sh1, Zc), body_scalar(f.ch1, Yc))),
            ]:
                b = beta[j]
                w = mat_mult_by_definition(B2, b)
                rows = [
                    TS(TV2(TS(X))),                                                          # 1 行目 def_T_V_minus
                    TS(TV2(t_actions)),                                                      # 2 行目 T_actions_on_hat_Z_Y の左の等号
                    TS(TV2(body_sum(body_scalar(b[0, 0], Zc), body_scalar(b[1, 0], Yc)))),  # 3 行目 β_j の置き方
                    TS(body_sum(body_scalar(b[0, 0], TV2(Zc)), body_scalar(b[1, 0], TV2(Yc)))),  # 4 行目 linearity_of_T（g → V_2）
                    TS(pair_times_column(TV2(Zc), TV2(Yc), *col(b))),                        # 5 行目 def_pair_..._column
                    TS(pair_times_column(*pair_times_two_by_two(Zc, Yc, B2), *col(b))),     # 6 行目 calc_of_TxT 第 2 式
                    TS(pair_times_column(Zc, Yc, *col(w))),                                  # 7 行目 結合律の主張
                    TS(body_sum(body_scalar(w[0, 0], Zc), body_scalar(w[1, 0], Yc))),       # 8 行目 def_pair_..._column
                    body_sum(body_scalar(w[0, 0], TS(Zc)), body_scalar(w[1, 0], TS(Yc))),   # 9 行目 linearity_of_T（g → S）
                    pair_times_column(TS(Zc), TS(Yc), *col(w)),                              # 10 行目 def_pair_..._column
                    pair_times_column(*pair_times_two_by_two(Zc, Yc, B1), *col(w)),         # 11 行目 calc_of_TxT 第 1 式
                    pair_times_column(Zc, Yc, *col(mat_mult_by_definition(B1, w))),         # 12 行目 結合律の主張
                ]
                start = (Vp * X) * Vp_inv
                report(start == rows[0], f"{lab} {name}: T_(V-)(X)（V^(-) の Sage の積と inverse）= 1 行目")
                for n in range(1, len(rows)):
                    report(rows[n - 1] == rows[n], f"{lab} {name}: {n} 行目 = {n + 1} 行目")
                ends[j] = rows[-1]
                # 対照: B_2 の転置で作った 6 行目は 5 行目と一致しない
                report(rows[4] != TS(pair_times_column(*pair_times_two_by_two(Zc, Yc, B2.transpose()), *col(b))),
                       f"{lab} {name}: 対照 6 行目の B_2 を転置すると 5 行目と一致しない")
            # 2 列を並べる鎖
            C = mat_mult_by_definition(B1, B2)            # B_1(θ) B_2（mat_mult）
            Q = mat_mult_by_definition(C, B1)             # (B_1(θ) B_2) B_1(θ)
            final = [
                (ends[1], ends[2]),                                                                         # 1 行目
                tuple(pair_times_column(Zc, Yc, *col(mat_mult_by_definition(C, beta[j]))) for j in (1, 2)),  # 2 行目
                tuple(pair_times_column(Zc, Yc, mat_mult_by_definition(C, beta[j])[0, 0],
                                        mat_mult_by_definition(C, beta[j])[1, 0]) for j in (1, 2)),       # 3 行目（成分を取る約束）
                tuple(pair_times_column(Zc, Yc, sum(C[0, l] * beta[j][l, 0] for l in range(2)),
                                        sum(C[1, l] * beta[j][l, 0] for l in range(2))) for j in (1, 2)),   # 4 行目
                tuple(pair_times_column(Zc, Yc, sum(C[0, l] * B1[l, j - 1] for l in range(2)),
                                        sum(C[1, l] * B1[l, j - 1] for l in range(2))) for j in (1, 2)),    # 5 行目
                tuple(pair_times_column(Zc, Yc, Q[0, j - 1], Q[1, j - 1]) for j in (1, 2)),                  # 6 行目
                pair_times_two_by_two(Zc, Yc, Q),                                                           # 7 行目
            ]
            start = ((Vp * Zc) * Vp_inv, (Vp * Yc) * Vp_inv)
            report(start == final[0], f"{lab}: 2 列を並べる鎖の始点（Sage の共役）= 1 行目")
            for n in range(1, len(final)):
                report(final[n - 1] == final[n], f"{lab}: 2 列を並べる鎖 {n} 行目 = {n + 1} 行目")
            report(Q == (B1 * B2) * B1, f"{lab}: (B_1 B_2) B_1 を mat_mult の成分で組んだものが Sage の積と一致")
            # 8 行目: factorization_of_A_theta_general を θ → θ_μ に当てた値が、def_A_theta の成分の式に θ_μ を入れた A(θ_μ) に等しい。
            # c_1 = cosh 2K_1 = (y^4 + y^{-4})/2、s_1 = (y^4 - y^{-4})/2、c_2 = cosh 2K_2 = (x^2 + x^{-2})/2、c_2^* = cosh 2K_2^*、s_2^* = sinh 2K_2^*。
            # cos θ_μ・sin θ_μ は位相から (e_+ + e_-)/2・(e_+ - e_-)/(2i) と作り、QQbar への埋め込みが全実数上の cos(2πμ/M)・sin(2πμ/M)
            # （half_integer_phase_exact.sage の cos2pi・sin2pi）に等しいことを確かめる（Euler の公式による読み。本文で全実数の cos・sin は未整備）。
            y4, x2 = f.y**4, f.x**2
            c1, s1, c2 = (y4 + y4**(-1)) / 2, (y4 - y4**(-1)) / 2, (x2 + x2**(-1)) / 2
            c2s, s2s = f.ch2, f.sh2
            cth, sth = (ep + em) / 2, (ep - em) / (2 * i)
            emb = embedding_to_qqbar(f)
            report(emb(cth) == QQbar(cos2pi(QQ(mu) / M)) and emb(sth) == QQbar(sin2pi(QQ(mu) / M)),
                   f"{lab}: 位相から作った cos θ_μ・sin θ_μ が cos(2πμ/M)・sin(2πμ/M) に等しい")
            dg = c1 * c2s - (s1 * s2s) * cth
            A_th = matrix(F, 2, 2, [dg, ((i * ep) * s2s) * ((c1 * cth - i * sth) - s1 * c2),
                                    (((-i) * em) * s2s) * ((c1 * cth + i * sth) - s1 * c2), dg])
            report(Q == A_th, f"{lab}: 8 行目 (B_1(θ_μ)B_2)B_1(θ_μ) = A(θ_μ)（def_A_theta の成分の式）")
            report(pair_times_two_by_two(Zc, Yc, A_th) == start, f"{lab}: 主張 (T_(V-)(Ẑ), T_(V-)(Ŷ)) = (Ẑ, Ŷ)A(θ_μ)（始点は Sage の共役）")
            # 対照: G = (B_1B_2)B_1 の成分の順序を誤る（転置）と一致しない。
            if Q != Q.transpose():
                report(pair_times_two_by_two(Zc, Yc, Q.transpose()) != start, f"{lab}: 対照 G の転置では一致しない")
            else:
                print(f"SKIP: {lab}: G が対称なので転置の対照は意味を持たない")
        print(f"{tag}: done")
print("RESULT: PASS")

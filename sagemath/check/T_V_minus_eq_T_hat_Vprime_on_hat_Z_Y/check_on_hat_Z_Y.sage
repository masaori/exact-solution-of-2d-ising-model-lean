# 対象ラベル: T_V_minus_eq_T_hat_Vprime_on_hat_Z_Y
#  (a) 準備 1: ψ̂†_μ = p_11 Ẑ_μ + p_21 Ŷ_μ、ψ̂_μ = p_12 Ẑ_μ + p_22 Ŷ_μ（P̂_μ の成分。def_hat_fermi の係数と一致）。
#  (b) 準備 2: P̂_μ P̂_μ^{-1} = I_2（零モードでは P̂_M^{-1} = R_0、diagonalization_of_A_theta_zero_mode_signed）と、
#      X_l = q_1l Ψ_1 + q_2l Ψ_2（QQbar の行列で厳密、M_col = 2, 3。M_col = 4 はボール）。
#  (c) 本体の鎖（11 個の等号）: 第 1〜4 等号は V^{(-)} の側を数体 F で厳密に（T_{(V^{(-)})} = T_S∘T_{V_2}∘T_S、
#      T_{V^{(-)}}(X) = (V^{(-)}X)(V^{(-)})^{-1}）、第 5 等号以降はボールで組み、隣り合う行が重なる。
#  (d) 主張: 全 μ ∈ 𝓜̂ で T_{(V^{(-)})}(Ẑ_μ)（厳密な値をボールへ移したもの）と T_{(V̂')}(Ẑ_μ)（ボール）が重なる。Ŷ_μ も同じ。
#  対照: e(0) < 0 で零モードの係数を |e(0)| にした V̂' では Ẑ_M・Ŷ_M で重ならない。
load("../def_hat_Vprime/_prelude.sage")
rep = Report("T_V_minus_eq_T_hat_Vprime_on_hat_Z_Y")

for M in MS:
    for Yq in YS:
        ex = M in [2, 3]
        s = HatSetting(M, Yq, exact_qqbar=ex)
        tg = s.tag(); J = s.J; n = s.n
        sq = QQbar(M).sqrt()
        for m in J:
            um, up, h = s.co[m]
            P = matrix(QQbar, 2, 2, [um, up, h, h])
            # (b) 逆元
            if m == M:
                Pinv = matrix(QQbar, 2, 2, [-QQbar.zeta(4) * sq, sq, QQbar.zeta(4) * sq, sq])        # R_0
            else:
                Pinv = P.inverse()
                I2 = identity_matrix(QQbar, 2)
                hmu = (1 / P.det()) * P.adjugate()
                inverse_rows = [
                    Pinv,
                    Pinv * I2,
                    Pinv * (P * hmu),
                    (Pinv * P) * hmu,
                    I2 * hmu,
                    hmu,
                ]
                for step in range(len(inverse_rows) - 1):
                    rep.check(inverse_rows[step] == inverse_rows[step + 1],
                              f"(b) {tg} μ={m}: 逆元一意性の等号 {step + 1}", quiet=True)
                rep.check(P * Pinv == P * hmu,
                          f"(b) {tg} μ={m}: P̂P̂^{{-1}} = P̂h", quiet=True)
                rep.check(P * hmu == I2,
                          f"(b) {tg} μ={m}: P̂h = I", quiet=True)
            okb = P * Pinv == identity_matrix(QQbar, 2) and Pinv * P == identity_matrix(QQbar, 2)
            # (a)(b) の行列の等式
            if ex:
                Psi = (s.psidQ[m], s.psiQ[m]); X = (s.ZQ[m], s.YQ[m])
                oka = Psi[0] == P[0, 0] * X[0] + P[1, 0] * X[1] and Psi[1] == P[0, 1] * X[0] + P[1, 1] * X[1]
                okb &= all(X[l] == Pinv[0, l] * Psi[0] + Pinv[1, l] * Psi[1] for l in range(2))
            else:
                Psi = (s.psidb[m], s.psib[m]); X = (s.Zb[m], s.Yb[m])
                cb = lambda z: CB(z)
                oka = balls_overlap(Psi[0], body_sum(body_scalar(cb(P[0, 0]), X[0]), body_scalar(cb(P[1, 0]), X[1]))) and \
                      balls_overlap(Psi[1], body_sum(body_scalar(cb(P[0, 1]), X[0]), body_scalar(cb(P[1, 1]), X[1])))
                okb &= all(balls_overlap(X[l], body_sum(body_scalar(cb(Pinv[0, l]), Psi[0]), body_scalar(cb(Pinv[1, l]), Psi[1]))) for l in range(2))
            rep.check(oka, f"(a) {tg} μ={m}: 準備 1 ψ̂ の成分表示", quiet=True)
            rep.check(okb, f"(b) {tg} μ={m}: 準備 2 P̂P̂^{{-1}} = I と X_l = q_1l Ψ_1 + q_2l Ψ_2", quiet=True)
            # (c) 本体の鎖
            Pb = (s.psidb[m], s.psib[m])
            q = lambda a, l: CB(Pinv[a, l])
            ex_e = (CB(s.eps[m].exp()), CB((-s.eps[m]).exp()))
            for l, (XF, Xb) in enumerate(((s.ZF[m], s.Zb[m]), (s.YF[m], s.Yb[m]))):
                TcX = s.T_composite(XF)
                TgX = body_product(body_product(s.V, XF), s.Vi)
                rep.check(TcX == TgX, f"(c) {tg} μ={m} l={l+1}: 第 2 等号 T_(V^(-)) = T_V^(-)（F で厳密）", quiet=True)
                rows = [
                    s.mcb(TcX),                                                                                         # T_(V^(-))(X_l)
                    body_sum(body_scalar(q(0, l), body_product(body_product(s.Vb, Pb[0]), s.Vib)),
                             body_scalar(q(1, l), body_product(body_product(s.Vb, Pb[1]), s.Vib))),                     # 第 3・第 4 等号
                    body_sum(body_scalar(q(0, l), body_scalar(ex_e[0], Pb[0])), body_scalar(q(1, l), body_scalar(ex_e[1], Pb[1]))),  # 第 5 等号
                    body_sum(body_scalar(q(0, l), s.Tvp(Pb[0])), body_scalar(q(1, l), s.Tvp(Pb[1]))),                 # 第 6・第 7 等号
                    s.Tvp(body_sum(body_scalar(q(0, l), Pb[0]), body_scalar(q(1, l), Pb[1]))),                         # 第 8・第 9 等号
                    s.Tvp(Xb),                                                                                          # 第 10 等号
                ]
                okc = all(balls_overlap(rows[t], rows[t + 1]) for t in range(len(rows) - 1))
                rep.check(okc, f"(c) {tg} μ={m} l={l+1}: 本体の鎖の隣り合う行が重なる", quiet=True)
                rep.check(balls_overlap(rows[0], rows[-1]), f"(d) {tg} μ={m}: 主張 T_(V^(-))({'Ẑ' if l == 0 else 'Ŷ'}_μ) = T_(V̂')({'Ẑ' if l == 0 else 'Ŷ'}_μ)", quiet=True)
        if s.r0 < 1:
            alt = body_finite_sum([body_scalar(CB(abs(s.eps[v]) if v == M else s.eps[v]), body_difference(s.Pb[v], s.half)) for v in J])
            Va, Vai = body_exp_ball(alt), body_exp_ball(body_negation(alt))
            bad = not balls_overlap(s.mcb(s.T_composite(s.ZF[M])), body_product(body_product(Va, s.Zb[M]), Vai))
            rep.check(bad, f"対照 {tg}: 零モードの係数を |e(0)| にした V̂' では Ẑ_M で重ならない")
        print(f"  {tg}: 済（累計 {rep.n} 件、失敗 {rep.fail} 件）")
rep.finish()

# 対象ラベル: commutation_V_minus_hat_psi
#  V^{(-)} = S V_2 S（S = (V_1^{(-)})^{1/2}。def_V_minus）を、H_1^{(-)} のスペクトル射影で作った S と成分の式の V_2 から、
#  数体 F = Q(ζ_{4M}, y)（y = exp(K_1/2) = Y^{1/4}）の上の実の行列として厳密に作る。M_col = 2, 3, 4、K_2 = log 2（x = 2）、
#  Y = exp(2K_1) ∈ {(11/10)^4（e(0) > 0）, 16（e(0) < 0）, 5/3（e(0) = 0）}。全 μ ∈ M̂ について
#   (i)  本体の鎖の第 3 行（T_V_minus_is_conjugation・T_V_minus_hat_Z_Y）: V Ẑ_μ V^{-1} = A_11 Ẑ_μ + A_21 Ŷ_μ、V Ŷ_μ V^{-1} = A_12 Ẑ_μ + A_22 Ŷ_μ
#        （A = A(θ_μ) は def_A_theta の定義どおり）。
#   (ii) 準備 4: P̂_μ の列が A(θ_μ) の固有ベクトルで、固有値が (exp ε̂_μ, exp(-ε̂_μ))。μ ∈ M̂° では exp γ(θ_μ) を def_arccosh の w ∈ AA で、
#        零モードでは exp e(0) = X/Y で持つ（QQbar）。w = γ_1 + |γ_2|（lambda_eq_exp_gamma_general_theta）も確かめる。
#   (iii) 主張: (i)(ii) から T(ψ̂†_μ) = exp(ε̂_μ) ψ̂†_μ、T(ψ̂_μ) = exp(-ε̂_μ) ψ̂_μ。零モードは F の行列のまま直接、
#        M_col = 2, 3 の全 μ は QQbar へ移した行列で直接確かめる。
#  対照: e(0) < 0 で零モードに diagonalization_of_A_theta_integer_momentum の Q_M = P_A(θ_M) の第 1 列を使うと、固有値は exp|e(0)| で exp e(0) と異なる。
load("../anticommutator_of_hat_psi/_prelude.sage")
rep = Report("commutation_V_minus_hat_psi")
xq = 2
for M in [2, 3, 4]:
    S0 = IntSetting(M)
    assert S0.zeta == S0.L.gen()
    for Yq in [QQ(11/10)**4, QQ(16), QQ(5)/3]:
        k = couplings(Yq, xq**2)
        r0 = k['r']
        F, (zF, yF), embF = number_field_elements_from_algebraics([QQbar.zeta(4*M), AA(Yq)**(1/4)], minimal=True)
        homL = S0.L.hom([zF])
        toF = lambda A: matrix(F, A.nrows(), A.ncols(), lambda a, c: homL(S0.L(A[a, c].constant_coefficient())))
        Sm = exp_by_spectral_projectors(iH1_minus_integer_matrix(M), lambda lm: yF**lm, F)
        V2 = V2_by_components(M, lambda m: QQ(xq)**m, F)
        V = Sm*V2*Sm; Vi = V.inverse()
        Zh = {m: toF(S0.hatZ(m)) for m in range(1, M+1)}; Yh = {m: toF(S0.hatY(m)) for m in range(1, M+1)}
        co = hat_coefficients(M, k)
        ok_i = ok_ii = ok_w = True
        ok_inv_det = ok_inv_right = ok_inv_left = True
        ok_inv_steps = [True] * 5
        Amats = {}
        for mv in range(1, M+1):
            Lc, I_, Ep, Em, c_, s_ = integer_angle(M, mv)
            A = A_by_definition(I_, Ep, Em, c_, s_, k)
            hc = Lc.hom([zF])
            AF = A.apply_map(hc, F)
            Amats[mv] = A
            TZ = V*Zh[mv]*Vi; TY = V*Yh[mv]*Vi
            ok_i &= TZ == AF[0,0]*Zh[mv] + AF[1,0]*Yh[mv] and TY == AF[0,1]*Zh[mv] + AF[1,1]*Yh[mv]
            AQ = A.apply_map(lambda e: to_QQbar(e, M), QQbar)
            um, up, h = co[mv]
            if mv < M:
                g1 = to_QQbar(gamma1_by_definition(c_, k), M)
                g2 = to_QQbar(gamma2_by_definition(I_, Ep, c_, s_, k), M)
                lam = arccosh_w(g1)
                ok_w &= QQbar(lam) == g1 + (g2*g2.conjugate()).sqrt()
            else:
                lam = QQbar(r0)
            c1v = vector(QQbar, [um, h]); c2v = vector(QQbar, [up, h])
            ok_ii &= AQ*c1v == lam*c1v and AQ*c2v == (1/lam)*c2v
            if mv < M:
                B = matrix(QQbar, 2, 2, [um, up, h, h])
                detB = B.det()
                ok_inv_det &= detB != 0
                if detB != 0:
                    Id2 = identity_matrix(QQbar, 2)
                    H = (1/detB) * B.adjugate()
                    Bin = B.inverse()
                    ok_inv_right &= B*H == Id2
                    ok_inv_left &= H*B == Id2
                    inverse_rows = [Bin, Bin*Id2, Bin*(B*H), (Bin*B)*H, Id2*H, H]
                    for j in range(5):
                        ok_inv_steps[j] &= inverse_rows[j] == inverse_rows[j+1]
        rep.check(ok_i, f"(i) M={M}, Y={Yq}: V Ẑ_μ V^{{-1}}・V Ŷ_μ V^{{-1}} = (Ẑ_μ, Ŷ_μ) A(θ_μ) の成分（全 μ ∈ M̂）")
        rep.check(ok_ii, f"(ii) M={M}, Y={Yq}: P̂_μ の列が固有値 exp(±ε̂_μ) の固有ベクトル（全 μ、e(0) の符号 {sign(r0-1)}）")
        rep.check(ok_w, f"(ii) M={M}, Y={Yq}: exp γ(θ_μ) = γ_1 + |γ_2|（μ ∈ M̂°）")
        rep.check(ok_inv_det and ok_inv_right and ok_inv_left, f"(ii) M={M}, Y={Yq}: 非零モードで det P̂_μ ≠ 0、P̂_μ h_μ = I、h_μ P̂_μ = I")
        for j, ok in enumerate(ok_inv_steps, start=1):
            rep.check(ok, f"(ii) M={M}, Y={Yq}: 非零モードの P̂_μ^{{-1}} = h_μ の鎖 第 {j} 行 = 第 {j+1} 行")
        # (iii) 零モードを F で直接
        Lc = CyclotomicField(4*M)
        sq = [w for w in Lc(M).sqrt(all=True) if to_QQbar(w, M) > 0][0]
        sF = Lc.hom([zF])(sq); iF = zF**M
        pd = (iF/(2*sF))*Zh[M] + (1/(2*sF))*Yh[M]
        pm = (-iF/(2*sF))*Zh[M] + (1/(2*sF))*Yh[M]
        rep.check(V*pd*Vi == r0*pd and V*pm*Vi == (1/r0)*pm, f"(iii) M={M}, Y={Yq}: 零モード T(ψ̂†_M) = exp(e(0)) ψ̂†_M、T(ψ̂_M) = exp(-e(0)) ψ̂_M（F の行列で直接）")
        if r0 < 1:
            Lc2, I2c, Ep2, Em2, c2_, s2_ = integer_angle(M, -M)
            g2m = gamma2_by_definition(I2c, Ep2, c2_, s2_, k)
            absg = -(r0 - 1/r0)/2
            qd = -absg/(2*sq*g2m)
            qpsi = Lc2.hom([zF])(qd)*Zh[M] + (1/(2*sF))*Yh[M]
            rep.check(V*qpsi*Vi != r0*qpsi and V*qpsi*Vi == (1/r0)*qpsi, f"対照 M={M}, Y={Yq}: Q_M = P_A(θ_M) の第 1 列で作ると固有値は exp|e(0)| = exp(-e(0))")
        if M in [2, 3]:
            embQ = lambda Mx: Mx.apply_map(embF, QQbar)
            VQ = embQ(V); ViQ = embQ(Vi)
            ok = True
            for mv in range(1, M+1):
                um, up, h = co[mv]
                ZQ = embQ(Zh[mv]); YQ = embQ(Yh[mv])
                lam = QQbar(r0) if mv == M else arccosh_w(to_QQbar(gamma1_by_definition(integer_angle(M, mv)[4], k), M))
                psd = um*ZQ + h*YQ; ps = up*ZQ + h*YQ
                ok &= VQ*psd*ViQ == lam*psd and VQ*ps*ViQ == (1/lam)*ps
            rep.check(ok, f"(iii) M={M}, Y={Yq}: 全 μ ∈ M̂ で T(ψ̂†_μ) = exp(ε̂_μ) ψ̂†_μ、T(ψ̂_μ) = exp(-ε̂_μ) ψ̂_μ（QQbar の行列で直接）")
rep.finish()

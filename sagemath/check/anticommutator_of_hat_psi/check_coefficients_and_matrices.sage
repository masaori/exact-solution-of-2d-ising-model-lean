# 対象ラベル: anticommutator_of_hat_psi
#  (a) 準備 2 が引く anticommutator_of_hat_Z_Y（仮置きの主張）の 3 式を、M_col = 2, 3, 4 の全 μ, ν ∈ M̂ で、円分体の行列で確かめる。
#      準備 1 の [Ŷ_μ, Ẑ_ν]_+ = O も確かめる。
#  (b) 準備 5 の係数の等式: 結合定数（e(0) > 0、< 0、= 0、臨界点）と M_col = 2..6 で、ν = μ̄ の全 μ ∈ M̂ について QQbar で
#      場合 (a)（μ ∈ M̂°）: a_ν = b_μ、b_ν = a_μ、r_ν = r_μ、b_μ b_ν = -(ρρ)、tt = 4M_col、u^-_μu^-_ν = u^+_μu^+_ν = -(tt)^{-1}、u^-_μu^+_ν = (tt)^{-1}。
#      場合 (b)（μ = M_col）: u^-u^- = u^+u^+ = -(tt)^{-1}、u^-u^+ = (tt)^{-1}。
#      どちらも hh = (tt)^{-1}、u^-u^- + hh = u^+u^+ + hh = 0、(u^-u^+ + hh)(2M_col) = 1。
#  (c) 主張: M_col = 2, 3 と同じ結合定数で、def_hat_fermi どおりに ψ̂†_μ・ψ̂_μ を QQbar の 2^M 次行列として作り、全 μ, ν ∈ M̂ の
#      3 つの反交換子が O・δ_{ν,μ̄} I・O に等しいこと（M_col が偶数のときの μ = M_col/2 と零モードの μ̄ = μ を含む）。
#  対照: 共役添字を M_col + 1 - μ に取り違えると [ψ̂†_μ, ψ̂_ν]_+ = δ I が崩れる。
load("_prelude.sage")
rep = Report("anticommutator_of_hat_psi")
acomm = lambda X, W: X*W + W*X
ZY = {}
for M in [2, 3, 4]:
    F = CyclotomicField(4 * M)
    Zh, Yh = hat_ZY_over(M, F)
    ZY[M] = (F, Zh, Yh)
    n = 2**M; I = identity_matrix(F, n); O = zero_matrix(F, n)
    ok = True; ok1 = True
    for mv in range(1, M + 1):
        for nv in range(1, M + 1):
            d = 1 if nv == hat_bar(M, mv) else 0
            ok &= acomm(Zh[mv], Zh[nv]) == 2*M*d*I and acomm(Zh[mv], Yh[nv]) == O and acomm(Yh[mv], Yh[nv]) == 2*M*d*I
            ok1 &= acomm(Yh[mv], Zh[nv]) == O
    rep.check(ok, f"(a) M={M}: anticommutator_of_hat_Z_Y の 3 式（全 μ, ν ∈ M̂）")
    rep.check(ok1, f"(a) M={M}: 準備 1 の [Ŷ_μ, Ẑ_ν]_+ = O")

CPL = [(3/2, 3), (4, 3), (critical_Y(5), 5), (2, 3)]   # e(0) > 0、< 0、= 0、臨界点かつ e(0) = 0
for (Yv, Zv) in CPL:
    k = couplings(Yv, Zv)
    for M in range(2, 7):
        co = hat_coefficients(M, k)
        t = 2 * QQbar(M).sqrt(); tt = t*t
        ok_a = ok_b = ok_sum = True
        for mv in range(1, M + 1):
            nv = hat_bar(M, mv)
            um, up, h = co[mv]; vm, vp, _ = co[nv]
            if mv < M:
                F1, I1, Ep1, Em1, c1_, s1_ = integer_angle(M, mv); a_mu = to_QQbar(gamma2_by_definition(I1, Ep1, c1_, s1_, k), M)
                F1, I1, Ep1, Em1, c1_, s1_ = integer_angle(M, -mv); b_mu = to_QQbar(gamma2_by_definition(I1, Ep1, c1_, s1_, k), M)
                F1, I1, Ep1, Em1, c1_, s1_ = integer_angle(M, nv); a_nu = to_QQbar(gamma2_by_definition(I1, Ep1, c1_, s1_, k), M)
                F1, I1, Ep1, Em1, c1_, s1_ = integer_angle(M, -nv); b_nu = to_QQbar(gamma2_by_definition(I1, Ep1, c1_, s1_, k), M)
                r = (a_mu*a_mu.conjugate()).sqrt(); rn = (a_nu*a_nu.conjugate()).sqrt()
                ok_a &= a_nu == b_mu and b_nu == a_mu and rn == r and b_mu*b_nu == -(r*r) and tt == 4*M
                ok_a &= um*vm == -1/tt and up*vp == -1/tt and um*vp == 1/tt
            else:
                ok_b &= nv == M and um*vm == -1/tt and up*vp == -1/tt and um*vp == 1/tt
            ok_sum &= h*h == 1/tt and um*vm + h*h == 0 and up*vp + h*h == 0 and (um*vp + h*h)*(2*M) == 1
        rep.check(ok_a, f"(b) (Y,Z)=({Yv},{Zv}), M={M}: 準備 5 の場合 (a) の等式（全 μ ∈ M̂°、ν = μ̄）")
        rep.check(ok_b, f"(b) (Y,Z)=({Yv},{Zv}), M={M}: 準備 5 の場合 (b) の等式（μ = ν = M_col）")
        rep.check(ok_sum, f"(b) (Y,Z)=({Yv},{Zv}), M={M}: 3 つの係数の和")

bad_wrong_conj = 0
for (Yv, Zv) in CPL[:3]:
    k = couplings(Yv, Zv)
    for M in [2, 3]:
        F, Zh, Yh = ZY[M]
        emb = lambda A: A.apply_map(lambda x: to_QQbar(x, M), QQbar)
        ZQ = {m: emb(Zh[m]) for m in Zh}; YQ = {m: emb(Yh[m]) for m in Yh}
        co = hat_coefficients(M, k)
        psd = {m: co[m][0]*ZQ[m] + co[m][2]*YQ[m] for m in ZQ}
        ps = {m: co[m][1]*ZQ[m] + co[m][2]*YQ[m] for m in ZQ}
        n = 2**M; I = identity_matrix(QQbar, n); O = zero_matrix(QQbar, n)
        ok = True
        for mv in range(1, M + 1):
            for nv in range(1, M + 1):
                d = 1 if nv == hat_bar(M, mv) else 0
                ok &= acomm(psd[mv], psd[nv]) == O and acomm(psd[mv], ps[nv]) == d*I and acomm(ps[mv], ps[nv]) == O
                dw = 1 if nv == M + 1 - mv else 0
                if acomm(psd[mv], ps[nv]) != dw*I:
                    bad_wrong_conj += 1
        rep.check(ok, f"(c) (Y,Z)=({Yv},{Zv}), M={M}: 主張の 3 式（ψ̂ を def_hat_fermi どおりに作った行列、全 μ, ν ∈ M̂）")
rep.check(bad_wrong_conj > 0, f"対照: 共役添字を M_col+1-μ に取り違えると [ψ̂†_μ, ψ̂_ν]_+ = δ I が崩れる組が {bad_wrong_conj} 個ある")
rep.finish()

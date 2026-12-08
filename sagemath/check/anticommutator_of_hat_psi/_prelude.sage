# 対象ラベル: anticommutator_of_hat_psi・commutation_V_minus_hat_psi の検算の準備。
#  - 結合定数・整数運動量の角度・γ_1・γ_2・A(θ) は gamma_2_theta_integer_momentum_nonzero の検算の準備を読む。
#  - Ẑ_μ・Ŷ_μ は T_V_minus_hat_Z_Y の検算の準備（本文の定め方で作った作用素）を読む。
#  - def_hat_fermi の係数: μ ∈ M̂° では P_A(θ_μ)（diagonalization_P_D_general_theta）の列、μ = M_col では P_0 の列。
load("../../_shared/transfer_factor_actions_on_check_Z_Y.sage")
load("../T_V_minus_hat_Z_Y/integer_momentum_operators.sage")
load("../gamma_2_theta_integer_momentum_nonzero/_prelude.sage")

def hat_ZY_over(M, F):
    """IntSetting の Ẑ_μ・Ŷ_μ（L[k1,k2] の行列で定数項だけを持つ）を、ζ_{4M} ↦ F.gen() で F の行列へ移す。"""
    S0 = IntSetting(M)
    assert S0.zeta == S0.L.gen()
    hom = S0.L.hom([F.gen()])
    conv = lambda A: matrix(F, A.nrows(), A.ncols(), lambda r, c: hom(S0.L(A[r, c].constant_coefficient())))
    return {mv: conv(S0.hatZ(mv)) for mv in range(1, M + 1)}, {mv: conv(S0.hatY(mv)) for mv in range(1, M + 1)}

def hat_bar(M, mv):
    return M - mv if mv < M else M

def hat_coefficients(M, k):
    """def_hat_fermi の係数 (u^-_λ, u^+_λ, h) を QQbar で返す（λ ∈ M̂）。√M_col は QQbar の正の平方根。"""
    t = 2 * QQbar(M).sqrt()
    out = {}
    for lm in range(1, M + 1):
        if lm < M:
            F, I_, Ep, Em, co, si = integer_angle(M, -lm)
            b = to_QQbar(gamma2_by_definition(I_, Ep, co, si, k), M)
            F, I_, Ep, Em, co, si = integer_angle(M, lm)
            a = to_QQbar(gamma2_by_definition(I_, Ep, co, si, k), M)
            r = (a * a.conjugate()).sqrt()
            assert r > 0 and b != 0
            out[lm] = (-r / (t * b), r / (t * b), 1 / t)
        else:
            out[lm] = (QQbar.zeta(4) / t, -QQbar.zeta(4) / t, 1 / t)
    return out

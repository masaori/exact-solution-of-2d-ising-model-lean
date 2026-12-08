# 対象ラベル: def_hat_Vprime・action_of_T_hat_Vprime_on_hat_psi・T_V_minus_eq_T_hat_Vprime_on_hat_Z_Y・
#   T_V_minus_eq_T_hat_Vprime・V_minus_eq_c_hat_Vprime の検算の共通の準備。
#  - 結合定数・角度・γ_1・γ_2・A(θ)・ψ̂ の係数（def_hat_fermi）は anticommutator_of_hat_psi の検算の準備を読む。
#  - V^{(-)} は commutation_V_minus_hat_psi の検算と同じく、S = (V_1^{(-)})^{1/2} を H_1^{(-)} のスペクトル射影と
#    y = Y^{1/4} の冪で、V_2 を成分の式で作り、数体 F = Q(ζ_{4M}, y) の上で厳密に持つ（K_2 = log 2、Z = exp(2K_2) = 4）。
#    T_{(V^{(-)})} は def_T_V_minus の三つの共役 T_S∘T_{V_2}∘T_S の合成で作る。
#  - Ẑ_μ・Ŷ_μ は円分体 Q(ζ_{4M}) の行列（hat_ZY_over）と、ζ ↦ F の ζ で移した F の行列の両方で持つ。
#  - ψ̂†_μ・ψ̂_μ の係数は QQbar（√M_col と |γ_2(θ_μ)| を含む）。
#  - ε̂_μ（def_hat_Vprime）: μ ∈ M̂° では γ(θ_μ) = arccosh γ_1(θ_μ) = log w（def_arccosh の w = γ_1 + √(γ_1^2 - 1) ∈ AA）、
#    μ = M_col では e(0) = log(X/Y)（def_zero_mode_energy、exp e(0) = X/Y ∈ QQ）。
#  **浮動小数点を使う所と理由**: ε̂_μ は実対数（arccosh と e(0)）で、V̂' = exp(X̂) と exp(-X̂) は def_exp の級数の極限なので、
#  ℝ への脱出を含む。これらだけを RealBallField・ComplexBallField（512 ビット）の区間で囲み、等号は区間が重なることで判定する。
#  行列の exp の尾の上界は s^{N+1}/(N+1)!/(1 - s/(N+2))（s は成分の 2 乗和の平方根の上界で def_matrix_norm のノルム以上）で、
#  2^{-300} 未満になるまで N を伸ばす（T_V_plus_eq_T_check_Vprime_on_check_Z_Y の検算と同じ）。
#  V^{(-)}・Ẑ・Ŷ・ψ̂ の係数は厳密な値（F・円分体・QQbar）をボールへ移したもの。
load("../anticommutator_of_hat_psi/_prelude.sage")
load("../../_shared/matrix_negation_and_difference_by_definition.sage")
import sys

CB = ComplexBallField(512)
RB = RealBallField(512)

class Report:
    def __init__(self, title):
        self.title = title; self.n = 0; self.fail = 0
        print("==", title)

    def check(self, ok, label, quiet=False):
        self.n += 1
        if not ok:
            self.fail += 1
        if not ok or not quiet:
            print(("PASS " if ok else "FAIL ") + label)

    def finish(self):
        print(f"-- {self.title}: {self.n - self.fail}/{self.n} PASS")
        if self.fail:
            print("RESULT: FAIL")
            sys.exit(1)
        print("RESULT: PASS")


def body_exp_ball(A):
    """def_exp の部分和 Σ_{p=0}^{N} A^p/p!（積は mat_mult の成分の式）に尾の上界を各成分の半径として足したボール。"""
    n = A.nrows()
    s = sum((z.real()**2 + z.imag()**2) for z in A.list()).sqrt()
    s = RB(s.upper())
    N = 20
    while not (s < N + 2 and (s**(N + 1) / factorial(N + 1)) < RB(2)**(-300)):
        N += 10
    Ex = matrix(CB, n, n, 0); Pw = body_identity(CB, n)
    for p in range(N + 1):
        Ex = body_sum(Ex, body_scalar(CB(1) / factorial(p), Pw))
        if p < N:
            Pw = body_product(Pw, A)
    rad = (s**(N + 1) / factorial(N + 1) / (1 - s / (N + 2))).upper()
    return matrix(CB, n, n, lambda r_, c_: CB(Ex[r_, c_].real().add_error(rad), Ex[r_, c_].imag().add_error(rad)))


def balls_overlap(A, B):
    return all(A[i, j].overlaps(B[i, j]) for i in range(A.nrows()) for j in range(A.ncols()))


def balls_contain_zero(A):
    return all(A[i, j].contains_zero() for i in range(A.nrows()) for j in range(A.ncols()))


# 結合定数: K_2 = log 2（Z = 4、X = exp(2K_2^*) = 5/3）、Y = exp(2K_1)。
#   Y = (11/10)^4 で e(0) > 0（X > Y）、Y = 16 で e(0) < 0、Y = 5/3 で e(0) = 0（K_1 = K_2^*）。
XQ = 2
YS = [QQ(11/10)**4, QQ(16), QQ(5)/3]
MS = [2, 3, 4]


def e0_sign(k):
    return sign(k['r'] - 1)


class HatSetting:
    """一つの (M_col, Y) について、V^{(-)}（厳密）・Ẑ・Ŷ・ψ̂ の係数（厳密）と、そのボール、ε̂_μ・X̂・V̂'・exp(-X̂) のボールを持つ。"""

    def __init__(self, M, Yq, exact_qqbar=False):
        self.M = M; self.Yq = Yq
        k = couplings(Yq, XQ**2); self.k = k
        self.r0 = k['r']                       # exp e(0) = X/Y
        n = 2**M; self.n = n
        J = list(range(1, M + 1)); self.J = J
        F, (zF, yF), embF = number_field_elements_from_algebraics([QQbar.zeta(4*M), AA(Yq)**(1/4)], minimal=True)
        self.F, self.embF = F, embF
        S0 = IntSetting(M); assert S0.zeta == S0.L.gen()
        homL = S0.L.hom([zF])
        toF = lambda A: matrix(F, A.nrows(), A.ncols(), lambda a, c: homL(S0.L(A[a, c].constant_coefficient())))
        Sm = exp_by_spectral_projectors(iH1_minus_integer_matrix(M), lambda lm: yF**lm, F)
        Smi = exp_by_spectral_projectors(iH1_minus_integer_matrix(M), lambda lm: yF**(-lm), F)
        V2 = V2_by_components(M, lambda m: QQ(XQ)**m, F)
        V2i = V2.inverse()
        I = body_identity(F, n); self.IF = I
        assert body_product(Sm, Smi) == I and body_product(Smi, Sm) == I
        assert body_product(V2, V2i) == I and body_product(V2i, V2) == I
        self.Sm, self.Smi, self.V2, self.V2i = Sm, Smi, V2, V2i
        # def_V_minus の V^{(-)} := (S V_2) S と、その逆元 (S^{-1} V_2^{-1}) S^{-1}
        self.V = body_product(body_product(Sm, V2), Sm)
        self.Vi = body_product(body_product(Smi, V2i), Smi)
        assert body_product(self.V, self.Vi) == I and body_product(self.Vi, self.V) == I
        self.ZF = {m: toF(S0.hatZ(m)) for m in J}
        self.YF = {m: toF(S0.hatY(m)) for m in J}
        # 実空間の Z_j・Y_j（def_jordan_wigner_Z_matrices の行列）を F へ移す
        iF = zF**M
        assert iF**2 == -1
        kgF = lambda A: matrix(F, A.nrows(), A.ncols(), lambda a, c: QQ(A[a, c].real()) + QQ(A[a, c].imag()) * iF)
        self.ZrF = {j: kgF(jw(M, j, 'z')) for j in J}
        self.YrF = {j: kgF(jw(M, j, 'y')) for j in J}
        self.co = hat_coefficients(M, k)      # (u^-_μ, u^+_μ, h) ∈ QQbar
        # F → CB
        gcb = CB(embF(F.gen()))
        self.toCB = lambda x: x.polynomial()(gcb) if x != 0 else CB(0)
        self.mcb = lambda A: matrix(CB, A.nrows(), A.ncols(), lambda a, c: self.toCB(A[a, c]))
        self.Zb = {m: self.mcb(self.ZF[m]) for m in J}
        self.Yb = {m: self.mcb(self.YF[m]) for m in J}
        self.psidb = {m: body_sum(body_scalar(CB(self.co[m][0]), self.Zb[m]), body_scalar(CB(self.co[m][2]), self.Yb[m])) for m in J}
        self.psib = {m: body_sum(body_scalar(CB(self.co[m][1]), self.Zb[m]), body_scalar(CB(self.co[m][2]), self.Yb[m])) for m in J}
        # ε̂_μ
        self.g1 = {}
        self.eps = {}
        for m in J:
            if m < M:
                Lc, I_, Ep, Em, c_, s_ = integer_angle(M, m)
                g1 = AA(to_QQbar(gamma1_by_definition(c_, k), M))
                self.g1[m] = g1
                self.eps[m] = RB(arccosh_w(g1)).log()        # def_arccosh: arccosh g = log(g + √(g^2-1))
            else:
                self.eps[m] = RB(self.r0).log()              # def_zero_mode_energy: e(0) = log(X/Y)
        self.Ib = body_identity(CB, n)
        self.half = body_scalar(CB(1) / 2, self.Ib)
        self.Pb = {m: body_product(self.psidb[m], self.psib[hat_bar(M, m)]) for m in J}
        self.Xb = body_finite_sum([body_scalar(CB(self.eps[m]), body_difference(self.Pb[m], self.half)) for m in J])
        self.Vp = body_exp_ball(self.Xb)
        self.Vm = body_exp_ball(body_negation(self.Xb))
        self.Vb = self.mcb(self.V); self.Vib = self.mcb(self.Vi)
        if exact_qqbar:
            emQ = lambda A: A.apply_map(embF, QQbar)
            self.ZQ = {m: emQ(self.ZF[m]) for m in J}; self.YQ = {m: emQ(self.YF[m]) for m in J}
            self.psidQ = {m: self.co[m][0]*self.ZQ[m] + self.co[m][2]*self.YQ[m] for m in J}
            self.psiQ = {m: self.co[m][1]*self.ZQ[m] + self.co[m][2]*self.YQ[m] for m in J}

    def T_composite(self, X):
        """def_T_V_minus の T_{(V^{(-)})}(X) := T_S(T_{V_2}(T_S(X)))（F の中で厳密）。"""
        c = lambda g, W, gi: body_product(body_product(g, W), gi)
        return c(self.Sm, c(self.V2, c(self.Sm, X, self.Smi), self.V2i), self.Smi)

    def Tvp(self, Wb):
        """def_hat_Vprime (2) の T_{(V̂')}(W) := (V̂'W)(V̂')^{-1}（ボール）。"""
        return body_product(body_product(self.Vp, Wb), self.Vm)

    def tag(self):
        return f"M={self.M}, Y={self.Yq}（e(0) の符号 {e0_sign(self.k)}）"

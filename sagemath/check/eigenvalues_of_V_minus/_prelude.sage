# 対象ラベル: 章「ε の固有値 −1 の側の V^{(−)} とその対角化」の末尾の V̂' の固有値から V^{(−)} の固有値までの主張
#   （hat_X_in_number_operators・eigenvalues_of_hat_Vprime・eigenvalues_of_inverse_of_hat_Vprime・trace_of_hat_Vprime・
#   iH_minus_is_real_symmetric・sign_flip_conjugation_minus・V_minus_is_positive_definite・V_minus_is_invertible・
#   trace_V_minus_is_positive・constant_c_value_odd_sector・eigenvalues_of_V_minus）の検算の共通の準備。
#  - 結合定数・V^{(−)}・ψ̂・ε̂_μ・X̂・V̂' のボールは def_hat_Vprime/_prelude.sage（HatSetting）を読む。
#    K_2 = log 2（Z = 4、X = exp(2K_2^*) = 5/3）、Y = exp(2K_1) は (11/10)^4（e(0) > 0）、16（e(0) < 0）、5/3（e(0) = 0）。
#    2s_2 = 2 sinh 2K_2 = Z − 1/Z = 15/4。M_col = 2, 3, 4。
#  - ExactV: V^{(−)} = ((V_1^{(−)})^{1/2} V_2)(V_1^{(−)})^{1/2} を数体 F = Q(ζ_{4M}, Y^{1/4}) の上で厳密に持つ（HatSetting と同じ作り方）。
#    w_μ := exp(ε̂_μ) ∈ AA は、μ ∈ M̂° では def_arccosh の w = γ_1(θ_μ) + √(γ_1(θ_μ)^2 − 1)、μ = M_col では exp(e(0)) = X/Y。
#    exp(ĝ(ε))・Λ̂_ε・2cosh(ε̂_μ/2) は w_μ の平方根の冪で厳密に書ける（exp(ε̂_μ/2) = √w_μ）。
#  - NumOps: n̂_μ = ψ̂†_μ ψ̂_{μ̄}（def_hat_number_operator）と Q̂_ε（hat_joint_eigenspace_decomposition）を、
#    def_hat_number_operator/_prelude.sage の HatFermions と同じ作り方で数体 K の上で厳密に持ち、ボールへ移す。
#  **浮動小数点を使う所と理由**: ε̂_μ は実対数（arccosh と e(0)）で、X̂ の係数と V̂' = exp(X̂)・exp(−X̂)（def_exp の級数の極限）は
#  ℝ への脱出を含む。V̂' を含む行の検算だけを RealBallField・ComplexBallField（512 ビット）の区間で行い、等号は区間が重なることで判定する。
#  V^{(−)} の固有値・トレース・正定値性・c の値は、exp(ε̂_μ) = w_μ が代数的数なので、F・AA・QQbar で厳密に判定する。
load("../def_hat_Vprime/_prelude.sage")
import itertools

SETTINGS = [(M, Yq) for M in MS for Yq in YS]


def eps_list(M):
    return [tuple(e) for e in itertools.product([0, 1], repeat=M)]


def two_s2():
    k = couplings(YS[0], XQ**2)
    return 2 * k['s2']                  # 2 sinh 2K_2（def_cosh_sinh。Z = exp(2K_2)）


class ExactV:
    """V^{(−)}・その因子・逆元を F で、w_μ = exp(ε̂_μ) を AA で持つ。"""

    def __init__(self, M, Yq):
        self.M = M; self.Yq = Yq
        k = couplings(Yq, XQ**2); self.k = k; self.r0 = k['r']
        n = 2**M; self.n = n
        F, (zF, yF), embF = number_field_elements_from_algebraics([QQbar.zeta(4*M), AA(Yq)**(1/4)], minimal=True)
        self.F, self.embF, self.yF = F, embF, yF
        self.S1i = iH1_minus_integer_matrix(M)          # iH_1^{(−)}（整数行列）
        self.Sm = exp_by_spectral_projectors(self.S1i, lambda lm: yF**lm, F)       # exp((1/2)K_1 iH_1^{(−)})、y = exp(K_1/2)
        self.Smi = exp_by_spectral_projectors(self.S1i, lambda lm: yF**(-lm), F)
        self.V2 = V2_by_components(M, lambda m: QQ(XQ)**m, F)
        self.V2i = self.V2.inverse()
        self.I = identity_matrix(F, n)
        self.V = body_product(body_product(self.Sm, self.V2), self.Sm)
        self.R = body_product(body_product(self.Smi, self.V2i), self.Smi)
        self.a = AA(two_s2())**(QQ(M) / 2)              # (2s_2)^{M_col/2} ∈ AA_{>0}
        self.w = {}
        for m in range(1, M + 1):
            if m < M:
                Lc, I_, Ep, Em, c_, s_ = integer_angle(M, m)
                self.w[m] = arccosh_w(AA(to_QQbar(gamma1_by_definition(c_, k), M)))
            else:
                self.w[m] = AA(self.r0)
        self.sw = {m: self.w[m].sqrt() for m in self.w}  # exp(ε̂_μ/2)

    def toQ(self, A):
        return A.apply_map(self.embF, QQbar)

    def exp_g(self, eps, w=None):
        """exp(ĝ(ε)) = Π_μ exp(ε̂_μ(ε_μ − 1/2)) = Π_μ (√w_μ)^{2ε_μ − 1}（AA）。"""
        sw = self.sw if w is None else {m: w[m].sqrt() for m in w}
        return prod(sw[m + 1]**(2 * eps[m] - 1) for m in range(self.M))

    def Lam(self, eps, w=None):
        return self.a * self.exp_g(eps, w)

    def t(self):
        """Π_μ 2cosh(ε̂_μ/2) = Π_μ (√w_μ + 1/√w_μ)（def_cosh_sinh）。"""
        return prod(self.sw[m] + 1 / self.sw[m] for m in self.sw)

    def tag(self):
        return f"M={self.M}, Y={self.Yq}（e(0) の符号 {sign(self.r0 - 1)}）"


class NumOps:
    """n̂_μ と Q̂_ε を数体 K で厳密に持つ（HatFermions と同じ作り方。埋め込みも持つ）。"""

    def __init__(self, M, Yq):
        self.M = M
        k = couplings(Yq, XQ**2)
        Fc = CyclotomicField(4 * M)
        Zh, Yh = hat_ZY_over(M, Fc)
        co = hat_coefficients(M, k)
        vals = [QQbar.zeta(4 * M)] + [c for mv in range(1, M + 1) for c in co[mv]]
        K, elts, emb = number_field_elements_from_algebraics(vals, minimal=True)
        self.K, self.emb = K, emb
        hom = Fc.hom([elts[0]])
        n = 2**M; self.n = n
        self.I = identity_matrix(K, n)
        psd = {}; ps = {}
        for i, mv in enumerate(range(1, M + 1)):
            um, up, h = elts[1 + 3 * i: 4 + 3 * i]
            psd[mv] = um * Zh[mv].apply_map(hom, K) + h * Yh[mv].apply_map(hom, K)
            ps[mv] = up * Zh[mv].apply_map(hom, K) + h * Yh[mv].apply_map(hom, K)
        self.nop = {mv: psd[mv] * ps[hat_bar(M, mv)] for mv in range(1, M + 1)}
        g = CB(emb(K.gen()))
        self.toCB = lambda x: x.polynomial()(g) if x != 0 else CB(0)
        self.mcb = lambda A: matrix(CB, A.nrows(), A.ncols(), lambda r_, c_: self.toCB(A[r_, c_]))

    def Q(self, eps):
        out = self.I
        for m in range(1, self.M + 1):
            f = self.nop[m] if eps[m - 1] == 1 else self.I - self.nop[m]
            out = out * f
        return out


def ball_trace(A):
    return sum(A[i, i] for i in range(A.nrows()))

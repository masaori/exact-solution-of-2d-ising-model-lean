# 整数運動量の側の T_{(V_1^{(-)})^{1/2}}・T_{V_2} の Ẑ・Ŷ への作用を、数体 F の中で厳密に扱う準備。
# この検算フォルダの中だけで使う（同じ内容の写しを、整数運動量の側の各検算フォルダが持つ）。
# 先に _shared/transfer_factor_actions_on_check_Z_Y.sage（Factors・pair_times_column・embedding_to_qqbar）と、
# このフォルダの integer_momentum_operators.sage（IntSetting・iH1_minus_integer_matrix）を読み込んでおくこと。
#
# 半整数運動量の側と同じく K_1 := 2 log y（y ∈ QQ, y > 1）、K_2 := log x（x ∈ QQ, x > 1）と選ぶ。このとき
#   exp(±X)（X := ((i/2)(K_1)_C)H_1^{(-)} = (log y)(iH_1^{(-)})）は、iH_1^{(-)} が整数の固有値をもつ整数行列なので、
#   固有値 λ の射影に y^{±λ} を掛けて QQ に入る（exp_by_spectral_projectors が Σ P_λ = I と S P_λ = λ P_λ を確かめる）。
#   V_2・a・exp(±Y)・cosh・sinh は半整数運動量の側と同じ（Factors）。
# 位相 exp(s·i(θ_μ)_C) は F の中の ζ_{4M} の像 z の冪 z^{4μs}。F := QQ(ζ_{4M}, √(2s_2), √t)。


class IntFactors(Factors):
    """一つの (M_col, x, y) について、F の中に H_1^{(-)}・H_2・Ẑ_μ・Ŷ_μ・exp(±X)・V_2・a・exp(±Y) と cosh・sinh・位相を持つ。
    Factors（半整数運動量の側）の V_2・a・exp(±Y)・cosh・sinh をそのまま使い、H_1・exp(±X)・Ẑ_μ・Ŷ_μ・位相を替える。"""

    def __init__(self, M, x, y):
        Factors.__init__(self, M, x, y)
        S0 = IntSetting(M)
        hom = S0.L.hom([self.z])
        F = self.F
        to_F_P = lambda A: matrix(F, A.nrows(), A.ncols(), lambda r, c: hom(S0.L(A[r, c].constant_coefficient())))
        self.H1 = to_F_P(S0.H1)
        self.H2 = to_F_P(S0.H2)
        self.Zc = {mu: to_F_P(S0.hatZ(mu)) for mu in range(1, M + 1)}
        self.Yc = {mu: to_F_P(S0.hatY(mu)) for mu in range(1, M + 1)}
        self.S1 = iH1_minus_integer_matrix(M)
        self.expX = exp_by_spectral_projectors(self.S1, lambda lam: self.y**lam, F)
        self.expmX = exp_by_spectral_projectors(self.S1, lambda lam: self.y**(-lam), F)
        # (V_1^{(-)})^{1/2} は (V_1^{(+)})^{1/2} と異なる（検算が半整数運動量の側の値を見ているのではない）
        assert self.expX != exp_by_spectral_projectors(iH1_plus_integer_matrix(M), lambda lam: self.y**lam, F)

    def phase(self, mu, s):
        """exp(s·i(θ_μ)_C) = ζ_{4M}^{4μs}。"""
        return self.z**integer_phase_exponent(self.M, mu, s)

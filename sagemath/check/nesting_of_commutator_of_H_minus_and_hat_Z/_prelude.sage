# 対象ラベル: nesting_of_commutator_of_H_minus_and_hat_Z
# 共通の準備。(+) の側の検算（nesting_of_commutator_of_H_and_check_Z）の準備 _shared/half_integer_check_operators.sage を読み、
# H_1^{(+)} を H_1^{(-)}（_shared/minus_sector_exact.sage の H1_minus。def_H1_minus の成分の式）に、半整数運動量の位相を
# 整数運動量の位相に替える。
#   θ_μ = 2πμ_R/(M_col)_R（def_theta_integer_momentum）は π の有理数倍なので、exp(i(θ_μ)_C) を 1 の冪根 ζ_{M}^{μ} として持つ。
#   円分体は (+) の側と同じ L := QQ(ζ_{4M})（i = ζ_{4M}^{M} を含めるため）に取り、exp(i(θ_μ)_C) = ζ_{4M}^{4μ} とする。
# minus_sector_exact.sage を先に読む（half_integer_phase_exact.sage の 512 ビットの RB・CB を後から上書きさせないため）。
load("../../_shared/minus_sector_exact.sage")
load("../../_shared/half_integer_check_operators.sage")


def theta_over_2pi_int(M, mu):
    """θ_μ/(2π) = μ_R/(M_col)_R ∈ QQ。"""
    return QQ(mu) / QQ(M)


def int_phase(L, zeta, M, mu, s):
    """exp(s·i(θ_μ)_C)（s ∈ ZZ）を L = QQ(ζ_{4M}) の元として返す。exp(i(θ_μ)_C) = ζ_{4M}^{4μ}。"""
    return zeta**(4 * mu * s)


def int_phase_qqbar_crosscheck(L, zeta, M, mu, s):
    """int_phase を QQbar へ埋め込んだ値が E(s·θ_μ/(2π))（half_integer_phase_exact.sage の 1 の冪根）に一致することを確かめる。"""
    emb = [e for e in L.embeddings(QQbar) if e(zeta) == QQbar.zeta(4 * M)]
    assert len(emb) == 1
    return emb[0](int_phase(L, zeta, M, mu, s)) == E(s * theta_over_2pi_int(M, mu))


class MinusSetting(Setting):
    """一つの M_col について、本文の定め方で作った H_1^{(-)}・H_2・Ẑ_μ・Ŷ_μ を P の行列として持つ。"""

    def __init__(self, M):
        Setting.__init__(self, M)
        self.H1_plus_control = self.H1
        self.H1 = to_ring(H1_minus(M), self.L, self.zeta, self.P)

    def ph(self, mu, s):
        return self.P(int_phase(self.L, self.zeta, self.M, mu, s))

    def hatZ(self, mu):
        """def_integer_momentum_hatZ: Σ_j exp(-i(j_R θ_μ)_C) Z_j（スカラー倍と有限和は本文の成分の式）。"""
        return body_finite_sum([body_scalar(self.ph(mu, -j), self.Z[j]) for j in range(1, self.M + 1)])

    def hatY(self, mu):
        """def_integer_momentum_hatY。"""
        return body_finite_sum([body_scalar(self.ph(mu, -j), self.Y[j]) for j in range(1, self.M + 1)])

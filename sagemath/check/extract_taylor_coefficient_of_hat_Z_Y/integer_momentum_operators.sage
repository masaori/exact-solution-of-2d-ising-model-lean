# 整数運動量の側（章「ε の固有値 -1 の側の V^{(-)} とその対角化」）の作用素を、本文の定め方で作る準備。
# この検算フォルダの中だけで使う（同じ内容の写しを、整数運動量の側の各検算フォルダが持つ）。
# 先に _shared/half_integer_check_operators.sage（Z_m・Y_m・H_2・Setting・comm_body など）を読み込んでおくこと。
#
# - H_1^{(-)}（def_H1_minus）:= (Σ_{m=1}^{M-1} Y_m Z_{m+1}) + Y_M Z_1。有限和・積・和は本文の成分の式で組み、Sage の `*`・`+` で
#   組んだものと一致を確かめる。H_1^{(+)} とは境界の項の符号だけが違うことも確かめる。
# - 整数運動量 θ_μ := 2πμ/M（def_theta_integer_momentum）は π の有理数倍なので、位相 exp(s·i(θ_μ)_C) を 1 の冪根として
#   円分体 L := QQ(ζ_{4M}) に持つ: exp(i(θ_μ)_C) = ζ_{4M}^{4μ}（= ζ_M^μ）、i = ζ_{4M}^{M}。
#   この表し方は Euler の公式を前提にしているので、IntSetting を作るたびに、(1) L を ζ_{4M} ↦ exp(2πi/(4M)) で QQbar へ
#   埋め込んだ値が 1 の冪根 E(sμ/M)（half_integer_phase_exact.sage）に等しいこと、(2) 本文の exp の部分和のボール
#   body_exp_i_ball(s·2πμ/M)（512 bit。尾の評価を半径に足したもの）が E(sμ/M) を含むことを確かめる（ℝ への脱出はこの照合だけ）。
# - Ẑ_μ・Ŷ_μ（def_integer_momentum_hatZ・def_integer_momentum_hatY）:= Σ_j exp(-i(j_R θ_μ)_C) Z_j（Y_j）。
#   スカラー倍と有限和は本文の成分の式で組む。


def H1_minus_body(M):
    """def_H1_minus を本文の成分の式で組み、Sage の演算で組んだものと一致し、H_1^{(+)} と異なることを確かめて返す（KG の行列）。"""
    S = body_finite_sum([body_product(jw(M, m, 'y'), jw(M, m + 1, 'z')) for m in range(1, M)])
    H = body_sum(S, body_product(jw(M, M, 'y'), jw(M, 1, 'z')))
    n = 2**M
    Hs = sum((jw(M, m, 'y') * jw(M, m + 1, 'z') for m in range(1, M)), matrix(KG, n, n, 0)) + jw(M, M, 'y') * jw(M, 1, 'z')
    assert H == Hs, "H_1^(-) の成分の式と Sage の演算が一致しない"
    assert H != H1_plus(M) and H - H1_plus(M) == 2 * (jw(M, M, 'y') * jw(M, 1, 'z')), "H_1^(-) と H_1^(+) の差が境界の項の 2 倍でない"
    return H


def iH1_minus_integer_matrix(M):
    """S_1 := iH_1^{(-)}。KG で作り、虚部が 0 で成分が整数であることを確かめてから QQ の行列にする。"""
    S = body_scalar(i_K, H1_minus_body(M))
    assert all(z.imag() == 0 and QQ(z.real()) in ZZ for z in S.list())
    return matrix(QQ, S.nrows(), S.ncols(), [QQ(z.real()) for z in S.list()])


# 検算の本体が E を別の意味の変数名に使っても壊れないよう、読み込んだ時点の E（1 の冪根）を別名で持つ。
_ROOT_OF_UNITY_E = E
_BODY_EXP_I_BALL = body_exp_i_ball


def integer_phase_exponent(M, mu, s):
    """exp(s·i(θ_μ)_C) = ζ_{4M}^{4μs} の指数。"""
    return 4 * mu * s


def check_integer_phase_representation(L, zeta, M):
    """位相の表し方の照合。全ての μ ∈ {1..M} と、s ∈ {±1}、Ẑ・Ŷ の定義に現れる s = -j（j = 1..M）について確かめる。"""
    emb = [e for e in L.embeddings(QQbar) if e(zeta) == QQbar.zeta(4 * M)]
    assert len(emb) == 1
    emb = emb[0]
    PI_ = RealBallField(512).pi()
    for mu in range(1, M + 1):
        for s in sorted(set([-1, 1] + [-j for j in range(1, M + 1)])):
            val = emb(zeta**integer_phase_exponent(M, mu, s))
            q = QQ(s * mu) / M
            assert val == _ROOT_OF_UNITY_E(q), f"M={M} mu={mu} s={s}: 円分体の位相が E(sμ/M) と一致しない"
            ball = _BODY_EXP_I_BALL(RealBallField(512)(s) * 2 * PI_ * RealBallField(512)(mu) / RealBallField(512)(M))
            assert ball.overlaps(ComplexBallField(512)(_ROOT_OF_UNITY_E(q))), \
                f"M={M} mu={mu} s={s}: 本文の exp のボールが E(sμ/M) を含まない"
    # 対照: 半整数運動量の位相 ζ_{4M}^{2(2μ-1)} とは異なる
    assert all(zeta**integer_phase_exponent(M, mu, 1) != zeta**(2 * (2 * mu - 1)) for mu in range(1, M + 1))
    print(f"PASS: M={M}: 位相 exp(s·i(θ_μ)_C) の円分体の値が E(sμ/M) に等しく、本文の exp のボールに含まれる（全 μ、s = ±1, -1..-M）。"
          f"対照: 半整数運動量の位相とは異なる")
    return True


class IntSetting(Setting):
    """一つの M_col について、本文の定め方で作った H_1^{(-)}・H_2・Ẑ_μ・Ŷ_μ を P = L[k1, k2] の行列として持つ。
    Setting（半整数運動量の側）の Z_m・Y_m・H_2 をそのまま使い、H_1 と位相だけを整数運動量の側のものに替える。"""

    def __init__(self, M):
        Setting.__init__(self, M)
        self.H1 = to_ring(H1_minus_body(M), self.L, self.zeta, self.P)
        assert check_integer_phase_representation(self.L, self.zeta, M)

    def ph(self, mu, s):
        """exp(s·i(θ_μ)_C)（s ∈ ZZ）。"""
        return self.P(self.zeta**integer_phase_exponent(self.M, mu, s))

    def hatZ(self, mu):
        """def_integer_momentum_hatZ: Σ_j exp(-i(j_R θ_μ)_C) Z_j（スカラー倍と有限和は本文の成分の式）。"""
        return body_finite_sum([body_scalar(self.ph(mu, -j), self.Z[j]) for j in range(1, self.M + 1)])

    def hatY(self, mu):
        """def_integer_momentum_hatY: Σ_j exp(-i(j_R θ_μ)_C) Y_j。"""
        return body_finite_sum([body_scalar(self.ph(mu, -j), self.Y[j]) for j in range(1, self.M + 1)])

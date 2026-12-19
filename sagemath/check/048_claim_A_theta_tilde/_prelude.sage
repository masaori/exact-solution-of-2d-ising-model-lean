# ---------------------------------------------------------
# 共通: 半整数運動量 theta~_mu = 2 pi (mu - 1/2) / M における A(theta~_mu)
#   structured-latex/content/eigenvalue_problem_diagonalization_and_exponential_form.ts に対応
#
#   gamma_1(th) = c_1 c_2^* - s_1 s_2^* cos th
#   gamma_2(th) = i e^{i th} s_2^* (c_1 cos th - i sin th - s_1 c_2)
#   A(th) = [[gamma_1(th), gamma_2(th)], [-gamma_2(-th), gamma_1(th)]]
#
# _shared/defs.sage は symbolic 版（K1, K2 を変数に残す）だが、ここでは
# 多数の (M, mu, K_1, K_2) を回すので RDF/CDF の数値版を用意する。
# ---------------------------------------------------------
import os

_dir = os.path.dirname(os.path.abspath(__file__)) if '__file__' in dir() else '.'

TOL = 1e-10
CI = CDF(I)


def K2_star_of(K2):
    """K_2^* := -1/2 log(tanh K_2)"""
    return -RDF(log(tanh(RDF(K2)))) / 2


def coeffs(K1, K2):
    """def_indexed_hyperbolic_abbreviations の c_1, s_1, c_2, s_2, c_2^*, s_2^* を数値で返す。"""
    K1 = RDF(K1)
    K2 = RDF(K2)
    K2s = K2_star_of(K2)
    return {
        'K1': K1, 'K2': K2, 'K2s': K2s,
        'c1': RDF(cosh(2 * K1)), 's1': RDF(sinh(2 * K1)),
        'c2': RDF(cosh(2 * K2)), 's2': RDF(sinh(2 * K2)),
        'c2s': RDF(cosh(2 * K2s)), 's2s': RDF(sinh(2 * K2s)),
    }


def g1(th, P):
    return RDF(P['c1'] * P['c2s'] - P['s1'] * P['s2s'] * cos(RDF(th)))


def g2(th, P):
    th = RDF(th)
    return CDF(CI * exp(CI * th) * P['s2s'] *
               (P['c1'] * cos(th) - CI * sin(th) - P['s1'] * P['c2']))


def A_mat(th, P):
    return matrix(CDF, [[g1(th, P), g2(th, P)],
                        [-g2(-th, P), g1(th, P)]])


def th_tilde(M, mu):
    """半整数運動量 theta~_mu = 2 pi (mu - 1/2) / M"""
    return RDF(2 * pi * (RDF(mu) - RDF(1) / 2) / M)


def th_int(M, mu):
    """整数運動量 theta_mu = 2 pi mu / M（対比用）"""
    return RDF(2 * pi * RDF(mu) / M)


def K2_critical(K1):
    """sinh(2K_1) sinh(2K_2) = 1 を満たす K_2（臨界点）"""
    K1 = RDF(K1)
    return RDF(arcsinh(1 / sinh(2 * K1))) / 2


# ---------------------------------------------------------
# パラメータ集合
#   CRIT_*: 厳密な臨界点 sinh 2K_1 sinh 2K_2 = 1（gamma_2 の零点が存在しうる唯一の場所）
#   NEAR_*: その近傍
#   GEN_* : 一般の点
# ---------------------------------------------------------
def _crit(K1):
    return (RDF(K1), K2_critical(K1))


def _near(K1, eps):
    K1 = RDF(K1)
    return (K1, K2_critical(K1) * (1 + RDF(eps)))


K_CASES = [
    _crit(0.4),                      # 臨界点（非等方）
    _crit(0.4406867935097715),       # 臨界点（等方 K_1 = K_2 = K_c）
    _crit(0.2),
    _crit(1.2),
    _near(0.4, 1e-9), _near(0.4, -1e-9),
    _near(0.4, 1e-4), _near(0.4, -1e-4),
    _near(0.4406867935097715, 1e-6), _near(0.4406867935097715, -1e-6),
    (RDF(0.4), RDF(0.8)), (RDF(0.7), RDF(0.3)), (RDF(0.25), RDF(1.1)),
    (RDF(1.2), RDF(0.3)), (RDF(0.05), RDF(0.1)), (RDF(0.3), RDF(5.0)),
]

M_CASES = [2, 3, 4, 5, 6, 7, 8]


def case_label(K1, K2):
    return f"K1={float(K1):.10g}, K2={float(K2):.10g} (s1*s2={float(sinh(2*RDF(K1))*sinh(2*RDF(K2))):.10g})"

# 対象ラベル: exp_of_negative_i_two_pi_integer_is_one
# 共通の準備（このフォルダの検算だけが読む）。
# - ℂ は本文 definition_of_cc どおり実数の対で持つ（sagemath/_shared/complex_as_real_pairs.sage）。
# - π・μ・M・j を不定元にした QQ 上の有理関数体 ANGLE_FIELD、1 の冪根 E(q) = exp(i(2πq)_C)（QQbar）、
#   全実数上の cos(2πq)・sin(2πq) の AA の値、Arb の cos・sin、本文の exp のボール body_exp_i_ball は
#   sagemath/_shared/half_integer_phase_exact.sage（512 bit）。
# ここで足すのは、整数運動量 θ_μ := 2πμ_R/(M_col)_R（def_theta_integer_momentum）の式と、
# exp(-(i(x)_C)) を exp((-i)(x)_C) とは別の式から組む本文の exp のボールである。
load("../../_shared/complex_as_real_pairs.sage")
load("../../_shared/half_integer_phase_exact.sage")
F = ANGLE_FIELD
iF = (F(0), F(1))
minus_iF = cc_neg(iF, F)                  # -i := (-1_C) i（multiply_by_minus_one）


def theta_int_formula(mu, M):
    """def_theta_integer_momentum の式 2πμ_R/(M_col)_R を、μ・M を有理関数体の元のまま組む。"""
    return 2 * pi_ * mu / M


def theta_int_over_2pi(M, mu):
    """θ_μ/(2π) = μ_R/(M_col)_R ∈ QQ。"""
    return QQ(mu) / QQ(M)


def theta_int_ball(M, mu):
    """θ_μ を定義の式のまま π のボールで組む。"""
    return 2 * PI * RB(mu) / RB(M)


def body_exp_neg_i_ball(xb):
    """本文の exp の値 exp(-(i(x)_C)) を、body_exp_i_ball と同じ部分和と尾の評価で、指数を -(i x) として組む。
    exp((-i)(x)_C) を組む body_exp_i_ball(-x) とは別の式から作る。"""
    xb = RB(xb)
    r = xb.abs().upper()
    N = 4 * ceil(r) + 60
    assert N + 2 >= 2 * r
    z = -(CB(0, 1) * CB(xb))
    S = CB(0)
    power = CB(1)
    for p in range(N + 1):
        S = S + power / factorial(p)
        power = power * z
    out = S.add_error((2 * RB(r) ** (N + 1) / factorial(N + 1)).upper())
    assert RR(out.rad()) < RR(2) ** -100
    return out

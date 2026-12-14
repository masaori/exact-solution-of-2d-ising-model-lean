# 対象ラベル: conjugate_index_of_hat_Z_Y
# 共通の準備（このフォルダの検算だけが読む）。
# - ℂ は本文 definition_of_cc どおり実数の対で持つ（sagemath/_shared/complex_as_real_pairs.sage）。
# - π・μ・M・j を不定元にした QQ 上の有理関数体 ANGLE_FIELD、1 の冪根 E(q) = exp(i(2πq)_C)（QQbar）、
#   全実数上の cos(2πq)・sin(2πq) の AA の値、Arb の cos・sin、本文の exp のボール body_exp_i_ball は
#   sagemath/_shared/half_integer_phase_exact.sage（512 bit）。
# ここで足すのは、整数運動量 θ_μ := 2πμ_R/(M_col)_R（def_theta_integer_momentum）の式である。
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

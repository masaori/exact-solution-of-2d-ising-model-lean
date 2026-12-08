# 対象ラベル: integer_momentum_special_values
# (1)(2) の実数の鎖と (3) の準備の j_R θ_M = j_R·2π = 2πj_R を、π・M・j（(2) では π・m・M）を不定元にした QQ 上の
# 有理関数体で、各行をその行の式の形のまま組んで隣と比べる（商の行は def_real_quotient の y z^{-1} の形のまま）。
# - (1) θ_M = 2π(M)_R/(M)_R = (2π(M)_R)(M)_R^{-1} = 2π((M)_R(M)_R^{-1}) = 2π·1_R = 2π の 4 等号
# - (2) θ_m = 2πm_R/(M)_R = 2πm_R/(2_R m_R) = (2πm_R)(2_R m_R)^{-1} = (2πm_R)(2_R^{-1} m_R^{-1})
#   = π(2_R 2_R^{-1})(m_R m_R^{-1}) = π·1_R·1_R = π の 6 等号。第 1 等号は (M)_R = 2_R m_R の代入なので、M に 2m を代入して比べる。
#   (2_R m_R)^{-1} = 2_R^{-1} m_R^{-1}、m_R ≠ 0_R（不定元）も直接見る。
# 具体の点: (1) は M = 2..20 で θ_M/2π = 1、(2) は M = 2m（m = 1..10）で θ_m/2π = 1/2。
# 対照: (1) で θ_{M-1} ≠ 2π。(2) で M が奇数のとき θ_{(M-1)/2}/2π ≠ 1/2（M = 3..19）。
load("_prelude.sage")
lines1 = [
    ("θ_M", theta_int_formula(M_, M_)),
    ("2π(M)_R/(M)_R", 2 * pi_ * M_ / M_),
    ("(2π(M)_R)(M)_R^{-1}", (2 * pi_ * M_) * M_**(-1)),
    ("2π((M)_R(M)_R^{-1})", 2 * pi_ * (M_ * M_**(-1))),
    ("2π·1_R", 2 * pi_ * 1),
    ("2π", 2 * pi_),
]
assert M_ != 0 and M_ * M_**(-1) == 1
check_adjacent(lines1, "(1) の鎖")
assert theta_int_formula(M_ - 1, M_) != 2 * pi_
print("  (1) の 4 等号が有理関数体で成り立つ。対照: θ_{M-1} ≠ 2π")

G = FractionField(PolynomialRing(QQ, ['pi_', 'm', 'M']))
gp, gm, gM = G.gens()
row0 = 2 * gp * gm / gM                                    # θ_m（M はまだ不定元）
lines2 = [
    ("2πm_R/(2_R m_R)", 2 * gp * gm / (2 * gm)),
    ("(2πm_R)(2_R m_R)^{-1}", (2 * gp * gm) * (2 * gm)**(-1)),
    ("(2πm_R)(2_R^{-1} m_R^{-1})", (2 * gp * gm) * (G(2)**(-1) * gm**(-1))),
    ("π(2_R 2_R^{-1})(m_R m_R^{-1})", gp * (2 * G(2)**(-1)) * (gm * gm**(-1))),
    ("π·1_R·1_R", gp * 1 * 1),
    ("π", gp),
]
assert row0.subs(M=2 * gm) == lines2[0][1]               # 第 1 等号: (M)_R = 2_R m_R の代入
assert gm != 0 and (2 * gm)**(-1) == G(2)**(-1) * gm**(-1)
check_adjacent(lines2, "(2) の鎖")
print("  (2) の 6 等号が有理関数体で成り立つ（第 1 等号は M = 2m の代入）。(2_R m_R)^{-1} = 2_R^{-1} m_R^{-1}")

for M in range(2, 21):
    assert theta_int_over_2pi(M, M) == 1
    assert theta_int_over_2pi(M, M - 1) != 1
for m in range(1, 11):
    assert theta_int_over_2pi(2 * m, m) == QQ(1) / 2
for M in range(3, 21, 2):
    assert theta_int_over_2pi(M, (M - 1) // 2) != QQ(1) / 2
print("  具体の点: θ_M/2π = 1（M = 2..20）、θ_m/2π = 1/2（M = 2m、m = 1..10）。対照: M が奇数なら θ_{(M-1)/2}/2π ≠ 1/2")

lines3 = [
    ("j_R θ_M", j_ * theta_int_formula(M_, M_)),
    ("j_R·2π", j_ * (2 * pi_)),
    ("2πj_R", 2 * pi_ * j_),
]
check_adjacent(lines3, "(3) の準備")
print("  (3) の準備 j_R θ_M = j_R·2π = 2πj_R が有理関数体で成り立つ")
print("RESULT: PASS")

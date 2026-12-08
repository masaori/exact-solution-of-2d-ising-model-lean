# 対象ラベル: exp_of_negative_i_two_pi_integer_is_one
# ℝ への脱出を含む行（π・本文の exp の値・全実数上の cos・sin）を、512 bit の Arb のボールで確かめる。n = -12..12。
# - 第 1 等号: 本文の exp((-i)(2πn_R)_C) と exp(-(i(2πn_R)_C)) のボールを別々の部分和から組み、重なりを見る。
# - 第 2 等号（exp_of_negative_i_real_as_cos_minus_i_sin を θ = 2πn_R で）: exp(-(i(2πn_R)_C)) のボールと、
#   Arb の cos(2πn)・sin(2πn) で組んだ (cos)_C - i(sin)_C が重なる。
# - 第 3・4 等号: Arb の cos(2πn) が 1 を、sin(2πn) が 0 を含む（全実数上の cos・sin の値。本文では未整備）。
# - 主張: 本文の exp((-i)(2πn_R)_C) のボールが 1 を含む。
# 対照: n を半整数 n + 1/2 にすると、exp のボールも Arb の cos も 1 と交わらない。
load("_prelude.sage")
for n in range(-12, 13):
    x = 2 * PI * RB(n)
    b0 = body_exp_i_ball(-x)                  # exp((-i)(2πn_R)_C)
    b1 = body_exp_neg_i_ball(x)               # exp(-(i(2πn_R)_C))
    cosb, sinb = arb_cos2pi(n), arb_sin2pi(n)
    cs = CB(cosb) - CB(0, 1) * CB(sinb)
    assert b0.overlaps(b1)
    assert b1.overlaps(cs)
    assert cosb.contains_exact(1) and sinb.contains_exact(0)
    assert b0.contains_exact(1)
    xh = 2 * PI * (RB(n) + RB(1) / 2)
    assert not body_exp_i_ball(-xh).overlaps(CB(1))
    assert not arb_cos2pi(QQ(n) + QQ(1) / 2).overlaps(RB(1))
print("  n = -12..12 で、第 1・2 等号のボールが重なり、cos(2πn) ∋ 1・sin(2πn) ∋ 0、本文の exp のボールが 1 を含む")
print("  対照: n を半整数にすると exp のボールも cos も 1 と交わらない")
print("RESULT: PASS")

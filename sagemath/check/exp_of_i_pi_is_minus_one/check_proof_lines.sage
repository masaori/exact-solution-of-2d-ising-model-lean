# 対象ラベル: exp_of_i_pi_is_minus_one
# exp(iπ_C) = -1_C の証明の鎖 5 行を一行ずつ確かめる。
#   1 行目: Euler の公式（θ → π）  exp(iπ_C) = (cos π)_C + i(sin π)_C
#   2 行目: cos π = -1             3 行目: sin π = 0
#   4 行目: i·0_C = 0_C（complex_times_zero_is_zero）   5 行目: 0_C は和の単位元
# 帰属:
# - 2〜5 行目は、cos π・sin π を不定元 c・s に置いた QQ[c,s] の実数の対として組み、2・3 行目は c → -1・s → 0 の
#   代入そのものであることを厳密に見る。cos π = -1・sin π = 0 の値は Sage の記号計算（SR）の cos・sin で厳密に確かめる
#   （本文は real_cos_sin_and_pi_used_without_proof で、この値を証明せずに持ち込む）。4・5 行目は QQ の対で厳密。
# - 1 行目（Euler の公式）と主張は、本文の exp（def_scalar_exp。部分和の極限）の値を部分和と尾の上界で囲む
#   512 bit のボール（body_exp_i_ball）と、Arb の cos π・sin π のボールで確かめる。exp・cos・sin の値は ℝ への脱出
#   （極限）を含むのでボールを使う。ボールの重なりは等号の必要条件であって証明ではない。
load("../../_shared/complex_as_real_pairs.sage")
load("../../_shared/half_integer_phase_exact.sage")   # RB・CB（512 bit）・PI・body_exp_i_ball

eq_count = 0

# ---- 2〜5 行目（厳密）
P.<c, s> = PolynomialRing(QQ)
iP = (P(0), P(1))
L1 = cc_add(iota(c, P), cc_mul(iP, iota(s, P)))                 # (cos π)_C + i(sin π)_C
L2 = cc_add(iota(-1, P), cc_mul(iP, iota(s, P)))                # -1_C + i(sin π)_C
L3 = cc_add(iota(-1, P), cc_mul(iP, iota(0, P)))                # -1_C + i 0_C
L4 = cc_add(iota(-1, P), iota(0, P))                            # -1_C + 0_C
L5 = iota(-1, P)                                                # -1_C
# 2 行目は c → -1 の代入、3 行目は s → 0 の代入
assert (L1[0].subs(c=-1), L1[1].subs(c=-1)) == L2; eq_count += 1
assert (L2[0].subs(s=0), L2[1].subs(s=0)) == L3; eq_count += 1
assert bool(cos(pi) == -1) and bool(sin(pi) == 0)              # 持ち込んだ値（SR で厳密）
# 4 行目: i·0_C = 0_C（一般の z でも z·0_C = 0_C）
R2.<x, y> = PolynomialRing(QQ)
assert cc_mul((x, y), iota(0, R2)) == iota(0, R2)
assert L3 == L4; eq_count += 1
# 5 行目: 0_C は和の単位元（一般の z でも z + 0_C = z）
assert cc_add((x, y), iota(0, R2)) == (x, y)
assert L4 == L5; eq_count += 1
print("2〜5 行目: cos π・sin π を不定元にした QQ[c,s] の対で、代入と ℂ の計算が厳密に成り立つ（等号 4 個）。SR で cos π = -1・sin π = 0")

# ---- 1 行目と主張（ボール）
iC = CB(0, 1)
b0 = body_exp_i_ball(PI)                                        # exp(iπ_C)
cosb, sinb = PI.cos(), PI.sin()
b1 = CB(cosb) + iC * CB(sinb)
b2 = CB(-1) + iC * CB(sinb)
b3 = CB(-1) + iC * CB(0)
b4 = CB(-1) + CB(0)
b5 = CB(-1)
chain = [b0, b1, b2, b3, b4, b5]
for v0, v1 in zip(chain, chain[1:]):
    assert v0.overlaps(v1)
eq_count += 1                                                   # 1 行目（Euler の公式）はボールで
assert cosb.contains_exact(-1) and sinb.contains_exact(0)
assert b0.contains_exact(-1)                                    # 主張
print("1 行目: 本文の exp(iπ_C) のボールと (cos π)_C + i(sin π)_C のボールが重なり、鎖の全行のボールが隣と重なる")
print("主張: 本文の exp(iπ_C) のボールが -1 を含む。Arb の cos π ∋ -1・sin π ∋ 0")

# ---- 否定コントロール
broken = 0
# 2 行目で cos π = 1 と取り違えると、1_C + i(sin π)_C は exp(iπ_C) と重ならない
if not b0.overlaps(CB(1) + iC * CB(sinb)):
    broken += 1
# 3 行目で sin π = 1 と取り違えると、-1_C + i は exp(iπ_C) と重ならない
if not b0.overlaps(CB(-1) + iC * CB(1)):
    broken += 1
# Euler の公式を θ → π/2 で使うと、exp(i(π/2)_C) は -1 を含まない
if not body_exp_i_ball(PI / 2).overlaps(CB(-1)):
    broken += 1
# 虚数単位を落として exp(π_C) とすると、-1 を含まない（Arb の実数の exp のボール）
if not CB(PI.exp()).overlaps(CB(-1)):
    broken += 1
# 5 行目で和の単位元を 1_C と取り違えると -1_C + 1_C = 0_C ≠ -1_C
if cc_add(iota(-1, QQ), iota(1, QQ)) != iota(-1, QQ):
    broken += 1
assert broken == 5
print(f"確かめた行: 5 行（厳密 4 個・ボール 1 個）")
print(f"negative controls (broken lines detected): {broken}")
print("RESULT: PASS")

# 対象ラベル: cosh_sinh_coefficient_conversion_for_check
# (-i)(-i) を実数の対の積で計算する鎖の、-0 = 0 を当てる二行を確かめる。
# ℂ の元は definition_of_cc のとおり実数の対（成分は QQ）で持ち、対の成分ごとに比べる。
mul = lambda z, w: (z[0] * w[0] - z[1] * w[1], z[0] * w[1] + z[1] * w[0])
neg = lambda z: (-z[0], -z[1])
zero, one = QQ(0), QQ(1)
i = (zero, one)
minus_one = (-one, zero)
assert -zero == zero
assert neg((one, zero)) == (-one, -zero) == minus_one
assert mul((-one, -zero), (-one, -zero)) == mul((-one, zero), (-one, zero)) == (one, zero)
minus_i = mul(neg((one, zero)), i)
assert mul(minus_i, minus_i) == mul(i, i) == minus_one
assert mul(minus_i, minus_i) != (one, zero)     # 対照
print("PASS: -0 = 0 を当てる二行と、その両端 (-1)(-1) = 1 を実数の対で確かめた")

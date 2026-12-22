# 本文の準備（狭義順序から非負・非零）、積の非負・非零、結びを QQ で厳密に確かめる。
# 一般の実数についての証明は本文と Lean が担う。

positive_values = [QQ(1) / 3, QQ(2), QQ(7) / 5, QQ(11)]
checked = 0
for a in positive_values:
    for b in positive_values:
        assert (0 < a) == ((0 <= a) and (0 != a))
        assert (0 < b) == ((0 <= b) and (0 != b))
        assert a != 0 and b != 0
        assert 0 <= a * b
        assert a * b != 0 and 0 != a * b
        assert (0 < a * b) == ((0 <= a * b) and (0 != a * b))
        checked += 1

# 前提を外すと主張が崩れる例。零因子と負の因子を別々に確かめる。
assert not (0 < QQ(0) * QQ(2))
assert not (0 < QQ(-1) * QQ(2))

print("QQ の正の数の組 %d 個で準備、積の非負・非零、狭義順序の結びを確かめた" % checked)
print("negative controls (zero and negative factors): 2")
print("RESULT: PASS")

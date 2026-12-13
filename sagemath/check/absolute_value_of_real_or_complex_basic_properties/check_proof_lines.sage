# 対象ラベル: absolute_value_of_real_or_complex_basic_properties
# 主張: K = ℝ・ℂ の絶対値について (1) |zw| = |z||w|、(2) |z+w| ≤ |z|+|w|、(3) |z| = 0 ⟺ z = 0。
# 証明: K = ℝ は (1) real_abs_of_product、(2) real_abs_triangle_inequality、(3) def_real_absolute_value の場合分け
#       （z ≥ 0 なら |z| = z、z < 0 なら |z| = -z > 0）。K = ℂ は abs_basic_properties (4)(5)(3)。
# 帰属:
# - K = ℝ の絶対値は def_real_absolute_value の場合分けをそのまま書いた関数で、点は AA（実代数的数）。
# - K = ℂ の絶対値は abs_basic_properties (1) の √(x² + y²) を AA で計算し、点は QQbar の実部・虚部が AA のもの。
# - すべて厳密（浮動小数点なし）。
def abs_R(q):
    return q if q >= 0 else -q                                      # def_real_absolute_value

def abs_C(z):
    x, y = AA(z.real()), AA(z.imag())
    return (x^2 + y^2).sqrt()                                       # abs_basic_properties (1)

PTS_R = [AA(0), AA(1), AA(-1), AA(1)/3, AA(-5)/2, AA(2).sqrt(), -AA(3).sqrt(), AA(7)]
n = 0
for z in PTS_R:
    # (3) の証明の場合分けの鎖
    if z >= 0:
        assert abs_R(z) == z
        assert (abs_R(z) == 0) == (z == 0)
    else:
        assert abs_R(z) == -z and -z > 0
        assert abs_R(z) != 0 and z != 0
    for w in PTS_R:
        assert abs_R(z*w) == abs_R(z)*abs_R(w)                      # (1)
        assert abs_R(z + w) <= abs_R(z) + abs_R(w)                  # (2)
        n += 1
print(f"K = ℝ: AA の {len(PTS_R)} 点で (3) の場合分けの鎖、{n} 組で (1)(2) が成り立つ")

I = QQbar(-1).sqrt()
PTS_C = [QQbar(0), QQbar(1), I, QQbar(-2) + 3*I, QQbar(1)/2 - I/3, QQbar(2).sqrt() + I, -QQbar(3).sqrt()*I, QQbar(-1) - I]
n = 0
for z in PTS_C:
    assert (abs_C(z) == 0) == (z == 0)                              # (3)
    for w in PTS_C:
        assert abs_C(z*w) == abs_C(z)*abs_C(w)                      # (1)
        assert abs_C(z + w) <= abs_C(z) + abs_C(w)                  # (2)
        n += 1
print(f"K = ℂ: QQbar の {len(PTS_C)} 点で (3)、{n} 組で (1)(2) が成り立つ")

# 対照: 絶対値の代わりに z ↦ z² を使うと (2) は成り立たない（z = w = 1 で 4 > 2）。
f = lambda q: q^2
assert not (f(AA(1) + AA(1)) <= f(AA(1)) + f(AA(1)))
print("対照: z ↦ z² では (2) が成り立たない（z = w = 1）")
print("RESULT: PASS")

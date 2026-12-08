# 対象ラベル: exp_of_negative_i_two_pi_integer_is_one
# 主張の左辺から 1_C までの 10 等号のうち、厳密に比べられる行を確かめる。
# - 第 1 等号（negative_i_times_complex_is_negation_of_i_times を z = (2πn_R)_C で）: 両辺の exp の中の
#   (-i)(2πn_R)_C と -(i(2πn_R)_C) を、π・n を不定元にした有理関数体の上の実数の対として組み、一致を見る。
#   対照: 符号を落とした i(2πn_R)_C は (-i)(2πn_R)_C と違う。
# - 第 3〜10 等号（cos(2πn_R) = 1_R、sin(2πn_R) = 0_R の代入から後の ℂ の計算）: n = -12..12 で、各行を
#   実数の対の和・積の定義どおりに AA で組み、隣と比べる。cos(2πn_R)・sin(2πn_R) の AA の値は 1 の冪根 E(n) の
#   実部・虚部から作るので、第 3・4 等号の厳密な比較は作り方で自明であり、中身は check_ball.sage の Arb の cos・sin が担う。
#   第 5 等号（(1_R)_C = 1_C、(0_R)_C = 0_C）・第 7 等号（差の定義）・第 8 等号（-1 倍の定義）も両辺を同じ定義の式から
#   作るので比較は自明である。1_C が積の単位元、0_C が和の単位元、z·0_C = 0_C（complex_times_zero_is_zero）は一般の対で見る。
load("_prelude.sage")
n_ = j_                                       # 不定元 j を整数 n の像 n_R の役に使う
z = iota(2 * pi_ * n_, F)
lhs1 = cc_mul(minus_iF, z)
rhs1 = cc_neg(cc_mul(iF, z), F)
assert lhs1 == rhs1
assert cc_mul(iF, z) != lhs1
print("  第 1 等号の両辺の指数が、実数の対の有理関数体で厳密に一致する（対照: 符号を落とすと崩れる）")

R.<a, b> = PolynomialRing(QQ)
oneR, zeroR = iota(1, R), iota(0, R)
assert cc_mul(oneR, (a, b)) == (a, b) and cc_mul((a, b), oneR) == (a, b)     # 1_C は積の単位元
assert cc_add(zeroR, (a, b)) == (a, b) and cc_add((a, b), zeroR) == (a, b)   # 0_C は和の単位元
assert cc_mul((a, b), zeroR) == zeroR                                         # complex_times_zero_is_zero
print("  1_C = (1_R, 0_R) は積の単位元、0_C = (0_R, 0_R) は和の単位元、z·0_C = 0_C が一般の対で成り立つ")

iA = (AA(0), AA(1))
oneA, zeroA = iota(1, AA), iota(0, AA)
neg1A = iota(-1, AA)
for n in range(-12, 13):
    c, s = cos2pi(n), sin2pi(n)
    lines = [
        ("(cos 2πn)_C - i(sin 2πn)_C", cc_sub(iota(c, AA), cc_mul(iA, iota(s, AA)), AA)),
        ("(1_R)_C - i(sin 2πn)_C", cc_sub(iota(AA(1), AA), cc_mul(iA, iota(s, AA)), AA)),
        ("(1_R)_C - i(0_R)_C", cc_sub(iota(AA(1), AA), cc_mul(iA, iota(AA(0), AA)), AA)),
        ("1_C - i·0_C", cc_sub(oneA, cc_mul(iA, zeroA), AA)),
        ("1_C - 0_C", cc_sub(oneA, zeroA, AA)),
        ("1_C + (-0_C)", cc_add(oneA, cc_neg(zeroA, AA))),
        ("1_C + (-1_C)·0_C", cc_add(oneA, cc_mul(neg1A, zeroA))),
        ("1_C + 0_C", cc_add(oneA, zeroA)),
        ("1_C", oneA),
    ]
    check_adjacent(lines, f"n={n}")
    assert E(-n) == 1
print("  n = -12..12 で、第 3〜10 等号が実数の対の AA で厳密に成り立ち、E(-n) = 1")
# 対照: n を半整数 n + 1/2 にすると、E(-(n+1/2)) = -1 で 1 にならない
assert all(E(-(QQ(n) + QQ(1) / 2)) == -1 for n in range(-12, 13))
print("  対照: n を半整数 n + 1/2 にすると値は -1 で、1 にならない")
print("RESULT: PASS")

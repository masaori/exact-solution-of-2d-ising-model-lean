# 対象ラベル: exp_of_i_two_pi_integer_is_one
# exp(i(2π ι_{ℤ→ℝ}(n))_C) = 1_C（n ∈ ℤ）の証明の五本の鎖を一行ずつ確かめる。
#   準備の鎖 6 行（exp(i(2π)_C) = 1_C）
#   n = 0 の鎖 4 行
#   n → n+1 の鎖 9 行（n ∈ ℤ_{≥0}）
#   n < 0 の u + v = 0_C の鎖 8 行（n = -m、m ∈ ℤ_{≥1}）
#   n < 0 の exp(u) = 1_C の鎖 6 行
# 三つの模型で確かめる。
#   (引数) exp の中の複素数を、π を不定元 pi_ に置いた QQ 上の有理関数体（ANGLE_FIELD）の実数の対として組み、
#          行ごとに一致を見る（厳密）。ι(n) は inclusion_zz_to_rr の定義の再帰で QQ に作る。n < 0 の鎖は、
#          ι(m) を不定元 j に置いた一般の形と、m = 1..12 の具体的な値の両方で見る。
#   (形式) exp の性質だけを使う行（exp(x)exp(y) = exp(x+y)、exp(0_C) = 1_C）は、引数に t を掛けた
#          ANGLE_FIELD[t] の対の部分和 Σ_{p=0}^{N} w^p/p! を t^{N+1} を法として比べる（厳密な形式的冪級数の等号）。
#   (ボール) 本文の exp（def_scalar_exp。部分和の極限）の値を、部分和と尾の上界で囲む 512 bit の複素ボールで組み、
#          隣り合う行のボールが重なること、主張の左辺が 1 を含むことを見る。exp(iπ_C) = -1_C（exp_of_i_pi_is_minus_one）・
#          帰納法の仮定・準備・exp(v) = 1_C の値を使う行の中身はここが担う。π と exp の値は ℝ への脱出（極限）を含む。
#          ボールの重なりは等号の必要条件であって証明ではない。
load("../../_shared/complex_as_real_pairs.sage")
load("../../_shared/inclusion_zz_to_rr_by_definition.sage")
load("../../_shared/half_integer_phase_exact.sage")   # ANGLE_FIELD（pi_・j_）、RB・CB（512 bit）・PI

F = ANGLE_FIELD
iF = (F(0), F(1))
oneF, zeroF = iota(1, F), iota(0, F)
NMAX = 12     # n = 0..NMAX、m = 1..NMAX
NTR = 10      # 形式の模型の打ち切りの次数

T.<t> = PolynomialRing(F)


def trp(z):
    return (T(z[0]).truncate(NTR + 1), T(z[1]).truncate(NTR + 1))


def mul_tr(z, w):
    return trp(cc_mul(z, w))


def exp_formal(w):
    """Σ_{p=0}^{NTR} w^p/p!。w の定数項が 0 であることを確かめてから組む。"""
    assert T(w[0])[0] == 0 and T(w[1])[0] == 0
    S = iota(1, T)
    P = iota(1, T)
    for p in range(1, NTR + 1):
        P = mul_tr(P, w)
        S = cc_add(S, (P[0] / factorial(p), P[1] / factorial(p)))
    return trp(S)


def scale_t(z):
    """引数 z（ANGLE_FIELD の対）に t を掛けた形式の引数。"""
    return (T(z[0]) * t, T(z[1]) * t)


def check_adjacent(lines, label):
    for (n0, v0), (n1, v1) in zip(lines, lines[1:]):
        assert v0 == v1, f"{label}: {n0} ≠ {n1}"


def check_overlaps(balls, label):
    for k, (v0, v1) in enumerate(zip(balls, balls[1:])):
        assert v0.overlaps(v1), f"{label}: {k} 行目と {k + 1} 行目のボールが重ならない"


def body_exp_ball(zc):
    """本文の exp の値 exp(z) を、部分和 Σ_{p=0}^{N} z^p/p! と尾 Σ_{p>N} r^p/p! ≤ 2 r^{N+1}/(N+1)!
    （r は |z| の上界、N + 2 ≥ 2r）を半径に足したボールで囲む。N = 4⌈r⌉ + 60。"""
    zc = CB(zc)
    r = zc.abs().upper()
    N = 4 * ceil(r) + 60
    assert N + 2 >= 2 * r
    S = CB(0)
    power = CB(1)
    for p in range(N + 1):
        S = S + power / factorial(p)
        power = power * zc
    out = S.add_error((2 * RB(r) ** (N + 1) / factorial(N + 1)).upper())
    assert RR(out.rad()) < RR(2) ** -100
    return out


def iF_of(n):
    return F(iota_zz_to_rr(n))


iC = CB(0, 1)
E = body_exp_ball
eq = {"準備": 0, "n=0": 0, "n→n+1": 0, "u+v": 0, "exp(u)": 0}

# ======== 準備の鎖（6 行）: exp(i(2π)_C) = 1_C
args = [
    ("i(2π)_C", cc_mul(iF, iota(2 * pi_, F))),
    ("i(π+π)_C", cc_mul(iF, iota(pi_ + pi_, F))),
    ("i(π_C + π_C)", cc_mul(iF, cc_add(iota(pi_, F), iota(pi_, F)))),
    ("iπ_C + iπ_C", cc_add(cc_mul(iF, iota(pi_, F)), cc_mul(iF, iota(pi_, F)))),
]
check_adjacent(args, "準備の引数")                                   # 1〜3 行目
x = cc_mul(iF, iota(pi_, F))
assert exp_formal(scale_t(cc_add(x, x))) == mul_tr(exp_formal(scale_t(x)), exp_formal(scale_t(x)))   # 4 行目
assert cc_mul(iota(-1, QQ), iota(-1, QQ)) == iota(1, QQ)              # 6 行目（minus_one_times_minus_one_is_one_in_cc）
prep = [E(iC * (2 * PI)), E(iC * (PI + PI)), E(iC * (CB(PI) + CB(PI))), E(iC * CB(PI) + iC * CB(PI)),
        E(iC * CB(PI)) * E(iC * CB(PI)), CB(-1) * CB(-1), CB(1)]
check_overlaps(prep, "準備")
assert E(iC * CB(PI)).contains_exact(-1)                               # 5 行目（exp_of_i_pi_is_minus_one）
assert prep[0].contains_exact(1)
eq["準備"] = 6
print("準備の鎖 6 行: 引数の 3 行は ANGLE_FIELD の対で厳密、積の法則は形式の級数で厳密、(-1_C)(-1_C) = 1_C は QQ の対で厳密、全行のボールが重なり exp(i(2π)_C) ∋ 1")

# ======== n = 0 の鎖（4 行）
assert iota_zz_to_rr(0) == 0
args = [
    ("i(2π ι(0))_C", cc_mul(iF, iota(2 * pi_ * iF_of(0), F))),
    ("i(2π·0)_C", cc_mul(iF, iota(2 * pi_ * 0, F))),
    ("i 0_C", cc_mul(iF, zeroF)),
    ("0_C", zeroF),
]
check_adjacent(args, "n=0 の引数")                                   # 1〜3 行目
assert exp_formal(iota(0, T)) == iota(1, T)                           # 4 行目（scalar_exp_zero）
base = [E(iC * CB(2 * PI * iota_zz_to_rr(0))), E(iC * CB(2 * PI * 0)), E(iC * CB(0)), E(CB(0)), CB(1)]
check_overlaps(base, "n=0")
eq["n=0"] = 4
print("n = 0 の鎖 4 行: 引数の 3 行は厳密、exp(0_C) = 1_C は形式の級数で厳密、全行のボールが重なる")

# ======== n → n+1 の鎖（9 行）、n = 0..NMAX-1
for n in range(NMAX):
    xn = iF_of(n)
    assert iota_zz_to_rr(n + 1) == iota_zz_to_rr(n) + 1                 # inclusion_zz_to_rr_of_successor
    args = [
        ("i(2π ι(n+1))_C", cc_mul(iF, iota(2 * pi_ * iF_of(n + 1), F))),
        ("i(2π(ι(n)+1))_C", cc_mul(iF, iota(2 * pi_ * (xn + 1), F))),
        ("i(2π ι(n) + 2π·1)_C", cc_mul(iF, iota(2 * pi_ * xn + 2 * pi_ * 1, F))),
        ("i(2π ι(n) + 2π)_C", cc_mul(iF, iota(2 * pi_ * xn + 2 * pi_, F))),
        ("i((2π ι(n))_C + (2π)_C)", cc_mul(iF, cc_add(iota(2 * pi_ * xn, F), iota(2 * pi_, F)))),
        ("i(2π ι(n))_C + i(2π)_C", cc_add(cc_mul(iF, iota(2 * pi_ * xn, F)), cc_mul(iF, iota(2 * pi_, F)))),
    ]
    check_adjacent(args, f"n={n} の引数")                              # 1〜5 行目
    xa = cc_mul(iF, iota(2 * pi_ * xn, F))
    ya = cc_mul(iF, iota(2 * pi_, F))
    assert exp_formal(scale_t(cc_add(xa, ya))) == mul_tr(exp_formal(scale_t(xa)), exp_formal(scale_t(ya)))   # 6 行目
    assert cc_mul(oneF, oneF) == oneF                                  # 9 行目
    xb = 2 * PI * RB(iota_zz_to_rr(n))
    step = [
        E(iC * CB(2 * PI * RB(iota_zz_to_rr(n + 1)))),
        E(iC * CB(2 * PI * (RB(iota_zz_to_rr(n)) + 1))),
        E(iC * CB(xb + 2 * PI * 1)),
        E(iC * CB(xb + 2 * PI)),
        E(iC * (CB(xb) + CB(2 * PI))),
        E(iC * CB(xb) + iC * CB(2 * PI)),
        E(iC * CB(xb)) * E(iC * CB(2 * PI)),
        CB(1) * E(iC * CB(2 * PI)),
        CB(1) * CB(1),
        CB(1),
    ]
    check_overlaps(step, f"n={n}")
    assert E(iC * CB(xb)).contains_exact(1)                            # 7 行目（帰納法の仮定。主張 n）
    assert step[0].contains_exact(1)                                   # 主張 n+1
    eq["n→n+1"] += 9
print(f"n → n+1 の鎖 9 行（n = 0..{NMAX - 1}）: 引数の 5 行は厳密、積の法則は形式の級数で厳密、1_C 1_C = 1_C は厳密、全行のボールが重なり主張 n+1 のボールが 1 を含む")

# ======== n < 0 の u + v = 0_C の鎖（8 行）
def uv_chain(iota_n, iota_m):
    """ι(n)・ι(m) を与えて 9 個の式を組む。"""
    return [
        ("u + v", cc_add(cc_mul(iF, iota(2 * pi_ * iota_n, F)), cc_mul(iF, iota(2 * pi_ * iota_m, F)))),
        ("i(2π ι(n))_C + i(2π ι(m))_C", cc_add(cc_mul(iF, iota(2 * pi_ * iota_n, F)), cc_mul(iF, iota(2 * pi_ * iota_m, F)))),
        ("i((2π ι(n))_C + (2π ι(m))_C)", cc_mul(iF, cc_add(iota(2 * pi_ * iota_n, F), iota(2 * pi_ * iota_m, F)))),
        ("i(2π ι(n) + 2π ι(m))_C", cc_mul(iF, iota(2 * pi_ * iota_n + 2 * pi_ * iota_m, F))),
        ("i(2π(ι(n) + ι(m)))_C", cc_mul(iF, iota(2 * pi_ * (iota_n + iota_m), F))),
        ("i(2π(-ι(m) + ι(m)))_C", cc_mul(iF, iota(2 * pi_ * (-iota_m + iota_m), F))),
        ("i(2π·0)_C", cc_mul(iF, iota(2 * pi_ * 0, F))),
        ("i 0_C", cc_mul(iF, zeroF)),
        ("0_C", zeroF),
    ]


# 一般の形: ι(m) を不定元 j に置き、ι(n) = ι(-m) := -ι(m) = -j
check_adjacent(uv_chain(-j_, j_), "u+v（一般）")
# 具体的な m
for m in range(1, NMAX + 1):
    n = -m
    assert iota_zz_to_rr(n) == -iota_zz_to_rr(m)                       # inclusion_zz_to_rr の ι(-m) := -ι(m)
    check_adjacent(uv_chain(iF_of(n), iF_of(m)), f"u+v（m={m}）")
    eq["u+v"] += 8
eq["u+v"] += 8
print(f"n < 0 の u + v = 0_C の鎖 8 行: ι(m) を不定元にした一般の形と m = 1..{NMAX} で、ANGLE_FIELD の対で厳密")

# ======== n < 0 の exp(u) = 1_C の鎖（6 行）
ua = cc_mul(iF, iota(2 * pi_ * (-j_), F))
va = cc_mul(iF, iota(2 * pi_ * j_, F))
assert cc_add(ua, va) == zeroF                                          # 5 行目（上の鎖）
assert exp_formal(scale_t(cc_add(ua, va))) == mul_tr(exp_formal(scale_t(ua)), exp_formal(scale_t(va)))   # 4 行目
assert exp_formal(iota(0, T)) == iota(1, T)                             # 6 行目
for m in range(1, NMAX + 1):
    n = -m
    ub = iC * CB(2 * PI * RB(iota_zz_to_rr(n)))
    vb = iC * CB(2 * PI * RB(iota_zz_to_rr(m)))
    assert E(vb).contains_exact(1)                                      # exp(v) = 1_C（n ≥ 0 の場合）
    fin = [E(iC * CB(2 * PI * RB(iota_zz_to_rr(n)))), E(ub), E(ub) * CB(1), E(ub) * E(vb), E(ub + vb), E(CB(0)), CB(1)]
    check_overlaps(fin, f"exp(u)（m={m}）")
    assert fin[0].contains_exact(1)                                     # 主張 n
    eq["exp(u)"] += 6
print(f"n < 0 の exp(u) = 1_C の鎖 6 行（m = 1..{NMAX}）: 積の法則・exp(0_C) = 1_C は形式の級数で厳密、全行のボールが重なり主張 n = -m のボールが 1 を含む")

total = sum(eq.values())
print("確かめた等号の数（鎖ごと、n・m の値をまたいだ延べ）: " + "、".join(f"{k} {v}" for k, v in eq.items()) + f"、計 {total}")

# ======== 否定コントロール
broken = 0
# 準備で 2π を π と取り違えると exp(iπ_C) は 1 を含まない
if not E(iC * CB(PI)).overlaps(CB(1)):
    broken += 1
# n を半整数 n + 1/2 にすると exp(i(2π(n + 1/2))_C) は 1 を含まない（n = -12..12）
if all(not E(iC * CB(2 * PI * (RB(n) + RB(1) / 2))).overlaps(CB(1)) for n in range(-NMAX, NMAX + 1)):
    broken += 1
# u + v の鎖の 5 行目で ι(-m) := ι(m)（符号を落とす）と取り違えると、u + v = i(4π ι(m))_C ≠ 0_C
if uv_chain(j_, j_)[0][1] != zeroF:
    broken += 1
# 虚数単位を落として exp((2π)_C) とすると 1 を含まない（Arb の実数の exp）
if not CB((2 * PI).exp()).overlaps(CB(1)):
    broken += 1
# 積の法則を exp(x + y) = exp(x) + exp(y) と取り違えると形式の級数で一致しない
if exp_formal(scale_t(cc_add(x, x))) != cc_add(exp_formal(scale_t(x)), exp_formal(scale_t(x))):
    broken += 1
# n → n+1 の鎖の 2 行目で分配律を 2π(ι(n) + 1) = 2π ι(n) + 1 と取り違えると引数が一致しない
if cc_mul(iF, iota(2 * pi_ * (j_ + 1), F)) != cc_mul(iF, iota(2 * pi_ * j_ + 1, F)):
    broken += 1
assert broken == 6
print(f"negative controls (broken lines detected): {broken}")
print("RESULT: PASS")

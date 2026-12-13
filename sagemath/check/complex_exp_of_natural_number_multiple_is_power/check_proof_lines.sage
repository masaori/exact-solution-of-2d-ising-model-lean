# 対象ラベル: complex_exp_of_natural_number_multiple_is_power
# exp((ι_{ℤ→ℝ}(n))_C z) = exp(z)^n（z ∈ ℂ、n ∈ ℤ_{≥0}）の証明の二本の鎖を一行ずつ確かめる。
#   n = 0 の鎖 4 行: ι(0) := 0_ℝ・0_C z = 0_C・exp(0_C) = 1_C・z^0 := 1_C
#   n → n+1 の鎖 7 行: ι(n+1) = ι(n)+1・(a+b)_C = a_C + b_C・右からの分配律・1_C z = z・
#                      exp(x)exp(y) = exp(x+y)・帰納法の仮定・z^{m+1} := z^m z
# 三つの模型で確かめる。
#   (引数) exp の中の複素数を、z = (a, b) を不定元にした QQ[a,b] の実数の対として組み、行ごとに一致を見る（厳密）。
#   (形式) exp の部分和 Σ_{p=0}^{N} w^p/p! を、z = (a t, b t) と置いた QQ[a,b][t] の対で t^{N+1} 以上を捨てて組む。
#          引数の定数項が 0 なので、t^{N+1} を法として部分和は打ち切りなしの級数と一致し、各行の等号は
#          形式的な冪級数の等号として厳密に比べられる。exp の性質を使う行（exp(0_C) = 1_C、積の法則、帰納法の仮定）の中身はここで見る。
#   (ボール) 具体的な z について、本文の exp（def_scalar_exp。部分和の極限）の値を、部分和と尾の上界で囲む
#          512 bit の複素ボールで組み、隣り合う行のボールが重なることを見る。exp の値は ℝ への脱出（極限）を含むので、
#          ここだけボールを使う。ボールの重なりは等号の必要条件であって証明ではない。
load("../../_shared/complex_as_real_pairs.sage")
load("../../_shared/inclusion_zz_to_rr_by_definition.sage")

NMAX = 8      # n = 0..NMAX で確かめる
NTR = 12      # 形式の模型の打ち切りの次数（t^{NTR+1} を法とする）

A.<a, b> = PolynomialRing(QQ)
T.<t> = PolynomialRing(A)


def trp(z):
    return (T(z[0]).truncate(NTR + 1), T(z[1]).truncate(NTR + 1))


def mul_tr(z, w):
    return trp(cc_mul(z, w))


def pow_tr(z, m):
    """def_power_of_complex_number: z^0 := 1_C、z^{m+1} := z^m z（t^{NTR+1} を法として）。"""
    p = iota(1, T)
    for _ in range(m):
        p = mul_tr(p, z)
    return p


def exp_formal(w):
    """Σ_{p=0}^{NTR} w^p/p!。w の定数項（t^0 の係数）が 0 であることを確かめてから組む。"""
    assert T(w[0])[0] == 0 and T(w[1])[0] == 0
    S = iota(1, T)
    P = iota(1, T)
    for p in range(1, NTR + 1):
        P = mul_tr(P, w)
        S = cc_add(S, (P[0] / factorial(p), P[1] / factorial(p)))
    return trp(S)


def check_adjacent(lines, label):
    for (n0, v0), (n1, v1) in zip(lines, lines[1:]):
        assert v0 == v1, f"{label}: {n0} ≠ {n1}"


CB = ComplexBallField(512)
RB = RealBallField(512)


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


def pow_ball(w, m):
    p = CB(1)
    for _ in range(m):
        p = p * w
    return p


eq_count = 0
zA = (a, b)
zT = (a * t, b * t)
oneA, zeroA = iota(1, A), iota(0, A)
oneT, zeroT = iota(1, T), iota(0, T)

# ---- n = 0 の鎖（4 行）
# (引数) 1 行目 ι(0) := 0_ℝ により (ι(0))_C = 0_C、2 行目 0_C z = 0_C
assert iota_zz_to_rr(0) == QQ(0)
args0 = [
    ("(ι(0))_C z", cc_mul(iota(iota_zz_to_rr(0), A), zA)),
    ("0_C z", cc_mul(zeroA, zA)),
    ("0_C", zeroA),
]
check_adjacent(args0, "n=0 の引数")
# (形式) 4 行の値
expz = exp_formal(zT)
base = [
    ("exp((ι(0))_C z)", exp_formal(mul_tr(iota(iota_zz_to_rr(0), T), zT))),
    ("exp(0_C z)", exp_formal(mul_tr(zeroT, zT))),
    ("exp(0_C)", exp_formal(zeroT)),
    ("1_C", oneT),
    ("exp(z)^0", pow_tr(expz, 0)),
]
check_adjacent(base, "n=0 の形式")
eq_count += len(base) - 1

# ---- n → n+1 の鎖（7 行）。n = 0..NMAX-1
for n in range(NMAX):
    xn = iota_zz_to_rr(n)
    assert iota_zz_to_rr(n + 1) == xn + 1                       # inclusion_zz_to_rr_of_successor
    # (引数) 1〜4 行目の exp の中身
    args = [
        ("(ι(n+1))_C z", cc_mul(iota(iota_zz_to_rr(n + 1), A), zA)),
        ("(ι(n)+1)_C z", cc_mul(iota(xn + 1, A), zA)),
        ("((ι(n))_C + 1_C) z", cc_mul(cc_add(iota(xn, A), oneA), zA)),
        ("(ι(n))_C z + 1_C z", cc_add(cc_mul(iota(xn, A), zA), cc_mul(oneA, zA))),
        ("(ι(n))_C z + z", cc_add(cc_mul(iota(xn, A), zA), zA)),
    ]
    check_adjacent(args, f"n={n} の引数")
    # (形式) 8 個の式の値
    xT = mul_tr(iota(xn, T), zT)
    lines = [
        ("exp((ι(n+1))_C z)", exp_formal(mul_tr(iota(iota_zz_to_rr(n + 1), T), zT))),
        ("exp((ι(n)+1)_C z)", exp_formal(mul_tr(iota(xn + 1, T), zT))),
        ("exp(((ι(n))_C + 1_C) z)", exp_formal(mul_tr(cc_add(iota(xn, T), oneT), zT))),
        ("exp((ι(n))_C z + 1_C z)", exp_formal(cc_add(xT, mul_tr(oneT, zT)))),
        ("exp((ι(n))_C z + z)", exp_formal(cc_add(xT, zT))),
        ("exp((ι(n))_C z) exp(z)", mul_tr(exp_formal(xT), expz)),
        ("exp(z)^n exp(z)", mul_tr(pow_tr(expz, n), expz)),
        ("exp(z)^{n+1}", pow_tr(expz, n + 1)),
    ]
    check_adjacent(lines, f"n={n} の形式")
    eq_count += len(lines) - 1
    # 帰納法の仮定の行（6 行目）が使う主張 n の形と、結論の主張 n+1 の形
    assert exp_formal(xT) == pow_tr(expz, n)
    assert lines[0][1] == lines[-1][1]

print(f"(引数・形式) n = 0 の鎖 4 行と、n = 0..{NMAX - 1} の n → n+1 の鎖 7 行を、QQ[a,b] と t^{NTR + 1} を法とする QQ[a,b][t] の対で厳密に確かめた（等号 {eq_count} 個）")

# ---- (ボール) 具体的な z と n = 0..NMAX で、両方の鎖の各行の値が重なる
zs = [CB(QQ(1) / 3, -QQ(2) / 5), CB(2, 1), CB(-1, 3), CB(0, 1), CB(QQ(-5) / 2, QQ(1) / 7)]
ball_pairs = 0
for zc in zs:
    ez = body_exp_ball(zc)
    base_b = [body_exp_ball(CB(iota_zz_to_rr(0)) * zc), body_exp_ball(CB(0) * zc), body_exp_ball(CB(0)), CB(1), pow_ball(ez, 0)]
    for v0, v1 in zip(base_b, base_b[1:]):
        assert v0.overlaps(v1); ball_pairs += 1
    for n in range(NMAX):
        xn = iota_zz_to_rr(n)
        xz = CB(xn) * zc
        bl = [
            body_exp_ball(CB(iota_zz_to_rr(n + 1)) * zc),
            body_exp_ball(CB(xn + 1) * zc),
            body_exp_ball((CB(xn) + CB(1)) * zc),
            body_exp_ball(xz + CB(1) * zc),
            body_exp_ball(xz + zc),
            body_exp_ball(xz) * ez,
            pow_ball(ez, n) * ez,
            pow_ball(ez, n + 1),
        ]
        for v0, v1 in zip(bl, bl[1:]):
            assert v0.overlaps(v1); ball_pairs += 1
print(f"(ボール) z を {len(zs)} 個、n = 0..{NMAX - 1} で、隣り合う行の値のボールが重なる（{ball_pairs} 組）")

# ---- 否定コントロール
broken = 0
# n → n+1 の鎖の最後の行を exp(z)^n（指数を 1 つ取り違える）にすると、直前の行と一致しない
if all(mul_tr(pow_tr(expz, n), expz) != pow_tr(expz, n) for n in range(NMAX)):
    broken += 1
# 積の法則を exp(x+y) = exp(x) + exp(y) と取り違えると一致しない
xT = mul_tr(iota(QQ(3), T), zT)
if exp_formal(cc_add(xT, zT)) != cc_add(exp_formal(xT), expz):
    broken += 1
# z^0 を 0_C と取り違えると n = 0 の鎖の最後の行が 1_C と一致しない
if oneT != zeroT:
    broken += 1
# 包含の後者の式を ι(n+1) = ι(n) と取り違えると、主張の形 exp((ι(n))_C z) = exp(z)^{n+1} はボールで崩れる
zc = CB(2, 1)
if not body_exp_ball(CB(3) * zc).overlaps(pow_ball(body_exp_ball(zc), 4)):
    broken += 1
# 右からの分配律を ((ι(n))_C + 1_C) z = (ι(n))_C z + 1_C と取り違えると引数が一致しない
if cc_mul(cc_add(iota(3, A), oneA), zA) != cc_add(cc_mul(iota(3, A), zA), oneA):
    broken += 1
assert broken == 5
print(f"negative controls (broken lines detected): {broken}")
print("RESULT: PASS")

# 対象ラベル: finite_geometric_sum_in_cc
# r ∈ ℂ、r ≠ 1_C、n ∈ ℤ_{≥1} について 1_C - r ∈ ℂ^× と Σ_{j=1}^{n} r^j = r(1_C - r^n)/(1_C - r) の証明の五本の鎖を一行ずつ確かめる。
#   1_C - r ≠ 0_C の背理法の鎖 6 行（仮定 1_C - r = 0_C の下で r = 1_C に着く）
#   r^1 = r の鎖 3 行
#   n = 1 の鎖 7 行
#   分子の整理の鎖 15 行
#   n → n+1 の鎖 9 行
# ℂ は実数の対とその和・積の定義式どおりに持つ（_shared/complex_as_real_pairs.sage。Sage の複素数は使わない）。
# 逆元は multiplicative_group_of_cc の証明の (a,b)^{-1} = (a/(a^2+b^2), -b/(a^2+b^2))、商は def_complex_quotient の z w^{-1}、
# 有限和は def_finite_sum_of_complex_numbers の左から足す再帰、冪は def_power_of_complex_number の z^0 := 1_C、z^{m+1} := z^m z。
# 全て厳密計算（成分は QQ 上の多項式環・有理関数体・剰余環、具体値は QQ と AA）。ℝ への脱出は無い。
load("../../_shared/complex_as_real_pairs.sage")
load("../../_shared/half_integer_phase_exact.sage")   # E(q) = exp(i(2πq)_C) を 1 の冪根として持つ QQbar の元

NMAX = 12


def cc_inv(z):
    """multiplicative_group_of_cc の逆元 (a,b)^{-1} = (a/(a^2+b^2), -b/(a^2+b^2))（z ≠ (0,0)）。"""
    nrm = z[0]^2 + z[1]^2
    assert nrm != 0
    return (z[0] / nrm, -z[1] / nrm)


def cc_div(z, w):
    """def_complex_quotient の z/w := z w^{-1}。"""
    return cc_mul(z, cc_inv(w))


def cc_sum(terms):
    """def_finite_sum_of_complex_numbers: Σ_{j=1}^{1} z_j := z_1、Σ_{j=1}^{m+1} z_j := (Σ_{j=1}^{m} z_j) + z_{m+1}。"""
    assert len(terms) >= 1
    s = terms[0]
    for w in terms[1:]:
        s = cc_add(s, w)
    return s


def check_adjacent(lines, label):
    for (n0, v0), (n1, v1) in zip(lines, lines[1:]):
        assert v0 == v1, f"{label}: {n0} ≠ {n1}"


count = {}

# ======== 1_C - r ≠ 0_C の背理法の鎖（6 行）
# r = (a, b) を不定元にし、仮定 1_C - r = 0_C を、1_C - r の二つの成分が生成するイデアルで割った剰余環 Q で課す。
P2.<a, b> = PolynomialRing(QQ)
r2 = (a, b)
one2, zero2 = iota(1, P2), iota(0, P2)
one_minus_r = cc_sub(one2, r2, P2)
assert one_minus_r == (1 - a, -b)
Iass = P2.ideal([one_minus_r[0], one_minus_r[1]])
Q = P2.quotient(Iass)
qq = lambda z: (Q(z[0]), Q(z[1]))
contra = [
    ("r", r2),
    ("0_C + r", cc_add(zero2, r2)),
    ("(1_C - r) + r", cc_add(one_minus_r, r2)),
    ("(1_C + (-r)) + r", cc_add(cc_add(one2, cc_neg(r2, P2)), r2)),
    ("1_C + ((-r) + r)", cc_add(one2, cc_add(cc_neg(r2, P2), r2))),
    ("1_C + 0_C", cc_add(one2, zero2)),
    ("1_C", one2),
]
# 仮定を使う 2 行目（0_C + r = (1_C - r) + r）以外は、仮定なしで（QQ[a,b] で）成り立つ
for k, ((n0, v0), (n1, v1)) in enumerate(zip(contra, contra[1:])):
    if k == 1:
        assert qq(v0) == qq(v1), f"背理法: {n0} ≠ {n1}（仮定の下で）"
        assert v0 != v1                                   # 2 行目は仮定を外すと成り立たない
    else:
        assert v0 == v1, f"背理法: {n0} ≠ {n1}"
assert qq(r2) == qq(one2)                                 # 仮定の下で r = 1_C（r ≠ 1_C に反する）
# 逆に r ≠ 1_C の具体値では 1_C - r ≠ (0,0)
for rr in [(QQ(0), QQ(0)), (QQ(-1), QQ(0)), (QQ(1), QQ(1)), (QQ(2), QQ(0)), (QQ(1) / 3, QQ(-5) / 7)]:
    d = cc_sub(iota(1, QQ), rr, QQ)
    assert d != iota(0, QQ) and d[0]^2 + d[1]^2 > 0
count["背理法"] = 6
print("1_C - r ≠ 0_C の背理法の鎖 6 行: 仮定 1_C - r = 0_C を剰余環 QQ[a,b]/(1-a, -b) で課し、隣り合う行が等しく r = 1_C に着く。仮定を使う 2 行目以外は仮定なしで成り立つ")

# ======== 一般の r で使う環: r = (a, b)、r^n を不定元の対 (p, q) に置く
F = FractionField(PolynomialRing(QQ, ["a", "b", "p", "q"]))
aF, bF, pF, qF = F.gens()
r = (aF, bF)
one, zero = iota(1, F), iota(0, F)
neg = lambda z: cc_neg(z, F)
sub = lambda z, w: cc_sub(z, w, F)
w = sub(one, r)                                           # 1_C - r
wi = cc_inv(w)
assert cc_mul(w, wi) == one and cc_mul(wi, w) == one     # multiplicative_group_of_cc の逆元である

# ======== r^1 = r の鎖（3 行）
r1_lines = [
    ("r^1", cc_power(r, 1, F)),
    ("r^0 r", cc_mul(cc_power(r, 0, F), r)),
    ("1_C r", cc_mul(one, r)),
    ("r", r),
]
check_adjacent(r1_lines, "r^1 = r")
assert cc_power(r, 0, F) == one
count["r^1 = r"] = 3
print("r^1 = r の鎖 3 行: QQ(a,b,p,q) の対で厳密")

# ======== n = 1 の鎖（7 行）
r1 = cc_power(r, 1, F)
n1_lines = [
    ("Σ_{j=1}^{1} r^j", cc_sum([cc_power(r, j, F) for j in range(1, 2)])),
    ("r^1", r1),
    ("r", r),
    ("r 1_C", cc_mul(r, one)),
    ("r((1_C - r)(1_C - r)^{-1})", cc_mul(r, cc_mul(w, wi))),
    ("(r(1_C - r))(1_C - r)^{-1}", cc_mul(cc_mul(r, w), wi)),
    ("(r(1_C - r^1))(1_C - r)^{-1}", cc_mul(cc_mul(r, sub(one, r1)), wi)),
    ("r(1_C - r^1)/(1_C - r)", cc_div(cc_mul(r, sub(one, r1)), w)),
]
check_adjacent(n1_lines, "n = 1")
count["n = 1"] = 7
print("n = 1 の鎖 7 行: QQ(a,b,p,q) の対で厳密")


# ======== 分子の整理の鎖（15 行）
def numerator_chain(rn, rn1):
    """r^n = rn、r^{n+1} = rn1 として 16 個の式を組む。"""
    return [
        ("r(1_C - r^n) + r^{n+1}(1_C - r)", cc_add(cc_mul(r, sub(one, rn)), cc_mul(rn1, sub(one, r)))),
        ("r(1_C + (-r^n)) + r^{n+1}(1_C + (-r))", cc_add(cc_mul(r, cc_add(one, neg(rn))), cc_mul(rn1, cc_add(one, neg(r))))),
        ("(r 1_C + r(-r^n)) + (r^{n+1} 1_C + r^{n+1}(-r))",
         cc_add(cc_add(cc_mul(r, one), cc_mul(r, neg(rn))), cc_add(cc_mul(rn1, one), cc_mul(rn1, neg(r))))),
        ("(r + r(-r^n)) + (r^{n+1} + r^{n+1}(-r))",
         cc_add(cc_add(r, cc_mul(r, neg(rn))), cc_add(rn1, cc_mul(rn1, neg(r))))),
        ("(r + (-(r r^n))) + (r^{n+1} + (-(r^{n+1} r)))",
         cc_add(cc_add(r, neg(cc_mul(r, rn))), cc_add(rn1, neg(cc_mul(rn1, r))))),
        ("(r + (-(r^n r))) + (r^{n+1} + (-(r^{n+1} r)))",
         cc_add(cc_add(r, neg(cc_mul(rn, r))), cc_add(rn1, neg(cc_mul(rn1, r))))),
        ("(r + (-r^{n+1})) + (r^{n+1} + (-(r^{n+1} r)))",
         cc_add(cc_add(r, neg(rn1)), cc_add(rn1, neg(cc_mul(rn1, r))))),
        ("r + ((-r^{n+1}) + (r^{n+1} + (-(r^{n+1} r))))",
         cc_add(r, cc_add(neg(rn1), cc_add(rn1, neg(cc_mul(rn1, r)))))),
        ("r + (((-r^{n+1}) + r^{n+1}) + (-(r^{n+1} r)))",
         cc_add(r, cc_add(cc_add(neg(rn1), rn1), neg(cc_mul(rn1, r))))),
        ("r + (0_C + (-(r^{n+1} r)))", cc_add(r, cc_add(zero, neg(cc_mul(rn1, r))))),
        ("r + (-(r^{n+1} r))", cc_add(r, neg(cc_mul(rn1, r)))),
        ("r + (-(r r^{n+1}))", cc_add(r, neg(cc_mul(r, rn1)))),
        ("r 1_C + (-(r r^{n+1}))", cc_add(cc_mul(r, one), neg(cc_mul(r, rn1)))),
        ("r 1_C + r(-r^{n+1})", cc_add(cc_mul(r, one), cc_mul(r, neg(rn1)))),
        ("r(1_C + (-r^{n+1}))", cc_mul(r, cc_add(one, neg(rn1)))),
        ("r(1_C - r^{n+1})", cc_mul(r, sub(one, rn1))),
    ]


# 一般の n: r^n を不定元の対 (p, q) に置き、r^{n+1} := r^n r（def_power_of_complex_number）
Pn = (pF, qF)
num_gen = numerator_chain(Pn, cc_mul(Pn, r))
assert len(num_gen) == 16
check_adjacent(num_gen, "分子の整理（一般）")
# 7 行目が使う r^n r = r^{n+1} を、冪の定義の再帰で n = 1..NMAX について確かめ、具体的な n でも鎖を見る
for n in range(1, NMAX + 1):
    assert cc_mul(cc_power(r, n, F), r) == cc_power(r, n + 1, F)
    check_adjacent(numerator_chain(cc_power(r, n, F), cc_power(r, n + 1, F)), f"分子の整理（n={n}）")
count["分子の整理"] = 15
print(f"分子の整理の鎖 15 行: r^n を不定元の対 (p,q) に置いた一般の形と、n = 1..{NMAX} の冪の定義の値で、QQ(a,b,p,q) の対で厳密")


# ======== n → n+1 の鎖（9 行）
def induction_chain(S_n, rn, rn1, S_n1):
    """Σ_{j=1}^{n} r^j = S_n、r^n = rn、r^{n+1} = rn1、Σ_{j=1}^{n+1} r^j = S_n1 として 10 個の式を組む。"""
    return [
        ("Σ_{j=1}^{n+1} r^j", S_n1),
        ("(Σ_{j=1}^{n} r^j) + r^{n+1}", cc_add(S_n, rn1)),
        ("r(1_C - r^n)/(1_C - r) + r^{n+1}", cc_add(cc_div(cc_mul(r, sub(one, rn)), w), rn1)),
        ("(r(1_C - r^n))(1_C - r)^{-1} + r^{n+1}", cc_add(cc_mul(cc_mul(r, sub(one, rn)), wi), rn1)),
        ("… + r^{n+1} 1_C", cc_add(cc_mul(cc_mul(r, sub(one, rn)), wi), cc_mul(rn1, one))),
        ("… + r^{n+1}((1_C - r)(1_C - r)^{-1})", cc_add(cc_mul(cc_mul(r, sub(one, rn)), wi), cc_mul(rn1, cc_mul(w, wi)))),
        ("… + (r^{n+1}(1_C - r))(1_C - r)^{-1}", cc_add(cc_mul(cc_mul(r, sub(one, rn)), wi), cc_mul(cc_mul(rn1, w), wi))),
        ("(r(1_C - r^n) + r^{n+1}(1_C - r))(1_C - r)^{-1}", cc_mul(cc_add(cc_mul(r, sub(one, rn)), cc_mul(rn1, w)), wi)),
        ("(r(1_C - r^{n+1}))(1_C - r)^{-1}", cc_mul(cc_mul(r, sub(one, rn1)), wi)),
        ("r(1_C - r^{n+1})/(1_C - r)", cc_div(cc_mul(r, sub(one, rn1)), w)),
    ]


# 一般の n: 2 行目以降（帰納法の仮定より後）を、r^n = (p, q) で見る。1 行目と 2 行目は具体的な n で見る
gen = induction_chain(zero, Pn, cc_mul(Pn, r), zero)[2:]   # 1・2 行目の値は使わない
check_adjacent(gen, "n → n+1（一般、3 行目以降）")
for n in range(1, NMAX + 1):
    terms = [cc_power(r, j, F) for j in range(1, n + 2)]
    S_n = cc_sum(terms[:n])
    S_n1 = cc_sum(terms)
    rn, rn1 = cc_power(r, n, F), cc_power(r, n + 1, F)
    # 帰納法の仮定（主張 n）が冪と有限和の定義の値で成り立つ
    assert S_n == cc_div(cc_mul(r, sub(one, rn)), w)
    check_adjacent(induction_chain(S_n, rn, rn1, S_n1), f"n → n+1（n={n}）")
    # 8 行目の「上の分子の整理」の左辺と右辺
    assert numerator_chain(rn, rn1)[0][1] == numerator_chain(rn, rn1)[-1][1]
count["n → n+1"] = 9
print(f"n → n+1 の鎖 9 行: n = 1..{NMAX} の有限和・冪の定義の値で、帰納法の仮定（主張 n）も含めて厳密。3 行目以降は r^n を不定元にした一般の形でも厳密")

# ======== 主張を別の模型で: Sage のガウス有理数体上の有理関数（Sage の複素数の算術）で両辺を作る
G.<ii> = QuadraticField(-1)
RG = FractionField(PolynomialRing(G, ["a", "b"]))
zg = RG.gen(0) + ii * RG.gen(1)
for n in range(1, NMAX + 1):
    lhs = sum(zg^j for j in range(1, n + 1))
    rhs = zg * (1 - zg^n) / (1 - zg)
    assert lhs == rhs
print(f"主張（別の模型）: QQ(i)(a,b) の z = a + ib で Σ_{{j=1}}^{{n}} z^j = z(1 - z^n)/(1 - z)（n = 1..{NMAX}）")

# ======== 主張を具体的な r で（対の定義どおり、AA と QQ で厳密）
spec = 0
cases = [(AA(QQ(c)), AA(QQ(d))) for c, d in [(0, 0), (-1, 0), (2, 0), (1, 1), (QQ(1) / 3, QQ(-5) / 7), (0, 1)]]
for M in range(2, 9):
    for k in range(1, M):
        e = E(QQ(k) / M)                                   # exp(i(2πk/M)_C)、k/M ∉ ℤ なので ≠ 1_C
        cases.append((AA(e.real()), AA(e.imag())))
oneA = iota(1, AA)
for rr in cases:
    assert rr != oneA
    wA = cc_sub(oneA, rr, AA)
    for n in range(1, 2 * 8 + 1):
        lhs = cc_sum([cc_power(rr, j, AA) for j in range(1, n + 1)])
        rhs = cc_div(cc_mul(rr, cc_sub(oneA, cc_power(rr, n, AA), AA)), wA)
        assert lhs == rhs
        spec += 1
print(f"主張（具体値）: r を QQ の値 6 個と 1 の冪根 exp(i(2πk/M)_C)（M = 2..8、k = 1..M-1）の AA の対に取り、n = 1..16 で両辺が厳密に一致（{spec} 組）")

print("確かめた行: " + "、".join(f"{k} {v}" for k, v in count.items()) + f"、計 {sum(count.values())} 行")

# ======== 否定コントロール
broken = 0
# r = 1_C を許すと 1_C - r = (0,0) で、Σ_{j=1}^{n} 1_C = (n, 0) なのに分子 r(1_C - r^n) = 0_C（どんな逆元を掛けても 0_C）
one_q = iota(1, QQ)
if cc_sub(one_q, one_q, QQ) == iota(0, QQ) and cc_sum([one_q] * 3) != iota(0, QQ) \
        and cc_mul(one_q, cc_sub(one_q, cc_power(one_q, 3, QQ), QQ)) == iota(0, QQ):
    broken += 1
# 和を j = 0 から取る式 (1_C - r^{n+1})/(1_C - r) と取り違えると一致しない
if cc_sum([cc_power(r, j, F) for j in range(1, 4)]) != cc_div(sub(one, cc_power(r, 4, F)), w):
    broken += 1
# 分子の整理の 1 行目で分配律の符号を落として r(1_C - r^n) = r - r^n とすると、15 行目の値と一致しない
bad = cc_add(sub(r, Pn), cc_mul(cc_mul(Pn, r), w))
if bad != num_gen[-1][1]:
    broken += 1
# 逆元の虚部の符号を落とす (a,b)^{-1} = (a/(a^2+b^2), b/(a^2+b^2)) と、n = 1 の鎖の 5 行目が 1_C にならない
w_bad_inv = (w[0] / (w[0]^2 + w[1]^2), w[1] / (w[0]^2 + w[1]^2))
if cc_mul(w, w_bad_inv) != one:
    broken += 1
# n → n+1 の鎖の 1 行目で r^{n+1} の代わりに r^n を足すと、Σ_{j=1}^{n+1} r^j と一致しない（n = 3）
terms = [cc_power(r, j, F) for j in range(1, 5)]
if cc_sum(terms) != cc_add(cc_sum(terms[:3]), cc_power(r, 3, F)):
    broken += 1
# 背理法の 2 行目は仮定を外すと成り立たない（上で確かめた）
if cc_add(zero2, r2) != cc_add(one_minus_r, r2):
    broken += 1
assert broken == 6
print(f"negative controls (broken lines detected): {broken}")
print("RESULT: PASS")

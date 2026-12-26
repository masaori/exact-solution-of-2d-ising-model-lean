# 対象ラベル: check_r_conjugate_index
# 共役添字の r の鎖を、円分体・QQ[x,y]・実代数的数 AA で一段ずつ確かめる。
load("../../_shared/complex_as_real_pairs.sage")

P.<x, y> = PolynomialRing(QQ)
z = (x, y)
assert cc_conj(z) == (x, -y)
assert cc_neg(cc_conj(z), P) == cc_mul(iota(-1, P), (x, -y))
assert cc_mul((-P(1), P(0)), (x, -y)) == (-x, y)
components = [
    ((-1) * x - 0 * (-y), (-1) * (-y) + 0 * x),
    (-x - 0 * (-y), -(-y) + 0 * x),
    (-x - 0 * (-y), y + 0 * x),
    (-x - 0, y + 0),
    (-x, y + 0),
    (-x, y),
]
for j in range(len(components) - 1):
    assert components[j] == components[j + 1], j
assert (-x)^2 + y^2 == (-x) * (-x) + y^2
assert (-x) * (-x) + y^2 == x * x + y^2
assert x * x + y^2 == x^2 + y^2
assert cc_mul((P(1), P(0)), (x, -y)) != (-x, y)
norm_sq = lambda pair: pair[0]^2 + pair[1]^2
neg_conj = cc_neg(cc_conj(z), P)
radicands = [
    norm_sq(neg_conj),                       # r_ν、a_ν = b_μ の後
    norm_sq(neg_conj),                       # |a_ν|
    norm_sq(neg_conj),                       # |b_μ|
    norm_sq(cc_neg(cc_conj(z), P)),          # |-conj(a_μ)|
    norm_sq(cc_mul(iota(-1, P), cc_conj(z))),
    norm_sq(cc_mul(iota(-1, P), (x, -y))),
    norm_sq(cc_mul((-P(1), P(0)), (x, -y))),
    norm_sq(((-1) * x - 0 * (-y), (-1) * (-y) + 0 * x)),  # definition_of_cc の積
    norm_sq((-x - 0 * (-y), -(-y) + 0 * x)),               # real_minus_one_times_is_negation
    norm_sq((-x - 0 * (-y), y + 0 * x)),                   # real_double_negation
    norm_sq((-x - 0, y + 0)),                              # real_zero_times_is_zero
    norm_sq((-x, y + 0)),                                  # real_minus_zero_is_self
    norm_sq((-x, y)),                                      # 加法の単位元
    (-x)^2 + y^2,
    (-x) * (-x) + y^2,
    x * x + y^2,
    x^2 + y^2,
    norm_sq(z),                              # |a_μ|
    norm_sq(z),                              # r_μ
]
for j in range(len(radicands) - 1):
    assert radicands[j] == radicands[j + 1], j
print("PASS r の鎖の十八段の平方根の中身（QQ[x,y]）")


def coupling_coefficients(Y, Z):
    Y, Z = QQ(Y), QQ(Z)
    assert Y > 1 and Z > 1
    X = (Z + 1) / (Z - 1)
    return ((Y + 1/Y) / 2, (Y - 1/Y) / 2,
            (Z + 1/Z) / 2, (X - 1/X) / 2)


def gamma2(F, imaginary, phase, coeff):
    c1, s1, c2, s2s = coeff
    co = (phase + phase^(-1)) / 2
    si = (phase - phase^(-1)) / (2 * imaginary)
    return imaginary * phase * s2s * (c1 * co - imaginary * si - s1 * c2)


def pair(v):
    q = QQbar(v)
    return (AA(q.real()), AA(q.imag()))


couplings = [(2, 3), (3, 2), (4, 3), (QQ(101)/100, 7)]
cases = 0
for Y, Z in couplings:
    coeff = coupling_coefficients(Y, Z)
    for M in range(2, 9):
        F = CyclotomicField(4 * M)
        root = F.gen()
        imaginary = root^M
        assert imaginary^2 == -1
        for mu in range(1, M + 1):
            nu = M + 1 - mu
            assert 1 <= nu <= M
            phase_mu = root^(2 * (2 * mu - 1))
            phase_nu = root^(2 * (2 * nu - 1))
            assert phase_nu == phase_mu^(-1)
            a_mu = gamma2(F, imaginary, phase_mu, coeff)
            a_nu = gamma2(F, imaginary, phase_nu, coeff)
            b_mu = gamma2(F, imaginary, phase_mu^(-1), coeff)
            a_lines = [a_nu, gamma2(F, imaginary, phase_mu^(-1), coeff), b_mu]
            for j in range(len(a_lines) - 1):
                assert a_lines[j] == a_lines[j + 1], (M, mu, "a", j)
            a = pair(a_mu)
            assert pair(b_mu) == cc_neg(cc_conj(a), AA)
            r_nu = cc_abs_aa(pair(a_nu))
            r_mu = cc_abs_aa(a)
            assert r_nu == r_mu
            assert r_mu == AA(QQbar(a_mu).abs())
            cases += 1

assert cases == 140
print(f"PASS a_ν の二段、b_μ = -conj(a_μ)、r_ν = r_μ（各 {cases} 組、AA の厳密等号）")
print("PASS r_ν = r_μ と QQbar の絶対値との独立照合")
print("RESULT: PASS")

# 対象ラベル: gamma1_gt_1_general_theta の検算の準備（gamma_positive_general_theta・lambda_eq_exp_gamma_general_theta・
# diagonalization_P_D_general_theta の検算もこれを読み込む）。
#  - 結合定数は Y = exp(2K_1)、Z = exp(2K_2) を QQ_{>1} の有理数に取る。def_cosh_sinh・def_second_dual_coupling_constant から
#    c_1, s_1, c_2, c_2^*, s_2^* と X = exp(2K_2^*) はすべて QQ の元になる。
#  - 角度は半整数運動量に限らない一般の θ ∈ ℝ の代わりに、θ = 2πq（q は有理数）を取る。n := lcm(4, q の分母) として
#    円分体 F = Q(ζ_n) の中で exp(iθ) = ζ_n^{nq}、i = ζ_n^{n/4} と持ち、cos θ・sin θ は euler_formula_cos_sin の式
#    (exp(iθ) ± exp(-iθ))/(2・(1 または i)) で作る。
#  - γ_1・γ_2 は def_gamma1_gamma2_of_theta の定義式から作る。
#  - 仮定 γ_2(θ) ≠ 0 を満たさない組（臨界点 X = Y で θ ∈ 2πℤ）は検算の対象から外し、外した組がちょうどそれだけであることを確かめる。
# 浮動小数点（RR・RIF・CC）は使わない。
import sys


def couplings(Y, Z):
    """Y = exp(2K_1)、Z = exp(2K_2)、X = exp(2K_2^*) = (Z+1)/(Z-1)（def_second_dual_coupling_constant）。"""
    Y = QQ(Y); Z = QQ(Z)
    assert Y > 1 and Z > 1
    X = (Z + 1) / (Z - 1)
    return dict(Y=Y, X=X, c1=(Y + 1/Y) / 2, s1=(Y - 1/Y) / 2, c2=(Z + 1/Z) / 2, s2=(Z - 1/Z) / 2,
                c2s=(X + 1/X) / 2, s2s=(X - 1/X) / 2)


# 臨界点 (2,3)・(3,2)（X = Y、すなわち K_1 = K_2^*）を含む 4 組
COUPLINGS = [(2, 3), (3, 2), (4, 3), (101/100, 7)]

# θ = 2πq の q。0・1/2（θ = 0, π、sin θ = 0 の二つ）、半整数運動量に当たらない角度、負の角度、2π を超える角度を含む。
ANGLES_Q = [QQ(0), QQ(1)/2, QQ(1)/3, QQ(1)/4, QQ(1)/5, QQ(1)/6, QQ(2)/5, QQ(3)/8, QQ(5)/12, QQ(1)/7,
            QQ(-1)/5, QQ(5)/4, QQ(1)]


def cyclotomic_angle(q):
    """θ = 2πq の exp(±iθ)・cos θ・sin θ を円分体 Q(ζ_n)（n = lcm(4, q の分母)）の元として返す。"""
    q = QQ(q)
    n = lcm(4, q.denominator())
    F = CyclotomicField(n)
    z = F.gen()
    I_ = z**(n // 4)
    assert I_**2 == -1
    Ep = z**(ZZ(n * q) % n)
    Em = 1 / Ep
    co = (Ep + Em) / 2
    si = (Ep - Em) / (2 * I_)
    return F, I_, Ep, Em, co, si


def gamma1_gamma2(k, I_, Ep, co, si):
    """def_gamma1_gamma2_of_theta の γ_1(θ)・γ_2(θ)。γ_2(-θ) は (Ep, co, si) → (Em, co, -si) で同じ式から作る。"""
    g1 = k['c1'] * k['c2s'] - k['s1'] * k['s2s'] * co
    g2 = I_ * Ep * k['s2s'] * (k['c1'] * co - I_ * si - k['s1'] * k['c2'])
    return g1, g2


def to_AA(x):
    return AA(QQbar(x))


def admissible_cases():
    """(Y, Z, q, k, 円分体の値) のうち仮定 γ_2(θ) ≠ 0 を満たすものと、満たさず外したもの。"""
    used, skipped = [], []
    for (Yq, Zq) in COUPLINGS:
        k = couplings(Yq, Zq)
        for q in ANGLES_Q:
            F, I_, Ep, Em, co, si = cyclotomic_angle(q)
            g1, g2 = gamma1_gamma2(k, I_, Ep, co, si)
            row = (Yq, Zq, q, k, (F, I_, Ep, Em, co, si), g1, g2)
            (used if g2 != 0 else skipped).append(row)
    return used, skipped


def skipped_are_exactly_critical_zero(skipped):
    """外した組が、臨界点（X = Y）かつ q ∈ ℤ（θ ∈ 2πℤ）の組とちょうど一致すること。"""
    expected = sorted((QQ(Y), QQ(Z), q) for (Y, Z) in COUPLINGS for q in ANGLES_Q
                      if couplings(Y, Z)['X'] == couplings(Y, Z)['Y'] and q in ZZ)
    got = sorted((QQ(Y), QQ(Z), q) for (Y, Z, q, *_rest) in skipped)
    return got == expected and len(got) > 0


class Report:
    def __init__(self, title):
        self.title = title; self.n = 0; self.fail = 0
        print("==", title)

    def check(self, ok, label):
        self.n += 1
        if not ok:
            self.fail += 1
        print(("PASS " if ok else "FAIL ") + label)

    def finish(self):
        print(f"-- {self.title}: {self.n - self.fail}/{self.n} PASS")
        if self.fail:
            print("RESULT: FAIL")
            sys.exit(1)
        print("RESULT: PASS")

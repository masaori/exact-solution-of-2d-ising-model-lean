# 対象ラベル: relation_of_gamma_2_nonzero_general_theta の検算の準備。
#  - 結合定数は Y = exp(2K_1)、Z = exp(2K_2) を QQ_{>1} の有理数に取る。c_1, s_1, c_2, s_2, c_2^*, s_2^* はすべて QQ の元になる。
#  - 一般の実数 θ の代わりに θ = 2πp/N（p/N ∈ QQ）を円分体 F = Q(ζ_n)（n = lcm(4, N)）の中で exp(iθ) = ζ_n^{pn/N} として持つ。
#    cos・sin は euler_formula_cos_sin の式で作る。F の複素共役は Sage の conjugate()（ζ ↦ ζ^{-1}）。
# 浮動小数点（RR・RIF・CC）は使わない。
load("../../_shared/polar_trigonometry_exact.sage")
load("../../_shared/complex_as_real_pairs.sage")
import sys


def couplings(Y, Z):
    """Y = exp(2K_1)、Z = exp(2K_2)、X = exp(2K_2^*) = (Z+1)/(Z-1)（def_second_dual_coupling_constant）。
    def_cosh_sinh の cosh x = (e^x + e^{-x})/2、sinh x = (e^x - e^{-x})/2 から c_1, s_1, c_2, s_2, c_2^*, s_2^* ∈ QQ。"""
    Y = QQ(Y); Z = QQ(Z)
    assert Y > 1 and Z > 1
    X = (Z + 1) / (Z - 1)
    return dict(c1=(Y + 1/Y) / 2, s1=(Y - 1/Y) / 2, c2=(Z + 1/Z) / 2, s2=(Z - 1/Z) / 2,
                c2s=(X + 1/X) / 2, s2s=(X - 1/X) / 2, critical=(X == Y))


# (2,3)・(3,2) は臨界点 K_1 = K_2^*（X = Y）。(4,3)・(101/100,7) は臨界点でない。
COUPLINGS = [(2, 3), (3, 2), (4, 3), (101/100, 7)]
# 角度 θ = 2πp/N（p/N ∈ QQ）。θ = 0 は臨界点で γ_2(θ) = 0_C になる角度。負の角度・π・π/2 も含める。
ANGLES = [(1, 0), (2, 1), (4, 1), (3, 1), (5, 2), (6, 1), (8, 3), (12, 5), (10, -3), (12, 7)]


def cyclotomic_angle(N, p, sign=1):
    """θ = 2πp/N について F = Q(ζ_n)（n = lcm(4, N)）と、i, exp(iφ), exp(-iφ), cos φ, sin φ（φ = sign·θ）。
    exp(iθ) = ζ_n^{pn/N}、i = ζ_n^{n/4}。exp(-iφ) は逆元（scalar_exp_product・scalar_exp_zero）。
    cos・sin は euler_formula_cos_sin の式で作る。"""
    n = lcm(4, N)
    F = CyclotomicField(n)
    z = F.gen()
    I_ = z**(n // 4)
    assert I_**2 == -1
    Ep = z**((sign * p * (n // N)) % n)
    Em = 1 / Ep
    co = (Ep + Em) / 2
    si = (Ep - Em) / (2 * I_)
    return F, I_, Ep, Em, co, si


def theta_sym(N, p):
    """Sage の記号の θ = 2πp/N（組み込みの cos・sin との照合だけに使う）。"""
    return 2 * pi * p / N


def gamma2_by_definition(I_, Ep, co, si, k):
    """def_gamma1_gamma2_of_theta の γ_2(φ) := i exp(iφ) s_2^* (c_1 cos φ - i sin φ - s_1 c_2)。"""
    return I_ * Ep * k['s2s'] * (k['c1'] * co - I_ * si - k['s1'] * k['c2'])


def gamma1_by_definition(co, k):
    """def_gamma1_gamma2_of_theta の γ_1(φ) := c_1 c_2^* - s_1 s_2^* cos φ。"""
    return k['c1'] * k['c2s'] - k['s1'] * k['s2s'] * co


def to_pair(w):
    """F の元を QQbar に送り、実部と虚部の対 (x, y) ∈ AA × AA にする（definition_of_cc の形）。"""
    q = QQbar(w)
    return (AA(q.real()), AA(q.imag()))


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

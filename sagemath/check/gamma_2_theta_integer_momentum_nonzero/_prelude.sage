# 対象ラベル: gamma_2_theta_integer_momentum_nonzero の検算の準備。
# 零モードと整数運動量の検算（gamma_theta_integer_momentum_positive、gamma_at_zero_is_abs_zero_mode_energy、
# gamma_at_zero_mode、gamma_2_at_zero_mode_nonzero_iff、A_theta_zero_mode_identity_when_zero_mode_energy_vanishes、
# diagonalization_of_A_theta_integer_momentum）も、この準備を読み込む。
#  - 結合定数は Y = exp(2K_1)、Z = exp(2K_2) を QQ_{>1} の有理数に取って表す（K_1, K_2 > 0）。
#    def_cosh_sinh により c_1 = (Y + 1/Y)/2、s_1 = (Y - 1/Y)/2、c_2 = (Z + 1/Z)/2。
#    def_second_dual_coupling_constant の K_2^* = -(1/2) log(tanh K_2) から exp(2K_2^*) = 1/tanh K_2 で、
#    tanh K_2 = (Z - 1)/(Z + 1) なので X := exp(2K_2^*) = (Z + 1)/(Z - 1)、c_2^* = (X + 1/X)/2、s_2^* = (X - 1/X)/2。
#    K_1^* も同じく exp(2K_1^*) = (Y + 1)/(Y - 1)。いずれも QQ の元になる。
#  - def_zero_mode_energy の e(0) = 2(K_2^* - K_1) は exp(e(0)) = X/Y ∈ QQ_{>0} で持つ（e(0) そのものは実対数 log(X/Y)）。
#    e(0) = 0 ⟺ X = Y、e(0) > 0 ⟺ X > Y。K_1 = K_2^* となる結合定数は、Z を選んで Y := (Z + 1)/(Z - 1) と置けば厳密に作れる。
#  - 整数運動量 θ_μ = 2πμ/M_col（def_theta_integer_momentum）は、円分体 Q(ζ_{4M}) の中で
#    exp(iθ_μ) = ζ_{4M}^{4μ}、i = ζ_{4M}^{M} として持つ（M = M_col）。
#    cos θ_μ・sin θ_μ は euler_formula_cos_sin の式で作り、Sage 組み込みの sin・cos（QQbar）とも照合する。
import sys

def couplings(Y, Z):
    Y = QQ(Y); Z = QQ(Z)
    assert Y > 1 and Z > 1
    X = (Z + 1) / (Z - 1)          # exp(2K_2^*)
    W = (Y + 1) / (Y - 1)          # exp(2K_1^*)
    return dict(
        Y=Y, Z=Z, X=X, W=W,
        c1=(Y + 1/Y) / 2, s1=(Y - 1/Y) / 2,
        c2=(Z + 1/Z) / 2, s2=(Z - 1/Z) / 2,
        c2s=(X + 1/X) / 2, s2s=(X - 1/X) / 2,
        r=X / Y,                   # exp(e(0))
    )

def critical_Y(Z):
    """K_1 = K_2^* となる Y = exp(2K_1)。exp(2K_2^*) = (Z + 1)/(Z - 1) に等しく取る。"""
    Z = QQ(Z)
    return (Z + 1) / (Z - 1)

def integer_angle(M, mu):
    """Q(ζ_{4M}) と、その中の i, exp(iθ_μ), exp(-iθ_μ), cos θ_μ, sin θ_μ を返す（θ_μ = 2πμ/M）。"""
    F = CyclotomicField(4 * M)
    z = F.gen()
    I_ = z**M
    assert I_**2 == -1
    Ep = z**(4 * mu)               # exp(iθ_μ)
    Em = 1 / Ep                    # exp(-iθ_μ)
    co = (Ep + Em) / 2             # euler_formula_cos_sin
    si = (Ep - Em) / (2 * I_)
    return F, I_, Ep, Em, co, si

def gamma1_by_definition(co, k):
    """def_gamma1_gamma2_of_theta の γ_1(θ) := c_1 c_2^* - s_1 s_2^* cos θ。"""
    return k['c1'] * k['c2s'] - k['s1'] * k['s2s'] * co

def gamma2_by_definition(I_, E, co, si, k):
    """def_gamma1_gamma2_of_theta の γ_2(θ) := i exp(iθ) s_2^* (c_1 cos θ - i sin θ - s_1 c_2)。"""
    return I_ * E * k['s2s'] * (k['c1'] * co - I_ * si - k['s1'] * k['c2'])

def A_by_definition(I_, Ep, Em, co, si, k):
    """def_A_theta の四成分をそのまま書いた行列（(2,1) 成分は -i exp(-iθ) s_2^* (c_1 cos θ + i sin θ - s_1 c_2)）。"""
    g1 = gamma1_by_definition(co, k)
    a12 = I_ * Ep * k['s2s'] * (k['c1'] * co - I_ * si - k['s1'] * k['c2'])
    a21 = -I_ * Em * k['s2s'] * (k['c1'] * co + I_ * si - k['s1'] * k['c2'])
    return matrix([[g1, a12], [a21, g1]])

def to_QQbar(x, M):
    """Q(ζ_{4M}) の元を、ζ_{4M} ↦ exp(2πi/(4M)) の埋め込みで QQbar へ移す。"""
    return x.polynomial()(QQbar.zeta(4 * M))

def conj_cyc(x):
    """Q(ζ_{4M}) の複素共役（ζ ↦ ζ^{-1}。標準の埋め込みでの複素共役と一致する）。"""
    return x.conjugate()

def arccosh_w(g):
    """def_arccosh の arccosh(g) = log(w) の w := g + √(g^2 - 1) ∈ AA（g ≥ 1）。exp(arccosh g) = w。"""
    g = AA(g)
    return g + (g**2 - 1).sqrt()

# 臨界点 sinh 2K_1 sinh 2K_2 = 1 を含む結合定数の組 (Y, Z)。
# (2, 3) と (3, 2) は s_1 s_2 = (3/4)(4/3) = 1 で厳密に臨界点であり、X = Y（K_1 = K_2^*、e(0) = 0）でもある。
COUPLINGS = [(2, 3), (3, 2), (4, 3), (3/2, 5), (9, 9/8), (5/4, 5/4), (101/100, 7), (50, 21/20)]
# e(0) の符号ごとの組。e(0) = 0（K_1 = K_2^*）は Z を選んで Y = (Z+1)/(Z-1) と置く。
ZERO_MODE_COUPLINGS = [(2, 3), (3, 2), (critical_Y(5), 5), (critical_Y(9/7), 9/7),    # e(0) = 0
                       (3/2, 3), (5/4, 2), (101/100, 7),                          # e(0) > 0（X > Y）
                       (4, 3), (9, 9/8), (50, 21/20)]                             # e(0) < 0（X < Y）


class Report:
    def __init__(self, title):
        self.title = title
        self.n = 0
        self.fail = 0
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

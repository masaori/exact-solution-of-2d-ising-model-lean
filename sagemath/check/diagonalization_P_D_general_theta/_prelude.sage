# 対象ラベル: diagonalization_P_D_general_theta の検算の準備。
# 結合定数・一般の角度 θ = 2πq・γ_1・γ_2 の作り方は gamma1_gt_1_general_theta の検算の準備と同じなので、それを読み込む。
# ここで足すのは、A(θ)・P_A(θ)・D_A(θ) の実際の値を statement の成分の式で組む関数である。
#  - a := γ_2(θ)、b := γ_2(-θ)、g := γ_1(θ) は円分体 F = Q(ζ_n) の元。
#  - r := |a| = √(a conj(a)) と √M_col は、F に x^2 = a conj(a)、続けて y^2 = M_col で添えた体 L（すでに平方なら添えない）の元として持つ。
#    L の元を QQbar へ移す写像は、F の既定の埋め込み（ζ_n ↦ exp(2πi/n)）と、添えた根 ↦ AA の非負の平方根で定める。
#    添えた根が実際に r ≥ 0・√M_col ≥ 0 に移ることはこの写像の定め方による（平方だった場合は符号を AA で選ぶ）。
#  - 等号はすべて L の中で判定する（QQbar で入れ子の平方根の等号を判定すると 1 組に数十秒以上かかるため）。浮動小数点なし。
load("../gamma1_gt_1_general_theta/_prelude.sage")

M_COL_RANGE = [2, 3, 4]


def adjoin_sqrt(K, val, toQ, name):
    """K の元 val（toQ で非負の実数に移る）の平方根を添える。(新しい体, 根, 新しい体から QQbar への写像) を返す。"""
    valA = AA(toQ(val))
    assert valA >= 0
    rootA = valA.sqrt()
    if val.is_square():
        s = val.sqrt()
        root = s if toQ(s) == QQbar(rootA) else -s
        return K, root, toQ
    Px = PolynomialRing(K, 'x')
    x = Px.gen()
    L = K.extension(x**2 - val, name)
    def toQ2(e):
        c = e.list()            # e = c[0] + c[1]·根
        return toQ(c[0]) + toQ(c[1]) * QQbar(rootA)
    return L, L.gen(), toQ2


def actual_values(k, ang, g1, g2, M):
    """一般の角度 θ での A(θ)、P_A(θ)、D_A(θ) と記号 a, b, g, r, √M_col, c、v_±、λ_± を体 L の厳密値で返す。
    b = γ_2(-θ) は定義式に exp(-iθ)、cos(-θ) = cos θ、sin(-θ) = -sin θ を入れて作る。"""
    F, I_, Ep, Em, co, si = ang
    _, g2m = gamma1_gamma2(k, I_, Em, co, -si)
    N = g2 * g2.conjugate()
    L1, rr, toQ1 = adjoin_sqrt(F, N, lambda e: QQbar(e), 'rr')
    L, sm, toQ = adjoin_sqrt(L1, L1(M), toQ1, 'sm')
    a = L(g2); b = L(g2m); g = L(g1); r = L(rr); sm = L(sm)
    c = 1 / (2 * sm * b)
    A = matrix(L, [[g, a], [-b, g]])
    P = matrix(L, [[-r / (2 * sm * b), r / (2 * sm * b)], [1 / (2 * sm), 1 / (2 * sm)]])
    D = matrix(L, [[g + r, 0], [0, g - r]])
    vp = c * vector(L, [-r, b])
    vm = c * vector(L, [r, b])
    return dict(L=L, toQ=toQ, A=A, P=P, D=D, a=a, b=b, g=g, r=r, sm=sm, c=c, vp=vp, vm=vm, lp=g + r, lm=g - r,
                Nrat=N, Mcol=M)

# 対象ラベル: gamma_at_zero_is_abs_zero_mode_energy
# 第一の等式 γ_1(0) = cosh e(0) の鎖 9 行を、一般の結合定数で厳密に確かめる。浮動小数点なし。
#  - 第 1〜3 行（略記のまま）: QQ[c1, s1, c2s, s2s, co0] の多項式（co0 = cos 0）。cos 0 = 1 を使う行は、関係 co0 - 1 が生成する
#    イデアルを法として一致し、法なしでは異なること。
#  - 第 4〜9 行（双曲線関数の値）: y := exp(K_1)、x := exp(K_2^*) を不定元とする有理関数体 QQ(y, x) に値を取る。
#    cosh の引数 L = a K_1 + b K_2^*（a, b ∈ ZZ）は QQ[k1, k2s] の一次式として持ち、def_cosh_sinh により
#    cosh L = (exp L + exp(-L))/2、exp L = y^a x^b で値にする。引数の書き換えの行（-(a-b) = b-a、分配律、def_zero_mode_energy）は
#    QQ[k1, k2s] の一次式の等式として、値の行（cosh_addition_formula、cosh_is_even）は QQ(y, x) の等式として確かめる。
load("_prelude.sage")
rep = Report("第一の等式 γ_1(0) = cosh e(0) の鎖（一般の結合定数）")

P = PolynomialRing(QQ, 'c1,s1,c2s,s2s,co0')
c1, s1, c2s, s2s, co0 = P.gens()
L1 = c1*c2s - s1*s2s*co0
L2 = c1*c2s - s1*s2s*1
L3 = c1*c2s - s1*s2s
rep.check((L1 - L2) in P.ideal([co0 - 1]) and L1 != L2, "第 1 行 = 第 2 行（cosine_zero。cos 0 - 1 を法として一致し、法なしでは異なる）")
rep.check(L2 == L3, "第 2 行 = 第 3 行（1 は積の単位元）")

F = FractionField(PolynomialRing(QQ, 'y,x'))
y, x = F.gens()
A = PolynomialRing(QQ, 'k1,k2s')
k1, k2s = A.gens()

def expo(L):
    """引数の一次式 L = a k1 + b k2s（a, b ∈ ZZ、定数項 0）の exp L = y^a x^b。"""
    L = A(L)
    assert L.constant_coefficient() == 0 and L.degree() <= 1
    a = ZZ(L.monomial_coefficient(k1)); b = ZZ(L.monomial_coefficient(k2s))
    return y**a * x**b
def cosh_of(L):
    return (expo(L) + expo(-L)) / 2
def sinh_of(L):
    return (expo(L) - expo(-L)) / 2

# 第 3 行の略記に def_indexed_hyperbolic_abbreviations の値を代入したもの（第 4 行）
subs4 = {c1: cosh_of(2*k1), s1: sinh_of(2*k1), c2s: cosh_of(2*k2s), s2s: sinh_of(2*k2s)}
V3 = F(L3(c1=subs4[c1], s1=subs4[s1], c2s=subs4[c2s], s2s=subs4[s2s], co0=1))
V4 = cosh_of(2*k1)*cosh_of(2*k2s) - sinh_of(2*k1)*sinh_of(2*k2s)
rep.check(V3 == V4,"第 3 行 = 第 4 行（def_indexed_hyperbolic_abbreviations の c_1 = cosh 2K_1 などの代入）")
arg5 = 2*k1 - 2*k2s
V5 = cosh_of(arg5)
rep.check(V4 == V5, "第 4 行 = 第 5 行（cosh_addition_formula の複号 -、x = 2K_1, y = 2K_2^*。QQ(y, x) の等式）")
# 対照: 複号 + を当てると一致しない
rep.check(V4 != cosh_of(2*k1 + 2*k2s), "対照: cosh 2K_1 cosh 2K_2^* - sinh 2K_1 sinh 2K_2^* ≠ cosh(2K_1 + 2K_2^*)")
arg6 = -(arg5)
V6 = cosh_of(arg6)
rep.check(V5 == V6 and expo(arg6) == 1 / expo(arg5), "第 5 行 = 第 6 行（cosh_is_even。exp(-L) = 1/exp(L) で値が一致）")
arg7 = 2*k2s - 2*k1
rep.check(arg6 == arg7 and cosh_of(arg7) == V6, "第 6 行 = 第 7 行（-(a - b) = b - a。QQ[k1, k2s] の一次式として一致）")
arg8 = 2*(k2s - k1)
rep.check(arg7 == arg8 and cosh_of(arg8) == cosh_of(arg7), "第 7 行 = 第 8 行（分配律。一次式として一致）")
e0 = 2*(k2s - k1)                                          # def_zero_mode_energy の e(0) := 2(K_2^* - K_1)
rep.check(arg8 == e0 and cosh_of(e0) == cosh_of(arg8), "第 8 行 = 第 9 行（def_zero_mode_energy）")
rep.check(F(L1(c1=subs4[c1], s1=subs4[s1], c2s=subs4[c2s], s2s=subs4[s2s], co0=1)) == cosh_of(e0),
          "鎖の両端: γ_1(0) = cosh e(0)（cos 0 = 1 として QQ(y, x) で）")
# cosh t = cosh e(0)（e(0) < 0 の場合の 2 行）: t = |e(0)| = -e(0)
rep.check(cosh_of(-e0) == cosh_of(e0), "e(0) < 0 の鎖: cosh(-e(0)) = cosh e(0)（cosh_is_even (x → e(0))）")
# arccosh の当てはめの中身: g := cosh e(0) = (r + 1/r)/2（r = exp e(0)）について g^2 - 1 = ((r - 1/r)/2)^2 なので
# √(g^2 - 1) = |r - 1/r|/2 で、w = g + √(g^2 - 1) = max(r, 1/r) = exp|e(0)|
R = FractionField(PolynomialRing(QQ, 'r'))
r = R.gen()
g = (r + 1/r) / 2
rep.check(g**2 - 1 == ((r - 1/r) / 2)**2, "g = (r + 1/r)/2 なら g^2 - 1 = ((r - 1/r)/2)^2（QQ(r)）")
rep.check(g + (r - 1/r)/2 == r and g - (r - 1/r)/2 == 1/r, "g ± (r - 1/r)/2 = r, 1/r（√ の符号で r と 1/r の大きい方が w になる）")
rep.finish()

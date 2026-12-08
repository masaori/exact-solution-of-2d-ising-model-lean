# 対象ラベル: relation_of_gamma_2_general_theta
# 証明の鎖を、一般の点（不定元）で一行ずつ確かめる。各行は本文に書かれた式からそれぞれ別に作り、
# 隣り合う行が「その行の根拠が与える関係だけ」を法として一致することを見る。浮動小数点なし。
# 本文の鎖は (+) の側の relation_of_gamma_2_theta_tilde の準備・(1)・(2) の鎖と同じ式なので、
# 一般の点での行の式は sagemath/check/relation_of_gamma_2_theta_tilde/ のものと同じ形で書き直した。
# θ を θ~_μ に限らないことは、この検算では cos θ・sin θ・exp(±iθ) を不定元に置くことに当たる。
load("_prelude.sage")

rep = Report("relation_of_gamma_2_general_theta: 一般の点での鎖")
# ---- 準備の第一: exp(iθ) を cos θ・sin θ で書く鎖 ----
K0.<I0> = QuadraticField(-1)
Rt.<t, Ep, Em> = PolynomialRing(K0)
Ft = Rt.fraction_field()

# i(-θ) = -iθ・-i(-θ) = iθ・cos(-θ)・sin(-θ) の鎖は主張 i_times_negated_real_is_negation_of_i_times・
# negation_of_i_times_negated_real_is_i_times・cos_of_negated_real・sin_of_negated_real へ移した（検算はそれぞれのラベルのディレクトリ）。
cos_theta = (Ft(Ep) + Ft(Em)) / 2                    # euler_formula_cos_sin
sin_theta = (Ft(Ep) - Ft(Em)) / (2 * I0)

T2 = Ft(2)
T2i = T2^-1                                          # multiplicative_group_of_cc の 2_C の逆元
T2Ii = (T2 * I0)^-1                                  # 2_C i の逆元
euler_chain = [
    (Ft(Ep) + Ft(Em)) / 2 + I0 * ((Ft(Ep) - Ft(Em)) / (2 * I0)),               # euler_formula_cos_sin
    (Ft(Ep) + Ft(Em)) * T2i + I0 * ((Ft(Ep) - Ft(Em)) * T2Ii),                 # def_complex_quotient を 2 箇所へ
    (Ft(Ep) + Ft(Em)) * T2i + (I0 * (Ft(Ep) - Ft(Em))) * T2Ii,                 # 積の結合律（右辺から左辺へ）
    (Ft(Ep) + Ft(Em)) * T2i + ((Ft(Ep) - Ft(Em)) * I0) * T2Ii,                 # 積の可換律
    (Ft(Ep) + Ft(Em)) * T2i + (Ft(Ep) - Ft(Em)) * (I0 * T2Ii),                 # 積の結合律
    (Ft(Ep) + Ft(Em)) * T2i + (Ft(Ep) - Ft(Em)) * T2i,                         # i_times_inverse_of_two_i_is_inverse_of_two_in_cc
    ((Ft(Ep) + Ft(Em)) + (Ft(Ep) - Ft(Em))) * T2i,                             # 右からの分配律（右辺から左辺へ）
    ((Ft(Ep) + Ft(Em)) + (Ft(Ep) + (-Ft(Em)))) * T2i,                          # def_complex_difference
    (Ft(Ep) + (Ft(Em) + (Ft(Ep) + (-Ft(Em))))) * T2i,                          # 和の結合律
    (Ft(Ep) + ((Ft(Em) + Ft(Ep)) + (-Ft(Em)))) * T2i,                          # 和の結合律（右辺から左辺へ）
    (Ft(Ep) + ((Ft(Ep) + Ft(Em)) + (-Ft(Em)))) * T2i,                          # 和の可換律
    (Ft(Ep) + (Ft(Ep) + (Ft(Em) + (-Ft(Em))))) * T2i,                          # 和の結合律
    (Ft(Ep) + (Ft(Ep) + 0)) * T2i,                                             # 加法逆元
    (Ft(Ep) + Ft(Ep)) * T2i,                                                   # 零元
    (1 * Ft(Ep) + 1 * Ft(Ep)) * T2i,                                           # 積の単位元を 2 箇所へ（右辺から左辺へ）
    ((1 + 1) * Ft(Ep)) * T2i,                                                  # 右からの分配律（右辺から左辺へ）
    ((QQ(1) + QQ(1)) * Ft(Ep)) * T2i,                                          # real_inclusion_preserves_sum
    (T2 * Ft(Ep)) * T2i,                                                       # def_real_two を右辺から左辺へ（2_C は (2)_C の略記）
    (Ft(Ep) * T2) * T2i,                                                       # 積の可換律
    Ft(Ep) * (T2 * T2i),                                                       # 積の結合律
    Ft(Ep) * 1,                                                                # multiplicative_group_of_cc の逆元 2_C
    Ft(Ep),                                                                    # 積の単位元
]
rep.check(I0 * T2Ii == T2i and T2Ii != T2i * I0, "cos θ + i sin θ の鎖 否定の対照: i(2_C i)^{-1} = 2_C^{-1} だが (2_C i)^{-1} は 2_C^{-1} i ではない（逆元の取り違えを見分ける）")
rep.check((Ft(Ep) - Ft(Em)) / 2 != (Ft(Ep) - Ft(Em)) / (2 * I0), "cos θ + i sin θ の鎖 否定の対照: 分母の i だけを落とすと（分子に i が残ると）等号が崩れる")
for k in range(len(euler_chain) - 1):
    rep.check(euler_chain[k] == euler_chain[k + 1], f"cos θ + i sin θ の鎖 第 {k+1} 行 = 第 {k+2} 行")
rep.check(cos_theta + I0 * sin_theta == euler_chain[0], "cos θ + i sin θ の鎖 第 1 行は euler_formula_cos_sin の代入")

# ---- 準備の第二: ī = -i（実数の対で） ----
i_pair = (QQ(0), QQ(1))                                            # def_imaginary_unit: i := (0,1)
bar_i_chain = [
    cc_conj(i_pair),                                               # 第 1 行 ī（i は i_pair を通す。ログの「第 k 行」は式を数える）
    cc_conj((QQ(0), QQ(1))),                                       # def_imaginary_unit: \overline{(0,1)}（対を直に書く）
    (QQ(0), QQ(-1)),                                               # def_complex_conjugate
    (QQ(0), QQ(-1) * QQ(1)),                                       # 1 は ℝ の乗法の単位元（右辺から左辺へ）
    (QQ(0), QQ(-1) * QQ(1) + QQ(0)),                               # 0 は ℝ の加法の単位元（右辺から左辺へ）
    (QQ(0) - QQ(0), QQ(-1) * QQ(1) + QQ(0)),                       # real_minus_zero_is_self（a → 0）右辺から左辺へ
    (QQ(-1) * QQ(0) - QQ(0), QQ(-1) * QQ(1) + QQ(0) * QQ(0)),      # real_times_zero_is_zero を 2 箇所へ（x → -1, 0）
    (QQ(-1) * QQ(0) - QQ(0) * QQ(1), QQ(-1) * QQ(1) + QQ(0) * QQ(0)),  # real_zero_times_is_zero（x → 1）
    cc_mul((QQ(-1), QQ(0)), (QQ(0), QQ(1))),                       # definition_of_cc の積
    cc_mul(iota(-1, QQ), (QQ(0), QQ(1))),                          # inclusion_rr_to_cc の (-1)_C = (-1,0)
    cc_mul(iota(-1, QQ), i_pair),                                  # def_imaginary_unit
    cc_neg(i_pair, QQ),                                            # multiply_by_minus_one
]
for k in range(len(bar_i_chain) - 1):
    rep.check(bar_i_chain[k] == bar_i_chain[k + 1], f"ī の鎖 第 {k+1} 行 = 第 {k+2} 行")

# ---- 準備の第二: conj(exp(iθ)) = exp(-iθ)（実数の対、cos θ = c, sin θ = s を QQ 上の不定元に） ----
Rcs.<c, s> = PolynomialRing(QQ)
ic = lambda u: iota(u, Rcs)
I_p = (Rcs(0), Rcs(1))
conj_exp_chain = [
    cc_conj(cc_add(ic(c), cc_mul(I_p, ic(s)))),
    cc_add(cc_conj(ic(c)), cc_conj(cc_mul(I_p, ic(s)))),
    cc_add(cc_conj(ic(c)), cc_mul(cc_conj(I_p), cc_conj(ic(s)))),
    cc_add(ic(c), cc_mul(cc_conj(I_p), ic(s))),
    cc_add(ic(c), cc_mul(cc_neg(I_p, Rcs), ic(s))),
    cc_add(ic(c), cc_neg(cc_mul(I_p, ic(s)), Rcs)),          # (-x)y = -(xy)
    cc_sub(ic(c), cc_mul(I_p, ic(s)), Rcs),                   # def_complex_difference
]
for k in range(len(conj_exp_chain) - 1):
    rep.check(conj_exp_chain[k] == conj_exp_chain[k + 1], f"conj(exp(iθ)) の鎖 第 {k+1} 行 = 第 {k+2} 行")
rep.check(conj_exp_chain[-1] == (c, -s), "conj(exp(iθ)) の鎖 最終行 cos θ - i sin θ = (c, -s)（exp_of_negative_i_real_as_cos_minus_i_sin の右辺）")

# ---- 準備の第三・第四: γ_2(-θ) の表示と conj(γ_2(θ)) の鎖（実数の対） ----
# 実数: c1, s1, c2, s2s, c = cos θ, s = sin θ, cm = cos(-θ), sm = sin(-θ)。exp(iθ) = (p, q)、exp(-iθ) = (u, v) は不透明な対。
Rg.<c1, s1, c2, s2s, cc, ss, cm, sm, p, q, u, v> = PolynomialRing(QQ)
ig = lambda a: iota(a, Rg)
Ig = (Rg(0), Rg(1))
eP, eM = (p, q), (u, v)
mul = cc_mul
def sub(a, b): return cc_sub(a, b, Rg)
def neg(a): return cc_neg(a, Rg)
conj = cc_conj

def w_minus(co_, si_):   # c_1 cos - i sin - s_1 c_2
    return sub(sub(mul(ig(c1), ig(co_)), mul(Ig, ig(si_))), mul(ig(s1), ig(c2)))
def gamma_form(e, inner):  # i·e·s_2^*·(inner)、積は ((i e) s) inner
    return mul(mul(mul(Ig, e), ig(s2s)), inner)

def in_ideal(a, b, gens):
    J = Rg.ideal(gens) if gens else Rg.ideal(0)
    return all((a[k] - b[k]) in J for k in range(2))

gm_chain = [
    gamma_form(eM, w_minus(cm, sm)),                                                   # 第 1・2 行（exp(i(-θ)) = exp(-iθ) は引数の等号）
    gamma_form(eM, w_minus(cc, sm)),                                                   # cos(-θ) = cos θ
    gamma_form(eM, sub(sub(mul(ig(c1), ig(cc)), mul(Ig, neg(ig(ss)))), mul(ig(s1), ig(c2)))),  # sin(-θ) = -sin θ
    gamma_form(eM, sub(sub(mul(ig(c1), ig(cc)), neg(mul(Ig, ig(ss)))), mul(ig(s1), ig(c2)))),  # x(-y) = -(xy)
    gamma_form(eM, sub(cc_add(mul(ig(c1), ig(cc)), mul(Ig, ig(ss))), mul(ig(s1), ig(c2)))),    # a - (-b) = a + b
]
rels = [[cm - cc], [sm + ss], [], []]
for k in range(len(gm_chain) - 1):
    rep.check(in_ideal(gm_chain[k], gm_chain[k + 1], rels[k]), f"γ_2(-θ) の鎖 第 {k+2} 行 = 第 {k+3} 行（法: {rels[k]}）")
    if rels[k]:
        rep.check(not in_ideal(gm_chain[k], gm_chain[k + 1], []), f"  対照: 同じ行は関係 {rels[k]} なしでは一致しない")
gamma_minus = gm_chain[-1]

w_plus = w_minus(cc, ss)
w_plus_pos = sub(cc_add(mul(ig(c1), ig(cc)), mul(Ig, ig(ss))), mul(ig(s1), ig(c2)))
bar_i = conj(Ig)
cg_chain = [
    conj(gamma_form(eP, w_plus)),                                                      # 第 1 行
    mul(conj(mul(mul(Ig, eP), ig(s2s))), conj(w_plus)),                                # 積の共役
    mul(mul(conj(mul(Ig, eP)), conj(ig(s2s))), conj(w_plus)),                          # 積の共役
    mul(mul(mul(bar_i, conj(eP)), conj(ig(s2s))), conj(w_plus)),                       # 積の共役
    mul(mul(mul(neg(Ig), conj(eP)), conj(ig(s2s))), conj(w_plus)),                     # ī = -i
    mul(mul(mul(neg(Ig), eM), conj(ig(s2s))), conj(w_plus)),                           # conj(exp(iθ)) = exp(-iθ)
    mul(mul(mul(neg(Ig), eM), ig(s2s)), conj(w_plus)),                                 # 実数の共役
    mul(mul(mul(neg(Ig), eM), ig(s2s)), sub(conj(sub(mul(ig(c1), ig(cc)), mul(Ig, ig(ss)))), conj(mul(ig(s1), ig(c2))))),   # 差の共役
    mul(mul(mul(neg(Ig), eM), ig(s2s)), sub(sub(conj(mul(ig(c1), ig(cc))), conj(mul(Ig, ig(ss)))), conj(mul(ig(s1), ig(c2))))),  # 差の共役
    mul(mul(mul(neg(Ig), eM), ig(s2s)), sub(sub(conj(mul(ig(c1), ig(cc))), mul(bar_i, conj(ig(ss)))), conj(mul(ig(s1), ig(c2))))),  # 積の共役
    mul(mul(mul(neg(Ig), eM), ig(s2s)), sub(sub(ig(c1 * cc), mul(bar_i, ig(ss))), ig(s1 * c2))),    # 実数の共役を 3 箇所（積は実数の像）
    mul(mul(mul(neg(Ig), eM), ig(s2s)), sub(sub(ig(c1 * cc), mul(neg(Ig), ig(ss))), ig(s1 * c2))),  # ī = -i
    mul(mul(mul(neg(Ig), eM), ig(s2s)), sub(sub(ig(c1 * cc), neg(mul(Ig, ig(ss)))), ig(s1 * c2))),  # (-x)y = -(xy)
    mul(mul(mul(neg(Ig), eM), ig(s2s)), w_plus_pos),                                   # a - (-b) = a + b
    mul(mul(neg(mul(Ig, eM)), ig(s2s)), w_plus_pos),                                   # (-x)y = -(xy)（x → i）
    mul(neg(mul(mul(Ig, eM), ig(s2s))), w_plus_pos),                                   # (-x)y = -(xy)（x → i exp(-iθ)）
    neg(gamma_form(eM, w_plus_pos)),                                                   # (-x)y = -(xy)（x → i exp(-iθ) s_2^*）
    neg(gamma_minus),                                                                  # γ_2(-θ) の表示
]
cg_rels = {5: [u - p, v + q]}
for k in range(len(cg_chain) - 1):
    g = cg_rels.get(k + 1, [])
    rep.check(in_ideal(cg_chain[k], cg_chain[k + 1], g), f"conj(γ_2(θ)) の鎖 第 {k+1} 行 = 第 {k+2} 行（法: {g}）")
    if g:
        rep.check(not in_ideal(cg_chain[k], cg_chain[k + 1], []), "  対照: 同じ行は関係なしでは一致しない")
rep.check(mul(ig(c1), ig(cc)) == ig(c1 * cc) and mul(ig(s1), ig(c2)) == ig(s1 * c2), "real_inclusion_preserves_product: c_1 cos θ・s_1 c_2 は実数の像")

# ---- (1)(2) の鎖（一般の点） ----
Rz.<x, y, g0, r0> = PolynomialRing(QQ)
iz = lambda a: iota(a, Rz)
Z_ = (x, y)
rep.check(cc_neg(cc_neg(Z_, Rz), Rz) == Z_, "(1) 第 1 行: -(-z) = z（ℂ で -(-z) = z を右辺から左辺へ）")
abs2 = x**2 + y**2                       # abs_basic_properties (2)
m1 = iz(-1)
two_chain = [
    cc_mul(Z_, cc_neg(cc_conj(Z_), Rz)),
    cc_mul(Z_, cc_mul(m1, cc_conj(Z_))),
    cc_mul(cc_mul(Z_, m1), cc_conj(Z_)),
    cc_mul(cc_mul(m1, Z_), cc_conj(Z_)),
    cc_mul(m1, cc_mul(Z_, cc_conj(Z_))),
    cc_mul(m1, cc_mul(cc_conj(Z_), Z_)),
    cc_mul(m1, iz(abs2)),
    iz((-1) * abs2),
    iz(-abs2),
]
for k in range(len(two_chain) - 1):
    rep.check(two_chain[k] == two_chain[k + 1], f"(2) の鎖 第 {k+1} 行 = 第 {k+2} 行")
rep.check(cc_mul(cc_conj(Z_), Z_) == iz(abs2), "complex_conjugate_times_self: conj(z) z = (|z|^2)_C")

# ---- 主張 (1)(2) を一般の点で: cos θ = c、sin θ = s を不定元に置き、c^2 + s^2 = 1 を法として ----
# exp(iθ) = (c, s)、exp(-iθ) = (c, -s)（euler の式と exp_of_negative_i_real_as_cos_minus_i_sin の値）。
# 結合定数も不定元 c1, s1, c2, s2s のまま（γ_2(θ) = 0_C となる点も含む一般の点）。
Rs.<C1, S1, C2, S2S, cs, sn> = PolynomialRing(QQ)
Js = Rs.ideal([cs**2 + sn**2 - 1])
is_ = lambda a: iota(a, Rs)
Is = (Rs(0), Rs(1))
def g2_sym(co_, si_, e):
    inner = cc_sub(cc_sub(cc_mul(is_(C1), is_(co_)), cc_mul(Is, is_(si_)), Rs), cc_mul(is_(S1), is_(C2)), Rs)
    return cc_mul(cc_mul(cc_mul(Is, e), is_(S2S)), inner)
g_p = g2_sym(cs, sn, (cs, sn))          # γ_2(θ)
g_m = g2_sym(cs, -sn, (cs, -sn))        # γ_2(-θ)：定義を -θ で（cos(-θ) = c、sin(-θ) = -s、exp(i(-θ)) = (c, -s)）
eq_mod = lambda a, b: all((a[j] - b[j]) in Js for j in range(2))
rep.check(eq_mod(g_m, cc_neg(cc_conj(g_p), Rs)), "主張 (1) 一般の点: γ_2(-θ) = -conj(γ_2(θ))（c^2 + s^2 = 1 を法として）")
rep.check(g_m == cc_neg(cc_conj(g_p), Rs), "主張 (1) 一般の点: 関係 c^2 + s^2 = 1 を使わずに多項式として一致")
absq = g_p[0]**2 + g_p[1]**2
rep.check(eq_mod(cc_mul(g_p, g_m), iota(-absq, Rs)), "主張 (2) 一般の点: γ_2(θ)γ_2(-θ) = (-|γ_2(θ)|^2)_C")
rep.check(not eq_mod(g_m, cc_conj(g_p)), "主張 (1) 対照: γ_2(-θ) = +conj(γ_2(θ)) は一般の点で成り立たない")
rep.check(not eq_mod(cc_mul(g_p, g_m), iota(absq, Rs)), "主張 (2) 対照: 右辺の符号を + にすると成り立たない")

rep.finish()

# 対象ラベル: eigenvector_of_A_general_theta
# 証明の鎖を一般の点（不定元）で一行ずつ確かめる。ℂ は実数の対（_shared/complex_as_real_pairs.sage）で持ち、
# a = γ_2(θ) = (x, y)、b = γ_2(-θ) = (u, w)、g_1 = γ_1(θ)、r = |a| を QQ 上の不定元に置く。
# 引く関係は多項式 = 0 の形で持つ: b = -conj(a)（relation_of_gamma_2_general_theta (1)）、r^2 = x^2 + y^2
# （abs_basic_properties の a conj(a) = |a|^2）。隣り合う行の差の各成分が、その行の (∵) が引く関係だけで
# 生成したイデアルに入ることを見る。関係を引く行では、関係なしでは一致しないこと（対照）も見る。浮動小数点なし。
load("_prelude.sage")

rep = Report("eigenvector_of_A_general_theta: 一般の点での鎖")

R.<x, y, u, w, g1, r> = PolynomialRing(QQ)
ic = lambda t: iota(t, R)
a = (x, y); b = (u, w)
REL = {
    'b': [u - (-x), w - y],              # b = -conj(a) = (-x, y)
    'abs': [r**2 - (x**2 + y**2)],       # a conj(a) = |a|^2 = r^2
}
def eqmod(P, Qp, rels):
    J = R.ideal(sum((REL[k] for k in rels), [])) if rels else R.ideal(0)
    return all((P[j] - Qp[j]) in J for j in range(2))
def chain(name, rows):
    for k in range(1, len(rows)):
        (P, _), (Qp, rels) = rows[k - 1], rows[k]
        rep.check(eqmod(P, Qp, rels), f"{name} 第 {k} 行 = 第 {k+1} 行（関係: {', '.join(rels) or 'なし'}）")
        if rels:
            rep.check(not eqmod(P, Qp, []), f"  対照: {name} 第 {k+1} 行は関係 {', '.join(rels)} なしでは前の行に一致しない")

def matvec(Am, v):
    """def_gamma1_gamma2_of_theta の A(θ) と列ベクトルの積を成分ごとに（行列とベクトルの積の定義）。"""
    return (cc_add(cc_mul(Am[0][0], v[0]), cc_mul(Am[0][1], v[1])),
            cc_add(cc_mul(Am[1][0], v[0]), cc_mul(Am[1][1], v[1])))

Amat = [[ic(g1), a], [cc_neg(b, R), ic(g1)]]        # A(θ) = [[γ_1, γ_2(θ)], [-γ_2(-θ), γ_1]]
for sgn, tag in [(1, "+"), (-1, "-")]:
    lam = ic(g1 + sgn * r)                           # λ_± = g_1 ± r
    v = (ic(-sgn * r), b)                            # v_± = (∓r, b)
    Av = matvec(Amat, v)
    if sgn == 1:
        first_product = [
            (cc_mul(ic(g1 + r), ic(-r)), []),
            (cc_add(cc_mul(ic(g1), ic(-r)), cc_mul(ic(r), ic(-r))), []),
            (cc_add(cc_neg(cc_mul(ic(g1), ic(r)), R), cc_mul(ic(r), ic(-r))), []),
            (cc_add(cc_neg(cc_mul(ic(g1), ic(r)), R), cc_neg(cc_mul(ic(r), ic(r)), R)), []),
            (ic(-g1 * r - r * r), []),
        ]
    else:
        first_product = [
            (cc_mul(ic(g1 - r), ic(r)), []),
            (cc_mul(cc_add(ic(g1), ic(-r)), ic(r)), []),
            (cc_add(cc_mul(ic(g1), ic(r)), cc_mul(ic(-r), ic(r))), []),
            (cc_add(cc_mul(ic(g1), ic(r)), cc_neg(cc_mul(ic(r), ic(r)), R)), []),
            (ic(g1 * r - r * r), []),
        ]
    chain(f"[{tag}] 第 1 成分の符号の積", first_product)
    first = [
        (cc_add(cc_mul(ic(g1), ic(-sgn * r)), cc_mul(a, b)), []),
        (cc_add(ic(-sgn * g1 * r), cc_mul(a, cc_neg(cc_conj(a), R))), ['b']),
        (ic(-sgn * g1 * r - r**2), ['abs']),
        (cc_mul(ic(g1 + sgn * r), ic(-sgn * r)), []),
        (cc_mul(lam, v[0]), []),
    ]
    rep.check(first[0][0] == Av[0], f"[{tag}] 第 1 成分の鎖 第 1 行は (A(θ)v_{tag})_1 を行列とベクトルの積の定義で計算したもの")
    chain(f"[{tag}] 第 1 成分の鎖", first)
    if sgn == 1:
        sign_product = [
            (cc_mul(cc_neg(b, R), ic(-r)), []),
            (cc_neg(cc_mul(b, ic(-r)), R), []),
            (cc_neg(cc_neg(cc_mul(b, ic(r)), R), R), []),
            (cc_mul(b, ic(r)), []),
        ]
    else:
        sign_product = [
            (cc_mul(cc_neg(b, R), ic(r)), []),
            (cc_neg(cc_mul(b, ic(r)), R), []),
            (cc_mul(b, ic(-r)), []),
        ]
    chain(f"[{tag}] 第 2 成分の符号の積", sign_product)
    second = [
        (cc_add(cc_mul(cc_neg(b, R), ic(-sgn * r)), cc_mul(ic(g1), b)), []),
        (cc_add(cc_mul(b, ic(sgn * r)), cc_mul(ic(g1), b)), []),
        (cc_add(cc_mul(ic(sgn * r), b), cc_mul(ic(g1), b)), []),
        (cc_mul(ic(sgn * r + g1), b), []),
        (cc_mul(ic(g1 + sgn * r), b), []),
        (cc_mul(lam, v[1]), []),
    ]
    rep.check(second[0][0] == Av[1], f"[{tag}] 第 2 成分の鎖 第 1 行は (A(θ)v_{tag})_2 を行列とベクトルの積の定義で計算したもの")
    chain(f"[{tag}] 第 2 成分の鎖", second)
    # 二つの表示の一致: ±i√(ab) = ±i(ir) = ∓r（relation_of_gamma_2_nonzero_general_theta (5) の √(ab) = ir）
    I_p = (R(0), R(1))
    rep.check(cc_mul(ic(sgn), cc_mul(I_p, cc_mul(I_p, ic(r)))) == ic(-sgn * r), f"[{tag}] 二つの表示の一致: ±i·(ir) = ∓r")
    # 対照: 符号を取り違えた (±r, b) は λ_± の固有ベクトルにならない
    vw = (ic(sgn * r), b)
    Avw = matvec(Amat, vw)
    J = R.ideal(REL['b'] + REL['abs'])
    rep.check(not all((Avw[0][j] - cc_mul(lam, vw[0])[j]) in J for j in range(2)), f"[{tag}] 対照: 第 1 成分の符号を取り違えた (±r, b) は A v = λ_± v を満たさない")
    # 結論: A v_± = λ_± v_± は二つの関係から従う
    rep.check(all((Av[i][j] - cc_mul(lam, v[i])[j]) in J for i in range(2) for j in range(2)), f"[{tag}] 結論: A(θ)v_{tag} = λ_{tag} v_{tag} は b = -conj(a) と a conj(a) = r^2 から従う")

# ---- c ∈ ℂ^× 倍: A(cv) = c(Av) = c(λv) = λ(cv) を、A の成分・v・λ・c を不定元にした ℂ の対で ----
S.<a11r, a11i, a12r, a12i, a21r, a21i, a22r, a22i, v1r, v1i, v2r, v2i, lr, li, cr, ci> = PolynomialRing(QQ)
Am = [[(a11r, a11i), (a12r, a12i)], [(a21r, a21i), (a22r, a22i)]]
vv = ((v1r, v1i), (v2r, v2i)); lm = (lr, li); cc0 = (cr, ci)
def mv(Am, v):
    return (cc_add(cc_mul(Am[0][0], v[0]), cc_mul(Am[0][1], v[1])), cc_add(cc_mul(Am[1][0], v[0]), cc_mul(Am[1][1], v[1])))
scal = lambda c, v: (cc_mul(c, v[0]), cc_mul(c, v[1]))
Av_ = mv(Am, vv)
Jev = S.ideal([Av_[i][j] - cc_mul(lm, vv[i])[j] for i in range(2) for j in range(2)])
r1, r2, r3 = mv(Am, scal(cc0, vv)), scal(cc0, Av_), scal(cc0, scal(lm, vv))
r4 = scal(cc_mul(cc0, lm), vv)
r5 = scal(cc_mul(lm, cc0), vv)
r6 = scal(lm, scal(cc0, vv))
rep.check(r1 == r2, "c 倍の鎖 第 1 行 = 第 2 行: A(cv) = c(Av)（スカラー倍は積の外へ出る）")
rep.check(all((r2[i][j] - r3[i][j]) in Jev for i in range(2) for j in range(2)), "c 倍の鎖 第 2 行 = 第 3 行（法: Av = λv）")
rep.check(not all((r2[i][j] - r3[i][j]) in S.ideal(0) for i in range(2) for j in range(2)), "  対照: 同じ行は Av = λv なしでは一致しない")
rep.check(r3 == r4, "c 倍の鎖 第 3 行 = 第 4 行: c(λv) = (cλ)v（スカラー倍の結合）")
rep.check(r4 == r5, "c 倍の鎖 第 4 行 = 第 5 行: (cλ)v = (λc)v（複素数の積の可換律）")
rep.check(r5 == r6, "c 倍の鎖 第 5 行 = 第 6 行: (λc)v = λ(cv)（スカラー倍の結合）")
rep.finish()

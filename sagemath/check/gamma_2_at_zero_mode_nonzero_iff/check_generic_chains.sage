# 対象ラベル: gamma_2_at_zero_mode_nonzero_iff
# (⇐) の鎖と含意の鎖、(⇒) の含意の鎖と e(0) の場合分けの鎖を、値を不定元に置いた多項式で写し、各行の根拠の関係だけが生成するイデアルを法として
# 隣の行と一致し、関係なしでは異なること（対照）を確かめる。浮動小数点なし。
#   不定元: g = γ_1(θ_M)、rr = r = |γ_2(θ_M)|、ce = cosh e(0)、c0 = cosh 0、s0 = sinh 0。
# 関係の中身（cosh 0 = 1、sinh 0 = 0、cosh^2 - sinh^2 = 1）は、def_cosh_sinh の式で exp を不定元 E に置いた QQ(E) で別に確かめる。
# あわせて、零モードの γ_2(θ_M) = i s_2^*(c_1 - s_1c_2) を結合定数 Y = exp(2K_1)、Z = exp(2K_2) の有理関数として因数分解し、
# 零点が Y = X（X = exp(2K_2^*) = (Z+1)/(Z-1)、すなわち e(0) = 0）だけであることを確かめる（主張の一般の点での裏取り）。
load("_prelude.sage")
rep = Report("gamma_2_at_zero_mode_nonzero_iff: 一般の点の鎖")

P = PolynomialRing(QQ, 'g,rr,ce,c0,s0')
g, rr, ce, c0, s0 = P.gens()
# (⇐) の鎖。関係が None の行は環の恒等式で、多項式として等しいことを確かめる。
rows = [
    (1 + rr**2, None),
    (g**2, g**2 - (1 + rr**2)),        # det_A_general_theta を右辺から左辺へ（g^2 = 1 + r^2）
    (ce**2, g - ce),                    # gamma_at_zero_mode（g = cosh e(0)）
    (c0**2, ce - c0),                   # 仮定 e(0) = 0
    (c0**2 - 0, None),                  # ℝ で a - 0 = a を右辺から左辺へ
    (c0**2 - P(0)*P(0), None),          # real_zero_times_is_zero（0·0 = 0）を右辺から左辺へ
    (c0**2 - P(0)**2, None),            # square_of_real_number_is_product（0^2 = 0·0）を右辺から左辺へ
    (c0**2 - s0**2, s0),                # sinh_zero を右辺から左辺へ
    (P(1), c0**2 - s0**2 - 1),          # cosh_sinh_basic_properties (2)（x → 0）
]
names = ["det_A_general_theta を右辺から左辺へ", "gamma_at_zero_mode", "仮定 e(0) = 0", "a - 0 = a を右辺から左辺へ",
         "real_zero_times_is_zero を右辺から左辺へ", "square_of_real_number_is_product を右辺から左辺へ",
         "sinh_zero を右辺から左辺へ", "cosh_sinh_basic_properties (2)（x → 0）"]
for j in range(1, len(rows)):
    prev, cur = rows[j-1][0], rows[j][0]
    rel = rows[j][1]
    if rel is None:
        rep.check(prev == cur, f"(⇐) 第 {j} 行 = 第 {j+1} 行（{names[j-1]}。多項式として等しい）")
    else:
        rep.check((prev - cur) in P.ideal([rel]) and prev != cur,
                  f"(⇐) 第 {j} 行 = 第 {j+1} 行（{names[j-1]} の関係のイデアルで一致し、関係なしでは異なる）")
# 関係の中身
E = FractionField(PolynomialRing(QQ, 'E')).gen()
coshE = (E + 1/E) / 2; sinhE = (E - 1/E) / 2
rep.check(coshE**2 - sinhE**2 == 1, "cosh^2 u - sinh^2 u = 1（exp u = E の QQ(E)。cosh_sinh_basic_properties (2) の中身）")
rep.check(coshE.subs(E=1) == 1 and sinhE.subs(E=1) == 0, "cosh 0 = 1、sinh 0 = 0（exp 0 = 1。sinh_zero）")
# (⇐) の含意の鎖: 1 + r^2 = 1 ⇒ r^2 = 0（両辺から 1 を引く）⇒ r = 0（零因子が無い）⇒ γ_2(θ_M) = 0（abs_basic_properties (3)）
Q = PolynomialRing(QQ, 'rr'); rq = Q.gen()
rep.check((1 + rq**2) - 1 == rq**2, "(⇐) 含意 第 2 行: 1 + r^2 = 1 の両辺から 1 を引くと r^2 = 0")
rep.check(Q.ideal([rq**2]).radical() == Q.ideal([rq]), "(⇐) 含意 第 3 行: r·r = 0 の解は r = 0 だけ（根基 (r)。零因子が無い）")
# (⇒) の含意の鎖: r = 0 ⇒ g^2 = 1 + 0^2 ⇒ g^2 = 1 + 0 ⇒ g^2 = 1 ⇒ g^2 = 1^2 ⇒ g = 1
G = PolynomialRing(QQ, 'gg'); gg = G.gen()
rep.check(QQ(0)**2 == QQ(0)*QQ(0), "(⇒) 含意: 0^2 = 0·0（square_of_real_number_is_product）")
rep.check(QQ(0)*QQ(0) == 0, "(⇒) 含意: 0·0 = 0（real_zero_times_is_zero）")
rep.check(1 + QQ(0) == 1 and QQ(1)**2 == 1, "(⇒) 含意 第 5・6 行: 1 + 0 = 1（加法の単位元）、1 = 1·1 = 1^2（乗法の単位元）")
rep.check(gg**2 - 1 == (gg - 1)*(gg + 1), "(⇒) 含意 第 7 行: g^2 - 1^2 = (g - 1)(g + 1)（cosh_sinh_basic_properties (4) の中身）")
rep.check([rt for rt, _ in (gg**2 - 1).roots(QQ) if rt > 0] == [1], "(⇒) 含意 第 7 行: g^2 = 1^2 の正の根は g = 1 だけ")
rep.check(arccosh_w(1) == 1, "(⇒) |e(0)| の鎖の第 4 行: arccosh(1) = log(1 + √(1 - 1)) = log 1（def_arccosh の w = 1。arccosh_properties (4)）")
# e(0) の符号の場合分けの鎖（|e(0)| = 0 のとき）。def_real_absolute_value を QQ の標本で書き下して確かめる。
def real_abs(q):
    return q if q >= 0 else -q
ok_case = True
for e0 in [QQ(0), QQ(3)/7, QQ(-2)/5, QQ(5), QQ(-11)]:
    if e0 >= 0:
        ok_case = ok_case and e0 == real_abs(e0)
    else:
        ok_case = ok_case and e0 == -(-e0) and -(-e0) == -real_abs(e0)
    ok_case = ok_case and ((real_abs(e0) == 0) == (e0 == 0))
rep.check(ok_case, "場合分けの鎖: e(0) ≥ 0 で e(0) = |e(0)|、e(0) < 0 で e(0) = -(-e(0)) = -|e(0)|。|e(0)| = 0 となるのは e(0) = 0 だけ（標本 5 個）")
rep.check(-QQ(0) == 0, "e(0) < 0 の場合の鎖の第 4 行: -0 = 0（real_negation_of_zero_is_zero）")

# 主張の一般の点での裏取り: 零モードでは exp(iθ_M) = 1、cos θ_M = 1、sin θ_M = 0 なので γ_2(θ_M) = i s_2^*(c_1 - s_1 c_2)
R = FractionField(PolynomialRing(QQ, 'Y,Z'))
Yv, Zv = R.gens()
Xv = (Zv + 1) / (Zv - 1)
c1v = (Yv + 1/Yv) / 2; s1v = (Yv - 1/Yv) / 2; c2v = (Zv + 1/Zv) / 2; s2sv = (Xv - 1/Xv) / 2
inner = c1v - s1v * c2v
f1 = Yv*(Zv - 1) - (Zv + 1)            # = (Z - 1)(Y - X)
f2 = Yv*(Zv - 1) + (Zv + 1)            # Y, Z > 1 で正
rep.check(inner == -f1 * f2 / (4 * Yv * Zv), "零モードの c_1 - s_1 c_2 = -(Y(Z-1) - (Z+1))(Y(Z-1) + (Z+1))/(4YZ)（QQ(Y, Z)）")
rep.check(f1 == (Zv - 1) * (Yv - Xv), "Y(Z-1) - (Z+1) = (Z - 1)(Y - X)。Y, Z > 1 で第 2 因子 Y(Z-1) + (Z+1) > 0 なので、c_1 - s_1 c_2 = 0 ⟺ Y = X ⟺ e(0) = 0")
rep.check(s2sv == (2 * Zv) / (Zv**2 - 1) and s2sv != 0, "s_2^* = 2Z/(Z^2 - 1) は Z > 1 で 0 でない。よって γ_2(θ_M) = i s_2^*(c_1 - s_1c_2) = 0 ⟺ e(0) = 0")
rep.finish()

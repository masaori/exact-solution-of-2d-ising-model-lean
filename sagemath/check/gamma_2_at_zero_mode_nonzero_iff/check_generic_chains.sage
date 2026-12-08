# 対象ラベル: gamma_2_at_zero_mode_nonzero_iff
# (⇐) の鎖 5 行と、(⇒) の各段を、値を不定元に置いた多項式で写し、各行の根拠の関係だけが生成するイデアルを法として
# 隣の行と一致し、関係なしでは異なること（対照）を確かめる。浮動小数点なし。
#   不定元: g = γ_1(θ_M)、rr = r = |γ_2(θ_M)|、ce = cosh e(0)、c0 = cosh 0、s0 = sinh 0。
# 関係の中身（cosh 0 = 1、sinh 0 = 0、cosh^2 - sinh^2 = 1）は、def_cosh_sinh の式で exp を不定元 E に置いた QQ(E) で別に確かめる。
# あわせて、零モードの γ_2(θ_M) = i s_2^*(c_1 - s_1c_2) を結合定数 Y = exp(2K_1)、Z = exp(2K_2) の有理関数として因数分解し、
# 零点が Y = X（X = exp(2K_2^*) = (Z+1)/(Z-1)、すなわち e(0) = 0）だけであることを確かめる（主張の一般の点での裏取り）。
load("_prelude.sage")
rep = Report("gamma_2_at_zero_mode_nonzero_iff: 一般の点の鎖")

P = PolynomialRing(QQ, 'g,rr,ce,c0,s0')
g, rr, ce, c0, s0 = P.gens()
rows = [
    (1 + rr**2, None),
    (g**2, g**2 - (1 + rr**2)),        # det_A_general_theta を右辺から左辺へ（g^2 = 1 + r^2）
    (ce**2, g - ce),                    # gamma_at_zero_mode（g = cosh e(0)）
    (c0**2, ce - c0),                   # 仮定 e(0) = 0
    (c0**2 - s0**2, s0),                # sinh_zero（sinh 0 = 0、0^2 = 0）
    (P(1), c0**2 - s0**2 - 1),          # cosh_sinh_basic_properties (2)（x → 0）
]
names = ["det_A_general_theta を右辺から左辺へ", "gamma_at_zero_mode", "仮定 e(0) = 0", "sinh_zero と 0^2 = 0",
         "cosh_sinh_basic_properties (2)（x → 0）"]
for j in range(1, len(rows)):
    prev, cur = rows[j-1][0], rows[j][0]
    rel = rows[j][1]
    rep.check((prev - cur) in P.ideal([rel]) and prev != cur,
              f"(⇐) 第 {j} 行 = 第 {j+1} 行（{names[j-1]} の関係のイデアルで一致し、関係なしでは異なる）")
# 関係の中身
E = FractionField(PolynomialRing(QQ, 'E')).gen()
coshE = (E + 1/E) / 2; sinhE = (E - 1/E) / 2
rep.check(coshE**2 - sinhE**2 == 1, "cosh^2 u - sinh^2 u = 1（exp u = E の QQ(E)。cosh_sinh_basic_properties (2) の中身）")
rep.check(coshE.subs(E=1) == 1 and sinhE.subs(E=1) == 0, "cosh 0 = 1、sinh 0 = 0（exp 0 = 1。sinh_zero）")
# (⇐) の後半: r^2 = 0（両辺から 1 を引く）、r ≥ 0 と零因子が無いことから r = 0
Q = PolynomialRing(QQ, 'rr'); rq = Q.gen()
rep.check((1 + rq**2) - 1 == rq**2 and Q.ideal([rq**2]).radical() == Q.ideal([rq]), "1 + r^2 = 1 から r^2 = 0、r^2 = 0 の解は r = 0 だけ（根基 (r)）")
# (⇒): r = 0 から g^2 = 1 + 0^2 = 1、g > 0 と g^2 = 1^2 から g = 1（(g - 1)(g + 1) = 0 で g + 1 > 0）
G = PolynomialRing(QQ, 'gg'); gg = G.gen()
rep.check(1 + QQ(0)**2 == 1 and gg**2 - 1 == (gg - 1)*(gg + 1), "(⇒) g^2 = 1 + 0^2 = 1、g^2 - 1^2 = (g - 1)(g + 1)（cosh_sinh_basic_properties (4) の中身）")
rep.check([rt for rt, _ in (gg**2 - 1).roots(QQ) if rt > 0] == [1], "(⇒) g^2 = 1 の正の根は g = 1 だけ")
rep.check(arccosh_w(1) == 1, "(⇒) arccosh(1) = log(1 + √(1 - 1)) = log 1（def_arccosh の w = 1。arccosh_properties (4)）")
rep.check(-QQ(0) == 0, "(⇒) e(0) < 0 の場合: -e(0) = 0 なら e(0) = -0 = 0 で e(0) < 0 に反する")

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

# 対象ラベル: gamma_positive_general_theta
# 具体の結合定数と一般の角度 θ = 2πq（q は有理数）で、仮定 γ_2(θ) ≠ 0 を満たす全ての組について、
# γ(θ) = arccosh(g)（g = γ_1(θ)）の準備の三つと主張を確かめる。
# def_arccosh より arccosh(g) = log(w)、w := g + √(g^2 - 1) ∈ AA。
#  - 厳密（AA）: g > 1、w ≥ 1、w > 1、cosh(arccosh g) = (w + 1/w)/2 = g（exp(log w) = w を通す。arccosh_properties (2) の当てはめ）。
#  - ℝ への脱出: t = γ(θ) = log w の値そのものは実対数なので、RealBallField（精度 200 ビットの区間演算）で囲み、t ≥ 0・t > 0 を
#    ボールの下端で確かめる。丸めの誤差はボールの半径に含まれるので、下端が正なら t > 0 は確定する。
load("_prelude.sage")

rep = Report("gamma_positive_general_theta: 具体の値と主張")
RB = RealBallField(200)
used, skipped = admissible_cases()
rep.check(skipped_are_exactly_critical_zero(skipped),
          f"仮定 γ_2(θ) ≠ 0 を満たさず外した {len(skipped)} 組は、臨界点（X = Y）で θ ∈ 2πℤ の組とちょうど一致する")
fail = {}
def tick(ok, key):
    fail[key] = fail.get(key, 0) + (0 if ok else 1)

for (Yq, Zq, q, k, ang, g1, g2) in used:
    tick(g2 != 0, "仮定 γ_2(θ) ≠ 0")
    g = to_AA(g1)
    tick(g > 1 and g >= 1, "準備: g > 1、g ≥ 1（gamma1_gt_1_general_theta の当てはめ）")
    w = g + (g**2 - 1).sqrt()
    tick(w >= 1 and w > 1, "w = g + √(g^2 - 1) は w ≥ 1、w > 1（AA）")
    tick((w + 1 / w) / 2 == g, "準備: cosh t = (exp t + exp(-t))/2 = (w + 1/w)/2 = g（arccosh_properties (2) の当てはめ。AA）")
    gam = RB(w).log()
    tick(gam.lower() >= 0, "準備: t ≥ 0（arccosh_properties (1) の当てはめ。ボールの下端）")
    tick(gam.lower() > 0, "主張: t = γ(θ) > 0（ボールの下端が正）")
    tick(not gam.contains_zero(), "t = 0 はボールに含まれない（背理の仮定は成り立たない）")

for key, nf in fail.items():
    rep.check(nf == 0, f"{key}（{len(used)} 組のうち不一致 {nf}）")
rep.check(len(used) + len(skipped) == len(COUPLINGS) * len(ANGLES_Q), f"組の数 {len(used)}（外した組 {len(skipped)}）")

# 対照: 外した組（臨界点で θ ∈ 2πℤ。γ_2(θ) = 0）では g = 1、w = 1、γ(θ) = log 1 = 0 で、狭義の不等号は成り立たない。
# 主張が仮定 γ_2(θ) ≠ 0（を通じた g > 1）に依ることを示す。
for (Yq, Zq, q, k, ang, g1, g2) in skipped:
    g0 = to_AA(g1)
    w0 = g0 + (g0**2 - 1).sqrt()
    rep.check(g2 == 0 and g0 == 1 and w0 == 1 and RB(w0).log().is_zero(),
              f"対照: (Y, Z) = ({Yq}, {Zq})、θ = 2π·{q} では γ_2(θ) = 0、g = 1、t = log 1 = 0（狭義の不等号は成り立たない）")
rep.finish()

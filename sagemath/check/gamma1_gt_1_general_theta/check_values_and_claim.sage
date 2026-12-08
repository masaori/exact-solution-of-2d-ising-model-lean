# 対象ラベル: gamma1_gt_1_general_theta
# 具体の結合定数と一般の角度 θ = 2πq（q は有理数）で、仮定 γ_2(θ) ≠ 0 を満たす全ての組について、
# 準備の各段・g^2 の鎖の各行・主張の二つの不等式を厳密に確かめる。
# g = γ_1(θ)、γ_2(θ) は円分体の元として定義式から作り、AA（実代数的数）へ移して順序を比べる。
# cosh(2K_1 - 2K_2^*) は exp(2K_1 - 2K_2^*) = Y/X から def_cosh_sinh の式で独立に作る。浮動小数点なし。
load("_prelude.sage")

rep = Report("gamma1_gt_1_general_theta: 具体の値と主張")
used, skipped = admissible_cases()
rep.check(skipped_are_exactly_critical_zero(skipped),
          f"仮定 γ_2(θ) ≠ 0 を満たさず外した {len(skipped)} 組は、臨界点（X = Y）で θ ∈ 2πℤ の組とちょうど一致する")
fail = {}
def tick(ok, key):
    fail[key] = fail.get(key, 0) + (0 if ok else 1)

for (Yq, Zq, q, k, ang, g1, g2) in used:
    F, I_, Ep, Em, co, si = ang
    E = k['Y'] / k['X']
    ch = (E + 1 / E) / 2                      # cosh(2K_1 - 2K_2^*)
    tick(g1 == g1.conjugate(), "γ_1(θ) は実数（複素共役で不変）")
    tick(co == co.conjugate() and to_AA(co) <= 1, "cos θ は実数で cos θ ≤ 1（gamma1_lower_bound_all_theta の前提の当てはめ）")
    g = to_AA(g1)
    # 準備の第一の鎖
    tick(g >= ch and ch >= 1, "準備: g ≥ cosh(2K_1 - 2K_2^*) かつ cosh(2K_1 - 2K_2^*) ≥ 1（gamma1_lower_bound_all_theta の当てはめ）")
    tick(g >= 1, "準備: g ≥ 1")
    tick(g > 0, "準備: g > 0")
    # 準備の第二の鎖
    tick(g2 != 0, "準備: 仮定 γ_2(θ) ≠ 0")
    N = to_AA(g2 * g2.conjugate())
    r = N.sqrt()
    tick(r >= 0 and r**2 == N, "r = |γ_2(θ)| は非負で r^2 = γ_2 conj(γ_2)")
    tick(r != 0 and r > 0, "準備: r ≠ 0、r > 0")
    tick(r * r > 0 * r and r * r > 0 and r**2 > 0, "準備: r·r > 0·r、r·r > 0、r^2 > 0")
    # g^2 の鎖
    rows = [g**2, 1 + r**2, AA(1 + 0), AA(1)]
    tick(rows[0] == rows[1], "g^2 の鎖 第 1 行 = 第 2 行（det_A_general_theta の γ_1^2 = 1 + |γ_2|^2）")
    tick(rows[1] > rows[2], "g^2 の鎖 第 2 行 > 第 3 行")
    tick(rows[2] == rows[3], "g^2 の鎖 第 3 行 = 第 4 行")
    # 背理の鎖の仮定 g ≤ 1 は成り立たない
    tick(not (g <= 1), "背理の仮定 g ≤ 1 は成り立たない")
    # 主張
    tick(g >= 1 and g > 1, "主張: γ_1(θ) ≥ 1 かつ γ_1(θ) > 1")

for key, nf in fail.items():
    rep.check(nf == 0, f"{key}（{len(used)} 組のうち不一致 {nf}）")
rep.check(len(used) + len(skipped) == len(COUPLINGS) * len(ANGLES_Q), f"組の数 {len(used)}（外した組 {len(skipped)}）")

# 対照: 外した組（臨界点で θ ∈ 2πℤ）では γ_2(θ) = 0、γ_1(θ) = 1 となり、狭義の不等号は成り立たない。
# 狭義の不等号が仮定 γ_2(θ) ≠ 0 に依ることを示す（非狭義の γ_1(θ) ≥ 1 は成り立つ）。
for (Yq, Zq, q, k, ang, g1, g2) in skipped:
    rep.check(g2 == 0 and to_AA(g1) == 1 and not (to_AA(g1) > 1) and to_AA(g1) >= 1,
              f"対照: (Y, Z) = ({Yq}, {Zq})、θ = 2π·{q} では γ_2(θ) = 0、γ_1(θ) = 1（狭義の不等号は成り立たない）")

rep.finish()

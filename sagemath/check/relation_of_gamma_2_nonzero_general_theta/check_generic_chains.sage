# 対象ラベル: relation_of_gamma_2_nonzero_general_theta
# 証明の鎖のうち、一般の点（不定元）で書ける行を一行ずつ確かめる。各行は本文に書かれた式からそれぞれ別に作る。
# ℂ は実数の対（_shared/complex_as_real_pairs.sage）で持つ。浮動小数点なし。
load("_prelude.sage")

rep = Report("relation_of_gamma_2_nonzero_general_theta: 一般の点での鎖")

Rz.<x, y, u0, v0, g0, r0> = PolynomialRing(QQ)
iz = lambda a: iota(a, Rz)
Z_ = (x, y)          # γ_2(θ) = (x, y)
W_ = (u0, v0)        # γ_2(-θ) = (u0, v0)
m1 = iz(-1)

# ---- 準備: relation_of_gamma_2_general_theta (1) の γ_2(-θ) = -conj(γ_2(θ)) の両辺の符号を反転して conj(γ_2(θ)) = -γ_2(-θ) ----
J1 = Rz.ideal([W_[j] - cc_neg(cc_conj(Z_), Rz)[j] for j in range(2)])
lhs = cc_neg(W_, Rz); rhs = cc_neg(cc_neg(cc_conj(Z_), Rz), Rz)
rep.check(all((lhs[j] - rhs[j]) in J1 for j in range(2)), "準備: (1) の両辺に -1 倍: -γ_2(-θ) = -(-conj(γ_2(θ)))")
rep.check(rhs == cc_conj(Z_), "準備: -(-z) = z（z → conj(γ_2(θ))）")
rep.check(not all((lhs[j] - cc_conj(Z_)[j]) in Rz.ideal(0) for j in range(2)), "準備 対照: (1) を使わなければ conj(γ_2(θ)) = -γ_2(-θ) は従わない")

# ---- γ_2(-θ) ≠ 0_C の背理の鎖（10 行）: 第 1〜5 行は二重の共役、第 6 行は準備の関係、第 7 行は仮定 γ_2(-θ) = 0_C ----
dbl = [Z_, (x, -(-y)), cc_conj((x, -y)), cc_conj(cc_conj(Z_)), cc_conj(cc_conj(Z_))]
for k in range(len(dbl) - 1):
    rep.check(dbl[k] == dbl[k + 1], f"背理の鎖 第 {k+1} 行 = 第 {k+2} 行")
J_prep = Rz.ideal([cc_conj(Z_)[j] - cc_neg(W_, Rz)[j] for j in range(2)])
a6, b6 = cc_conj(cc_conj(Z_)), cc_conj(cc_neg(W_, Rz))
rep.check(all((a6[j] - b6[j]) in J_prep for j in range(2)), "背理の鎖 第 5 行 = 第 6 行（法: 準備の conj(γ_2(θ)) = -γ_2(-θ)）")
rep.check(not all((a6[j] - b6[j]) in Rz.ideal(0) for j in range(2)), "  対照: 同じ行は準備の関係なしでは一致しない")
zero = iz(0)
b7 = cc_conj(cc_neg(zero, Rz))
J_hyp = Rz.ideal([u0, v0])
rep.check(all((b6[j] - b7[j]) in J_hyp for j in range(2)), "背理の鎖 第 6 行 = 第 7 行（法: 仮定 γ_2(-θ) = 0_C）")
rep.check(cc_conj(cc_neg(zero, Rz)) == cc_conj(cc_mul(m1, zero)), "背理の鎖 第 7 行 = 第 8 行: conj(-0_C) = conj((-1_C)0_C)（multiply_by_minus_one）")
rep.check(cc_conj(cc_mul(m1, zero)) == cc_conj(zero), "背理の鎖 第 8 行 = 第 9 行: conj((-1_C)0_C) = conj(0_C)（complex_times_zero_is_zero）")
rep.check(cc_conj(zero) == zero and iota(0, Rz) == zero, "背理の鎖 第 9 行 = 第 10 行: conj(0_C) = 0_C（complex_conjugate_of_real_inclusion を r = 0 で）")
# 結論: 準備の関係と仮定 γ_2(-θ) = 0_C から γ_2(θ) = 0_C
Jall = Rz.ideal(J_prep.gens() + J_hyp.gens())
rep.check(x in Jall and y in Jall, "背理の結論: 準備の関係と γ_2(-θ) = 0_C から γ_2(θ) = 0_C が従う")

# ---- (4) の準備の鎖の行（一般の点）と (4)(5) の主の鎖の末尾 ----
Pz = (g0, x)   # γ_2(θ)γ_2(-θ) を一般の対で
rep.check(cc_neg(Pz, Rz) == cc_mul(m1, Pz), "(4) の準備 第 1 行 = 第 2 行: -z = (-1_C) z")
rep.check(cc_mul(iz(-1), iz(-r0)) == iz((-1) * (-r0)), "(4) の準備 第 3 行 = 第 4 行: (-1_C)(-r)_C = ((-1)(-r))_C（real_inclusion_preserves_product）")
rep.check(iz((-1) * (-r0)) == iz(1 * r0) and iz(1 * r0) == iz(r0), "(4) の準備 第 4〜6 行: ((-1)(-r))_C = (1·r)_C = r_C")
five_tail = [
    (g0 * 0, g0 * 1),
    (0 * g0, 1 * g0),                      # 積の可換律を 2 成分へ
    (0 * g0 - 0, 1 * g0),                  # real_minus_zero_is_self（a → 0·|γ| を右辺から左辺へ）
    (0 * g0 - 1 * 0, 1 * g0),              # real_times_zero_is_zero（x → 1）
    (0 * g0 - 1 * 0, 0 + 1 * g0),          # 0 + a = a
    (0 * g0 - 1 * 0, 0 * 0 + 1 * g0),      # real_zero_times_is_zero（x → 0）
    cc_mul((Rz(0), Rz(1)), (g0, Rz(0))),   # definition_of_cc の積
]
for k in range(len(five_tail) - 1):
    rep.check(five_tail[k] == five_tail[k + 1], f"(5) の鎖 (|γ|·0, |γ|·1) から (0,1)(|γ|,0) までの第 {k+1} 段")
rep.check(cc_mul((Rz(1), Rz(0)), iz(g0)) != (Rz(0), g0), "(5) 否定の対照: (1,0)(|γ|,0) は (0,|γ|) にならない")
rep.check(iz(g0) == (g0, Rz(0)), "(5) の鎖 最後の行: i(|γ|, 0) = i|γ|_C（inclusion_rr_to_cc）")
rep.check((g0 * 1, g0 * 0) == (g0, g0 * 0) and (g0, g0 * 0) == (g0, 0) and (g0, Rz(0)) == iz(g0), "(4) の主の鎖 末尾: (|γ|·1, |γ|·0) = (|γ|, |γ|·0) = (|γ|, 0) = |γ|_C")

rep.finish()

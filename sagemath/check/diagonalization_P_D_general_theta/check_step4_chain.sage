# 対象ラベル: diagonalization_P_D_general_theta
# Step 4 の 4 行の鎖
#   A(θ) = A(θ) I = A(θ)(P_A(θ) P_A(θ)^{-1}) = (A(θ) P_A(θ)) P_A(θ)^{-1} = (P_A(θ) D_A(θ)) P_A(θ)^{-1}
# を一行ずつ確かめる。
#   (a) 一般の点: A・P_A の成分を不定元にした QQ(i) 上の有理関数体で、1〜3 行目の等号
#       （identity_matrix_is_right_unit_of_mat_mult・def_invertible_elements_of_R の g g^{-1} = I・mat_mult_associative）。
#       P_A^{-1} は det ≠ 0 の 2×2 行列の逆元（P_A P_A^{-1} = P_A^{-1} P_A = I を確かめてから使う）。
#   (b) 実際の値: e^{2K_1}, e^{2K_2} を有理数に取ると c_1, s_1, c_2, s_2, c_2^*, s_2^* は有理数になり、一般の角度 θ = 2πq の e^{iθ} は
#       円分体の元なので、r と √M_col を添えた体 L（_prelude.sage）で A(θ)・P_A(θ)・D_A(θ) を厳密に書ける
#       （仮定 γ_2(θ) ≠ 0 を満たす全ての組 × M_col = 2..4）。4 行目（Step 2 の A P_A = P_A D_A）を含む全行の等号を確かめる。
#   否定の対照: P_A^{-1} D_A P_A ≠ A(θ)、A(θ) P_A ≠ D_A P_A（積の順序を変えると成り立たない）。浮動小数点なし。

n_check = 0
n_fail = 0
def check(ok, label):
    global n_check, n_fail
    n_check += 1
    if not ok:
        n_fail += 1
    print(("PASS " if ok else "FAIL ") + label)

def chain_check(lines, name):
    for k in range(len(lines) - 1):
        check(lines[k] == lines[k + 1], f"{name} 第 {k+1} 行 = 第 {k+2} 行")

# ---- (a) 一般の点 ----
K0.<I0> = QuadraticField(-1)
Rg = PolynomialRing(K0, 'a11,a12,a21,a22,p11,p12,p21,p22')
Fg = Rg.fraction_field()
a11, a12, a21, a22, p11, p12, p21, p22 = [Fg(x) for x in Rg.gens()]
Ag = matrix(Fg, [[a11, a12], [a21, a22]])
Pg = matrix(Fg, [[p11, p12], [p21, p22]])
Ig = identity_matrix(Fg, 2)
detg = Pg.det()
check(detg != 0, "(a) 一般の点で det P_A ≠ 0")
Pinv_g = detg^-1 * matrix(Fg, [[p22, -p12], [-p21, p11]])
check(Pg * Pinv_g == Ig and Pinv_g * Pg == Ig, "(a) P_A P_A^{-1} = I かつ P_A^{-1} P_A = I（def_invertible_elements_of_R の逆元）")
chain_check([Ag, Ag * Ig, Ag * (Pg * Pinv_g), (Ag * Pg) * Pinv_g], "(a) 一般の点の 1〜3 行目")

# ---- (b) 実際の値 ----
load("_prelude.sage")
used, skipped = admissible_cases()
check(skipped_are_exactly_critical_zero(skipped), f"仮定 γ_2(θ) ≠ 0 を満たさず外した {len(skipped)} 組は、臨界点で θ ∈ 2πℤ の組とちょうど一致する")
for (Yq, Zq, qq, k, ang, g1, g2) in used:
    for M in M_COL_RANGE:
        V = actual_values(k, ang, g1, g2, M)
        L, A, P, D = V['L'], V['A'], V['P'], V['D']
        I2 = identity_matrix(L, 2)
        tag = f"(b) e^(2K1)={Yq}, e^(2K2)={Zq}, θ=2π·{qq}, M_col={M}"
        check(P.det() != 0, tag + ": det P_A ≠ 0")
        adjP = matrix(L, [[P[1,1], -P[0,1]], [-P[1,0], P[0,0]]])     # def_adjugate_two_by_two
        h = P.det()^-1 * adjP                                         # two_sided_inverse_of_two_by_two_with_nonzero_det の h
        check(P * h == I2 and h * P == I2, tag + ": Step 4 冒頭の h = (det P_A)^{-1} adj P_A は P_A h = h P_A = I")
        Pinv = P.inverse()
        check(Pinv == h, tag + ": 逆元の一意性 P_A^{-1} = h（Sage の逆行列と一致）")
        lines = [A, A * I2, A * (P * Pinv), (A * P) * Pinv, (P * D) * Pinv]
        chain_check(lines, tag + " の鎖")
        check(lines[-1] == P * D * Pinv, tag + ": 最後の辺 (P_A D_A)P_A^{-1} と左結合の積 P_A*D_A*P_A^{-1} が同じ式（読み方の確認）")
        check(Pinv * D * P != A, tag + ": 否定の対照 P_A^{-1} D_A P_A ≠ A")
        check(A * P != D * P, tag + ": 否定の対照 A P_A ≠ D_A P_A")

print(f"-- diagonalization_P_D_general_theta の Step 4 の鎖: {n_check - n_fail}/{n_check} PASS")
print("RESULT: " + ("PASS" if n_fail == 0 else "FAIL"))

# 対象ラベル: diagonalization_P_D_general_theta
# Step 2 の 6 行の鎖
#   A P_A = A[v_+ v_-] = [A v_+  A v_-] = [λ_+ v_+  λ_- v_-] = [(D_A)_11 v_+  (D_A)_22 v_-] = [v_+ v_-] D_A = P_A D_A
# （P_A = [v_+ v_-]・mat_columnwise・eigenvector_of_A_general_theta・D_A の定義・column_matrix_times_diagonal_matrix_scales_columns・P_A = [v_+ v_-]）
# と前置き（P_A = [v_+ v_-]、D_A は対角行列で (D_A)_11 = λ_+、(D_A)_22 = λ_-）を一行ずつ確かめる。
#   (a) 一般の点: A = [[g, a], [-b, g]]、ab = -s^2 を満たすよう b := -s^2/a と置き、v_± = c(∓s, b)、λ_± = g ± s とした
#       QQ(i) 上の有理関数体 QQ(i)(g, a, s, c)。
#   (b) 実際の値: e^{2K_1}, e^{2K_2} を有理数、一般の角度 θ = 2πq の e^{iθ} を円分体の元とし、r と √M_col を添えた体 L の厳密値
#       （_prelude.sage。仮定 γ_2(θ) ≠ 0 を満たす全ての組 × M_col = 2..4）。v_± は c(∓r_ℂ, b)（c = 1/(2√M b)）で作り、P_A は statement の成分の式で別に作る。
#   否定の対照: 列を入れ替えた [v_- v_+] D_A ≠ A[v_- v_+]（対角成分の並びと列の並びが合わないと成り立たない）。浮動小数点なし。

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

def cols(F, u, w):
    """mat_columnwise の列に並べた行列 [u w]（第 k 列の第 j 成分が (b_k)_j）"""
    return matrix(F, 2, 2, lambda j, k: [u, w][k][j])

def run(F, A, P, D, vp, vm, lp, lm, tag):
    check(P == cols(F, vp, vm), tag + ": 前置き P_A = [v_+ v_-]")
    check(D[0, 1] == 0 and D[1, 0] == 0 and D[0, 0] == lp and D[1, 1] == lm,
          tag + ": 前置き D_A は対角行列で (D_A)_11 = λ_+、(D_A)_22 = λ_-")
    check(A * vp == lp * vp and A * vm == lm * vm, tag + ": eigenvector_of_A_general_theta（A v_± = λ_± v_±）")
    lines = [A * P,
             A * cols(F, vp, vm),
             cols(F, A * vp, A * vm),
             cols(F, lp * vp, lm * vm),
             cols(F, D[0, 0] * vp, D[1, 1] * vm),
             cols(F, vp, vm) * D,
             P * D]
    chain_check(lines, tag + " の鎖")
    check(cols(F, vm, vp) * D != A * cols(F, vm, vp), tag + ": 否定の対照 [v_- v_+] D_A ≠ A[v_- v_+]")

# ---- (a) 一般の点 ----
K0.<I0> = QuadraticField(-1)
Rg = PolynomialRing(K0, 'g,a,s,c')
Fg = Rg.fraction_field()
g, a, s, c = [Fg(x) for x in Rg.gens()]
b = -s^2 / a                                         # ab = -s^2（relation_of_gamma_2_general_theta (2) の形）
Ag = matrix(Fg, [[g, a], [-b, g]])
vp = c * vector(Fg, [-s, b])
vm = c * vector(Fg, [s, b])
Pg = matrix(Fg, [[-c * s, c * s], [c * b, c * b]])   # 成分の式で別に作る
Dg = matrix(Fg, [[g + s, 0], [0, g - s]])
run(Fg, Ag, Pg, Dg, vp, vm, g + s, g - s, "(a) 一般の点")

# ---- (b) 実際の値 ----
load("_prelude.sage")
used, skipped = admissible_cases()
check(skipped_are_exactly_critical_zero(skipped), f"仮定 γ_2(θ) ≠ 0 を満たさず外した {len(skipped)} 組は、臨界点で θ ∈ 2πℤ の組とちょうど一致する")
for (Yq, Zq, qq, k, ang, g1, g2) in used:
    for M in M_COL_RANGE:
        V = actual_values(k, ang, g1, g2, M)
        run(V['L'], V['A'], V['P'], V['D'], V['vp'], V['vm'], V['lp'], V['lm'],
            f"(b) e^(2K1)={Yq}, e^(2K2)={Zq}, θ=2π·{qq}, M_col={M}")

print(f"-- diagonalization_P_D_general_theta の Step 2 の鎖: {n_check - n_fail}/{n_check} PASS")
print("RESULT: " + ("PASS" if n_fail == 0 else "FAIL"))

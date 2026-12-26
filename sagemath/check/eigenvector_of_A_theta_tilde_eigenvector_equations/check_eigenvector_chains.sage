# 対象ラベル: eigenvector_of_A_theta_tilde の証明の鎖（v_{±,μ} が λ_{±,μ} に属する固有ベクトルであること）を、一般の点で一行ずつ確かめる。
# ℂ の元を、i を不定元 I とし I^2 + 1 = 0 で割った多項式環の元として持つ。a = ar + I ai（ar, ai は実数の不定元）、
# 証明の略記どおり b = γ_2(-θ) = -conj(a) = -ar + I ai（relation_of_gamma_2_theta_tilde (1)）、r = |a| は r^2 = ar^2 + ai^2 を満たす不定元。
# 符号 ± は s ∈ {+1, -1} で表し、∓ は -s とする。λ_± = g_1 + s r（def_lambda_pm_theta_tilde）、v_± = (-s r, b)（def_v_pm_theta_tilde の第 2 の表示で c = 1）。
# 浮動小数点は使わない。
P = PolynomialRing(QQ, 'I,g1,ar,ai,r,c')
I, g1, ar, ai, r, c = P.gens()
J_full = P.ideal([I**2 + 1, r**2 - (ar**2 + ai**2)])
J_noabs = P.ideal([I**2 + 1])
Q = P.quotient(J_full)

a = ar + I * ai
abar = ar - I * ai
b = -abar
failures = 0


def same(x, y, J):
    return (P(x) - P(y)) in J


def chain(name, rows, needs_abs_at):
    """rows: [(式, 根拠)]。隣り合う行が J_full で等しいこと。needs_abs_at の行（0 始まりの等号の位置）は、r^2 = |a|^2 なしでは等しくないこと（対照）。"""
    global failures
    for k in range(len(rows) - 1):
        ok = same(rows[k][0], rows[k + 1][0], J_full)
        print(f"{name} 第 {k+1} 行 = 第 {k+2} 行 ({rows[k+1][1]}): {'PASS' if ok else 'FAIL'}")
        if not ok:
            failures += 1
        if k in needs_abs_at:
            ctrl = not same(rows[k][0], rows[k + 1][0], J_noabs)
            print(f"  対照: r^2 = |a|^2 を使わなければ等しくない: {'PASS' if ctrl else 'FAIL'}")
            if not ctrl:
                failures += 1


for s in (1, -1):
    sg = '+' if s == 1 else '-'
    lam = g1 + s * r
    v1, v2 = -s * r, b
    # A(θ) = [[g_1, a], [-b, g_1]]（def_gamma1_gamma2_of_theta）
    Av1 = g1 * v1 + a * v2
    Av2 = (-b) * v1 + g1 * v2
    chain(f"第 1 成分（{sg}）", [
        (Av1, "出発"),
        (g1 * (-s * r) + a * b, "def_gamma1_gamma2_of_theta と行列とベクトルの積"),
        (-s * g1 * r + a * (-abar), "relation_of_gamma_2_theta_tilde (b = -conj a)"),
        (-s * g1 * r - r**2, "abs_basic_properties (a conj a = r^2)"),
        ((g1 + s * r) * (-s * r), "分配律"),
        (lam * v1, "def_lambda_pm_theta_tilde (λ = g_1 ± r)、(v)_1 = ∓r"),
    ], needs_abs_at={2})
    chain(f"第 2 成分（{sg}）", [
        (Av2, "出発"),
        ((-b) * (-s * r) + g1 * b, "def_gamma1_gamma2_of_theta と行列とベクトルの積"),
        (-(b * (-s * r)) + g1 * b, "negation_times_complex_is_negation_of_product_in_cc (z -> b, w -> ∓r)"),
        (b * (-(-s * r)) + g1 * b, "complex_times_negation_is_negation_of_product_in_cc (z -> b, w -> ∓r) を右辺から左辺へ"),
        (b * (s * r) + g1 * b, "上の符号は double_negation_in_cc (z -> r)、下の符号は同じ式"),
        ((s * r) * b + g1 * b, "積の可換律"),
        ((s * r + g1) * b, "分配律"),
        ((g1 + s * r) * b, "加法の交換律"),
        (lam * v2, "def_lambda_pm_theta_tilde (λ = g_1 ± r)、(v)_2 = b"),
    ], needs_abs_at=set())
    # c 倍: A(cv) = c A v = c(λ v) = λ(c v)
    for j, (Avj, vj) in enumerate(((Av1, v1), (Av2, v2)), start=1):
        A_cv = (g1 * (c * v1) + a * (c * v2)) if j == 1 else ((-b) * (c * v1) + g1 * (c * v2))
        chain(f"c 倍の第 {j} 成分（{sg}）", [
            (A_cv, "出発"),
            (c * Avj, "スカラー倍は積の外へ出る"),
            (c * (lam * vj), "上で示した A v = λ v"),
            (lam * (c * vj), "積の可換性と結合"),
        ], needs_abs_at=set())

# 否定の対照: 符号を取り違えた λ_∓ では第 1 成分が一致しない
for s in (1, -1):
    wrong = g1 - s * r
    ctrl = not same(g1 * (-s * r) + a * b, wrong * (-s * r), J_full)
    print(f"否定の対照（λ を取り違える, s = {s}）: {'PASS' if ctrl else 'FAIL'}")
    if not ctrl:
        failures += 1

# v ≠ 0: 第 2 成分 b = -conj(a) は a ≠ 0 なら 0 でない（|b|^2 = |a|^2 = r^2）
ok = same(b * (-ar - I * ai), r**2, J_full)
print(f"b conj(b) = r^2（よって a ≠ 0 なら v ≠ 0）: {'PASS' if ok else 'FAIL'}")
if not ok:
    failures += 1

print("ALL PASS" if failures == 0 else f"FAILURES: {failures}")
if failures:
    import sys
    sys.exit(1)

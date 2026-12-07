# 対象ラベル: periodicity_of_check_fermi
# (3) の θ~_ν・-θ~_ν の鎖、準備の第二 (-k)_R = -k_R を一行ずつ確かめる。
# 一般の点: π・μ_R・k_R・(M)_R を QQ 上の不定元にした有理関数体で、本文の各行を別々の式として組み、隣と比べる。
# 具体の点: M = 2..8、μ, k ∈ ZZ の範囲で、各行を θ/π ∈ QQ として厳密に比べる。浮動小数点なし。
load("_prelude.sage")

rep = Report("periodicity_of_check_fermi: 角度の鎖")

R.<PI, mu, kk, MM> = PolynomialRing(QQ)
Fr = R.fraction_field()
PI, mu, kk, MM = [Fr(v) for v in (PI, mu, kk, MM)]
h = QQ(1) / 2

def tt(m):
    """θ~ の定義（antiperiodic_exp_sum）: 添字の像 m を受け取って 2π(m - 1/2)/(M)_R。"""
    return 2 * PI * (m - h) / MM

# ---- (3) θ~_ν・-θ~_ν の鎖（ν = M + 1 - μ） ----
one = Fr(1)
nu_chain = [
    2 * PI - tt(mu),                  # conjugate_index_of_check_Z_Y (1)
    2 * PI + (-tt(mu)),               # def_real_difference（y → 2π, z → θ~_μ）
    (-tt(mu)) + 2 * PI,               # 加法の交換律 p + q = q + p（p → 2π, q → -θ~_μ。set_and_algebra_notation）
    (-tt(mu)) + 2 * PI * one,         # 乗法の単位元 p·1 = p（p → 2π。set_and_algebra_notation）を右辺から左辺へ
    (-tt(mu)) + 2 * PI * one,         # inclusion_zz_to_rr_of_one を右辺から左辺へ（像 (1)_R = 1_R。中身は下の整数の検算）
]
rep.check(tt(MM + 1 - mu) == nu_chain[0], "(3) conjugate_index_of_check_Z_Y (1): θ~_(M+1-μ) = 2π - θ~_μ")
for j in range(len(nu_chain) - 1):
    rep.check(nu_chain[j] == nu_chain[j + 1], f"(3) θ~_ν の鎖 第 {j+1} 行 = 第 {j+2} 行")
neg_nu = [
    -(2 * PI - tt(mu)),               # conjugate_index_of_check_Z_Y (1)
    -(2 * PI + (-tt(mu))),            # def_real_difference（y → 2π, z → θ~_μ）
    (-(2 * PI)) + (-(-tt(mu))),       # real_negation_of_sum_is_sum_of_negations（x → 2π, y → -θ~_μ）
    (-(2 * PI)) + tt(mu),             # real_double_negation（a → θ~_μ）
    tt(mu) + (-(2 * PI)),             # ℝ の加法の交換律（set_and_algebra_notation）
    tt(mu) + (-one) * (2 * PI),       # real_minus_one_times_is_negation（a → 2π）を右辺から左辺へ
    tt(mu) + 2 * PI * (-one),         # ℝ の乗法の可換律
    tt(mu) + 2 * PI * (-one),         # inclusion_zz_to_rr_of_one を右辺から左辺へ（像 (1)_R = 1_R。中身は下の整数の検算）
    tt(mu) + 2 * PI * (-one),         # 準備の第二を k = 1 で（中身は下の整数の検算）
]
rep.check(-tt(MM + 1 - mu) == neg_nu[0], "(3) -θ~_ν の鎖 第 1 行")
for j in range(len(neg_nu) - 1):
    rep.check(neg_nu[j] == neg_nu[j + 1], f"(3) -θ~_ν の鎖 第 {j+1} 行 = 第 {j+2} 行")
rep.check(tt(MM + 1 - mu) != (-tt(mu)) + PI, "(3) 対照: θ~_ν ≠ -θ~_μ + π")

# ---- 準備の第二 (-k)_R = -k_R と、包含が和・積・単位元（ι(1) = 1。inclusion_zz_to_rr_of_one）を保つこと（整数の具体の点） ----
# 準備の第二の 4 行目 ((-k)_R + k_R) + (-k_R) = ((-k) + k)_R + (-k_R) の根拠は inclusion_zz_to_rr_preserves_sum（a → -k, b → k）を右辺から左辺へ
# （下の iota(a + b) == iota(a) + iota(b) も同じ。ℤ 全体の和の保存の中身は sagemath/check/inclusion_zz_to_rr_preserves_sum/ が定義の再帰で確かめる）。
# 準備の第二の 6 行目 ι(0) + (-k_R) = 0 + (-k_R) の根拠は inclusion_zz_to_rr の ι(0_ℤ) := 0_ℝ（下の iota(0) == 0 も同じ）。
# ι_{Z→R} を ZZ → QQ の埋め込みで持つ（QQ ⊂ ℝ。この検算に実数の完備性は要らない）。
iota = lambda a: QQ(a)
ok = True
for k in range(-30, 31):
    lines = [iota(-k), iota(-k) + QQ(0), iota(-k) + (iota(k) + (-iota(k))), (iota(-k) + iota(k)) + (-iota(k)),
             iota((-k) + k) + (-iota(k)), iota(0) + (-iota(k)), QQ(0) + (-iota(k)), -iota(k)]
    ok = ok and all(lines[j] == lines[j + 1] for j in range(len(lines) - 1))
rep.check(ok, "準備の第二 (-k)_R の鎖 7 等号（k = -30..30）")
ok = all(iota(a + b) == iota(a) + iota(b) and iota(a * b) == iota(a) * iota(b) for a in range(-12, 13) for b in range(-12, 13))
rep.check(ok and iota(1) == 1 and iota(0) == 0, "ι は和・積・単位元・零を保つ（-12..12）")

# ---- 具体の点: θ/π ∈ QQ で各行 ----
cnt = 0; bad = 0
for M in M_RANGE:
    for m in range(1, M + 1):
        nu = M + 1 - m
        T = lambda a: theta_tilde_over_pi(M, a)
        cnt += 1
        if not (1 <= nu <= M
                and T(nu) == 2 - T(m) == 2 + (-T(m)) == (-T(m)) + 2 == (-T(m)) + 2 * 1 == (-T(m)) + 2 * QQ(1)
                and -T(nu) == -(2 - T(m)) == -(2 + (-T(m))) == (-2) + (-(-T(m))) == (-2) + T(m) == T(m) + (-2) == T(m) + (-1) * 2 == T(m) + 2 * (-1) == T(m) + 2 * (-QQ(1)) == T(m) + 2 * QQ(-1)):
            bad += 1
rep.check(bad == 0, f"(3) ν ∈ M̌ と θ~_ν・-θ~_ν の鎖の各行（M = 2..8 の全 μ ∈ M̌、{cnt} 組）")

rep.finish()

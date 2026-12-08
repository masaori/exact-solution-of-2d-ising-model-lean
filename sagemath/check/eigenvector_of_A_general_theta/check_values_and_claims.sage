# 対象ラベル: eigenvector_of_A_general_theta
# 具体の結合定数と、一般の実数 θ の見本としての角度 θ = 2πp/N のうち γ_2(θ) ≠ 0_C を満たすもので、
# λ_± ∈ ℝ の値、二つの表示の一致、A(θ)v_± = λ_± v_±、v_± ≠ 0、c ∈ ℂ^× 倍、証明の鎖の各行を厳密に確かめる。
# A(θ) は def_A_theta の式で円分体 F = Q(ζ_n) の元として作る。A v = λ v の計算は F に r = |γ_2| を r^2 = γ_2 conj(γ_2) で添えた
# 商環 F[x]/(x^2 - γ_2 conj(γ_2)) で行い、r > 0・λ_± ∈ ℝ・根号の値は AA × AA の対で持つ。c は 1, 2 + i, -3i/5。
# 平方根は def_sqrt_cc を定義どおりに計算する _shared/polar_trigonometry_exact.sage の sqrt_cc_by_definition で取る。
# 仮定 γ_2(θ) ≠ 0_C を満たさない組（臨界点の θ = 0）は対照として、v_± が零ベクトルになることを見る。浮動小数点なし。
load("_prelude.sage")

rep = Report("eigenvector_of_A_general_theta: 具体の値と主張")

def defA(F, I_, Ep, Em, co, si, k):
    """def_A_theta の A(θ)（実数は QQ の元として F に入れる）。"""
    c1, s1, c2, c2s, s2s = k['c1'], k['s1'], k['c2'], k['c2s'], k['s2s']
    return matrix(F, [[c1 * c2s - s1 * s2s * co, I_ * Ep * s2s * (c1 * co - I_ * si - s1 * c2)],
                      [-(I_ * Em * s2s * (c1 * co + I_ * si - s1 * c2)), c1 * c2s - s1 * s2s * co]])

n_cases = 0
n_skip = 0
fail = {}
def tick(ok, key):
    if not ok:
        fail[key] = fail.get(key, 0) + 1
    else:
        fail.setdefault(key, 0)

for (Yq, Zq) in COUPLINGS:
    k = couplings(Yq, Zq)
    for (Nn, p) in ANGLES:
        F, I_, Ep, Em, co, si = cyclotomic_angle(Nn, p)
        g1 = gamma1_by_definition(co, k)
        g2 = gamma2_by_definition(I_, Ep, co, si, k)
        co_m = (Em + Ep) / 2; si_m = (Em - Ep) / (2 * I_)
        g2m = gamma2_by_definition(I_, Em, co_m, si_m, k)
        A = defA(F, I_, Ep, Em, co, si, k)
        if g2 == 0:
            n_skip += 1
            tick(k['critical'] and Nn == 1 and p == 0, "対照: γ_2(θ) = 0_C は臨界点の θ = 0 だけ")
            tick(g2m == 0 and vector(F, [0, g2m]) == 0, "対照: γ_2(θ) = 0_C では v_± = (∓|γ_2|, γ_2(-θ)) = 0 で固有ベクトルにならない（仮定が要る）")
            continue
        n_cases += 1
        tick(A == matrix(F, [[g1, g2], [-g2m, g1]]), "def_gamma1_gamma2_of_theta: A(θ) = [[γ_1, γ_2(θ)], [-γ_2(-θ), γ_1]]")
        r = cc_abs_aa(to_pair(g2))                     # |γ_2(θ)|
        G1 = AA(QQbar(g1))                             # γ_1(θ) ∈ ℝ
        tick(r > 0, "r = |γ_2(θ)| > 0（γ_2(θ) ≠ 0_C）")
        Px.<x> = PolynomialRing(F)
        Q = Px.quotient(x**2 - g2 * g2.conjugate())
        rq = Q(x)
        AQ = A.change_ring(Q)
        tick(g2m == -g2.conjugate(), "relation_of_gamma_2_general_theta (1): b = -conj(a)")
        tick(to_pair(g2 * g2.conjugate()) == (r**2, AA(0)), "abs_basic_properties: a conj(a) = |a|^2 = r^2")
        # λ_± の二つの表示と、根号の値（def_sqrt_cc を定義どおりに）
        ab = to_pair(g2 * g2m)
        mab = to_pair(-(g2 * g2m))
        tick(ab == (-r**2, AA(0)) and mab == (r**2, AA(0)), "ab = (-r^2)_C、-ab = (r^2)_C")
        sq_mab = sqrt_cc_by_definition(mab, (r**2, Ang(0)))
        sq_ab = sqrt_cc_by_definition(ab, (r**2, pi_))
        tick(sq_mab == (r, AA(0)), "√(-ab) = r（relation_of_gamma_2_nonzero_general_theta (4)）")
        tick(sq_ab == (AA(0), r), "√(ab) = ir（relation_of_gamma_2_nonzero_general_theta (5)）")
        for sgn, tag in [(1, "+"), (-1, "-")]:
            lam_def = cc_add(iota(G1, AA), cc_mul(iota(AA(sgn), AA), sq_mab))     # γ_1 ± √(-ab)
            lam = G1 + sgn * r
            tick(lam_def == (lam, AA(0)), f"[{tag}] λ_{tag} = γ_1 ± √(-γ_2(θ)γ_2(-θ)) = γ_1 ± |γ_2| ∈ ℝ")
            v1_def = cc_mul(iota(AA(sgn), AA), cc_mul((AA(0), AA(1)), sq_ab))       # ±i√(ab)
            tick(v1_def == (-sgn * r, AA(0)), f"[{tag}] 二つの表示の一致: ±i√(ab) = ∓|γ_2|")
            # 固有ベクトルの計算は、F に r を r^2 = N := γ_2 conj(γ_2) で添えた商環 Q = F[x]/(x^2 - N) で行う（rq = r）。
            Lq = Q(g1) + sgn * rq
            v = vector(Q, [-sgn * rq, Q(g2m)])
            tick(v[1] != 0, f"[{tag}] v_{tag} ≠ 0（第 2 成分 γ_2(-θ) ≠ 0_C）")
            tick(AQ * v == Lq * v, f"[{tag}] 主張: A(θ)v_{tag} = λ_{tag} v_{tag}")
            tick(A.charpoly().change_ring(Q)(Lq) == 0, f"[{tag}] λ_{tag} は A(θ) の特性多項式の根（def_eigenvalue の値の照合）")
            # 証明の鎖（c = 1）を一行ずつ
            first = [Q(g1) * (-sgn * rq) + Q(g2) * Q(g2m), -sgn * Q(g1) * rq + Q(g2) * (-Q(g2.conjugate())),
                     -sgn * Q(g1) * rq - rq**2, (Q(g1) + sgn * rq) * (-sgn * rq), Lq * v[0]]
            for j in range(len(first) - 1):
                tick(first[j] == first[j + 1], f"[{tag}] 第 1 成分の鎖 第 {j+1} 行 = 第 {j+2} 行")
            tick(first[0] == (AQ * v)[0], f"[{tag}] 第 1 成分の鎖 第 1 行は (A v)_1")
            bQ = Q(g2m)
            second = [(-bQ) * (-sgn * rq) + Q(g1) * bQ, bQ * (sgn * rq) + Q(g1) * bQ, (sgn * rq) * bQ + Q(g1) * bQ,
                      (sgn * rq + Q(g1)) * bQ, (Q(g1) + sgn * rq) * bQ, Lq * v[1]]
            for j in range(len(second) - 1):
                tick(second[j] == second[j + 1], f"[{tag}] 第 2 成分の鎖 第 {j+1} 行 = 第 {j+2} 行")
            tick(second[0] == (AQ * v)[1], f"[{tag}] 第 2 成分の鎖 第 1 行は (A v)_2")
            # 対照: 符号を取り違えた (±r, b) は固有ベクトルにならない
            vw = vector(Q, [sgn * rq, bQ])
            tick(AQ * vw != Lq * vw, f"[{tag}] 対照: (±|γ_2|, γ_2(-θ)) は λ_{tag} の固有ベクトルにならない")
            # c ∈ ℂ^× 倍（c は F の元）
            for c in [F(1), 2 + I_, -F(3) / 5 * I_]:
                cv = Q(c) * v
                tick(AQ * cv == Q(c) * (AQ * v) and Q(c) * (AQ * v) == Q(c) * (Lq * v) and Q(c) * (Lq * v) == Lq * cv,
                     f"[{tag}] c 倍の鎖: A(cv) = c(Av) = c(λv) = λ(cv)")
                tick(cv[1] == Q(c) * v[1] and cv[1] != 0, f"[{tag}] (cv)_2 = c v_2 ≠ 0（c ≠ 0、v_2 ≠ 0）")
        tick(G1 + r != G1 - r, "λ_+ ≠ λ_-（r > 0）")

for key, nf in fail.items():
    rep.check(nf == 0, f"{key}（不一致 {nf}）")
rep.check(n_cases + n_skip == len(COUPLINGS) * len(ANGLES), f"組の数: 結合定数 {len(COUPLINGS)} 組 × 角度 {len(ANGLES)} 個 のうち γ_2(θ) ≠ 0_C の {n_cases} 組")
rep.check(n_skip == 2, f"仮定を満たさない組（臨界点の θ = 0）{n_skip} 組を対照に使った")
rep.finish()

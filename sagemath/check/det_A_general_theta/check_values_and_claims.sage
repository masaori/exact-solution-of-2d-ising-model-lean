# 対象ラベル: det_A_general_theta
# 具体の結合定数と、一般の実数 θ の見本としての角度 θ = 2πp/N で、鎖の全ての行と主張の二つの等式を厳密に確かめる。
# 臨界点 K_1 = K_2^* の θ = 0 で γ_2(θ) = 0_C になる組を含める（主張はその場合も含む）。
# 行の式は _chains.sage の一般の点の式に、本文の定義どおりに作った値を代入して得る（行どうしを同じ値から写さない）。
# γ_1, γ_2, γ_2(-θ), A(θ) は円分体 F = Q(ζ_n) の元。r = |γ_2| を含む第 2 の等式の鎖の行は、F に r を
# r^2 = N := γ_2 conj(γ_2) で添えた商環 F[x]/(x^2 - N) で評価する（その鎖に割り算は無い。N = 0 でも商環は作れる）。
# 主張の |γ_2| の値は AA（実代数的数）で計算する。浮動小数点なし。
load("_prelude.sage")
load("_chains.sage")

rep = Report("det_A_general_theta: 具体の値と主張")

# ---- 準備の第三: 双曲線の三つの関係（Y = exp(2K_1)、Z = exp(2K_2)、X = exp(2K_2^*) を不定元に） ----
Qy.<Yv> = FunctionField(QQ)
Qz.<Zv> = FunctionField(QQ)
cosh_e = lambda E: (E + 1 / E) / 2      # def_cosh_sinh: cosh x = (exp(x) + exp(-x))/2、E = exp(x)
sinh_e = lambda E: (E - 1 / E) / 2
c1, s1 = cosh_e(Yv), sinh_e(Yv)
rep.check(c1**2 - s1**2 == 1, "c_1^2 - s_1^2 = (cosh 2K_1)^2 - (sinh 2K_1)^2 = 1（exp(2K_1) を不定元に）")
Xv = (Zv + 1) / (Zv - 1)               # def_second_dual_coupling_constant: exp(2K_2^*) = coth K_2
c2, s2, c2s, s2s = cosh_e(Zv), sinh_e(Zv), cosh_e(Xv), sinh_e(Xv)
rep.check(c2s**2 - s2s**2 == 1, "(c_2^*)^2 - (s_2^*)^2 = 1（exp(2K_2) を不定元に）")
rep.check(s2s == 1 / s2 and c2s == c2 / s2 and c2s == s2s * c2, "duality_c2_star_eq_s2_star_c2: s_2^* = 1/s_2、c_2^* = c_2/s_2 = s_2^* c_2")
rep.check(c2 * s2s == s2s * c2 and c2 * s2s == c2s, "c_2 s_2^* の鎖: c_2 s_2^* = s_2^* c_2 = c_2^*")

def defA(F, I_, Ep, Em, co, si, k):
    """def_A_theta の A(θ)（実数は QQ の元として F に入れる）。"""
    c1, s1, c2, c2s, s2s = k['c1'], k['s1'], k['c2'], k['c2s'], k['s2s']
    return matrix(F, [[c1 * c2s - s1 * s2s * co, I_ * Ep * s2s * (c1 * co - I_ * si - s1 * c2)],
                      [-(I_ * Em * s2s * (c1 * co + I_ * si - s1 * c2)), c1 * c2s - s1 * s2s * co]])

n_cases = 0
n_zero = 0
fail = {}
def tick(ok, key):
    if not ok:
        fail[key] = fail.get(key, 0) + 1
    else:
        fail.setdefault(key, 0)

for (Yq, Zq) in COUPLINGS:
    k = couplings(Yq, Zq)
    for (Nn, p) in ANGLES:
        n_cases += 1
        F, I_, Ep, Em, co, si = cyclotomic_angle(Nn, p)
        # γ_1, γ_2 は def_gamma1_gamma2_of_theta の定義式。γ_2(-θ) は -θ での定義式（cos(-θ)・sin(-θ) は Euler の式を -θ で）
        g1 = gamma1_by_definition(co, k)
        g2 = gamma2_by_definition(I_, Ep, co, si, k)
        co_m = (Em + Ep) / 2; si_m = (Em - Ep) / (2 * I_)
        g2m = gamma2_by_definition(I_, Em, co_m, si_m, k)
        A = defA(F, I_, Ep, Em, co, si, k)
        tick(A == matrix(F, [[g1, g2], [-g2m, g1]]), "def_gamma1_gamma2_of_theta: A(θ) = [[γ_1, γ_2], [-γ_2(-θ), γ_1]]")
        # 準備の第一の値
        tick(I_ * I_ == -1, "ii = -1")
        tick(Ep * Em == 1, "e_+e_- = 1")
        tick(co + I_ * si == Ep and Em == co - I_ * si, "u + iv = e_+、e_- = u - iv")
        tick(co**2 + si**2 == 1, "u^2 + v^2 = 1")
        tick(QQbar(co) == QQbar(cos(theta_sym(Nn, p))) and QQbar(si) == QQbar(sin(theta_sym(Nn, p))),
             "Euler の式の cos・sin が Sage 組み込みの cos・sin と一致")
        N = g2 * g2.conjugate()
        Px.<x> = PolynomialRing(F)
        Q = Px.quotient(x**2 - N)
        rq = Q(x)
        a0 = k['c1'] * co - k['s1'] * k['c2']
        # 変数の並び: I,EP,EM,C1,S1,C2,C2S,S2S,U,V,A0,G1,G2,G2M,A21,RR_,LP,LM,XX,YY。
        # 一般の (x, y) の鎖（(x - iy)(x + iy)、(x - y)^2）には x = a_0, y = v を入れる。LP・LM はこの主張の鎖に現れない（0 を入れる）。
        vals_F = [I_, Ep, Em, k['c1'], k['s1'], k['c2'], k['c2s'], k['s2s'], co, si, a0, g1, g2, g2m, A[1, 0], F(0), F(0), F(0), a0, si]
        vals_Q = [Q(w) for w in vals_F[:15]] + [rq, Q(0), Q(0), Q(a0), Q(si)]
        for (name, ch) in CHAINS:
            use_r = (name == "第 2 の等式の ℂ の中の鎖")     # r = |γ_2| を含む鎖だけ商環で
            vals = vals_Q if use_r else vals_F
            ev = []
            for (e, _) in ch:
                d = e.denominator()
                if use_r:
                    assert d == 1
                    ev.append(e.numerator()(*vals))
                else:
                    ev.append(e.numerator()(*vals) / d(*vals))
            for j in range(1, len(ev)):
                tick(ev[j - 1] == ev[j], f"{name} 第 {j} 行 = 第 {j+1} 行")
        # 主張
        tick(g1**2 + g2 * g2m == 1, "主張: γ_1(θ)^2 + γ_2(θ)γ_2(-θ) = 1")
        tick(g2 * g2m == -N, "relation_of_gamma_2_general_theta (2): γ_2γ_2(-θ) = -|γ_2|^2（|γ_2|^2 = γ_2 conj(γ_2)）")
        r = AA(QQbar(N)).sqrt()
        assert r >= 0 and r**2 == AA(QQbar(N))
        G1 = AA(QQbar(g1))
        tick(G1**2 == 1 + r**2, "主張: γ_1(θ)^2 = 1 + |γ_2(θ)|^2（AA）")
        tick(G1**2 + AA(QQbar(g2 * g2m)) == 1 and G1**2 != 1 + AA(QQbar(g2 * g2m)) if r != 0 else G1**2 == 1,
             "対照: γ_2(θ) ≠ 0_C なら γ_1^2 は 1 + γ_2(θ)γ_2(-θ)（符号違い）に等しくない。γ_2(θ) = 0_C なら γ_1^2 = 1")
        if g2 == 0:
            n_zero += 1
            tick(k['critical'] and Nn == 1 and p == 0 and g1**2 == 1, "γ_2(θ) = 0_C は臨界点の θ = 0 だけで、そこで γ_1(θ)^2 = 1")

for key, nf in fail.items():
    rep.check(nf == 0, f"{key}（{n_cases} 組のうち不一致 {nf}）")
rep.check(n_cases == len(COUPLINGS) * len(ANGLES), f"組の数 {n_cases}（結合定数 {len(COUPLINGS)} 組 × 角度 {len(ANGLES)} 個）")
rep.check(n_zero == 2, f"γ_2(θ) = 0_C の組（臨界点 (2,3)・(3,2) の θ = 0）を {n_zero} 組含む")
rep.finish()

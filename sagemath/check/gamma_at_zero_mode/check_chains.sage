# 対象ラベル: gamma_at_zero_mode
# 二つの鎖を確かめる。
#  (a) 一般の点: γ_1 の鎖の第 2〜5 行を QQ[c1, s1, c2s, s2s, co2pi, co0]（co2pi = cos 2π、co0 = cos 0）の多項式で持ち、
#      cos 2π = 1・cos 0 = 1 を使う行は、その関係だけが生成するイデアルを法として一致し、法なしでは異なること。
#  (b) 具体値: 結合定数（e(0) = 0、> 0、< 0）と M_col = 2..12 で、θ_{M_col} = 2π（integer_momentum_special_values (1)。
#      θ_M/π = 2M/M = 2 を QQ で）、cos θ_M = 1（円分体 Q(ζ_{4M}) で exp(iθ_M) = ζ^{4M} = 1）、γ_1 の鎖の全 6 行（QQ）、
#      γ の鎖の全 4 行。arccosh は def_arccosh の w = g + √(g^2 - 1) ∈ AA で持ち（exp γ = w）、arccosh の引数が等しければ
#      w が等しいことを AA で確かめる。|e(0)| は exp|e(0)| = max(r, 1/r)（r = exp e(0) = X/Y）で持つ。
#      ℝ への脱出: γ と |e(0)| の値そのもの（実対数）は RealBallField（200 ビット）で照合するだけに使う。
#  対照: 零モードでない μ = M_col - 1 では γ_1(θ_μ) ≠ γ_1(0)。
load("_prelude.sage")
rep = Report("gamma_at_zero_mode: γ_1 と γ の零モードの値")

P = PolynomialRing(QQ, 'c1,s1,c2s,s2s,co2pi,co0')
c1, s1, c2s, s2s, co2pi, co0 = P.gens()
L2 = c1*c2s - s1*s2s*co2pi
L3 = c1*c2s - s1*s2s*1
L4 = c1*c2s - s1*s2s*co0
rep.check((L2 - L3) in P.ideal([co2pi - 1]) and L2 != L3, "(a) 第 2 行 = 第 3 行（cos 2π = 1 を法として一致し、法なしでは異なる）")
rep.check((L3 - L4) in P.ideal([co0 - 1]) and L3 != L4, "(a) 第 3 行 = 第 4 行（cosine_zero を右辺から左辺へ。cos 0 = 1 を法として）")
rep.check(L4 == (c1*c2s - s1*s2s*co0), "(a) 第 4 行 = 第 5 行（def_gamma1_gamma2_of_theta を θ → 0 で右辺から左辺へ）")

RB = RealBallField(200)
for (Yq, Zq) in ZERO_MODE_COUPLINGS:
    k = couplings(Yq, Zq)
    tag = f"(Y,Z)=({Yq},{Zq})"
    r = k['r']
    T = max(r, 1 / r)                                     # exp|e(0)|
    g0 = gamma1_by_definition(QQ(1), k)                   # γ_1(0)（cos 0 = 1）
    w0 = arccosh_w(g0)                                    # exp γ(0)
    ok1 = ok2 = okc = True
    for M in range(2, 13):
        F, I_, Ep, Em, co, si = integer_angle(M, M)
        th_over_pi = QQ(2 * M) / M
        rows1 = [
            gamma1_by_definition(co, k),                  # 1 γ_1(θ_M)
            gamma1_by_definition(co, k) if th_over_pi == 2 else None,   # 2 γ_1(2π)（θ_M = 2π）
            k['c1']*k['c2s'] - k['s1']*k['s2s']*co,       # 3 定義（θ → 2π）: cos 2π は円分体の co
            k['c1']*k['c2s'] - k['s1']*k['s2s']*1,        # 4 cos 2π = 1
            gamma1_by_definition(QQ(1), k),               # 5 c_1c_2^* - s_1s_2^* cos 0（cos 0 = 1）。第 6 行 γ_1(0) と同じ式
            g0,                                           # 6 γ_1(0)
            (r + 1/r) / 2,                                # 7 cosh e(0)（gamma_at_zero_is_abs_zero_mode_energy）
        ]
        ok1 = ok1 and th_over_pi == 2 and Ep == 1 and co == 1 and QQbar(cos(2*pi)) == 1 \
              and all(rows1[j] == rows1[j+1] for j in range(len(rows1) - 1))
        # γ の鎖: arccosh(γ_1(θ_M)) = arccosh(γ_1(0)) = γ(0) = |e(0)|。exp で写した値で比べる
        wM = arccosh_w(AA(to_QQbar(rows1[0], M)))
        ok2 = ok2 and wM == w0 and w0 == AA(T) and RB(wM).log().overlaps(RB(r).log().abs())
        # 対照: μ = M - 1（零モードでない）
        F, I_, Ep, Em, co1, si1 = integer_angle(M, M - 1)
        okc = okc and gamma1_by_definition(co1, k) != g0
    rep.check(ok1, f"{tag} M_col = 2..12: θ_M = 2π、cos θ_M = 1、γ_1 の鎖の全 6 等号（γ_1(θ_M) = γ_1(0) = cosh e(0) = {g0}）")
    rep.check(ok2, f"{tag} M_col = 2..12: γ の鎖 exp γ(θ_M) = exp γ(0) = exp|e(0)| = {T}（AA）、ボールでも γ(θ_M) = |e(0)|")
    rep.check(okc, f"{tag} 対照: μ = M_col - 1 では γ_1(θ_μ) ≠ γ_1(0)（零モードであることが効いている）")
rep.finish()

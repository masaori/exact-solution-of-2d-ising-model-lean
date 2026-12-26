# 対象ラベル: commutator_of_H_minus_and_hat_Z_Y
# 証明の位相の指数積の準備、Step 2（(C)(D)）、Step 3（(A)）、Step 4（(B)）の全ての鎖（境界の二項の鎖を含む）を、行の式どおりに行列を組んで
# 隣り合う行の一致で確かめ、主張 (A)〜(D) を確かめる。
# 行列は円分体 L := QQ(ζ_{4M}) の上に置く（i = ζ_{4M}^{M}）。Z_m・Y_m・H_1^{(-)}・H_2 は本文の成分の式で QQ(i) に作ってから L へ移す。
# 整数運動量の位相 exp(-i(j_R θ_μ)_C) は 1 の冪根 ζ_{4M}^{-4jμ}（_prelude.sage の int_phase）。この表し方は Euler の公式を前提にするので、
# QQbar の 1 の冪根 E（_shared/half_integer_phase_exact.sage）との一致と、本文の exp の部分和に尾の上界を半径として付けたボール
# （body_exp_i_ball）との重なりを別に確かめる。integer_momentum_phase_periodicity（exp(-i(M_R θ_μ)_C) = 1_C）も同じ二つの経路で確かめる。
# 周期的な延長: Y♯_0 := Y_M、Y♯_j := Y_j、Z♯_{M+1} := Z_1、Z♯_j := Z_j（1 ≤ j ≤ M）。
# 対照:
#   - Step 3 の l = 0 と l = M の入れ替えの行は、反周期的な延長 Y♭_0 := -Y_M（(+) の側）では成り立たない
#     （整数運動量では exp(-iMθ_μ) = +1 なので、境界の符号は +Y_M Z_1 でなければ閉じない）
#   - H_1^{(-)} を H_1^{(+)}（境界の項 -Y_M Z_1）に替えると、整数運動量の (A)・(B) が成り立たない
#   - (A) の位相を exp(+iθ_μ) にした式は θ_μ ∉ {0, π} の μ で成り立たない
load("_prelude.sage")


# 準備の鎖の指数を厳密に持つ複素数（QQ(i)）。実数 x の像 x_C は (x, 0) である。
GI = QuadraticField(-1, 'sqrtm1')
I_exact = GI.gen()
CC_exact = lambda x: GI(QQ(x))


def run_chain(lines, label):
    for (n0, v0), (n1, v1) in zip(lines, lines[1:]):
        report(v0 == v1, f"{label}: 「{n0}」=「{n1}」")


for M in range(2, 6):
    L = CyclotomicField(4 * M, 'z')
    zeta = L.gen()
    iL = zeta**M
    assert iL**2 == -1
    n = 2**M

    def toL(A):
        return matrix(L, A.nrows(), A.ncols(), [L(KG(z).list()[0]) + L(KG(z).list()[1]) * iL for z in A.list()])

    def msum(terms):
        out = matrix(L, n, n, 0)
        for T in terms:
            out = out + T
        return out

    comm = lambda X, W: comm_body(X, W)
    Z = {m: toL(jw(M, m, 'z')) for m in range(1, M + 1)}
    Y = {m: toL(jw(M, m, 'y')) for m in range(1, M + 1)}
    H1m, H1p, H2m = toL(H1_minus(M)), toL(H1_plus(M)), toL(H2(M))
    Ysh = lambda l: Y[M] if l == 0 else Y[l]
    Zsh = lambda l: Z[1] if l == M + 1 else Z[l]
    Yflat = lambda l: -Y[M] if l == 0 else Y[l]
    rng = range(1, M + 1)
    for mu in rng:
        ph = lambda s: int_phase(L, zeta, M, mu, s)     # exp(s·i(θ_μ)_C)
        e = lambda j: ph(-j)                            # exp(-i(j θ_μ)_C)
        # 位相の表し方の照合と integer_momentum_phase_periodicity
        for s in (-1, 1, -M, -(M + 1)):
            report(int_phase_qqbar_crosscheck(L, zeta, M, mu, s), f"M={M} mu={mu}: exp({s}iθ) の円分体の値が E と一致")
        report(e(M) == 1 and e(M) != -1, f"M={M} mu={mu}: integer_momentum_phase_periodicity exp(-iMθ_μ) = 1_C（円分体）")
        thb = 2 * PI * RB(theta_over_2pi_int(M, mu))
        eM = body_exp_i_ball(-RB(M) * thb)
        report(eM.contains_exact(1) and not eM.overlaps(CB(-1)), f"M={M} mu={mu}: 本文の exp のボールで exp(-iMθ_μ) ∋ 1、∌ -1")
        report(body_exp_i_ball(-thb).overlaps(qqbar_ball(E(-theta_over_2pi_int(M, mu)))), f"M={M} mu={mu}: 本文の exp(-iθ_μ) のボールが 1 の冪根の値と重なる")
        # 位相の指数積の準備の鎖。実数の引数は θ_μ/(2π) ∈ QQ を単位に持ち、exp((-i)(x)_C) は 1 の冪根 E(-x/(2π))（QQbar）で持つ
        th = theta_over_2pi_int(M, mu)
        for l in range(-1, M + 2):
            run_chain([
                ("(l+1)_R θ", QQ(l + 1) * th),
                ("(l_R + (1_Z)_R)θ", (QQ(l) + QQ(ZZ(1))) * th),
                ("(l_R + 1_R)θ", (QQ(l) + 1) * th),
                ("l_R θ + θ", QQ(l) * th + th),
                ("θ + l_R θ", th + QQ(l) * th),
            ], f"M={M} mu={mu} l={l} 準備 (l+1)_R θ")
            run_chain([
                ("(l-1)_R θ", QQ(l - 1) * th),
                ("-θ + (θ + (l-1)_R θ)", -th + (th + QQ(l - 1) * th)),
                ("-θ + l_R θ", -th + QQ(l) * th),
            ], f"M={M} mu={mu} l={l} 準備 (l-1)_R θ")
            for x, y in ((th, QQ(l) * th), (-th, QQ(l) * th)):
                xC, yC = CC_exact(x), CC_exact(y)
                run_chain([
                    ("(-i)(x+y)_C", -I_exact * CC_exact(x + y)),
                    ("(-i)(x_C + y_C)", -I_exact * (xC + yC)),
                    ("(-i)x_C + (-i)y_C", -I_exact * xC + -I_exact * yC),
                ], f"M={M} mu={mu} l={l} 準備 exp((-i)(x+y)_C) の指数")
                report(E(-(x + y)) == E(-x) * E(-y), f"M={M} mu={mu} l={l} 準備 exp((-i)(x+y)_C) = exp((-i)x_C)exp((-i)y_C)")
                run_chain([
                    ("(-i)(-x)_C", -I_exact * CC_exact(-x)),
                    ("-(i(-x)_C)", -(I_exact * CC_exact(-x))),
                    ("i x_C", I_exact * xC),
                ], f"M={M} mu={mu} l={l} 準備 exp((-i)(-x)_C) の指数")
            run_chain([
                ("exp(-i(l+1)θ)", e(l + 1)),
                ("exp((-i)(θ + l_R θ)_C)", int_phase(L, zeta, M, 1, -(th + QQ(l) * th) * M)),
                ("exp(-iθ)exp(-ilθ)", e(1) * e(l)),
            ], f"M={M} mu={mu} l={l} 準備 exp(-i(l+1)θ)")
            run_chain([
                ("exp(-i(l-1)θ)", e(l - 1)),
                ("exp((-i)(-θ + l_R θ)_C)", int_phase(L, zeta, M, 1, -(-th + QQ(l) * th) * M)),
                ("exp((-i)(-θ)_C)exp(-ilθ)", int_phase(L, zeta, M, 1, -(-th) * M) * e(l)),
                ("exp(iθ)exp(-ilθ)", ph(1) * e(l)),
            ], f"M={M} mu={mu} l={l} 準備 exp(-i(l-1)θ)")
            # 対照: 指数積の符号を逆にすると、θ_μ ∉ {0, π} では成り立たない
            if (2 * mu) % M != 0:
                report(e(l + 1) != ph(1) * e(l), f"M={M} mu={mu} l={l}: 対照 exp(-i(l+1)θ) ≠ exp(iθ)exp(-ilθ)")
        hatZ = body_finite_sum([body_scalar(e(j), Z[j]) for j in rng])     # def_integer_momentum_hatZ（成分の式）
        hatY = body_finite_sum([body_scalar(e(j), Y[j]) for j in rng])
        # Step 2 (C)
        run_chain([
            ("[H_2, Ẑ]", comm(H2m, hatZ)),
            ("[H_2, Σ e_j Z_j]", comm(H2m, msum([e(j) * Z[j] for j in rng]))),
            ("Σ e_j [H_2, Z_j]", msum([e(j) * comm(H2m, Z[j]) for j in rng])),
            ("Σ e_j (-2Y_j)", msum([e(j) * (-2 * Y[j]) for j in rng])),
            ("-2 Σ e_j Y_j", -2 * msum([e(j) * Y[j] for j in rng])),
            ("-2Ŷ", -2 * hatY),
        ], f"M={M} mu={mu} Step 2 (C)")
        # Step 2 (D)
        run_chain([
            ("[H_2, Ŷ]", comm(H2m, hatY)),
            ("[H_2, Σ e_j Y_j]", comm(H2m, msum([e(j) * Y[j] for j in rng]))),
            ("Σ e_j [H_2, Y_j]", msum([e(j) * comm(H2m, Y[j]) for j in rng])),
            ("Σ e_j 2Z_j", msum([e(j) * (2 * Z[j]) for j in rng])),
            ("2 Σ e_j Z_j", 2 * msum([e(j) * Z[j] for j in rng])),
            ("2Ẑ", 2 * hatZ),
        ], f"M={M} mu={mu} Step 2 (D)")
        # Step 3 境界の二項
        run_chain([
            ("exp(-i·0·θ)Y♯_0", e(0) * Ysh(0)),
            ("1·Y♯_0", 1 * Ysh(0)),
            ("1·Y_M", 1 * Y[M]),
            ("exp(-iMθ)Y_M", e(M) * Y[M]),
            ("exp(-iMθ)Y♯_M", e(M) * Ysh(M)),
        ], f"M={M} mu={mu} Step 3 境界の二項")
        report(e(0) * Yflat(0) != e(M) * Yflat(M), f"M={M} mu={mu}: 対照 反周期的な延長では境界の二項が一致しない")
        # Step 3 (A)
        rows_A = [
            ("[H_1^(-), Ẑ]", comm(H1m, hatZ)),
            ("[H_1^(-), Σ e_j Z_j]", comm(H1m, msum([e(j) * Z[j] for j in rng]))),
            ("Σ e_j [H_1^(-), Z_j]", msum([e(j) * comm(H1m, Z[j]) for j in rng])),
            ("Σ e_j 2Y♯_{j-1}", msum([e(j) * (2 * Ysh(j - 1)) for j in rng])),
            ("2 Σ e_j Y♯_{j-1}", 2 * msum([e(j) * Ysh(j - 1) for j in rng])),
            ("2 Σ_{l=0}^{M-1} exp(-i(l+1)θ) Y♯_l", 2 * msum([ph(-(l + 1)) * Ysh(l) for l in range(0, M)])),
            ("2 Σ_{l=0}^{M-1} exp(-iθ)exp(-ilθ) Y♯_l", 2 * msum([(ph(-1) * ph(-l)) * Ysh(l) for l in range(0, M)])),
            ("2exp(-iθ) Σ_{l=0}^{M-1} exp(-ilθ) Y♯_l", 2 * ph(-1) * msum([ph(-l) * Ysh(l) for l in range(0, M)])),
            ("2exp(-iθ) Σ_{l=1}^{M} exp(-ilθ) Y♯_l", 2 * ph(-1) * msum([ph(-l) * Ysh(l) for l in range(1, M + 1)])),
            ("2exp(-iθ) Σ_{l=1}^{M} exp(-ilθ) Y_l", 2 * ph(-1) * msum([ph(-l) * Y[l] for l in range(1, M + 1)])),
            ("2exp(-iθ)Ŷ", body_scalar(2 * ph(-1), hatY)),
        ]
        run_chain(rows_A, f"M={M} mu={mu} Step 3 (A)")
        # 対照: 反周期的な延長では l = 0 と l = M の入れ替えの行が成り立たない
        report(msum([ph(-l) * Yflat(l) for l in range(0, M)]) != msum([ph(-l) * Yflat(l) for l in range(1, M + 1)]),
               f"M={M} mu={mu}: 対照 反周期的な延長では l=0 と l=M の項の入れ替えが成り立たない")
        # Step 4 境界の二項
        run_chain([
            ("exp(-i(M+1)θ)Z♯_{M+1}", e(M + 1) * Zsh(M + 1)),
            ("exp(-iθ)exp(-iMθ)Z♯_{M+1}", (e(1) * e(M)) * Zsh(M + 1)),
            ("exp(-iMθ)exp(-iθ)Z♯_{M+1}", (e(M) * e(1)) * Zsh(M + 1)),
            ("exp(-iMθ)exp(-iθ)Z_1", (e(M) * e(1)) * Z[1]),
            ("1·exp(-iθ)Z_1", (1 * e(1)) * Z[1]),
            ("exp(-iθ)Z_1", e(1) * Z[1]),
            ("exp(-i·1·θ)Z♯_1", e(1) * Zsh(1)),
        ], f"M={M} mu={mu} Step 4 境界の二項")
        # Step 4 (B)
        run_chain([
            ("[H_1^(-), Ŷ]", comm(H1m, hatY)),
            ("[H_1^(-), Σ e_j Y_j]", comm(H1m, msum([e(j) * Y[j] for j in rng]))),
            ("Σ e_j [H_1^(-), Y_j]", msum([e(j) * comm(H1m, Y[j]) for j in rng])),
            ("Σ e_j (-2Z♯_{j+1})", msum([e(j) * (-2 * Zsh(j + 1)) for j in rng])),
            ("-2 Σ e_j Z♯_{j+1}", -2 * msum([e(j) * Zsh(j + 1) for j in rng])),
            ("-2 Σ_{l=2}^{M+1} exp(-i(l-1)θ) Z♯_l", -2 * msum([ph(-(l - 1)) * Zsh(l) for l in range(2, M + 2)])),
            ("-2 Σ_{l=2}^{M+1} exp(iθ)exp(-ilθ) Z♯_l", -2 * msum([(ph(1) * ph(-l)) * Zsh(l) for l in range(2, M + 2)])),
            ("-2exp(iθ) Σ_{l=2}^{M+1} exp(-ilθ) Z♯_l", -2 * ph(1) * msum([ph(-l) * Zsh(l) for l in range(2, M + 2)])),
            ("-2exp(iθ) Σ_{l=1}^{M} exp(-ilθ) Z♯_l", -2 * ph(1) * msum([ph(-l) * Zsh(l) for l in range(1, M + 1)])),
            ("-2exp(iθ) Σ_{l=1}^{M} exp(-ilθ) Z_l", -2 * ph(1) * msum([ph(-l) * Z[l] for l in range(1, M + 1)])),
            ("-2exp(iθ)Ẑ", body_scalar(-2 * ph(1), hatZ)),
        ], f"M={M} mu={mu} Step 4 (B)")
        # 主張 (A)〜(D)（Sage の `*`・`-` の交換子とも一致）
        report(comm(H1m, hatZ) == 2 * ph(-1) * hatY == H1m * hatZ - hatZ * H1m, f"M={M} mu={mu}: (A)")
        report(comm(H1m, hatY) == -2 * ph(1) * hatZ == H1m * hatY - hatY * H1m, f"M={M} mu={mu}: (B)")
        report(comm(H2m, hatZ) == -2 * hatY == H2m * hatZ - hatZ * H2m, f"M={M} mu={mu}: (C)")
        report(comm(H2m, hatY) == 2 * hatZ == H2m * hatY - hatY * H2m, f"M={M} mu={mu}: (D)")
        # 対照
        report(comm(H1p, hatZ) != 2 * ph(-1) * hatY and comm(H1p, hatY) != -2 * ph(1) * hatZ,
               f"M={M} mu={mu}: 対照 H_1^(+)（境界の項 -Y_M Z_1）では (A)・(B) が成り立たない")
        if (2 * mu) % M != 0:
            report(comm(H1m, hatZ) != 2 * ph(1) * hatY, f"M={M} mu={mu}: 対照 (A) の位相を exp(+iθ) にすると成り立たない")
    print(f"M={M}: Step 2〜4 の全ての鎖と (A)〜(D) を確かめた")

print("RESULT: PASS")

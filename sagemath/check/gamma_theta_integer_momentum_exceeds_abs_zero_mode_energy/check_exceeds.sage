# 対象ラベル: gamma_theta_integer_momentum_exceeds_abs_zero_mode_energy。
# e(0) の三つの符号の結合定数（ZERO_MODE_COUPLINGS）と M_col = 2..8、μ ∈ {1, …, M_col − 1} で確かめる。
#  準備: s_1 s_2^* > 0、γ_1(0) ≥ 1、γ_1(θ_μ) ≥ 1。
#  Step 1: cos θ_μ < 1、μ/M_col ∉ ℤ。
#  Step 2: cosh|e(0)| = cosh γ(0) = γ_1(0) = c_1c_2^* − s_1s_2^*·1 < c_1c_2^* − s_1s_2^* cos θ_μ = γ_1(θ_μ) = cosh γ(θ_μ)。
#          実対数を避け、exp(|e(0)|) = R := max(X/Y, Y/X)、exp(γ(θ)) = w(θ) := def_arccosh の γ_1 + √(γ_1² − 1) で持つ
#          （cosh t = (e^t + e^{−t})/2）。
#  Step 3: γ(θ_μ) > |e(0)| ⟺ w(θ_μ) > R、|e(0)| ≥ e(0) ⟺ R ≥ X/Y（exp は狭義単調増加）。
#  否定コントロール: 零モード μ = M_col（θ = 2π）では cos θ = 1 で w = R、狭義の不等号は成り立たない。
load("../gamma_2_theta_integer_momentum_nonzero/_prelude.sage")

rep = Report("gamma_theta_integer_momentum_exceeds_abs_zero_mode_energy")
coshw = lambda w: (w + 1 / w) / 2
chain_ok = lambda rows: all(rows[j] == rows[j + 1] for j in range(len(rows) - 1))
for (Y, Z) in ZERO_MODE_COUPLINGS:
    k = couplings(Y, Z)
    r = AA(k['r']); R = max(r, 1 / r)
    g10 = k['c1'] * k['c2s'] - k['s1'] * k['s2s'] * 1
    w0 = arccosh_w(g10)
    ok_prep = k['s1'] * k['s2s'] > 0 and g10 >= 1
    ok_zero = w0 == R and coshw(R) == g10
    for M in range(2, 9):
        okA = ok_prep; ok1 = True; ok2 = ok_zero; ok3 = True
        for mu in range(1, M):
            F, I_, Ep, Em, co, si = integer_angle(M, mu)
            c = AA(to_QQbar(co, M))
            ok1 = ok1 and c < 1 and c == AA(cos(2 * pi * mu / M)) and not (QQ(mu) / M in ZZ)
            g1 = AA(to_QQbar(gamma1_by_definition(co, k), M))
            okA = okA and g1 >= 1
            w = arccosh_w(g1)
            rows = [coshw(R), coshw(w0), AA(g10), AA(k['c1'] * k['c2s'] - k['s1'] * k['s2s'] * 1)]
            ok2 = ok2 and chain_ok(rows) and rows[-1] < g1 and g1 == coshw(w)
            ok3 = ok3 and w > R and R >= r
        tag = f"Y={Y}, Z={Z}, M={M}（exp(e(0)) = {k['r']}）"
        rep.check(okA, f"{tag}: 準備 s_1s_2^* > 0、γ_1 ≥ 1")
        rep.check(ok1, f"{tag}: Step 1 cos θ_μ < 1、μ/M ∉ ℤ（μ = 1..M−1）")
        rep.check(ok2, f"{tag}: Step 2 cosh|e(0)| = … = γ_1(0) < γ_1(θ_μ) = cosh γ(θ_μ)")
        rep.check(ok3, f"{tag}: Step 3 exp(γ(θ_μ)) > exp(|e(0)|) ≥ exp(e(0))")
        Fm, Im, Epm, Emm, com, sim = integer_angle(M, M)
        wM = arccosh_w(AA(to_QQbar(gamma1_by_definition(com, k), M)))
        rep.check(AA(to_QQbar(com, M)) == 1 and wM == R and not (wM > R),
                  f"{tag}: 否定コントロール: 零モード θ = 2π では γ = |e(0)|（狭義の不等号は外れる）")
rep.finish()

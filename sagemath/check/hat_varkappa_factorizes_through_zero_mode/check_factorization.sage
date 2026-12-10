# 対象ラベル: hat_varkappa_factorizes_through_zero_mode。
# ε̂_μ = γ(θ_μ)（μ < M_col）・e(0)（μ = M_col）を exp(ε̂_μ) = w_μ ∈ AA で厳密に持ち、M_col = 2, 3, 4、e(0) > 0・< 0・= 0 で確かめる。
#  (1) の鎖: ϰ̂ = P Π_{μ=1}^{M} 2sinh(ε̂_μ/2) = P((Π_{μ=1}^{M−1} 2sinh(ε̂_μ/2))·2sinh(ε̂_M/2)) = …（γ(θ_μ)・e(0) へ置き換え）
#           = (P Π_{μ=1}^{M−1} 2sinh(γ(θ_μ)/2))·2sinh(e(0)/2) = ϰ̂°·2sinh(e(0)/2)。exp(e(0)/2) = √(X/Y)。
#  (2) の 5 つの鎖: μ < M_col で γ(θ_μ) > 0（w_μ > 1）、γ(θ_μ)/2 > 0、sinh(γ(θ_μ)/2) > 0、2sinh(γ(θ_μ)/2) > 0、積 > 0、ϰ̂° > 0。
#  対照: ϰ̂ 自身の符号は e(0) の符号に等しい（e(0) = 0 では ϰ̂ = 0）。(+) の側のように ϰ̂ > 0 とは言えない。
load("../../_shared/minus_sector_selection_rule.sage")

rep = Report("hat_varkappa_factorizes_through_zero_mode")
for S in all_sel():
    M = S.M
    eh = AA(S.r0).sqrt()
    tsh = lambda m: S.two_sinh_half(m)
    rows = [S.kappa(),
            S.P * prod(tsh(m) for m in range(1, M + 1)),
            S.P * (prod(tsh(m) for m in range(1, M)) * tsh(M)),
            S.P * (prod(tsh(m) for m in range(1, M)) * (eh - 1 / eh)),
            (S.P * prod(tsh(m) for m in range(1, M))) * (eh - 1 / eh),
            S.kappa_circ() * (eh - 1 / eh)]
    rep.check(chain_ok(rows) and S.sw[M] == eh, f"{S.tag()}: (1) ϰ̂ = ϰ̂°·2sinh(e(0)/2) の鎖の 6 行")
    ok2 = all(S.w[m] > 1 and S.sw[m] > 1 and tsh(m) > 0 for m in range(1, M))
    ok2 = ok2 and prod(tsh(m) for m in range(1, M)) > 0 and S.P > 0 and S.kappa_circ() > 0
    rep.check(ok2, f"{S.tag()}: (2) γ(θ_μ) > 0（μ < M）、各因子 > 0、ϰ̂° > 0")
    rep.check(sign(S.kappa()) == sign(S.r0 - 1), f"{S.tag()}: 対照: sign ϰ̂ = sign e(0)")
rep.finish()

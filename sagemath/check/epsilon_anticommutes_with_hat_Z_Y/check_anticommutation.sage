# 対象ラベル: epsilon_anticommutes_with_hat_Z_Y。
# 証明の行を厳密計算で確かめる。範囲は M_col = 2, 3, 4、(3)(4) は e(0) > 0・< 0・= 0 の 3 組。
#  (1) ε・Z_j・Y_j は本文の定め方（_shared/pauli_sites_exact.sage の epsilon・jw。成分は Q(i)）で εW_j = −(W_jε)。
#  (2) 円分体 Q(ζ_{4M}) の上で、Ŵ_μ = Σ_j c_j W_j（c_j = exp(−i(jθ_μ)) = ζ_M^{−jμ}）であることと、証明の 9 行の鎖の各行。
#  (3) 数体 K の上で εψ̂†_μ = ε(u^-Ẑ + hŶ) = u^-(εẐ) + h(εŶ) = u^-(−Ẑε) + h(−Ŷε) = −(ψ̂†_με)、ψ̂_μ も同じ。
#  (4) εn̂_μ = ε(ψ̂†_μψ̂_μ̄) = (−ψ̂†_με)ψ̂_μ̄ = −ψ̂†_μ(εψ̂_μ̄) = ψ̂†_μψ̂_μ̄ε = n̂_με、全 ϵ で εQ̂_ϵ = Q̂_ϵε。
#  否定コントロール: εẐ_μ = Ẑ_με・εψ̂_μ = ψ̂_με は成り立たない。
load("../../_shared/minus_sector_selection_rule.sage")

rep = Report("epsilon_anticommutes_with_hat_Z_Y")
for M in MS:
    E = epsilon(M)
    ok = all(body_product(E, jw(M, j, a)) == body_negation(body_product(jw(M, j, a), E)) for j in range(1, M + 1) for a in ('z', 'y'))
    rep.check(ok, f"M={M}: (1) εZ_j = −(Z_jε)、εY_j = −(Y_jε)（全 j）")
    Fc = CyclotomicField(4 * M); z4 = Fc.gen()
    hom = KG.hom([z4**M])
    toF = lambda A: A.apply_map(hom, Fc)
    EF = toF(E)
    Zh, Yh = hat_ZY_over(M, Fc)
    ok_def = True; ok_chain = True; ok_neg = True
    for mv in range(1, M + 1):
        for (Wh, a) in ((Zh[mv], 'z'), (Yh[mv], 'y')):
            Ws = {j: toF(jw(M, j, a)) for j in range(1, M + 1)}
            c = {j: z4**(-4 * j * mv) for j in range(1, M + 1)}           # ζ_M^{−jμ} = exp(−i jθ_μ)
            ok_def = ok_def and Wh == sum(c[j] * Ws[j] for j in range(1, M + 1))
            rows = [EF * Wh,
                    EF * sum(c[j] * Ws[j] for j in range(1, M + 1)),
                    sum(EF * (c[j] * Ws[j]) for j in range(1, M + 1)),
                    sum(c[j] * (EF * Ws[j]) for j in range(1, M + 1)),
                    sum(c[j] * (-(Ws[j] * EF)) for j in range(1, M + 1)),
                    sum(-(c[j] * (Ws[j] * EF)) for j in range(1, M + 1)),
                    sum(-((c[j] * Ws[j]) * EF) for j in range(1, M + 1)),
                    -sum((c[j] * Ws[j]) * EF for j in range(1, M + 1)),
                    -(sum(c[j] * Ws[j] for j in range(1, M + 1)) * EF),
                    -(Wh * EF)]
            ok_chain = ok_chain and chain_ok(rows)
            ok_neg = ok_neg and EF * Wh != Wh * EF
    rep.check(ok_def, f"M={M}: (2) Ŵ_μ = Σ_j c_j W_j（c_j = exp(−i jθ_μ)。Ẑ・Ŷ、全 μ）")
    rep.check(ok_chain, f"M={M}: (2) 証明の鎖の 10 行が隣どうし等しい（Ẑ・Ŷ、全 μ）")
    rep.check(ok_neg, f"M={M}: 否定コントロール: εẐ_μ ≠ Ẑ_με、εŶ_μ ≠ Ŷ_με")

for S in all_sel():
    e = S.eps; ok3 = True; ok4 = True; okneg = True
    for mv in range(1, S.M + 1):
        um, up, h = S.coef[mv]
        for (u, Op) in ((um, S.psd[mv]), (up, S.ps[mv])):
            rows = [e * Op, e * (u * S.Z[mv] + h * S.Y[mv]), u * (e * S.Z[mv]) + h * (e * S.Y[mv]),
                    u * (-(S.Z[mv] * e)) + h * (-(S.Y[mv] * e)), -((u * S.Z[mv] + h * S.Y[mv]) * e), -(Op * e)]
            ok3 = ok3 and chain_ok(rows)
            okneg = okneg and e * Op != Op * e
        b = S.bar[mv]
        rows = [e * S.nop[mv], e * (S.psd[mv] * S.ps[b]), (e * S.psd[mv]) * S.ps[b], (-(S.psd[mv] * e)) * S.ps[b],
                -(S.psd[mv] * (e * S.ps[b])), -(S.psd[mv] * (-(S.ps[b] * e))), (S.psd[mv] * S.ps[b]) * e, S.nop[mv] * e]
        ok4 = ok4 and chain_ok(rows)
    ok4 = ok4 and all(e * S.Qs[w] == S.Qs[w] * e for w in S.words)
    rep.check(ok3, f"{S.tag()}: (3) εψ̂†_μ = −(ψ̂†_με)、εψ̂_μ = −(ψ̂_με) の鎖（全 μ）")
    rep.check(ok4, f"{S.tag()}: (4) εn̂_μ = n̂_με の鎖（全 μ）と εQ̂_ϵ = Q̂_ϵε（全 ϵ）")
    rep.check(okneg, f"{S.tag()}: 否定コントロール: εψ̂†_μ ≠ ψ̂†_με、εψ̂_μ ≠ ψ̂_με")
rep.finish()

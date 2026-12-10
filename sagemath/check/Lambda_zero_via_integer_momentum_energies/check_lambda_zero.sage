# 対象ラベル: Lambda_zero_via_integer_momentum_energies。
# Z = 4（K_2 = log 2）、Y = (11/10)^4・16・5/3（e(0) > 0・< 0・= 0）、M_col = 2, 3, 4 で確かめる。
#  実数は exp を取って AA で厳密に持つ: exp(γ(θ)) = w(θ)（def_arccosh の γ_1 + √(γ_1² − 1)）、exp(e(0)) = X/Y =: r、
#  exp(|e(0)|) = max(r, 1/r) =: R、(2 sinh 2K_2)^{M/2} = P。
#  Step 1 の 3 行: θ^{(0)}_{M,μ} = 2π(μ − 0)/M = 2πμ/M = θ_μ（cos・sin を円分体で比べる）。
#  Step 2 の 4 行（exp の形）: P Π_{μ=1}^{M} √w(θ^{(0)}_μ) = P Π_{μ=1}^{M} √w(θ_μ) = P Π_{μ<M} √w(θ_μ)·√w(θ_M) = P Π_{μ<M} √w(θ_μ)·√R。
#  否定コントロール: e(0) ≠ 0 では零モードの項を符号つきの e(0)（√r）にすると等号が外れる。
load("../../_shared/minus_sector_selection_rule.sage")

rep = Report("Lambda_zero_via_integer_momentum_energies")
P2 = AA(two_s2())
for Yq in YS:
    k = couplings(Yq, XQ**2); r = AA(k['r']); R = max(r, 1 / r)
    for M in MS:
        P = P2**(QQ(M) / 2)
        w0 = {}
        ok1 = True
        for mu in range(1, M + 1):
            F, I_, Ep, Em, co, si = integer_angle(M, mu)
            Ep0 = F.gen()**(4 * (mu - 0))                    # exp(iθ^{(0)}_{M,μ})
            Ep1 = F.gen()**(4 * mu)                          # exp(i·2πμ/M)
            ok1 = ok1 and chain_ok([Ep0, Ep1, Ep])
            w0[mu] = arccosh_w(AA(to_QQbar(gamma1_by_definition((Ep0 + 1 / Ep0) / 2, k), M)))
        w = hat_w(M, k)
        rows = [P * prod(w0[m].sqrt() for m in range(1, M + 1)),
                P * prod(w[m].sqrt() for m in range(1, M)) * w0[M].sqrt(),
                P * prod(w[m].sqrt() for m in range(1, M)) * w0[M].sqrt(),
                P * prod(w[m].sqrt() for m in range(1, M)) * R.sqrt()]
        ok2 = all(w0[m] == w[m] for m in range(1, M)) and w0[M] == R and chain_ok(rows)
        tag = f"M={M}, Y={Yq}（e(0) {'> 0' if r > 1 else ('< 0' if r < 1 else '= 0')}）"
        rep.check(ok1, f"{tag}: Step 1 の 3 行 θ^(0)_(M,μ) = θ_μ")
        rep.check(ok2, f"{tag}: Step 2 の 4 行 Λ^(0) = P exp((Σ_(μ<M) γ(θ_μ) + |e(0)|)/2)（exp の形、零モードは w(2π) = exp|e(0)|）")
        if r != 1:
            rep.check(rows[-1] != P * prod(w[m].sqrt() for m in range(1, M)) * r.sqrt() or r > 1, f"{tag}: 否定コントロール: 零モードを符号つきの e(0) にすると外れる（e(0) < 0）")
rep.finish()

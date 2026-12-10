# 対象ラベル: value_of_max_odd_sector_eigenvalue_of_V_minus。
# Z = 4（K_2 = log 2）、Y = (11/10)^4・16・5/3（e(0) > 0・< 0・= 0）、M_col = 2, 3, 4 で確かめる。
#  実数は exp を取って AA で厳密に持つ: exp(γ(θ)) = w(θ)（def_arccosh の γ_1 + √(γ_1² − 1)）、exp(e(0)) = X/Y =: r、
#  exp(|e(0)|) = max(r, 1/r) =: R、(2 sinh 2K_2)^{M/2} = P。
#  Step 1: θ^{(0)}_{M,μ} = 2π(μ − 0)/M = θ_μ（cos・sin を円分体で比べる）。
#  Step 2: Π_{μ=1}^{M} w(θ^{(0)}_μ) = Π_{μ<M} w(θ_μ) · R（零モードの w(2π) = R）。
#  (1) Λ^{(0)} := P Π_{μ=1}^{M} √w(θ^{(0)}_μ)（def_Lambda_delta_M の定め方）= P Π_{μ<M}√w(θ_μ)·√R。
#  Step 3: exp(ĝ(ϵ°)) = Π_{μ<M} √w(θ_μ) · r^{−1/2}。
#  (2) Λ̂_{ϵ°} = P exp(ĝ(ϵ°)) = Λ^{(0)} · (rR)^{−1/2}。 (3) e(0) ≤ 0 なら Λ^{(0)}、e(0) ≥ 0 なら Λ^{(0)}/r。
#  _shared の Sel（V^(−) の検算と同じ Λ̂_ϵ）の Λ̂_{ϵ°} とも比べる。
#  否定コントロール: e(0) > 0 では Λ̂_{ϵ°} ≠ Λ^{(0)}（係数 exp(−e(0)) が要る）。
load("../../_shared/minus_sector_selection_rule.sage")

rep = Report("value_of_max_odd_sector_eigenvalue_of_V_minus")
P2 = AA(two_s2())
for Yq in YS:
    k = couplings(Yq, XQ**2); r = AA(k['r']); R = max(r, 1 / r)
    for M in MS:
        P = P2**(QQ(M) / 2)
        w0 = {}
        ok1 = True
        for mu in range(1, M + 1):
            F, I_, Ep, Em, co, si = integer_angle(M, mu)
            # θ^{(0)}_{M,μ} = 2π(μ − 0)/M: exp(iθ) = ζ_{4M}^{4(μ − 0)}
            Ep0 = F.gen()**(4 * (mu - 0))
            ok1 = ok1 and Ep0 == Ep
            w0[mu] = arccosh_w(AA(to_QQbar(gamma1_by_definition((Ep0 + 1 / Ep0) / 2, k), M)))
        w = hat_w(M, k)
        ok2 = all(w0[m] == w[m] for m in range(1, M)) and w0[M] == R and prod(w0.values()) == prod(w[m] for m in range(1, M)) * R
        L0 = P * prod(w0[m].sqrt() for m in range(1, M + 1))
        ok_1 = L0 == P * prod(w[m].sqrt() for m in range(1, M)) * R.sqrt()
        expg = prod(w[m].sqrt()**(2 * 1 - 1) for m in range(1, M)) * w[M].sqrt()**(2 * 0 - 1)
        ok3 = w[M] == r and expg == prod(w[m].sqrt() for m in range(1, M)) / r.sqrt()
        Lc = P * expg
        ok_2 = Lc == L0 / (r * R).sqrt()
        ok_3 = (r > 1 or Lc == L0) and (r < 1 or Lc == L0 / r)
        S = Sel(M, Yq)
        ok_2 = ok_2 and S.Lam(tuple([1] * (M - 1) + [0])) == Lc
        tag = f"M={M}, Y={Yq}（e(0) {'> 0' if r > 1 else ('< 0' if r < 1 else '= 0')}）"
        rep.check(ok1, f"{tag}: Step 1 θ^(0)_(M,μ) = θ_μ")
        rep.check(ok2, f"{tag}: Step 2 Σγ(θ^(0)) = S° + |e(0)|（exp の形）")
        rep.check(ok_1, f"{tag}: (1) Λ^(0) = (2 sinh 2K_2)^(M/2) exp((S° + |e(0)|)/2)")
        rep.check(ok3, f"{tag}: Step 3 ĝ(ϵ°) = S°/2 − e(0)/2（exp の形）")
        rep.check(ok_2, f"{tag}: (2) Λ̂_(ϵ°) = Λ^(0) exp(−(e(0) + |e(0)|)/2)" + "（Sel の Λ̂ とも一致）")
        rep.check(ok_3, f"{tag}: (3) 符号ごとの値")
        if r > 1:
            rep.check(Lc != L0, f"{tag}: 否定コントロール: e(0) > 0 では Λ̂_(ϵ°) ≠ Λ^(0)")
rep.finish()

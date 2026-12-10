# 対象ラベル: value_of_max_odd_sector_eigenvalue_of_V_minus。
# Z = 4（K_2 = log 2）、Y = (11/10)^4・16・5/3（e(0) > 0・< 0・= 0）、M_col = 2, 3, 4 で確かめる。
#  実数は exp を取って AA で厳密に持つ: exp(γ(θ)) = w(θ)、exp(e(0)) = X/Y =: r、exp(|e(0)|) = max(r, 1/r) =: R、(2 sinh 2K_2)^{M/2} = P。
#  Λ^{(0)} は Lambda_zero_via_integer_momentum_energies の右辺 P Π_{μ<M}√w(θ_μ)·√R。
#  Step 1 の 13 行: ĝ(ϵ°) の各行を「零モード以外の γ(θ_μ) の係数」と「e(0) の係数」の有理数の組で比べ、exp(ĝ(ϵ°)) = Π_{μ<M} √w(θ_μ) · r^{−1/2} も確かめる。
#  (1) の 8 行: exp の形で P exp(ĝ(ϵ°)) = … = Λ^{(0)} (rR)^{−1/2}。_shared の Sel（V^(−) の検算と同じ Λ̂_ϵ）の Λ̂_{ϵ°} とも比べる。
#  (2): e(0) + |e(0)| = 0 の二つの鎖（e(0) < 0・= 0、exp の形で rR = 1）と、e(0) ≤ 0 の 6 行、e(0) ≥ 0 の 7 行。
#  否定コントロール: e(0) > 0 では Λ̂_{ϵ°} ≠ Λ^{(0)}（係数 exp(−e(0)) が要る）。
load("../../_shared/minus_sector_selection_rule.sage")

rep = Report("value_of_max_odd_sector_eigenvalue_of_V_minus")
P2 = AA(two_s2())
h = QQ(1) / 2
# Step 1 の各行の（零モード以外の γ の係数、e(0) の係数）
coef = [(1 - h, 0 - h), (1 - h, 0 - h), (1 - h, 0 - h), (1 - h, 0 - h), (h, 0 - h), (h, 0 - h), (h, 0 - h), (h, 0 - h),
        (h, 0 + (-h)), (h, -h), (h, -(1 * h)), (h, -(h * 1)), (h, h * 0 - h)]
rep.check(chain_ok(coef) and coef[-1] == (h, -h), "Step 1 の 13 行の係数（1 − 1/2 = 1/2、0 − 1/2 = 0 + (−1/2) = −1/2）")
for Yq in YS:
    k = couplings(Yq, XQ**2); r = AA(k['r']); R = max(r, 1 / r)
    for M in MS:
        P = P2**(QQ(M) / 2)
        w = hat_w(M, k)
        W = prod(w[m].sqrt() for m in range(1, M))           # exp(S°/2)
        L0 = P * W * R.sqrt()                                 # Lambda_zero_via_integer_momentum_energies
        expg = prod(w[m].sqrt()**(2 * 1 - 1) for m in range(1, M)) * w[M].sqrt()**(2 * 0 - 1)
        ok1 = w[M] == r and expg == W / r.sqrt()
        rows = [P * expg, P * (W / r.sqrt()), P * ((W * R.sqrt()) / (r * R).sqrt()), P * ((W * R.sqrt()) * (1 / (r * R).sqrt())),
                (P * (W * R.sqrt())) / (r * R).sqrt(), (P * (W * R.sqrt())) / (r * R).sqrt(), (P * W * R.sqrt()) / (r * R).sqrt(), L0 / (r * R).sqrt()]
        Lc = P * expg
        ok_1 = chain_ok(rows) and Sel(M, Yq).Lam(tuple([1] * (M - 1) + [0])) == Lc
        tag = f"M={M}, Y={Yq}（e(0) {'> 0' if r > 1 else ('< 0' if r < 1 else '= 0')}）"
        rep.check(ok1, f"{tag}: Step 1 exp(ĝ(ϵ°)) = exp(S°/2 − e(0)/2)")
        rep.check(ok_1, f"{tag}: (1) の 8 行 Λ̂_(ϵ°) = Λ^(0) exp(−(e(0) + |e(0)|)/2)（Sel の Λ̂ とも一致）")
        if r < 1:
            rep.check(chain_ok([r * R, r * (1 / r), AA(1)]), f"{tag}: (2) e(0) < 0 で e(0) + |e(0)| = e(0) + (−e(0)) = 0（exp の形）")
        if r == 1:
            rep.check(chain_ok([r * R, r * r, AA(1) * AA(1), AA(1)]), f"{tag}: (2) e(0) = 0 で e(0) + |e(0)| = e(0) + e(0) = 0 + 0 = 0（exp の形）")
        if r <= 1:
            rows2 = [Lc, L0 / (r * R).sqrt(), L0 / AA(1)**h, L0 / AA(1), L0 * AA(1), L0 * 1, L0]
            rep.check(chain_ok(rows2), f"{tag}: (2) e(0) ≤ 0 の鎖の 6 行 Λ̂_(ϵ°) = Λ^(0)")
        if r >= 1:
            rows3 = [Lc, L0 / (r * R).sqrt(), L0 / (r * r).sqrt(), L0 / (r**2).sqrt(), L0 / (r**(h * 2)), L0 / (r**(2 * h)), L0 / r**1, L0 / r]
            rep.check(chain_ok(rows3), f"{tag}: (2) e(0) ≥ 0 の鎖の 7 行 Λ̂_(ϵ°) = Λ^(0) exp(−e(0))")
        if r > 1:
            rep.check(Lc != L0, f"{tag}: 否定コントロール: e(0) > 0 では Λ̂_(ϵ°) ≠ Λ^(0)")
rep.finish()

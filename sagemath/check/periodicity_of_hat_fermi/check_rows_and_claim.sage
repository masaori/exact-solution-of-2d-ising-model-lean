# 対象ラベル: periodicity_of_hat_fermi
#  結合定数（臨界点・e(0) の符号を含む）と M_col = 2..6、μ ∈ M̂ = {1,…,M_col} の全組で、円分体 Q(ζ_{4M}) と AA の厳密計算により
#   - μ ∈ M̂° の角度の鎖: θ_κ = (-θ_λ) + 2π（κ = M_col - λ）を exp(iθ_κ) = exp(-iθ_λ)·exp(2πi) で。
#   - 周期性（periodicity_of_check_fermi (1)、k = 1）: γ_1・γ_2 の定義に exp(i(θ + 2π)) = exp(iθ) を入れたものが元の値と一致。
#   - 主張の 4 式: γ_2(θ_μ̄) = γ_2(-θ_μ)、γ_2(-θ_μ̄) = γ_2(θ_μ)、γ_1(θ_μ̄) = γ_1(θ_μ)、γ(θ_μ̄) = γ(θ_μ)（exp γ = arccosh の w で）。
#   - 零モード: μ̄ = μ = M_col で γ_2(θ_M) = γ_2(-θ_M) = i sinh e(0)。
#  対照: 共役添字を (+) の側の M_col + 1 - μ に取り違えると γ_2(θ_{M+1-μ}) ≠ γ_2(-θ_μ) となる組がある。
load("../gamma_2_theta_integer_momentum_nonzero/_prelude.sage")
rep = Report("periodicity_of_hat_fermi")
def bar(M, mu):
    return M - mu if mu < M else M
def vals(M, mu, k):
    F, I_, Ep, Em, co, si = integer_angle(M, mu)
    return F, I_, Ep, gamma1_by_definition(co, k), gamma2_by_definition(I_, Ep, co, si, k)
wrong = 0
for (Yv, Zv) in COUPLINGS + ZERO_MODE_COUPLINGS[2:4]:
    k = couplings(Yv, Zv)
    for M in range(2, 7):
        ok_angle = ok_per = ok_claim = True
        for mu in range(1, M + 1):
            nu = bar(M, mu)
            F, I_, Ep_mu, g1_mu, g2_mu = vals(M, mu, k)
            _, _, Ep_nu, g1_nu, g2_nu = vals(M, nu, k)
            _, _, _, g1_mmu, g2_mmu = vals(M, -mu, k)
            _, _, _, _, g2_mnu = vals(M, -nu, k)
            if mu < M:
                ok_angle &= (Ep_nu == (1/Ep_mu) * F.gen()**(4*M))          # exp(iθ_ν) = exp(-iθ_μ) exp(2πi)
                ok_angle &= (1/Ep_nu * F.gen()**(4*M) == Ep_mu)             # (λ, κ) → (ν, μ)
                # periodicity_of_check_fermi (1) at θ = -θ_μ, -θ_ν with k = 1: exp(i(θ+2π)) = exp(iθ) を入れて同じ値
                for t in (-mu, -nu):
                    F1, I1, Ep1, Em1, co1, si1 = integer_angle(M, t)
                    Ep_sh = Ep1 * F1.gen()**(4*M); co_sh = (Ep_sh + 1/Ep_sh)/2; si_sh = (Ep_sh - 1/Ep_sh)/(2*I1)
                    ok_per &= gamma2_by_definition(I1, Ep_sh, co_sh, si_sh, k) == gamma2_by_definition(I1, Ep1, co1, si1, k)
                    ok_per &= gamma1_by_definition(co_sh, k) == gamma1_by_definition(co1, k)
            w_nu = arccosh_w(to_QQbar(g1_nu, M)); w_mu = arccosh_w(to_QQbar(g1_mu, M))
            ok_claim &= (g2_nu == g2_mmu) and (g2_mnu == g2_mu) and (g1_nu == g1_mu) and (w_nu == w_mu)
            if mu == M:
                sh = (k['r'] - 1/k['r'])/2
                ok_claim &= (g2_mu == I_*sh) and (g2_mmu == I_*sh)
            nw = M + 1 - mu
            _, _, _, _, g2_w = vals(M, nw, k)
            if g2_w != g2_mmu:
                wrong += 1
        rep.check(ok_angle, f"(Y,Z)=({Yv},{Zv}), M={M}: μ ∈ M̂° の角度の鎖（(μ,ν) と (ν,μ)）")
        rep.check(ok_per, f"(Y,Z)=({Yv},{Zv}), M={M}: periodicity_of_check_fermi (1) を θ = -θ_μ, -θ_ν、k = 1 で")
        rep.check(ok_claim, f"(Y,Z)=({Yv},{Zv}), M={M}: 主張の 4 式（全 μ ∈ M̂、零モードを含む）")
rep.check(wrong > 0, f"対照: 共役添字を M_col+1-μ に取り違えると γ_2(θ_{{M+1-μ}}) ≠ γ_2(-θ_μ) となる組が {wrong} 個ある")
rep.finish()

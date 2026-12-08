# 対象ラベル: hat_number_operators_commute
#  M_col = 2, 3, 4 と e(0) > 0・< 0・= 0 の全ての組、μ ≠ ν の全ての組 (μ, ν) ∈ M̂^2 で、ψ̂ を def_hat_fermi どおりに作った数体の行列として
#   Step 1: δ_{ν̄,μ̄} = δ_{μ,ν} = 0（添字の計算）、4 つの反交換子 [ψ̂†_μ, ψ̂†_ν]_+、[ψ̂†_μ, ψ̂_{ν̄}]_+、[ψ̂_{μ̄}, ψ̂†_ν]_+、[ψ̂_{μ̄}, ψ̂_{ν̄}]_+
#           が O（第 3 のものは鎖の 7 行）、XW = −(WX)（X ∈ {ψ̂†_μ, ψ̂_{μ̄}}、W ∈ {ψ̂†_ν, ψ̂_{ν̄}}）。
#   Step 2: X n̂_ν の鎖の 10 行と主張 (1)。
#   Step 3: n̂_μ n̂_ν の鎖の 7 行と主張 (2)。
#  ν = μ̄ の対、自己共役の添字（零モード・M_col 偶数の μ = M_col/2）を含む組を別に数える。
#  対照: ν = μ では ψ̂†_μ n̂_μ ≠ n̂_μ ψ̂†_μ（μ ≠ ν の仮定が要る）。
load("../def_hat_number_operator/_prelude.sage")
rep = Report("hat_number_operators_commute")
acomm = lambda X, W: X*W + W*X
kd = lambda i, j: 1 if i == j else 0
n_pair = n_selfpair = 0
for (M, name, H) in all_settings():
    I = H.I; O = H.O; bar = H.bar; nop = H.nop
    ok1 = ok2 = ok3 = True
    for mv in range(1, M + 1):
        for nv in range(1, M + 1):
            if mv == nv:
                continue
            if nv == bar[mv]:
                n_pair += 1
            if bar[mv] == mv or bar[nv] == nv:
                n_selfpair += 1
            d = kd(bar[nv], bar[mv])
            ok1 &= d == kd(mv, nv) == 0
            Dm, Pm, Dn, Pn = H.psd[mv], H.ps[bar[mv]], H.psd[nv], H.ps[bar[nv]]
            ok1 &= acomm(Dm, Dn) == O
            ok1 &= chain_ok([acomm(Dm, Pn), d*I, 0*I, O])
            ok1 &= chain_ok([acomm(Pm, Dn), Pm*Dn + Dn*Pm, Dn*Pm + Pm*Dn, acomm(Dn, Pm), kd(bar[mv], bar[nv])*I, d*I, 0*I, O])
            ok1 &= acomm(Pm, Pn) == O
            for X in [Dm, Pm]:
                for W in [Dn, Pn]:
                    ok1 &= chain_ok([X*W + W*X, acomm(X, W), O]) and X*W == -(W*X)
            n = nop[nv]
            for X in [Dm, Pm]:
                rows = [X*n, X*(Dn*Pn), (X*Dn)*Pn, (-(Dn*X))*Pn, -((Dn*X)*Pn), -(Dn*(X*Pn)), -(Dn*(-(Pn*X))),
                        -(-(Dn*(Pn*X))), Dn*(Pn*X), (Dn*Pn)*X, n*X]
                ok2 &= chain_ok(rows)
            rows = [nop[mv]*n, (Dm*Pm)*n, Dm*(Pm*n), Dm*(n*Pm), (Dm*n)*Pm, (n*Dm)*Pm, n*(Dm*Pm), n*nop[mv]]
            ok3 &= chain_ok(rows)
    rep.check(ok1, f"M={M}, {name}: Step 1 の δ = 0、4 つの反交換子 = O と XW = −(WX)（μ ≠ ν の全組）")
    rep.check(ok2, f"M={M}, {name}: Step 2 の鎖の 11 行と主張 (1)（X ∈ {{ψ̂†_μ, ψ̂_μ̄}}、μ ≠ ν の全組）")
    rep.check(ok3, f"M={M}, {name}: Step 3 の鎖の 8 行と主張 (2) n̂_μ n̂_ν = n̂_ν n̂_μ（μ ≠ ν の全組）")
    ctl = all(H.psd[mv]*nop[mv] != nop[mv]*H.psd[mv] for mv in range(1, M + 1))
    rep.check(ctl, f"対照 M={M}, {name}: ν = μ では ψ̂†_μ n̂_μ ≠ n̂_μ ψ̂†_μ（全 μ）")
rep.check(n_pair > 0 and n_selfpair > 0,
          f"ν = μ̄ の対の組を {n_pair} 件、自己共役の添字を含む組を {n_selfpair} 件、場合を分けずに確かめた")
rep.finish()

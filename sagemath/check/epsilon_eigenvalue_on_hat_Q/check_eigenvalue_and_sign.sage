# 対象ラベル: epsilon_eigenvalue_on_hat_Q。
# 厳密な ε・n̂_μ・Q̂_ϵ（数体 K の上の行列）で、主張 (1)〜(4) と証明の鎖の要所を確かめる。M_col = 2, 3, 4、e(0) > 0・< 0・= 0。
#  (1) 全 ϵ で εQ̂_ϵ = cQ̂_ϵ を満たす c ∈ {1, −1} がただ一つある（Q̂_ϵ ≠ O なので c は一意）。証明の q（im Q̂_ϵ の零でない元）で εq = cq。
#  (2) ϵ_μ = 0 なら η̂_{ϵ[μ→1]} = −η̂_ϵ（全 ϵ、全 μ。自己共役の添字も含む）。冒頭の q は Q̂_ϵ の零でない列で、q ≠ O、Q̂_ϵq = q、
#      εq = ε(Q̂_ϵq) = (εQ̂_ϵ)q = (η̂_ϵQ̂_ϵ)q = η̂_ϵ(Q̂_ϵq) = η̂_ϵq。
#  (3) η̂_ϵ = η̂_{(1,…,1)}(−1)^{M−|ϵ|}。
#  (4) ε = η̂_{(1,…,1)}(−1)^M Π_μ(I − 2n̂_μ)（積は μ = 1 から左から順に）と、鎖の行 Σ_ϵ Q̂_ϵ = I、εQ̂_ϵ = (cP)Q̂_ϵ（c = η̂_{(1,…,1)}(−1)^M、
#      P = Π_μ(I − 2n̂_μ)）、Σ_ϵ (cP)Q̂_ϵ = cP。
#  否定コントロール: (−1)^M を落とした ε = η̂_{(1,…,1)} P は M_col が奇数のとき成り立たない。
load("../../_shared/minus_sector_selection_rule.sage")

rep = Report("epsilon_eigenvalue_on_hat_Q")
for S in all_sel():
    M = S.M; ones = tuple([1] * M)
    ok1 = all(S.eta[e] in (1, -1) and S.Qs[e] != S.O for e in S.words)
    for e in S.words:
        q = S.col_space_basis(e)[0].column()
        ok1 = ok1 and S.eps * q == S.eta[e] * q
    rep.check(ok1, f"{S.tag()}: (1) 全 ϵ で εQ̂_ϵ = η̂_ϵQ̂_ϵ、η̂_ϵ ∈ {{±1}}（Q̂_ϵ ≠ O）")
    ok2 = True
    for e in S.words:
        for m in range(M):
            if e[m] == 0:
                e1 = tuple(e[:m]) + (1,) + tuple(e[m + 1:])
                ok2 = ok2 and S.eta[e1] == -S.eta[e]
    rep.check(ok2, f"{S.tag()}: (2) ϵ_μ = 0 なら η̂_(ϵ[μ→1]) = −η̂_ϵ（全 ϵ、全 μ）")
    ok2q = True
    for e in S.words:
        Q = S.Qs[e]; h = S.eta[e]
        q = Q.column([k for k in range(S.n) if Q.column(k) != 0][0]).column()
        ok2q = ok2q and q != 0 and Q * q == q
        ok2q = ok2q and chain_ok([S.eps * q, S.eps * (Q * q), (S.eps * Q) * q, (h * Q) * q, h * (Q * q), h * q])
    rep.check(ok2q, f"{S.tag()}: (2) の q（hat_Q_has_nonzero_fixed_column の零でない列。q ≠ O、Q̂_ϵq = q）で εq = η̂_ϵq の鎖の 6 項（全 ϵ）")
    h1 = S.eta[ones]
    ok3 = all(S.eta[e] == h1 * (-1)**(M - sum(e)) for e in S.words)
    rep.check(ok3, f"{S.tag()}: (3) η̂_ϵ = η̂_(1,…,1)(−1)^(M−|ϵ|)")
    P = S.I
    for m in range(1, M + 1):
        P = P * (S.I - 2 * S.nop[m])
    c = h1 * (-1)**M
    ok4 = sum(S.Qs[e] for e in S.words) == S.I
    ok4 = ok4 and all(S.eps * S.Qs[e] == (c * P) * S.Qs[e] for e in S.words)
    rows = [S.eps, S.eps * S.I, S.eps * sum(S.Qs[e] for e in S.words), sum(S.eps * S.Qs[e] for e in S.words),
            sum((c * P) * S.Qs[e] for e in S.words), (c * P) * sum(S.Qs[e] for e in S.words), (c * P) * S.I, c * P]
    ok4 = ok4 and chain_ok(rows)
    rep.check(ok4, f"{S.tag()}: (4) ε = η̂_(1,…,1)(−1)^M Π_μ(I − 2n̂_μ) とその鎖の 8 行")
    if M % 2 == 1:
        rep.check(S.eps != h1 * P, f"{S.tag()}: 否定コントロール: (−1)^M を落とすと等号が外れる")
rep.finish()

# 対象ラベル: hat_number_operator_idempotent
#  M_col = 2, 3, 4 と e(0) > 0・< 0・= 0 の全ての組、全 μ ∈ M̂ で、ψ̂ を def_hat_fermi どおりに作った数体の行列として
#  （D := ψ̂†_μ、P := ψ̂_{μ̄}、n := n̂_μ = DP）、証明の各行を組んで隣り合う行が等しいことを確かめる。
#   (1) の 2 本の鎖 DD + DD = [D, D]_+ = O、PP + PP = [P, P]_+ = O と、その結論 DD = O、PP = O。
#   (2) の鎖 DP + PD = [D, P]_+ = δ_{μ̄,μ̄} I = 1_C I = I と、PD = I − DP = I − n。
#   (3) の鎖の 24 行（n^2 から n まで）。
#  自己共役の添字（零モード μ = M_col と、M_col 偶数のときの μ = M_col/2）は P = ψ̂_μ となる場合として別に数える。
#  対照: 自己共役でない μ で対を μ 自身に取った ψ̂†_μ ψ̂_μ は (2) を満たさず冪等でない。
load("../def_hat_number_operator/_prelude.sage")
rep = Report("hat_number_operator_idempotent")
acomm = lambda X, W: X*W + W*X
n_self = 0
bad_control = 0; n_control = 0
for (M, name, H) in all_settings():
    I = H.I; O = H.O
    ok1 = ok2 = ok3 = okc = True
    for mv in range(1, M + 1):
        b = H.bar[mv]
        D = H.psd[mv]; P = H.ps[b]; n = H.nop[mv]
        # (1)
        ok1 &= chain_ok([D*D + D*D, acomm(D, D), O]) and D*D == O
        ok1 &= chain_ok([P*P + P*P, acomm(P, P), O]) and P*P == O
        # (2)
        delta = 1 if b == b else 0
        ok2 &= chain_ok([D*P + P*D, acomm(D, P), delta*I, 1*I, I])
        ok2 &= chain_ok([P*D, I - D*P, I - n])
        # (3)
        rows = [
            n**2, (n**1)*n, ((n**0)*n)*n, (I*n)*n, n*n,
            (D*P)*(D*P), D*(P*(D*P)), D*((P*D)*P), D*((I - n)*P), D*((I + (-n))*P),
            D*(I*P + (-n)*P), D*(P + (-n)*P), D*(P + (-(n*P))), D*P + D*(-(n*P)), D*P + (-(D*(n*P))),
            D*P - D*(n*P), n - D*(n*P), n - D*((D*P)*P), n - D*(D*(P*P)), n - (D*D)*(P*P),
            n - O*(P*P), n - O*O, n - O, n,
        ]
        ok3 &= len(rows) == 24 and chain_ok(rows)
        ok3 &= n != O and n != I
        if b == mv:
            n_self += 1
            okc &= P == H.ps[mv] and n == H.psd[mv]*H.ps[mv] and H.ps[mv]*H.psd[mv] == I - n and n*n == n
        else:
            n_control += 1
            wrong = H.psd[mv]*H.ps[mv]
            if not (H.ps[mv]*H.psd[mv] == I - wrong or wrong*wrong == wrong):
                bad_control += 1
    rep.check(ok1, f"M={M}, {name}: (1) の 2 本の鎖と DD = O、PP = O（全 μ ∈ M̂）")
    rep.check(ok2, f"M={M}, {name}: (2) の鎖 DP + PD = [D,P]_+ = δI = 1_C I = I と PD = I − DP = I − n（全 μ ∈ M̂）")
    rep.check(ok3, f"M={M}, {name}: (3) の鎖の 24 行が隣り合って等しく n^2 = n、n ≠ O, I（全 μ ∈ M̂）")
    rep.check(okc, f"M={M}, {name}: 自己共役の添字 {self_conjugate_indices(M)} で ψ̂_μψ̂_μ = O、ψ̂_μψ̂†_μ = I − n̂_μ、n̂_μ^2 = n̂_μ（n̂_μ = ψ̂†_μψ̂_μ）")
rep.check(n_self == sum(len(self_conjugate_indices(M)) for M in M_LIST) * len(COUPLINGS),
          f"自己共役の添字の場合を {n_self} 件確かめた（零モードと M_col 偶数の μ = M_col/2）")
rep.check(bad_control == n_control and n_control > 0,
          f"対照: 自己共役でない μ で対を μ 自身に取った ψ̂†_μψ̂_μ は {bad_control}/{n_control} 件で (2) も冪等性も満たさない")
rep.finish()

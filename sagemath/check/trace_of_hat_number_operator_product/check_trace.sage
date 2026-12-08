# 対象ラベル: trace_of_hat_number_operator_product
#  M_col = 2, 3, 4 と e(0) > 0・< 0・= 0 の全ての組で、ψ̂ を def_hat_fermi どおりに作った数体の行列として
#   主張: 相異なる添字の列 μ_1..μ_k と e_1..e_k ∈ {0,1} の全てについて tr(R_{μ_1}^{(e_1)} ⋯ R_{μ_k}^{(e_k)}) = 2^{M_col − k}。
#        M_col = 2, 3 は全ての順序の列（k = 0..M_col）、M_col = 4 は全ての部分集合の昇順と降順の列。
#        積は def_finite_product_of_matrices のとおり左から掛ける。
#   帰納段階の各行（同じ列の全ての k について。P は最後の因子を除いた積）:
#     準備 2: ψ̂_{μ̄_k} P = P ψ̂_{μ̄_k}。準備 3: tr(P(I − n̂_{μ_k})) の鎖の 10 行。
#     tr(P n̂_{μ_k}) の鎖の 8 行（巡回性の行を含む）と、tr(P n̂_{μ_k}) = 2_C^{-1} tr(P)、e_k = 0, 1 の二場合、最後の鎖。
#   基底段階: tr(I) = 2^{M_col}。
#  自己共役の添字（零モード・M_col 偶数の μ = M_col/2）を最後の因子に持つ列を別に数える。
#  対照: 添字の重複を許すと（μ_1 = μ_2）主張は成り立たない（例: tr(n̂_μ (I − n̂_μ)) = 0）。
load("../def_hat_number_operator/_prelude.sage")
from itertools import permutations, combinations, product
rep = Report("trace_of_hat_number_operator_product")
half = QQ(1)/2
n_seq = 0; n_self_last = 0
for (M, name, H) in all_settings():
    I = H.I; O = H.O; nop = H.nop; bar = H.bar
    ok_base = I.trace() == 2**M
    if M <= 3:
        seqs = [s for k in range(0, M + 1) for s in permutations(range(1, M + 1), k)]
    else:
        seqs = [tuple(c) for k in range(0, M + 1) for c in combinations(range(1, M + 1), k)]
        seqs += [tuple(reversed(s)) for s in seqs if len(s) >= 2]
    ok_claim = ok_step = True
    cache = {(): I}
    for s in sorted(set(seqs), key=len):
        for es in product([0, 1], repeat=len(s)):
            key = tuple(zip(s, es))
            if key in cache:
                prod_ = cache[key]
            else:
                P = cache[key[:-1]]
                mk, ek = key[-1]
                prod_ = P * H.R(mk, ek)
                cache[key] = prod_
                # 帰納段階の各行
                Pk = H.ps[bar[mk]]; Dk = H.psd[mk]; nk = nop[mk]
                ok_step &= Pk*P == P*Pk
                rows3 = [(P*(I - nk)).trace(), (P*(I + (-nk))).trace(), (P*I + P*(-nk)).trace(), (P + P*(-nk)).trace(),
                         (P + (-(P*nk))).trace(), (1*P + (-(P*nk))).trace(), (1*P + (-1)*(P*nk)).trace(),
                         1*P.trace() + (-1)*(P*nk).trace(), P.trace() + (-1)*(P*nk).trace(),
                         P.trace() + (-(P*nk).trace()), P.trace() - (P*nk).trace()]
                ok_step &= chain_ok(rows3)
                rows4 = [(P*nk).trace(), (P*(Dk*Pk)).trace(), ((P*Dk)*Pk).trace(), (Pk*(P*Dk)).trace(),
                         ((Pk*P)*Dk).trace(), ((P*Pk)*Dk).trace(), (P*(Pk*Dk)).trace(), (P*(I - nk)).trace(),
                         P.trace() - (P*nk).trace()]
                ok_step &= chain_ok(rows4)
                ok_step &= (P*nk).trace() == half*P.trace() and (P*(I - nk)).trace() == half*P.trace()
                ok_step &= prod_.trace() == half*P.trace()
                if bar[mk] == mk:
                    n_self_last += 1
            n_seq += 1
            ok_claim &= prod_.trace() == 2**(M - len(s))
    rep.check(ok_base, f"M={M}, {name}: 基底段階 tr(I) = 2^{M}")
    rep.check(ok_step, f"M={M}, {name}: 帰納段階の準備 2・準備 3・tr(P n̂) の鎖と tr(P R^(e)) = tr(P)/2（全ての列の全ての段）")
    rep.check(ok_claim, f"M={M}, {name}: tr(R_μ1^(e1)⋯R_μk^(ek)) = 2^(M−k)（{'全ての順序の列' if M <= 3 else '昇順と降順の列'}、全ての e）")
    ctl = all((nop[mv]*(I - nop[mv])).trace() != 2**(M - 2) for mv in range(1, M + 1))
    rep.check(ctl, f"対照 M={M}, {name}: 添字が重なる tr(n̂_μ(I − n̂_μ)) は 2^(M−2) にならない")
rep.check(n_self_last > 0, f"最後の因子が自己共役の添字の段を {n_self_last} 件、場合を分けずに確かめた（主張の列は計 {n_seq} 件）")
rep.finish()

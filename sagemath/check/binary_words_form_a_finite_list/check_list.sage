# 対象ラベル: binary_words_form_a_finite_list。
# 証明の構成どおりに列 ϵ^(1), …, ϵ^(N_r) を作る: r = 1 で ((1), (0))、r + 1 で ϵ_+^(2j−1) = (ϵ^(j), 1)、ϵ_+^(2j) = (ϵ^(j), 0)。
# r = 1, …, 10 で、
#  N_1 = 2、N_{r+1} = 2N_r、列の長さが N_r、列が {0,1}^r の全ての元（直積で作った全体）を尽くす、
#  帰納法の段: ϵ ∈ {0,1}^{r+1} について ϵ' = (ϵ_1, …, ϵ_r)、e = ϵ_{r+1} で、成分の鎖 (ϵ', e)_i = ϵ'_i = ϵ_i（i ≤ r）・(ϵ', e)_{r+1} = e = ϵ_{r+1}、
#   ϵ = (ϵ', e)、e = 1 の鎖 ϵ = (ϵ', e) = (ϵ', 1) = (ϵ^(j), 1) = ϵ_+^(2j−1)、e = 0 の鎖 ϵ = (ϵ', e) = (ϵ', 0) = (ϵ^(j), 0) = ϵ_+^(2j) の各行。
# 否定コントロール: 最後の成分を 1 だけにした列（長さ N_r）は {0,1}^{r+1} を尽くさない。
load("../../_shared/full_spectrum_of_transfer_matrix.sage")

rep = FSReport("binary_words_form_a_finite_list")
lst = {1: [(1,), (0,)]}
N = {1: 2}
for r in range(1, 10):
    lst[r + 1] = [w for e in lst[r] for w in (e + (1,), e + (0,))]
    N[r + 1] = 2 * N[r]
for r in range(1, 11):
    ok = len(lst[r]) == N[r] and set(bw_words(r)) <= set(lst[r]) and all(len(e) == r and set(e) <= {0, 1} for e in lst[r])
    rep.check(ok, f"r={r}: N_r = {N[r]}、列 ϵ^(1), …, ϵ^(N_r) が {{0,1}}^r の全ての元を尽くす")
for r in range(1, 10):
    ok_i = ok_last = ok_pair = ok_one = ok_zero = True
    for eps in bw_words(r + 1):
        ep, e = eps[:r], eps[r]
        pe = ep + (e,)
        # 成分の鎖: (ϵ', e)_i = ϵ'_i = ϵ_i（i ≤ r）、(ϵ', e)_{r+1} = e = ϵ_{r+1}
        ok_i = ok_i and all(pe[i] == ep[i] and ep[i] == eps[i] for i in range(r))
        ok_last = ok_last and pe[r] == e and e == eps[r]
        ok_pair = ok_pair and eps == pe
        j = lst[r].index(ep) + 1
        if e == 1:
            # ϵ = (ϵ', e) = (ϵ', 1) = (ϵ^(j), 1) = ϵ_+^(2j−1)
            rows = [eps, pe, ep + (1,), lst[r][j - 1] + (1,), lst[r + 1][2 * j - 2]]
            ok_one = ok_one and all(a == b for a, b in zip(rows, rows[1:]))
        else:
            # ϵ = (ϵ', e) = (ϵ', 0) = (ϵ^(j), 0) = ϵ_+^(2j)
            rows = [eps, pe, ep + (0,), lst[r][j - 1] + (0,), lst[r + 1][2 * j - 1]]
            ok_zero = ok_zero and all(a == b for a, b in zip(rows, rows[1:]))
    rep.check(ok_i, f"r={r} → r+1: 成分の鎖 (ϵ', e)_i = ϵ'_i = ϵ_i（i ≤ r、全 ϵ）")
    rep.check(ok_last, f"r={r} → r+1: 成分の鎖 (ϵ', e)_(r+1) = e = ϵ_(r+1)（全 ϵ）")
    rep.check(ok_pair, f"r={r} → r+1: 写像として ϵ = (ϵ', e)（全 ϵ）")
    rep.check(ok_one, f"r={r} → r+1: e = 1 の鎖 ϵ = (ϵ', e) = (ϵ', 1) = (ϵ^(j), 1) = ϵ_+^(2j−1) の各行")
    rep.check(ok_zero, f"r={r} → r+1: e = 0 の鎖 ϵ = (ϵ', e) = (ϵ', 0) = (ϵ^(j), 0) = ϵ_+^(2j) の各行")
    bad = [w + (1,) for w in lst[r]]
    rep.check(not set(bw_words(r + 1)) <= set(bad), f"r={r}: 否定コントロール: 最後の成分が 1 の列だけでは {{0,1}}^(r+1) を尽くさない")
rep.finish()

# 対象ラベル: binary_words_form_a_finite_list。
# 証明の構成どおりに列 ϵ^(1), …, ϵ^(N_r) を作る: r = 1 で ((1), (0))、r + 1 で ϵ_+^(2j−1) = (ϵ^(j), 1)、ϵ_+^(2j) = (ϵ^(j), 0)。
# r = 1, …, 10 で、
#  N_1 = 2、N_{r+1} = 2N_r、列の長さが N_r、列が {0,1}^r の全ての元（直積で作った全体）を尽くす、
#  帰納法の段: ϵ ∈ {0,1}^{r+1} について ϵ' = (ϵ_1, …, ϵ_r)、e = ϵ_{r+1} で ϵ = (ϵ', e)、ϵ' = ϵ^(j) なら ϵ = ϵ_+^(2j−1) か ϵ_+^(2j)。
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
    ok = True
    for eps in bw_words(r + 1):
        ep, e = eps[:r], eps[r]
        ok = ok and eps == ep + (e,)
        j = lst[r].index(ep) + 1
        ok = ok and eps == (lst[r + 1][2 * j - 2] if e == 1 else lst[r + 1][2 * j - 1])
    rep.check(ok, f"r={r} → r+1: ϵ = (ϵ', e)、ϵ = ϵ_+^(2j−1)（e = 1）か ϵ_+^(2j)（e = 0）")
    bad = [w + (1,) for w in lst[r]]
    rep.check(not set(bw_words(r + 1)) <= set(bad), f"r={r}: 否定コントロール: 最後の成分が 1 の列だけでは {{0,1}}^(r+1) を尽くさない")
rep.finish()

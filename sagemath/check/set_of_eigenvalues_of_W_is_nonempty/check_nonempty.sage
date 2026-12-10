# 対象ラベル: set_of_eigenvalues_of_W_is_nonempty。
# 背理の鎖 Σ_ϵ 0_ℂ = … = 0_ℂ の 7 行を M_col = 2, …, 6 で QQ(i) の 0 について比べ（和は def_sum_over_binary_words_of_complex_numbers の再帰）、
# Σχ^(+) = 2^{M−1} ≠ 0 で χ^(+)_ϵ = 1 の ϵ（ϵ = (1,…,1)）があることを見る。
# SpectrumQQbar（M_col = 2・3、(x, y) = (2, 11/10)・(2, 2)）で、その λ̌_ϵ が W の固有値（ker(W − λI) ≠ {0}）であることを見る。
# 否定コントロール: χ^(+) を全て 0 にした和は 2^{M−1} と違う。
load("../../_shared/full_spectrum_of_transfer_matrix.sage")

rep = FSReport("set_of_eigenvalues_of_W_is_nonempty")
KI = QuadraticField(-1, 'i'); z0 = KI(0)
for M in range(2, 7):
    rows = [bw_sum(M, lambda e: z0), bw_sum(M, lambda e: z0), bw_sum(M, lambda e: z0 + z0), bw_sum(M, lambda e: z0 * z0 + z0 * z0),
            z0 * bw_sum(M, lambda e: z0) + z0 * bw_sum(M, lambda e: z0), z0 + z0, z0]
    sp = bw_sum(M, lambda e: QQ((1 + parity(M, e)) / 2))
    ones = tuple([1] * M)
    rep.check(chain_ok(rows) and sp == 2**(M - 1) and sp != 0 and (1 + parity(M, ones)) / 2 == 1,
              f"M={M}: 背理の鎖の各行、Σχ^(+) = {sp} ≠ 0、χ^(+)_(1,…,1) = 1")
    rep.check(bw_sum(M, lambda e: QQ(0)) != 2**(M - 1), f"M={M}: 否定コントロール: χ^(+) を全て 0 にすると 2^(M−1) と違う")
for D in spectrum_settings((2, 3)):
    ws = [w for w in D.wc if D.chic[w] == 1]
    lam = D.lc[ws[0]]
    rep.check(len(ws) > 0 and (D.W - lam * D.I).right_kernel_matrix().nrows() > 0, f"{D.tag}: χ^(+) = 1 の λ̌_ϵ は W の固有値")
rep.finish()

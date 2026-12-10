# 対象ラベル: sum_of_multiplicities_over_distinct_eigenvalues_of_W。
# M_col = 2・3、(x, y) = (2, 11/10)・(2, 2) で SpectrumQQbar（QQbar）に置き、λ_1, …, λ_s を相異なる固有値（W の固有多項式の根）として:
#   (Q1): 全ての ϵ（(+)・(−) の両側）で χ = 0 の 4 行・χ = 1 の 8 行の鎖（r_j と k を定義どおりに置く）。
#   (Q2): s ≤ 4 の乱数 z_{j,ϵ}, w_{j,ϵ} ∈ QQ(i)（種を固定）で t = 1 の 2 行、t → t+1 の 13 行の鎖。
#   最後の鎖の 5 行（最後の値は 2^M）。
# 否定コントロール: 重複を込めて並べた（同じ固有値を二度数えた）和は 2^M と違う（M_col = 3 では固有値に重複がある）。
load("../../_shared/full_spectrum_of_transfer_matrix.sage")

rep = FSReport("sum_of_multiplicities_over_distinct_eigenvalues_of_W")
for D in spectrum_settings((2, 3)):
    lams = [r for r, _ in D.W.charpoly().roots(QQbar)]
    s_ = len(lams)
    ok1 = set(lams) == set(D.lams)
    for chi, mu in [(D.chic[w], D.lc[w]) for w in D.wc] + [(D.chih[e], D.lh[e]) for e in D.wh]:
        dl = [D.delta(l, mu) for l in lams]
        if chi == 0:
            ok1 = ok1 and chain_ok([sum(chi * d for d in dl), sum(0 * d for d in dl), sum(QQbar(0) for d in dl), QQbar(0), chi])
        else:
            k = lams.index(mu)
            r = [QQ(1) if j == k else QQ(0) for j in range(s_)]
            ok1 = ok1 and all(dl[j] == QQbar(r[j]) for j in range(s_))
            ok1 = ok1 and chain_ok([sum(chi * d for d in dl), sum(1 * d for d in dl), sum(dl), sum(QQbar(x) for x in r), QQbar(sum(r)),
                                    QQbar(r[k]), QQbar(QQ(1)), QQbar(1), chi])
    rep.check(ok1, f"{D.tag}: (Q1) の二つの鎖の各行（全ての ϵ、相異なる固有値 {s_} 個）")
    Sc = lambda l: sum((D.cc(l, w) for w in D.wc), QQbar(0)); Sh = lambda l: sum((D.ch(l, e) for e in D.wh), QQbar(0))
    rows = [sum(D.m(l) for l in lams), sum(Sc(l) + Sh(l) for l in lams),
            sum(sum(D.cc(l, w) for l in lams) for w in D.wc) + sum(sum(D.ch(l, e) for l in lams) for e in D.wh),
            sum(D.chic[w] for w in D.wc) + sum(sum(D.ch(l, e) for l in lams) for e in D.wh),
            sum(D.chic[w] for w in D.wc) + sum(D.chih[e] for e in D.wh), QQbar(2**D.M)]
    rep.check(chain_ok(rows), f"{D.tag}: 最後の鎖の各行（Σ_j m_(λ_j) = {rows[0]}）")
    dup = lams + lams[:1]
    rep.check(sum(D.m(l) for l in dup) != 2**D.M, f"{D.tag}: 否定コントロール: 同じ固有値を二度数えると 2^M と違う")
KI = QuadraticField(-1, 'i'); iK = KI.gen()
set_random_seed(20261210)
rnd = lambda: KI(QQ.random_element(20, 20)) + iK * KI(QQ.random_element(20, 20))
ok2 = True
for M in [2, 3]:
    W_ = bw_words(M)
    for s_ in range(1, 5):
        z = {(j, e): rnd() for j in range(1, s_ + 1) for e in W_}; w = {(j, e): rnd() for j in range(1, s_ + 1) for e in W_}
        bs = lambda f: bw_sum(M, f)
        fsum = lambda t, f: sum((f(j) for j in range(1, t + 1)), KI(0))
        ok2 = ok2 and chain_ok([fsum(1, lambda j: bs(lambda e: z[(j, e)]) + bs(lambda e: w[(j, e)])), bs(lambda e: z[(1, e)]) + bs(lambda e: w[(1, e)]),
                                bs(lambda e: fsum(1, lambda j: z[(j, e)])) + bs(lambda e: fsum(1, lambda j: w[(j, e)]))])
        for t in range(1, s_):
            A = bs(lambda e: fsum(t, lambda j: z[(j, e)])); B = bs(lambda e: fsum(t, lambda j: w[(j, e)]))
            C = bs(lambda e: z[(t + 1, e)]); Dd = bs(lambda e: w[(t + 1, e)])
            rows = [fsum(t + 1, lambda j: bs(lambda e: z[(j, e)]) + bs(lambda e: w[(j, e)])),
                    fsum(t, lambda j: bs(lambda e: z[(j, e)]) + bs(lambda e: w[(j, e)])) + (C + Dd),
                    (A + B) + (C + Dd), (A + B) + (C + Dd), A + (B + (C + Dd)), A + ((B + C) + Dd), A + ((C + B) + Dd), A + (C + (B + Dd)),
                    (A + C) + (B + Dd), (A + C) + (B + Dd), (1 * A + 1 * C) + (1 * B + 1 * Dd),
                    bs(lambda e: 1 * fsum(t, lambda j: z[(j, e)]) + 1 * z[(t + 1, e)]) + bs(lambda e: 1 * fsum(t, lambda j: w[(j, e)]) + 1 * w[(t + 1, e)]),
                    bs(lambda e: fsum(t, lambda j: z[(j, e)]) + z[(t + 1, e)]) + bs(lambda e: fsum(t, lambda j: w[(j, e)]) + w[(t + 1, e)]),
                    bs(lambda e: fsum(t + 1, lambda j: z[(j, e)])) + bs(lambda e: fsum(t + 1, lambda j: w[(j, e)]))]
            ok2 = ok2 and chain_ok(rows)
rep.check(ok2, "(Q2) の t = 1 の鎖と t → t+1 の鎖の各行（M_col = 2, 3、s = 1..4、QQ(i) の乱数）")
rep.finish()

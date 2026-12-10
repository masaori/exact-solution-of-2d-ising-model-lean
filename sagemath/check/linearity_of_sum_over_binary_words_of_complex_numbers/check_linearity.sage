# 対象ラベル: linearity_of_sum_over_binary_words_of_complex_numbers。
# r = 1, …, 5、a, b, z_ϵ, w_ϵ を QQ(i) の乱数（種を固定）にして、def_sum_over_binary_words_of_complex_numbers の再帰で作った両辺が等しい。
# 帰納法の段の鎖（z'_{ϵ'} := z_{(ϵ',1)} + z_{(ϵ',0)} への置き換え）の各行も比べる。全て QQ(i) で厳密。
# 否定コントロール: 右辺の b を落とすと一致しない。
load("../../_shared/full_spectrum_of_transfer_matrix.sage")

rep = FSReport("linearity_of_sum_over_binary_words_of_complex_numbers")
KI = QuadraticField(-1, 'i'); iK = KI.gen()
set_random_seed(20261210)
rnd = lambda: KI(QQ.random_element(30, 30)) + iK * KI(QQ.random_element(30, 30))
for r in range(1, 6):
    for trial in range(3):
        a, b = rnd(), rnd()
        z = {e: rnd() for e in bw_words(r + 1)}; w = {e: rnd() for e in bw_words(r + 1)}
        zr = {e: z[e + (0,)] for e in bw_words(r)}; wr = {e: w[e + (0,)] for e in bw_words(r)}
        L = bw_sum(r, lambda e: a * zr[e] + b * wr[e]); R_ = a * bw_sum(r, lambda e: zr[e]) + b * bw_sum(r, lambda e: wr[e])
        rep.check(L == R_, f"r={r} 試行{trial}: Σ(az + bw) = aΣz + bΣw")
        zp = {e: z[e + (1,)] + z[e + (0,)] for e in bw_words(r)}; wp = {e: w[e + (1,)] + w[e + (0,)] for e in bw_words(r)}
        z1 = lambda e: z[e + (1,)]; z0 = lambda e: z[e + (0,)]; w1 = lambda e: w[e + (1,)]; w0 = lambda e: w[e + (0,)]
        rows = [bw_sum(r + 1, lambda e: a * z[e] + b * w[e]),
                bw_sum(r, lambda e: (a * z1(e) + b * w1(e)) + (a * z0(e) + b * w0(e))),
                bw_sum(r, lambda e: a * z1(e) + (b * w1(e) + (a * z0(e) + b * w0(e)))),
                bw_sum(r, lambda e: a * z1(e) + ((b * w1(e) + a * z0(e)) + b * w0(e))),
                bw_sum(r, lambda e: a * z1(e) + ((a * z0(e) + b * w1(e)) + b * w0(e))),
                bw_sum(r, lambda e: a * z1(e) + (a * z0(e) + (b * w1(e) + b * w0(e)))),
                bw_sum(r, lambda e: (a * z1(e) + a * z0(e)) + (b * w1(e) + b * w0(e))),
                bw_sum(r, lambda e: a * (z1(e) + z0(e)) + b * (w1(e) + w0(e))),
                bw_sum(r, lambda e: a * zp[e] + b * wp[e]),
                a * bw_sum(r, lambda e: zp[e]) + b * bw_sum(r, lambda e: wp[e]),
                a * bw_sum(r, lambda e: z1(e) + z0(e)) + b * bw_sum(r, lambda e: w1(e) + w0(e)),
                a * bw_sum(r + 1, lambda e: z[e]) + b * bw_sum(r + 1, lambda e: w[e])]
        if r == 1:
            zz = zr; ww = wr
            base = [bw_sum(1, lambda e: a * zz[e] + b * ww[e]), (a * zz[(1,)] + b * ww[(1,)]) + (a * zz[(0,)] + b * ww[(0,)]),
                    a * zz[(1,)] + (b * ww[(1,)] + (a * zz[(0,)] + b * ww[(0,)])), a * zz[(1,)] + ((b * ww[(1,)] + a * zz[(0,)]) + b * ww[(0,)]),
                    a * zz[(1,)] + ((a * zz[(0,)] + b * ww[(1,)]) + b * ww[(0,)]), a * zz[(1,)] + (a * zz[(0,)] + (b * ww[(1,)] + b * ww[(0,)])),
                    (a * zz[(1,)] + a * zz[(0,)]) + (b * ww[(1,)] + b * ww[(0,)]), a * (zz[(1,)] + zz[(0,)]) + b * (ww[(1,)] + ww[(0,)]),
                    a * bw_sum(1, lambda e: zz[e]) + b * bw_sum(1, lambda e: ww[e])]
            rep.check(chain_ok(base), f"試行{trial}: r = 1 の鎖の各行が隣と等しい")
        rep.check(chain_ok(rows), f"r={r} → r+1 試行{trial}: 帰納法の段の鎖の各行が隣と等しい")
        rep.check(L != a * bw_sum(r, lambda e: zr[e]) + bw_sum(r, lambda e: wr[e]) or b == 1,
                  f"r={r} 試行{trial}: 否定コントロール: b を落とすと一致しない")
rep.finish()

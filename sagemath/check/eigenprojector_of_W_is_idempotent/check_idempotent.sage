# 対象ラベル: eigenprojector_of_W_is_idempotent。
# M_col = 2・3、(x, y) = (2, 11/10)・(2, 2) で SpectrumQQbar（QQbar）に置き、λ を固有値の全て・固有値でない λ̌_ϵ・0 にして、
# 列 b_k の (Wb_k)_i の鎖（全ての k, i）、b_k = Π_λb_k、Π_λΠ_λ の鎖の各行を厳密に比べる。
# 否定コントロール: δ_λ を落とした和 P（= P^(+) + P^(−) = I）に W を掛けた WP は WPWP ≠ WP。
load("../../_shared/full_spectrum_of_transfer_matrix.sage")

rep = FSReport("eigenprojector_of_W_is_idempotent")
for D in spectrum_settings((2, 3)):
    W, n = D.W, D.n
    for lam in D.test_lams():
        Pi = D.Pi(lam)
        b = [Pi.column(k).column() for k in range(n)]
        cols = lambda L: block_matrix([L], nrows=1, subdivide=False)
        ok = cols(b) == Pi
        WB = cols([W * bk for bk in b])
        for k in range(n):
            for i in range(n):
                ok = ok and chain_ok([(W * b[k])[i, 0], WB[i, k], (W * cols(b))[i, k], (W * Pi)[i, k], (lam * Pi)[i, k], lam * Pi[i, k], lam * b[k][i, 0], (lam * b[k])[i, 0]])
            ok = ok and b[k] == Pi * b[k]
        ok = ok and chain_ok([Pi * Pi, Pi * cols(b), cols([Pi * bk for bk in b]), cols(b), Pi])
        rep.check(ok, f"{D.tag}, λ={lam}: (Wb_k)_i の鎖（全ての k, i）、b_k = Π_λb_k、Π_λΠ_λ の鎖の各行")
    X = W * D.I
    rep.check(X * X != X, f"{D.tag}: 否定コントロール: δ_λ を落とした和に W を掛けた WP は冪等でない")
rep.finish()

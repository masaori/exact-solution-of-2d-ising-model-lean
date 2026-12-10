# 対象ラベル: eigenspace_of_W_is_image_of_eigenprojector。
# M_col = 2・3、(x, y) = (2, 11/10)・(2, 2) で SpectrumQQbar（QQbar）に置き、λ を固有値の全て・固有値でない λ̌_ϵ・0 にして:
#   ⊇ の鎖: y = Π_λx（x は標準基底の各ベクトル）で Wy の 5 行。
#   ⊆: ker(W − λI) の基底の各 x で x = Π_λx。
#   集合の等号そのもの: ker(W − λI) と Π_λ の列空間が一致する（QQbar の部分空間として）。
# 否定コントロール: Π_λ を Π_λ + I に替えると列空間が ker(W − λI) と違う。
load("../../_shared/full_spectrum_of_transfer_matrix.sage")

rep = FSReport("eigenspace_of_W_is_image_of_eigenprojector")
for D in spectrum_settings((2, 3)):
    W, I, n = D.W, D.I, D.n
    for lam in D.test_lams():
        Pi = D.Pi(lam)
        ok = True
        for i in range(n):
            x = matrix(QQbar, n, 1, lambda a, b: 1 if a == i else 0)
            y = Pi * x
            ok = ok and chain_ok([W * y, W * (Pi * x), (W * Pi) * x, (lam * Pi) * x, lam * (Pi * x), lam * y])
        K = (W - lam * I).right_kernel_matrix()
        ok = ok and all(Pi * K.row(i).column() == K.row(i).column() for i in range(K.nrows()))
        V1 = (QQbar**n).subspace([K.row(i) for i in range(K.nrows())]); V2 = (QQbar**n).subspace(Pi.columns())
        ok = ok and V1 == V2
        rep.check(ok, f"{D.tag}, λ={lam}: ⊇ の鎖の各行、⊆（x = Π_λx）、ker(W − λI) = im Π_λ（次元 {V1.dimension()}）")
    lam = D.lams[0]
    K = (W - lam * I).right_kernel_matrix()
    rep.check((QQbar**n).subspace((D.Pi(lam) + I).columns()) != (QQbar**n).subspace(K.rows()), f"{D.tag}: 否定コントロール: Π_λ + I の列空間は ker と違う")
rep.finish()

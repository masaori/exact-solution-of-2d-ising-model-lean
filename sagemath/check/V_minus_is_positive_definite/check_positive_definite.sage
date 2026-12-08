# 対象ラベル: V_minus_is_positive_definite。
#  Step 1（表示）: (V_1^{(−)})^{1/2} = exp((1/2)S_1^{(−)})、V_2 = (2s_2)^{M/2} exp(S_2) を、exp を def_exp の部分和のボールで作って照合する
#   （K_1 = (1/2)log Y、K_2^* = (1/2)log X は実対数なので、この照合だけ ℝ へ脱出する）。
#  Step 2・3（正定値性）: 厳密に、V^{(−)} がエルミート（V^* = V。F を QQbar へ移して判定）で、固有多項式の係数が実数で符号が交互
#   （エルミート行列では、これは全ての固有値が正であることと同値）であることを確かめる。
load("../eigenvalues_of_V_minus/_prelude.sage")

rep = Report("V_minus_is_positive_definite")
Rx = PolynomialRing(QQbar, 'x')
for (M, Yq) in SETTINGS:
    E = ExactV(M, Yq); n = E.n
    gcb = CB(E.embF(E.F.gen()))
    mcb = lambda A: matrix(CB, n, n, lambda r_, c_: A[r_, c_].polynomial()(gcb) if A[r_, c_] != 0 else CB(0))
    K1 = RB(Yq).log() / 2; K2s = RB(QQ(5) / 3).log() / 2
    S1 = body_scalar(CB(K1), matrix(CB, iH1_minus_integer_matrix(M)))
    S2 = body_scalar(CB(K2s), matrix(CB, sum((site(M, m, 'x') for m in range(1, M + 1)), matrix(KG, n, n, 0)).apply_map(lambda z: CB(QQ(z.real()), QQ(z.imag())))))
    rep.check(balls_overlap(mcb(E.Sm), body_exp_ball(body_scalar(CB(1) / 2, S1))), f"{E.tag()}: Step 1: (V_1^(−))^(1/2) = exp((1/2)S_1^(−))（ボール）")
    rep.check(balls_overlap(mcb(E.V2), body_scalar(CB(E.a), body_exp_ball(S2))), f"{E.tag()}: Step 1: V_2 = ((2s_2)^(M/2))_C exp(S_2)（ボール）")
    VQ = E.toQ(E.V)
    rep.check(VQ.conjugate_transpose() == VQ, f"{E.tag()}: Step 2: V^(−) はエルミート（厳密）")
    cp = Rx(E.toQ(matrix(E.F, [[0]])).base_ring()['x'](0)) if False else Rx([E.embF(c) for c in E.V.charpoly().list()])
    co = [AA(c) for c in cp.list()]          # 実数でなければ AA() が例外を投げる
    rep.check(all(co[j] != 0 and sign(co[j]) == (-1)**(n - j) for j in range(n + 1)), f"{E.tag()}: Step 3: 固有多項式の係数は実数で符号が交互（全固有値 > 0）")
rep.finish()

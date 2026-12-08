# 対象ラベル: V_minus_is_invertible。
#  厳密（F）: R^{(−)} := (S^{-1}V_2^{-1})S^{-1}（S = (V_1^{(−)})^{1/2}）について V^{(−)}R^{(−)} = R^{(−)}V^{(−)} = I。
#  ボール: S^{-1} = exp(−(1/2)S_1^{(−)})、V_2^{-1} = ((2s_2)^{−M/2})_C exp(−S_2) を def_exp の部分和のボールで照合し、
#  R^{(−)} が主張の表示 ((2s_2)^{−M/2})_C exp(−(1/2)S_1^{(−)}) exp(−S_2) exp(−(1/2)S_1^{(−)}) に等しいことを確かめる。
load("../eigenvalues_of_V_minus/_prelude.sage")

rep = Report("V_minus_is_invertible")
for (M, Yq) in SETTINGS:
    E = ExactV(M, Yq); n = E.n
    rep.check(E.Sm * E.Smi == E.I and E.Smi * E.Sm == E.I, f"{E.tag()}: Step 1: exp((1/2)S_1)exp(−(1/2)S_1) = exp(−(1/2)S_1)exp((1/2)S_1) = I（厳密）")
    rep.check(body_product(E.V, E.R) == E.I, f"{E.tag()}: Step 2: V^(−)R^(−) = I（厳密）")
    rep.check(body_product(E.R, E.V) == E.I, f"{E.tag()}: Step 3: R^(−)V^(−) = I（厳密）")
    gcb = CB(E.embF(E.F.gen()))
    mcb = lambda A: matrix(CB, n, n, lambda r_, c_: A[r_, c_].polynomial()(gcb) if A[r_, c_] != 0 else CB(0))
    K1 = RB(Yq).log() / 2; K2s = RB(QQ(5) / 3).log() / 2
    S1 = body_scalar(CB(K1), matrix(CB, iH1_minus_integer_matrix(M)))
    S2 = body_scalar(CB(K2s), matrix(CB, sum((site(M, m, 'x') for m in range(1, M + 1)), matrix(KG, n, n, 0)).apply_map(lambda z: CB(QQ(z.real()), QQ(z.imag())))))
    Em = body_exp_ball(body_negation(body_scalar(CB(1) / 2, S1)))
    Rclaim = body_scalar(CB(1 / E.a), body_product(body_product(Em, body_exp_ball(body_negation(S2))), Em))
    rep.check(balls_overlap(mcb(E.R), Rclaim), f"{E.tag()}: 主張の R^(−) の表示（ボール）")
rep.finish()

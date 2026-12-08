# 対象ラベル: V_minus_eq_c_hat_Vprime
#  Step 1: W := (V̂')^{-1} V^{(-)} について V^{(-)} = V̂' W（ボール）。W は可逆（W^{-1} = (V^{(-)})^{-1} V̂' で W W^{-1} ≈ I）。
#  Step 2: 行列単位と標本 x で V̂'(W x W^{-1})(V̂')^{-1} ≈ T_{(V^{(-)})}(x) ≈ V̂' x (V̂')^{-1}、W x ≈ x W。
#  Step 3: W はスカラー: 非対角成分のボールが 0 を含み、対角成分のボールが互いに重なる。c := W_{11}。
#  Step 4: c のボールは 0 を含まない。
#  Step 5（主張）: V^{(-)}（厳密な値を移したもの）と c V̂' のボールが重なる。
#  参考（主張しない）: c と (2 sinh 2K_2)^{M_col/2} = (15/4)^{M_col/2} を並べて表示する。
#  対照: 零モードの係数を |e(0)| にした V̂' では、e(0) < 0 のとき (V̂')^{-1} V^{(-)} がスカラーにならない。
load("../def_hat_Vprime/_prelude.sage")
rep = Report("V_minus_eq_c_hat_Vprime")

def is_scalar_ball(Wm):
    n = Wm.nrows()
    off = all(Wm[a, b].contains_zero() for a in range(n) for b in range(n) if a != b)
    dia = all(Wm[a, a].overlaps(Wm[0, 0]) for a in range(n))
    return off and dia

for M in MS:
    for Yq in YS:
        s = HatSetting(M, Yq)
        tg = s.tag(); n = s.n; J = s.J
        Vb, Vib, Vp, Vm = s.Vb, s.Vib, s.Vp, s.Vm
        W = body_product(Vm, Vb)
        Wi = body_product(Vib, Vp)
        rep.check(balls_overlap(Vb, body_product(Vp, W)), f"Step 1 {tg}: V^(-) = V̂' W", quiet=True)
        rep.check(balls_overlap(body_product(W, Wi), s.Ib) and balls_overlap(body_product(Wi, W), s.Ib), f"Step 1 {tg}: W W^-1 = W^-1 W = I", quiet=True)
        ok2 = True
        tests = [s.ZrF[j] for j in J] + [s.YrF[j] for j in J] + [body_product(s.ZrF[1], s.YrF[M])]
        for X in tests:
            xb = s.mcb(X)
            lhs = s.mcb(s.T_composite(X))
            mid = body_product(body_product(Vp, body_product(body_product(W, xb), Wi)), Vm)
            ok2 &= balls_overlap(lhs, mid) and balls_overlap(mid, s.Tvp(xb)) and balls_overlap(body_product(W, xb), body_product(xb, W))
        rep.check(ok2, f"Step 2 {tg}: V̂'(WxW^-1)(V̂')^-1 = T_(V^(-))(x) = V̂'x(V̂')^-1、Wx = xW（生成元 Z_j・Y_j と標本）", quiet=True)
        rep.check(is_scalar_ball(W), f"Step 3 {tg}: W はスカラー（非対角が 0 を含み、対角が重なる）")
        c = W[0, 0]
        rep.check(not c.contains_zero(), f"Step 4 {tg}: c ≠ 0", quiet=True)
        rep.check(balls_overlap(Vb, body_scalar(c, Vp)), f"Step 5 {tg}: 主張 V^(-) = c V̂'")
        ref_ = RB(QQ(15)/4)**(QQ(M)/2)
        print(f"  参考 {tg}: c ≈ {c.real().mid().n(20)} + {c.imag().mid().n(20)}i（半径 {c.rad().n(10)}）、(15/4)^(M/2) ≈ {ref_.mid().n(20)}")
        if s.r0 < 1:
            alt = body_finite_sum([body_scalar(CB(abs(s.eps[v]) if v == M else s.eps[v]), body_difference(s.Pb[v], s.half)) for v in J])
            Wa = body_product(body_exp_ball(body_negation(alt)), Vb)
            rep.check(not is_scalar_ball(Wa), f"対照 {tg}: 零モードの係数を |e(0)| にすると (V̂')^-1 V^(-) はスカラーでない")
rep.finish()

# 対象ラベル: trace_of_W_power_sector_decomposition
# 証明の最後の鎖（tr(W^n) から tr((V^(+))^nP^(+)) + tr((V^(-))^nP^(-)) までの 8 等号）を確かめる。
# 厳密: 第 1〜6 行（単位行列・P^(+) + P^(-) = I・分配・1_C 倍・トレースの線型性・1_C z = z）は W によらない等号なので、
#   W を QQ(i) の乱数行列（種を固定）に替え、M_col = 2..4、n = 0..4 で隣の行と完全に一致することを見る。
# ボール（ℝ への脱出）: 第 7・8 行は本文の W・V^(+)・V^(-) で確かめる。B = exp((1/2)K_1D)・C_± = exp((i/2)K_1H_1^(±)) は
#   本文の部分和と尾の上界のボール、V_2 は def_transfer_matrix の成分の式で exp(K_2 n) を実数のボールにしたもの。
#   W := (BV_2)B、V^(±) := (C_±V_2)C_±。M_col = 2..4、(K_1, K_2) ∈ {(1/4,1/2), (1,1)}、n = 0..4 で各行のトレースのボールが重なることを見る。
# 対照: 右辺から tr((V^(-))^nP^(-)) を落とすと、n = 0 で tr(W^0) = 2^M_col と 2^(M_col-1) が交わらない。
load("_prelude.sage")
set_random_seed(20261208)
for M in range(2, 5):
    n_dim = 2 ** M
    I = identity_matrix(KG, n_dim)
    Pp = projector_plus(M)
    Pm = projector_minus(M)
    Wr = random_KG_matrix(n_dim)
    for k in range(5):
        Wk = Wr ** k
        lines = [
            Wk.trace(),
            body_product(Wk, I).trace(),
            body_product(Wk, body_sum(Pp, Pm)).trace(),
            body_sum(body_product(Wk, Pp), body_product(Wk, Pm)).trace(),
            body_sum(body_scalar(KG(1), body_product(Wk, Pp)), body_scalar(KG(1), body_product(Wk, Pm))).trace(),
            KG(1) * body_product(Wk, Pp).trace() + KG(1) * body_product(Wk, Pm).trace(),
            body_product(Wk, Pp).trace() + body_product(Wk, Pm).trace(),
        ]
        assert broken_lines(lines) == [], (M, k)
    Pp_b = to_CB(Pp)
    Pm_b = to_CB(Pm)
    D = bond_sum(M)
    for K1, K2 in [(QQ(1) / 4, QQ(1) / 2), (QQ(1), QQ(1))]:
        B = exp_ball(KG(K1 / 2) * D)
        Cp = exp_ball((i_K / 2) * KG(K1) * H1_plus(M))
        Cm = exp_ball((i_K / 2) * KG(K1) * H1_minus(M))
        V2 = V2_by_components(M, lambda m: (RB(K2) * m).exp(), CB)
        W = (B * V2) * B
        Vp = (Cp * V2) * Cp
        Vm = (Cm * V2) * Cm
        Wk = identity_matrix(CB, n_dim)
        Vpk = identity_matrix(CB, n_dim)
        Vmk = identity_matrix(CB, n_dim)
        for k in range(5):
            t_W = ball_trace(Wk)
            t6 = ball_trace(Wk * Pp_b) + ball_trace(Wk * Pm_b)
            t7 = ball_trace(Vpk * Pp_b) + ball_trace(Wk * Pm_b)
            t8 = ball_trace(Vpk * Pp_b) + ball_trace(Vmk * Pm_b)
            for a, b in [(t_W, t6), (t6, t7), (t7, t8)]:
                assert a.overlaps(b), (M, K1, K2, k)
            if k == 0:
                assert not t_W.overlaps(ball_trace(Vpk * Pp_b))
            Wk = Wk * W
            Vpk = Vpk * Vp
            Vmk = Vmk * Vm
    print(f"  M_col={M}: 第 1〜6 行は乱数の W で n = 0..4 の全てで厳密に一致、第 6→7・7→8 行と全体のボールが重なる。(-) の項を落とすと n = 0 で崩れる")
print("RESULT: PASS")

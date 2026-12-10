# 対象ラベル: epsilon_minus_projector_on_epsilon_eigen_matrix。
# M_col = 2, 3、η = ±1。εQ = Qε = ηQ を満たす一般の Q として Q := A X A（A := (1/2)(I + ηε)、X は QQ(i) の乱数の行列、種を固定）を取る。
# 準備 1（1 − (1/2)(1 + η) = (1/2)(1 − η) の鎖。QQ(i) の元）、準備 2・3（P^(+)Q + P^(−)Q = Q、QP^(+) + QP^(−) = Q の鎖）、
# 左から掛けた鎖と右から掛けた鎖の各行を QQ(i) で厳密に比べる。
# 否定コントロール: 仮定を満たさない Q := X では主張が崩れる。
load("../../_shared/full_spectrum_of_transfer_matrix.sage")

rep = FSReport("epsilon_minus_projector_on_epsilon_eigen_matrix")
KI = QuadraticField(-1, 'i'); iK = KI.gen()
set_random_seed(20261211)
half = KI(QQ(1) / 2)
rnd = lambda: KI(QQ.random_element(20, 20)) + iK * KI(QQ.random_element(20, 20))
for M in [2, 3]:
    Pp, Pm, E, I = plus_projector(M, KI)
    n = 2**M
    for eta in [KI(1), KI(-1)]:
        A = half * (I + eta * E)
        X = matrix(KI, n, n, lambda a, b: rnd())
        Q = A * X * A
        rep.check(E * Q == Q * E == eta * Q, f"M={M}, η={eta}: 仮定 εQ = Qε = ηQ")
        cp = half * (1 + eta); cm = half * (1 - eta)
        one = KI(1)
        pre1 = [one - half * (one + eta), one - (half * one + half * eta), one + (-(half * one + half * eta)),
                one + ((-half * one) + (-half * eta)), (one + (-half * one)) + (-half * eta), (one - half * one) - half * eta,
                (one - half) - half * eta, (KI(QQ(1)) - KI(QQ(1) / 2)) - half * eta, KI(QQ(1) - QQ(1) / 2) - half * eta, KI(QQ(1) / 2) - half * eta, half - half * eta, half * one - half * eta, half * (one - eta)]
        rep.check(chain_ok(pre1), f"M={M}, η={eta}: 準備 1 の鎖の各行")
        rep.check(chain_ok([Pp * Q + Pm * Q, (Pp + Pm) * Q, I * Q, Q]), f"M={M}, η={eta}: 準備 2 の鎖の各行")
        rep.check(chain_ok([Q * Pp + Q * Pm, Q * (Pp + Pm), Q * I, Q]), f"M={M}, η={eta}: 準備 3 の鎖の各行")
        left = [Pm * Q, Q - Pp * Q, 1 * Q - Pp * Q, 1 * Q - cp * Q, (1 - cp) * Q, cm * Q]
        rep.check(chain_ok(left), f"M={M}, η={eta}: 左から掛けた鎖の各行")
        right = [Q * Pm, Q - Q * Pp, 1 * Q - Q * Pp, 1 * Q - cp * Q, (1 - cp) * Q, cm * Q]
        rep.check(chain_ok(right), f"M={M}, η={eta}: 右から掛けた鎖の各行")
        rep.check(not (Pm * X == cm * X and X * Pm == cm * X), f"M={M}, η={eta}: 否定コントロール: 仮定を満たさない X では主張が崩れる")
rep.finish()

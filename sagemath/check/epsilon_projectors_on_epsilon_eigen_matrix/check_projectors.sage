# 対象ラベル: epsilon_projectors_on_epsilon_eigen_matrix。
# M_col = 2, 3、η = ±1。εQ = Qε = ηQ を満たす一般の Q として Q := A X A（A := (1/2)(I + ηε)、X は QQ(i) の乱数の行列、種を固定）を取る。
# ε^2 = I から εA = Aε = ηA なので仮定を満たす（これも確かめる）。
# (1) の左右の鎖の各行、(2) の P^{(+)}Q + P^{(−)}Q = Q と P^{(−)}Q の鎖の各行を QQ(i) で厳密に比べる。
# 否定コントロール: 仮定を満たさない Q := X では (1) が崩れる。
load("../../_shared/full_spectrum_of_transfer_matrix.sage")

rep = FSReport("epsilon_projectors_on_epsilon_eigen_matrix")
KI = QuadraticField(-1, 'i'); iK = KI.gen()
set_random_seed(20261210)
half = KI(QQ(1) / 2)
for M in [2, 3]:
    Pp, Pm, E, I = plus_projector(M, KI)
    for eta in [KI(1), KI(-1)]:
        A = half * (I + eta * E)
        X = matrix(KI, 2**M, 2**M, lambda a, b: KI(QQ.random_element(20, 20)) + iK * KI(QQ.random_element(20, 20)))
        Q = A * X * A
        rep.check(E * Q == Q * E == eta * Q, f"M={M}, η={eta}: 仮定 εQ = Qε = ηQ")
        cp = half * (1 + eta); cm = half * (1 - eta)
        left = [Pp * Q, (half * (I + E)) * Q, half * ((I + E) * Q), half * (I * Q + E * Q), half * (Q + E * Q),
                half * (Q + eta * Q), half * (1 * Q + eta * Q), half * ((1 + eta) * Q), cp * Q]
        rep.check(chain_ok(left), f"M={M}, η={eta}: (1) 左から掛けた鎖の各行")
        right = [Q * Pp, Q * (half * (I + E)), half * (Q * (I + E)), half * (Q * I + Q * E), half * (Q + Q * E),
                 half * (Q + eta * Q), cp * Q]
        rep.check(chain_ok(right), f"M={M}, η={eta}: (1) 右から掛けた鎖の各行")
        rep.check(chain_ok([Pp * Q + Pm * Q, (Pp + Pm) * Q, I * Q, Q]), f"M={M}, η={eta}: (2) P^(+)Q + P^(−)Q = Q の鎖")
        rows2 = [Pm * Q, Q - Pp * Q, 1 * Q - cp * Q, (1 - cp) * Q, cm * Q]
        rep.check(chain_ok(rows2) and Q * Pm == cm * Q, f"M={M}, η={eta}: (2) P^(−)Q = QP^(−) = (1/2)(1 − η)Q の鎖")
        rep.check(not (Pp * X == cp * X and X * Pp == cp * X), f"M={M}, η={eta}: 否定コントロール: 仮定を満たさない X では (1) が崩れる")
rep.finish()

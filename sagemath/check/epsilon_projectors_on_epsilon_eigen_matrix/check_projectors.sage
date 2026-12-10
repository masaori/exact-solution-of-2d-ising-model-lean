# 対象ラベル: epsilon_projectors_on_epsilon_eigen_matrix。
# M_col = 2, 3、η = ±1。εQ = Qε = ηQ を満たす一般の Q として Q := A X A（A := (1/2)(I + ηε)、X は QQ(i) の乱数の行列、種を固定）を取る。
# ε^2 = I から εA = Aε = ηA なので仮定を満たす（これも確かめる）。
# 準備（aQ + bQ = (a + b)Q の成分の鎖。a, b は QQ(i) の乱数）、左から掛けた鎖と右から掛けた鎖の各行を QQ(i) で厳密に比べる。
# 否定コントロール: 仮定を満たさない Q := X では主張が崩れる。
load("../../_shared/full_spectrum_of_transfer_matrix.sage")

rep = FSReport("epsilon_projectors_on_epsilon_eigen_matrix")
KI = QuadraticField(-1, 'i'); iK = KI.gen()
set_random_seed(20261210)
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
        a, b = rnd(), rnd()
        okp = all(chain_ok([(a * Q + b * Q)[k, l], (a * Q)[k, l] + (b * Q)[k, l], a * Q[k, l] + b * Q[k, l], (a + b) * Q[k, l], ((a + b) * Q)[k, l]])
                  for k in range(n) for l in range(n))
        rep.check(okp, f"M={M}, η={eta}: 準備 aQ + bQ = (a + b)Q の成分の鎖の各行")
        cp = half * (1 + eta)
        left = [Pp * Q, (half * (I + E)) * Q, half * ((I + E) * Q), half * (I * Q + E * Q), half * (Q + E * Q),
                half * (Q + eta * Q), half * (1 * Q + eta * Q), half * ((1 + eta) * Q), cp * Q]
        rep.check(chain_ok(left), f"M={M}, η={eta}: 左から掛けた鎖の各行")
        right = [Q * Pp, Q * (half * (I + E)), half * (Q * (I + E)), half * (Q * I + Q * E), half * (Q + Q * E),
                 half * (Q + eta * Q), half * (1 * Q + eta * Q), half * ((1 + eta) * Q), cp * Q]
        rep.check(chain_ok(right), f"M={M}, η={eta}: 右から掛けた鎖の各行")
        rep.check(not (Pp * X == cp * X and X * Pp == cp * X), f"M={M}, η={eta}: 否定コントロール: 仮定を満たさない X では主張が崩れる")
rep.finish()

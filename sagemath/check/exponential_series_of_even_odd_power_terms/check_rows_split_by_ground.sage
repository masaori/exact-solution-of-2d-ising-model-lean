# 対象ラベル: exponential_series_of_even_odd_power_terms
# 部分和の中間目標で Σa_n = α_N、Σb_n = β_N を示す行（a_n・b_n の定義、1/2 を有限和の外へ出す、和の有限和・差の有限和を分ける）を、
# x を QQ 上の不定元に置いて一行ずつ厳密に確かめる（N = 0..12）。
S = PolynomialRing(QQ, "x")
x = S.gen()
half = QQ(1) / 2
for N in range(13):
    K = range(N + 1)
    p = [x^n / factorial(n) for n in K]
    q = [(-x)^n / factorial(n) for n in K]
    for sgn, parity in ((1, 0), (-1, 1)):
        c = [x^n / factorial(n) if n % 2 == parity else S(0) for n in K]     # a_n（偶数）・b_n（奇数）の値
        rows = [
            sum(c, S(0)),
            sum((half * (p[n] + sgn * q[n]) for n in K), S(0)),
            half * sum((p[n] + sgn * q[n] for n in K), S(0)),
            half * (sum(p, S(0)) + sgn * sum(q, S(0))),
        ]
        assert all(r == rows[0] for r in rows), (N, sgn)
        assert N == 0 or rows[0] != half * (sum(p, S(0)) - sgn * sum(q, S(0)))     # 対照: 符号を逆にすると一致しない
print("PASS: a_n・b_n の有限和を α_N・β_N へ直す行を N = 0..12 で厳密に確かめた")

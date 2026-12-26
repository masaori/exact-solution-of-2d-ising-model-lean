# 対象ラベル: ad_binomial
# 帰納段階の三つの鎖（交換子の展開・符号の処理・和の範囲の揃え）と、Step 1 の 1·I Y I → 1·Y I → 1·Y の行を一行ずつ確かめる。
# X, Y の成分は QQ(i) 上の多項式環の独立な不定元（n = 1, 2。m = 0..4）。厳密等号。
GAUSSIAN = QuadraticField(-1, "i")


def binom(m, k):
    # def_binomial_coefficient の約束: k < 0 と k > m では 0
    return binomial(m, k) if 0 <= k <= m else 0


def ad_pow(X, Y, m):
    out = Y
    for _ in range(m):
        out = X * out - out * X
    return out


def equal_rows(rows, label):
    for r, (a, b) in enumerate(zip(rows, rows[1:]), start=1):
        assert a == b, f"{label}: {r} 行目と {r + 1} 行目"


count = 0
for n in (1, 2):
    R = PolynomialRing(GAUSSIAN, [f"x{i}{j}" for i in range(n) for j in range(n)] + [f"y{i}{j}" for i in range(n) for j in range(n)])
    g = R.gens()
    X, Y = matrix(R, n, n, g[:n * n]), matrix(R, n, n, g[n * n:])
    O, I = zero_matrix(R, n), identity_matrix(R, n)
    msum = lambda ms: sum(ms, O)
    equal_rows([binom(0, 0) * X^0 * Y * (-X)^0, 1 * (X^0 * Y * (-X)^0), 1 * (I * Y * I), 1 * (Y * I), 1 * Y, Y, ad_pow(X, Y, 0)], f"n={n} Step 1")
    for m in range(5):
        K = range(m + 1)
        P = {k: X^k * Y * (-X)^(m - k) for k in K}
        Q = {k: X^k * Y * (-X)^(m + 1 - k) for k in range(m + 2)}
        S = msum(binom(m, k) * P[k] for k in K)
        equal_rows([
            ad_pow(X, Y, m + 1),
            X * ad_pow(X, Y, m) - ad_pow(X, Y, m) * X,
            X * S - S * X,
            msum(X * (binom(m, k) * P[k]) for k in K) - S * X,
            msum(X * (binom(m, k) * P[k]) for k in K) - msum((binom(m, k) * P[k]) * X for k in K),
            msum(binom(m, k) * (X * P[k]) for k in K) - msum(binom(m, k) * (P[k] * X) for k in K),
            msum(binom(m, k) * ((X * X^k) * Y * (-X)^(m - k)) for k in K) - msum(binom(m, k) * (X^k * Y * ((-X)^(m - k) * X)) for k in K),
            msum(binom(m, k) * (X^(k + 1) * Y * (-X)^(m - k)) for k in K) - msum(binom(m, k) * (X^k * Y * (-X)^(m - k) * X) for k in K),
        ], f"n={n} m={m} 交換子の展開")
        equal_rows([
            -msum(binom(m, k) * (X^k * Y * (-X)^(m - k) * X) for k in K),
            -msum(binom(m, k) * (X^k * Y * (-(-X)^(m + 1 - k))) for k in K),
            -msum(binom(m, k) * (-Q[k]) for k in K),
            -msum(-(binom(m, k) * Q[k]) for k in K),
            -(-msum(binom(m, k) * Q[k] for k in K)),
            msum(binom(m, k) * Q[k] for k in K),
        ], f"n={n} m={m} 符号の処理")
        first = msum(binom(m, j - 1) * Q[j] for j in range(1, m + 2))
        second = msum(binom(m, j) * Q[j] for j in range(0, m + 1))
        equal_rows([
            ad_pow(X, Y, m + 1),
            first + second,
            (first + O) + (second + O),
            (first + 0 * (X^0 * Y * (-X)^(m + 1))) + (second + 0 * (X^(m + 1) * Y * (-X)^0)),
            msum(binom(m, j - 1) * Q[j] for j in range(m + 2)) + msum(binom(m, j) * Q[j] for j in range(m + 2)),
            msum((binom(m, j - 1) + binom(m, j)) * Q[j] for j in range(m + 2)),
            msum(binom(m + 1, j) * Q[j] for j in range(m + 2)),
        ], f"n={n} m={m} 範囲の揃え")
        # 対照: 符号の行で内側の負号を落とすと一致しない（n = 1 と m ≥ 1 では可換なので両辺とも零になる）
        assert (n == 1 and m >= 1) or -msum(binom(m, k) * Q[k] for k in K) != second, (n, m)
        count += 1
print(f"PASS: 帰納段階の三つの鎖の全行（{count} 組の (n, m)）を厳密等号で確かめた")

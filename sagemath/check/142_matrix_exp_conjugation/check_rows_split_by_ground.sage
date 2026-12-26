# 対象ラベル: matrix_exp_conjugation
# Step 3 の 1/m! を二重和の中へ入れる二行、C_N = C + (C_N - C) の行、-X = (-1)X の行、Step 4 の単位行列を消す行、Step 5 の ‖Y‖ を和の外へ出す行と
# 単調性の行、極限の値 (‖C‖+1)·0 + 0·‖D‖ = 0 の鎖を確かめる。
# 等号は QQ(i) 上の多項式環の不定元で厳密に、‖·‖ の不等号は平方が有理数になる行列の平方同士を QQ で比べる。
GAUSSIAN = QuadraticField(-1, "i")

n = 2
R = PolynomialRing(GAUSSIAN, [f"x{i}{j}" for i in range(n) for j in range(n)] + [f"y{i}{j}" for i in range(n) for j in range(n)])
g = R.gens()
X, Y = matrix(R, n, n, g[:4]), matrix(R, n, n, g[4:])
O = zero_matrix(R, n)
msum = lambda ms: sum(ms, O)
assert -X == R(-1) * X
# Step 4: p = 0 と q = 0 の場合に、左の単位行列と右の単位行列を一つずつ消す行
I = identity_matrix(R, n)
assert X^0 == (-X)^0 == I
for e in range(5):
    assert X^0 * Y * (-X)^e == I * Y * (-X)^e == Y * (-X)^e, e
    assert X^e * Y * (-X)^0 == X^e * Y * I == X^e * Y, e
assert X^0 * Y * (-X)^0 == Y * (-X)^0 == Y * I == Y
# 対照: 指数が 1 なら消えない
assert X^1 * Y * (-X)^0 != Y and X^0 * Y * (-X)^1 != Y
for N in range(5):
    term = lambda m, k: X^k * Y * (-X)^(m - k)
    rows = [
        msum((1 / factorial(m)) * msum(binomial(m, k) * term(m, k) for k in range(m + 1)) for m in range(N + 1)),
        msum((1 / factorial(m)) * (binomial(m, k) * term(m, k)) for m in range(N + 1) for k in range(m + 1)),
        msum((QQ(binomial(m, k)) / factorial(m)) * term(m, k) for m in range(N + 1) for k in range(m + 1)),
    ]
    assert rows[0] == rows[1] == rows[2], N
    # 対照: 1/m! を落とすと N ≥ 2 で一致しない
    assert N < 2 or rows[0] != msum(binomial(m, k) * term(m, k) for m in range(N + 1) for k in range(m + 1))
    CN, C = msum(X^k / factorial(k) for k in range(N + 1)), X
    assert CN == C + (CN - C)

L = PolynomialRing(QQ, ["C_norm", "D_norm"])
c, d = L.gens()
assert (c + 1) * 0 + 0 * d == 0 + 0 * d == L(0) + 0 == 0

# Step 5: ‖X^p Y (-X)^q/(p! q!)‖ ≤ ‖Y‖ a^p/p! a^q/q! を各項で確かめ（平方を QQ で比べる）、D_N の上で足す
norm_sq = lambda M: sum(QQ(z.norm()) for z in M.list())
X0 = matrix(GAUSSIAN, [[3, 0], [0, 4 * GAUSSIAN.gen()]])      # ‖X0‖ = 5
Y0 = matrix(GAUSSIAN, [[1, 2], [2, 4 * GAUSSIAN.gen()]])      # ‖Y0‖ = 5
a, y = QQ(5), QQ(5)
assert norm_sq(X0) == a^2 and norm_sq(Y0) == y^2 and norm_sq(-X0) == norm_sq((-1) * X0) == a^2
for N in range(1, 6):
    DN = [(p, q) for p in range(N + 1) for q in range(N + 1) if p + q > N]
    bound = {(p, q): (a^p / factorial(p)) * (a^q / factorial(q)) for (p, q) in DN}
    for (p, q) in DN:
        assert norm_sq(X0^p * Y0 * (-X0)^q / (factorial(p) * factorial(q))) <= (y * bound[p, q])^2, (N, p, q)
    assert sum(y * bound[pq] for pq in DN) == y * sum(bound[pq] for pq in DN), N
print("PASS: 二重和の係数の二行・差の相殺・−X = (−1)X・単位行列を消す行・各項の評価と係数を外へ出す行・極限の値の鎖を確かめた")

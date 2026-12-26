# 対象ラベル: anticommutator_of_Z_and_Y
# (2·1)I・O = 0·I = (2·0)I の行と、テンソル因子の符号を -1 倍として外へ出す三行、-(-σ^xσ^z) の行を一行ずつ確かめる。
# 行列は QQ(i) 上で本文の定義のとおりクロネッカー積で作る（M = 2, 3, 4 の全 (μ,ν)）。厳密等号。
GAUSSIAN = QuadraticField(-1, "i")
i = GAUSSIAN.gen()
I2 = identity_matrix(GAUSSIAN, 2)
sx = matrix(GAUSSIAN, [[0, 1], [1, 0]])
sy = matrix(GAUSSIAN, [[0, -i], [i, 0]])
sz = matrix(GAUSSIAN, [[1, 0], [0, -1]])


def kron(factors):
    out = identity_matrix(GAUSSIAN, 1)
    for F in factors:
        out = out.tensor_product(F, subdivide=False)
    return out


def site(M, mu, F):
    # σ^x を 1..μ-1 番目、F を μ 番目、I を残りに置く
    return kron([sx] * (mu - 1) + [F] + [I2] * (M - mu))


def replaced(factors, at, F):
    return factors[:at] + [F] + factors[at + 1:]


assert -(-(sx * sz)) == sx * sz == -(sz * sx)
assert -(-(sx * sy)) == sx * sy == -(sy * sx)
count = 0
for M in (2, 3, 4):
    Id = identity_matrix(GAUSSIAN, 2^M)
    O = zero_matrix(GAUSSIAN, 2^M)
    assert Id + Id == 2 * Id == (2 * GAUSSIAN(1)) * Id
    assert O == GAUSSIAN(0) * Id == (2 * GAUSSIAN(0)) * Id
    for (P, Q, same) in ((sz, sz, True), (sz, sy, False), (sy, sy, True)):
        for mu in range(1, M + 1):
            for nu in range(1, M + 1):
                A, B = site(M, mu, P), site(M, nu, Q)
                assert A * B + B * A == (2 * GAUSSIAN(1 if same and mu == nu else 0)) * Id, (M, mu, nu)
                if mu == nu:
                    continue
                # 小さい方の添字の因子で σ^x と P（または Q）が入れ替わり、そこに符号が出る
                lo, F = (mu, P) if mu < nu else (nu, Q)
                left = [u * v for u, v in zip(([sx] * (mu - 1) + [P] + [I2] * (M - mu)), ([sx] * (nu - 1) + [Q] + [I2] * (M - nu)))]
                right = [v * u for u, v in zip(([sx] * (mu - 1) + [P] + [I2] * (M - mu)), ([sx] * (nu - 1) + [Q] + [I2] * (M - nu)))]
                at = lo - 1
                assert left[at] == -right[at]
                rows = [
                    kron(replaced(left, at, -right[at])),
                    kron(replaced(left, at, GAUSSIAN(-1) * right[at])),
                    GAUSSIAN(-1) * kron(replaced(left, at, right[at])),
                    -kron(replaced(left, at, right[at])),
                    -kron(right),
                ]
                assert A * B == rows[0] and all(r == rows[0] for r in rows), (M, mu, nu)
                assert rows[0] != kron(right)     # 対照: 符号を落とすと一致しない
                count += 1
print(f"PASS: 符号を外へ出す三行を μ≠ν の {count} 組で、(2·1)I と (2·0)I の行を M = 2, 3, 4 で確かめた")

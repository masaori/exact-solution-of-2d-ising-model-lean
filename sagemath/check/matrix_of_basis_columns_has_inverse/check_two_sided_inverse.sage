# 対象ラベル: matrix_of_basis_columns_has_inverse
load("../trace_of_idempotent/_prelude.sage")

for n in range(1, 5):
    for seed in SEEDS:
        P = concrete_invertible(n, seed + 200)
        E = [matrix(K, n, 1, [K(1) if j == k else K(0) for j in range(n)])
             for k in range(n)]
        coeffs = [P.solve_right(e) for e in E]                 # 各標準列の基底展開
        C = matrix(K, n, n, lambda j, k: coeffs[k][j, 0])
        I = body_identity(K, n)
        for i in range(n):
            for k in range(n):
                chain = [
                    body_product(P, C)[i, k],
                    sum((P[i, j] * C[j, k] for j in range(n)), K(0)),
                    sum((C[j, k] * P[i, j] for j in range(n)), K(0)),
                    sum((coeffs[k][j, 0] * P[i, j] for j in range(n)), K(0)),
                    E[k][i, 0],
                    K(1) if i == k else K(0),
                    I[i, k],
                ]
                for step in range(len(chain) - 1):
                    assert chain[step] == chain[step + 1], (n, seed, i, k, step)
        assert body_product(P, C) == I
        for l in range(n):
            y = body_difference(body_product(body_product(C, P), E[l]), E[l])
            py_chain = [
                body_product(P, y),
                body_product(P, body_product(body_product(C, P), E[l]))
                    - body_product(P, E[l]),
                body_product(body_product(P, body_product(C, P)), E[l])
                    - body_product(P, E[l]),
                body_product(body_product(body_product(P, C), P), E[l])
                    - body_product(P, E[l]),
                body_product(body_product(I, P), E[l]) - body_product(P, E[l]),
                body_product(P, E[l]) - body_product(P, E[l]),
                body_zero(K, n, 1),
            ]
            for step in range(len(py_chain) - 1):
                assert py_chain[step] == py_chain[step + 1], (n, seed, l, step)
            assert all(y[j, 0] == 0 for j in range(n))
            assert body_product(body_product(C, P), E[l]) == E[l]
            for j in range(n):
                assert body_product(C, P)[j, l] == E[l][j, 0] == I[j, l]
        assert body_product(C, P) == I and C == P.inverse()

Pbad = matrix(K, 2, 2, [[1, 1], [0, 0]])
assert Pbad.det() == 0
print("1〜4次元の可逆な基底列行列で左右の行列積と証明の各段を確認")
print("否定コントロール: 重複列の行列には逆行列がない")
print("RESULT: PASS")

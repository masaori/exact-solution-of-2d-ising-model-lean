# 対象ラベル: bases_of_direct_sum_form_basis
load("../trace_of_idempotent/_prelude.sage")

def lc(vecs, coeffs, n):
    return sum((coeffs[j] * vecs[j] for j in range(len(vecs))), body_zero(K, n, 1))

for n in range(1, 5):
    for r, seed, Q in idempotents(n):
        U, W = Q.column_space(), Q.right_kernel()
        assert U.intersection(W).dimension() == 0 and U.dimension() + W.dimension() == n
        us = [matrix(K, n, 1, list(v)) for v in U.basis()]
        ws = [matrix(K, n, 1, list(v)) for v in W.basis()]
        vs = us + ws
        P = columns_matrix(K, vs, n)
        assert P.rank() == n                                      # 線型独立
        for k in range(n):
            x = matrix(K, n, 1, [K(1) if j == k else K(0) for j in range(n)])
            a = body_product(Q, x)
            b = body_difference(x, a)
            assert vector(K, list(a.column(0))) in U
            assert vector(K, list(b.column(0))) in W
            ca = columns_matrix(K, us, n).solve_right(a) if r else matrix(K, 0, 1)
            cb = columns_matrix(K, ws, n).solve_right(b) if n - r else matrix(K, 0, 1)
            first = lc(us, [ca[j, 0] for j in range(r)], n)
            second = lc(ws, [cb[j, 0] for j in range(n - r)], n)
            chain = [x, body_sum(a, b), body_sum(first, second),
                     lc(vs, [ca[j, 0] for j in range(r)] +
                        [cb[j, 0] for j in range(n - r)], n)]
            for step in range(len(chain) - 1):
                assert chain[step] == chain[step + 1], (n, r, seed, k, step)
        assert P.right_kernel().dimension() == 0                # 零の線型結合は零係数だけ

Pbad = matrix(K, 2, 2, [[1, 1], [0, 0]])
assert Pbad.right_kernel().dimension() == 1
print("1〜4次元の各階数・各3例で張る計算と線型独立性を確認")
print("否定コントロール: 重複した列の族は線型独立でない")
print("RESULT: PASS")

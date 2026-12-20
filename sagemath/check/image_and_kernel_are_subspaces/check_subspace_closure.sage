# 対象ラベル: image_and_kernel_are_subspaces
load("../trace_of_idempotent/_prelude.sage")

for n in range(1, 5):
    for seed in SEEDS:
        Q = matrix(K, n, n, lambda j, k: K((j + 1) * (k + seed)))
        zero = body_zero(K, n, 1)
        x = matrix(K, n, 1, lambda j, _: K(j + seed))
        y = matrix(K, n, 1, lambda j, _: K(2 * j - seed))
        a = K(seed) + i_K
        assert body_product(Q, zero) == zero
        assert body_product(Q, x + y) == body_product(Q, x) + body_product(Q, y)
        assert body_product(Q, a * x) == a * body_product(Q, x)
        assert body_product(Q, zero) == zero
        ker_x = zero
        ker_y = Q.right_kernel().basis_matrix().transpose().column(0) if Q.right_kernel().dimension() else vector(K, [0] * n)
        ker_y = matrix(K, n, 1, list(ker_y))
        assert body_product(Q, ker_x) == zero and body_product(Q, ker_y) == zero
        assert body_product(Q, ker_x + ker_y) == zero
        assert body_product(Q, a * ker_y) == zero
print("像と核の零元・和・スカラー倍を確認")
print("RESULT: PASS")

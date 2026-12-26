# <V1_in_Z_Y_epsilon>: V_1 の指数の肩の一致
import os
_dir = os.path.dirname(os.path.abspath(__file__)) if "__file__" in dir() else "."
load(os.path.join(_dir, "../../_shared/operators.sage"))

rep = CheckReport("V1_in_Z_Y_epsilon: V_1 の指数の肩の一致")
for M in [2, 3, 4, 5, 6]:
    lhs = sum(sz(m, M) @ sz(_wrap(m + 1, M), M) for m in range(1, M + 1))
    rhs = 1j * (
        sum(Yop(m, M) @ Zop(m + 1, M) for m in range(1, M))
        - eps_op(M) @ Yop(M, M) @ Zop(1, M)
    )
    rep.close(lhs, rhs, f"M={M}: V_1 の指数の肩")
# Step 4 の鎖を 1 行ずつ
for M in [2, 3, 4, 5, 6]:
    for K1 in [0.3, 0.9, 1.7]:
        S = [sz(m, M) @ sz(m + 1, M) for m in range(1, M)]; Sb = sz(M, M) @ sz(1, M)
        T = [Yop(m, M) @ Zop(m + 1, M) for m in range(1, M)]; W = eps_op(M) @ Yop(M, M) @ Zop(1, M)
        chain = [
            K1 * sum(sz(m, M) @ sz(_wrap(m + 1, M), M) for m in range(1, M + 1)),
            K1 * (sum(S) + Sb),
            K1 * (sum(1j * t for t in T) + 1j * (-W)),
            K1 * (1j * (sum(T) + (-W))),                          # finite_sum_of_scalar_multiples
            (K1 * 1j) * (sum(T) + (-W)),                          # scalar_multiple_is_associative
            (1j * K1) * (sum(T) + (-W)),                          # 積の可換律
            (1j * K1) * (sum(T) - W),
        ]
        for k in range(len(chain) - 1):
            rep.close(chain[k], chain[k + 1], f"M={M} K1={K1}: 指数の肩の鎖の {k + 1} 段目")
rep.finish()

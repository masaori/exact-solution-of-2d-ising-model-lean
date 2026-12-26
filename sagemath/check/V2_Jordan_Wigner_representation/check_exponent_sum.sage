# <V2_in_Z_Y>: V_2 の指数の肩の一致
import os
_dir = os.path.dirname(os.path.abspath(__file__)) if "__file__" in dir() else "."
load(os.path.join(_dir, "../../_shared/operators.sage"))

rep = CheckReport("V2_in_Z_Y: V_2 の指数の肩の一致")
for M in [2, 3, 4, 5, 6]:
    lhs = sum(sx(m, M) for m in range(1, M + 1))
    rhs = 1j * sum(Zop(m, M) @ Yop(m, M) for m in range(1, M + 1))
    rep.close(lhs, rhs, f"M={M}: sum sigma^x_m = i sum Z_m Y_m")
# Step 3 の指数の肩の鎖を 1 行ずつ
for M in [2, 3, 4, 5, 6]:
    for K2s in [0.2, 0.8, 1.5]:
        T = [Zop(m, M) @ Yop(m, M) for m in range(1, M + 1)]
        chain = [
            K2s * sum(sx(m, M) for m in range(1, M + 1)),
            K2s * sum(1j * t for t in T),
            K2s * (1j * sum(T)),                                  # finite_sum_of_scalar_multiples
            (K2s * 1j) * sum(T),                                  # scalar_multiple_is_associative
            (1j * K2s) * sum(T),                                  # 積の可換律
        ]
        for k in range(len(chain) - 1):
            rep.close(chain[k], chain[k + 1], f"M={M} K2*={K2s}: 指数の肩の鎖の {k + 1} 段目")
rep.finish()

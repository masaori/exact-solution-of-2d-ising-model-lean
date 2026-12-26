# <V2_in_Z_Y>: 各サイトの Jordan--Wigner 恒等式
import os
_dir = os.path.dirname(os.path.abspath(__file__)) if "__file__" in dir() else "."
load(os.path.join(_dir, "../../_shared/operators.sage"))

rep = CheckReport("V2_in_Z_Y: 各サイトの Jordan--Wigner 恒等式")
for M in [2, 3, 4, 5, 6]:
    for m in range(1, M + 1):
        rep.close(
            Zop(m, M) @ Yop(m, M),
            -1j * sx(m, M),
            f"M={M} m={m}: Z_m Y_m = -i sigma^x_m",
        )
# Step 2 の直後の鎖を 1 行ずつ: σ^x = 1_C σ^x = ((-i)·i)σ^x = (i·(-i))σ^x = i((-i)σ^x) = i(Z_mY_m)
for M in [2, 3, 4, 5, 6]:
    for m in range(1, M + 1):
        S = sx(m, M)
        chain = [S, 1.0 * S, ((-1j) * 1j) * S, (1j * (-1j)) * S, 1j * ((-1j) * S), 1j * (Zop(m, M) @ Yop(m, M))]
        for k in range(len(chain) - 1):
            rep.close(chain[k], chain[k + 1], f"M={M} m={m}: 鎖の {k + 1} 段目")
rep.finish()

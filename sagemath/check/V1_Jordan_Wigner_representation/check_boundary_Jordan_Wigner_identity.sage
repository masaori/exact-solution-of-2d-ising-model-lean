# <V1_in_Z_Y_epsilon>: 周期境界項の Jordan--Wigner 恒等式
import os
_dir = os.path.dirname(os.path.abspath(__file__)) if "__file__" in dir() else "."
load(os.path.join(_dir, "../../_shared/operators.sage"))

rep = CheckReport("V1_in_Z_Y_epsilon: 周期境界項の Jordan--Wigner 恒等式")
for M in [2, 3, 4, 5, 6]:
    rep.close(
        sz(M, M) @ sz(1, M),
        -1j * (eps_op(M) @ Yop(M, M) @ Zop(1, M)),
        f"M={M}: sigma^z_M sigma^z_1 = -i eps Y_M Z_1",
    )
# Step 3 の因子の計算を 1 行ずつ: 第 1 因子 Iσ^z、第 2〜M-1 因子 σ^xσ^x → II → I、第 M 因子 σ^xσ^yI → σ^xσ^y → iσ^z
import numpy as np
I2 = np.eye(2, dtype=complex); SX = sx(1, 1); SY = sy(1, 1); SZ = sz(1, 1)
def kron_all(factors):
    out = np.eye(1, dtype=complex)
    for A in factors:
        out = np.kron(out, A)
    return out
for M in [2, 3, 4, 5, 6]:
    n = M - 2
    chain = [
        kron_all([I2 @ SZ] + [SX @ SX @ I2] * n + [SX @ SY @ I2]),
        kron_all([I2 @ SZ] + [I2 @ I2] * n + [SX @ SY @ I2]),     # σ^xσ^x = I
        kron_all([I2 @ SZ] + [I2] * n + [SX @ SY]),               # identity_matrix_is_right_unit_of_mat_mult
        kron_all([SZ] + [I2] * n + [SX @ SY]),                    # identity_matrix_is_left_unit_of_mat_mult
        kron_all([SZ] + [I2] * n + [1j * SZ]),                    # σ^xσ^y = iσ^z
        1j * kron_all([SZ] + [I2] * n + [SZ]),
    ]
    rep.close(eps_op(M) @ Yop(M, M) @ Zop(1, M), chain[0], f"M={M}: eps Y_M Z_1 の因子ごとの積")
    for k in range(len(chain) - 1):
        rep.close(chain[k], chain[k + 1], f"M={M}: 因子の計算の {k + 1} 段目")
    # 境界項の鎖: S = -(-S) = -((-1_C)S) = -((i·i)S) = -(i(iS)) = -(i(eps Y_M Z_1)) = i(-(eps Y_M Z_1))
    S = sz(M, M) @ sz(1, M); W = eps_op(M) @ Yop(M, M) @ Zop(1, M)
    chain = [S, -(-S), -((-1.0) * S), -((1j * 1j) * S), -(1j * (1j * S)), -(1j * W), 1j * (-W)]
    for k in range(len(chain) - 1):
        rep.close(chain[k], chain[k + 1], f"M={M}: 境界項の鎖の {k + 1} 段目")
rep.finish()

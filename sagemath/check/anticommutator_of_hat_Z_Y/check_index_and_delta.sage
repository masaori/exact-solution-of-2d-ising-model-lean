# 対象ラベル: anticommutator_of_hat_Z_Y
# 準備 1（j, k ∈ {1,…,N} で δ^{(M)}_{(j,k)} は j = k のとき 1、j ≠ k のとき 0）と、その帰結の 2 等号の鎖
# (e_{j,λ}e_{k,λ'})δ^{(M)}_{(j,k)} = (e_{j,λ}e_{k,λ'})0_C = 0_C（j ≠ k）、
# 主鎖の def_delta_M の行 δ^{(M)}_{(κ,0)} = δ^{(M)}_{(μ+ν,0)}（κ = -(μ+ν)）と def_hat_index_set の対の判定の行
# δ^{(M)}_{(μ+ν,0)} = δ_{ν,μ̄} を、M = 2..12、μ, ν ∈ M̂ = {1,…,M} で厳密に（ZZ・QQ 上の多項式環）確かめる。
# δ^{(M)} は def_delta_M の合同式の場合分け、δ_{ν,μ̄} は def_kronecker_delta の等号の場合分けで別々に組む。
# 共役添字 μ̄ は def_hat_index_set の場合分け（μ ≤ M-1 なら M-μ、μ = M なら M）で組み、閉性 μ̄ ∈ M̂ と、
# 自己共役な添字が μ = M と 2μ = M だけであることも確かめる。
# 対照: 共役添字を (+) の側の M+1-μ にすると対の判定の行が崩れる。零モードの共役を素朴な M-μ = 0 にすると M̂ から出る。

def deltaM(M, a, b):
    """def_delta_M: a ≡ b (mod M) なら 1、そうでなければ 0。"""
    return 1 if (a - b) % M == 0 else 0


def kron_delta(n, a, b):
    """def_kronecker_delta: a, b ∈ {1,…,n} について a = b なら 1、そうでなければ 0。"""
    assert 1 <= a <= n and 1 <= b <= n
    return 1 if a == b else 0


def bar(M, mu):
    """def_hat_index_set の共役添字。"""
    assert 1 <= mu <= M
    return M - mu if mu <= M - 1 else M


Pe = PolynomialRing(QQ, ['ej', 'ek'])
ej, ek = Pe.gens()
n_pairs = 0
broken = 0
for M in range(2, 13):
    for j in range(1, M + 1):
        for k in range(1, M + 1):
            assert deltaM(M, j, k) == (1 if j == k else 0)                # 準備 1
            if j != k:
                assert 0 < abs(j - k) <= M - 1
                lines = [(ej * ek) * deltaM(M, j, k), (ej * ek) * 0, Pe(0)]
                assert lines[0] == lines[1] == lines[2]
    for mu in range(1, M + 1):
        assert 1 <= bar(M, mu) <= M                                       # 共役添字の閉性
        assert (bar(M, mu) == mu) == (mu == M or 2 * mu == M)            # 自己共役な添字
        for nu in range(1, M + 1):
            kappa = -(mu + nu)
            assert kappa - 0 == -(mu + nu)
            assert deltaM(M, kappa, 0) == deltaM(M, mu + nu, 0)           # def_delta_M の行
            assert deltaM(M, mu + nu, 0) == kron_delta(M, nu, bar(M, mu))  # 対の判定の行
            if deltaM(M, mu + nu, 0) != (1 if nu == M + 1 - mu else 0):
                broken += 1                                                # 対照: (+) の側の共役添字
            n_pairs += 1
    assert M - M == 0 and not (1 <= M - M <= M)                           # 対照: 零モードの素朴な M-μ は M̂ の外
assert broken > 0
print(f"checked the diagonal of delta^(M), the delta rows and the conjugate index for M = 2..12 ({n_pairs} pairs (mu, nu)); control broke {broken} times")
print("RESULT: PASS")

# 対象ラベル: epsilon_real_square_is_identity
# 証明の冒頭の鎖 εε = (I_{Mat(d,ℂ)}ε)ε = (ε^0ε)ε = ε^1ε = ε^2 = I_{Mat(d,ℂ)}
# （epsilon_square_and_eigenvalues の ε^2 を def_exp (1) の冪として積 εε に読む段）を、M_col ∈ {1, 2, 3, 4} で厳密に確かめる。
# 積は mat_mult の成分の和で作り、冪は def_exp (1) の A^0 := I、A^{m+1} := A^m A で作る（Sage の * と ^ に頼らない）。
# 帰属: ℂ の元は QQbar。浮動小数点は使わない。

sigma_x = matrix(QQbar, [[0, 1], [1, 0]])


def epsilon(M):
    """global_spin_flip_kronecker_form の表示 ε = σ^x ⊠ ⋯ ⊠ σ^x（M 個の因子）。"""
    result = matrix(QQbar, [[1]])
    for _ in range(M):
        result = result.tensor_product(sigma_x)
    return result


def prod(A, B):
    """mat_mult: (AB)_ik := Σ_j A_ij B_jk（左から足す）。"""
    n = A.nrows()
    out = matrix(QQbar, n, n)
    for i in range(n):
        for k in range(n):
            s = QQbar(0)
            for j in range(n):
                s = s + A[i, j] * B[j, k]
            out[i, k] = s
    return out


def identity(d):
    """def_identity_matrix: I_{Mat(d,ℂ)}。"""
    return matrix(QQbar, d, d, lambda s, t: 1 if s == t else 0)


def power(A, q):
    """def_exp (1)（K = ℂ）: A^0 := I、A^{q+1} := A^q A。"""
    P = identity(A.nrows())
    for _ in range(q):
        P = prod(P, A)
    return P


count = 0
neg = 0
for M in [1, 2, 3, 4]:
    d = 2**M
    E = epsilon(M)
    I = identity(d)
    lines = [
        prod(E, E),                      # εε
        prod(prod(I, E), E),             # (Iε)ε
        prod(prod(power(E, 0), E), E),   # (ε^0ε)ε
        prod(power(E, 1), E),            # ε^1ε
        power(E, 2),                     # ε^2
        I,                               # I（epsilon_square_and_eigenvalues）
    ]
    # 各行の根拠
    assert prod(I, E) == E                          # identity_matrix_is_left_unit_of_mat_mult
    assert power(E, 0) == I                         # def_exp (1) の A^0 := I
    assert power(E, 1) == prod(power(E, 0), E)      # def_exp (1) の A^{m+1} := A^m A（m → 0）
    assert power(E, 2) == prod(power(E, 1), E)      # 同（m → 1）
    count += 4
    for a, b in zip(lines, lines[1:]):
        assert a == b, M
        count += 1
    # 否定コントロール: ε^2 を成分ごとの二乗と読むと ε そのもの（成分が 0 か 1）で、I にならない
    hadamard = matrix(QQbar, d, d, lambda s, t: E[s, t] * E[s, t])
    assert hadamard == E and hadamard != I
    neg += 1
print(f"M_col = 1, 2, 3, 4 で冒頭の鎖の 6 つの値と各行の根拠が一致した（{count} 件）。否定コントロール {neg} 件")
print("RESULT: PASS")

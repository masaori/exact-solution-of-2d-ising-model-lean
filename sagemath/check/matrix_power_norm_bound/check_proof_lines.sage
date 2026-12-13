# 対象ラベル: matrix_power_norm_bound
# 主張: K = ℝ・ℂ、A ∈ Mat(n, K)、m ≥ 1 で ‖A^m‖ ≤ ‖A‖^m（‖·‖ は def_matrix_norm の成分の平方和の平方根）。
# 証明（帰納法）: m = 1 は等号。‖A^{m+1}‖ = ‖A^m A‖ ≤ ‖A^m‖·‖A‖ ≤ ‖A‖^m·‖A‖ = ‖A‖^{m+1}。
# 帰属:
# - 行列は K = ℝ では QQ、K = ℂ では QQ(i)（ガウス有理数）の成分で持ち、行列の積・冪は厳密に。
# - ノルムは成分の絶対値の平方和（QQ の元）の平方根を AA（実代数的数）で取り、大小を厳密に比べる（浮動小数点なし）。
K_C.<i> = QuadraticField(-1)

def norm(X):
    s = sum(QQ((x*x.conjugate()) if X.base_ring() is K_C else x^2) for x in X.list())
    return AA(s).sqrt()

mats = [
    matrix(QQ, [[1, 2], [3, 4]]),
    matrix(QQ, [[0, 1], [0, 0]]),
    matrix(QQ, [[QQ(1)/2, -1, 0], [2, 0, QQ(1)/3], [-1, 1, 1]]),
    matrix(QQ, [[1]]),
    matrix(K_C, [[i, 1], [0, 1 - i]]),
    matrix(K_C, [[QQ(1)/2 + i, -2*i, 0], [1, i, 3], [0, -1, QQ(1)/3 - i]]),
]
n = 0
for A in mats:
    a = norm(A)
    assert norm(A^1) == a^1                                         # m = 1 は等号
    for m in range(1, 7):
        Am = A^m
        assert A^(m+1) == Am*A                                      # ‖A^{m+1}‖ = ‖A^m A‖ の行（A^{m+1} = A^m A）
        assert norm(Am*A) <= norm(Am)*a                             # 劣乗法性の行
        assert norm(Am) <= a^m                                      # 帰納法の仮定（主張の m の場合）
        assert norm(Am)*a <= a^m*a                                  # 帰納法の仮定を使う行
        assert a^m*a == a^(m+1)                                     # 冪の定義の行
        assert norm(A^(m+1)) <= a^(m+1)                             # 主張の m + 1 の場合
        n += 1
print(f"{len(mats)} 個の行列（K = ℝ・ℂ）と m = 1..6 の {n} 組で鎖の各行と主張が成り立つ")

# 対照: 逆向き ‖A‖^m ≤ ‖A^m‖ は冪零行列 A = [[0, 1], [0, 0]]、m = 2 で成り立たない（1 > 0）。
N = matrix(QQ, [[0, 1], [0, 0]])
assert not (norm(N)^2 <= norm(N^2))
print("対照: 逆向きの不等式は冪零行列で成り立たない")
print("RESULT: PASS")

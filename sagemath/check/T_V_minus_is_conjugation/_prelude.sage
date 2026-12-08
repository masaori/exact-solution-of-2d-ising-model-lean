# 対象ラベル: T_V_minus_is_conjugation
# S := (V_1^{(-)})^{1/2}（証明の記号）・V_2 とそれらの逆元を、可逆性の主張の検算と同じく厳密に作る。
# 共通の準備。(+) の側の検算と同じく、行列の成分は QQ(i)・QQ・AA で厳密に持ち、exp を含む行だけボールで囲む
# （ℝ への脱出: exp の極限）。H_1^{(-)} は _shared/minus_sector_exact.sage の H1_minus（def_H1_minus の成分の式）。
load("../../_shared/minus_sector_exact.sage")
load("../../_shared/transfer_matrix_factor_inverses.sage")


def V1m_half_exponent(M, K1):
    """def_V1_minus_square_root の指数の肩 X := (i/2)(K_1)_C H_1^{(-)}（KG で厳密）。"""
    return body_scalar((i_K / 2) * K1, H1_minus(M))


# (V_1^{(-)})^{1/2} = exp(X) を厳密に扱うため K_1 := 2 log y（y ∈ QQ, y > 1）と選ぶ。
# X = (log y)·(iH_1^{(-)}) で、iH_1^{(-)} が整数の固有値をもつ対角化可能な整数行列であることを確かめたうえで、
# exp(±X) を固有値 λ の射影に y^{±λ} を掛けて QQ で厳密に作る（ℝ への脱出は K_1 の選び方の一点）。
def iH1_minus_integer_matrix(M):
    """S_1 := iH_1^{(-)}。KG で作り、虚部が 0 で成分が整数であることを確かめてから QQ の行列にする。"""
    S = body_scalar(i_K, H1_minus(M))
    assert all(z.imag() == 0 and QQ(z.real()) in ZZ for z in S.list())
    return matrix(QQ, S.nrows(), S.ncols(), [QQ(z.real()) for z in S.list()])


def exp_V1m_half_exact(M, y, sign):
    """exp(sign·X)（K_1 = 2 log y）= Σ_λ y^{sign λ} P_λ を QQ で厳密に返す。"""
    y = QQ(y)
    assert y > 1
    return exp_by_spectral_projectors(iH1_minus_integer_matrix(M), lambda lam: y ** (sign * lam), QQ)
def number_field_matrices(mats):
    """AA の行列の組を、全成分を含む一つの数体の行列の組へ厳密に移す（AA の多項式環の計算を避けるため）。"""
    entries = [z for A in mats for z in A.list()]
    K, elts, _ = number_field_elements_from_algebraics(entries, minimal=True)
    out, k = [], 0
    for A in mats:
        m = A.nrows() * A.ncols()
        out.append(matrix(K, A.nrows(), A.ncols(), elts[k:k + m]))
        k += m
    return K, out


def factors_exact(M, x, y):
    """S, S^{-1}, V_2, V_2^{-1} を厳密に作り、定義どおりの逆元であることを確かめてから数体へ移して返す。"""
    n = 2**M
    a = prefactor_exact(M, x)
    V2 = V2_components_exact(M, x)
    V2inv = body_scalar(a**(-1), exp_iK2star_H2_exact(M, x, -1))
    S = exp_V1m_half_exact(M, y, +1).change_ring(AA)
    Sinv = exp_V1m_half_exact(M, y, -1).change_ring(AA)
    Id = body_identity(AA, n)
    assert body_product(S, Sinv) == Id == body_product(Sinv, S)
    assert body_product(V2, V2inv) == Id == body_product(V2inv, V2)
    return number_field_matrices([S, Sinv, V2, V2inv])


def generic_matrix(K, n):
    """成分が独立な不定元 x_{IJ} の n 次正方行列（全ての X ∈ R を一度に表す）。"""
    P = PolynomialRing(K, [f"x_{r}_{c}" for r in range(n) for c in range(n)])
    return P, matrix(P, n, n, P.gens())


def T_def(g, X):
    """def_T_g の T_g(X) = g·X·g^{-1}。Sage の行列積と Sage の inverse で作る（独立な経路）。"""
    R = X.base_ring()
    gi = g.inverse().change_ring(R)
    return (g.change_ring(R) * X) * gi


def T_prime(g, ginv, X):
    """mat_conj の T'_g(X) = (gX)g^{-1}。積は mat_mult の成分の式、g^{-1} は (ii) などが与える逆元で作る。"""
    R = X.base_ring()
    return body_product(body_product(g.change_ring(R), X), ginv.change_ring(R))

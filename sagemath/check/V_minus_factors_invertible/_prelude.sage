# 対象ラベル: V_minus_factors_invertible
# H_1^{(-)} の指数の肩と exp(±X) の厳密な作り方は V1_minus_half_invertible の検算の準備と同じものをここに置く。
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

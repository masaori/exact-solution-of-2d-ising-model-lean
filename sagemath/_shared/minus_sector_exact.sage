# ε の固有値 -1 の側（章「ε の固有値 -1 の側の V^{(-)} とその対角化」）の検算で共有する準備。
# ε・P^{(+)}・サイトの Pauli 行列・Z_m・Y_m・exp のボールは epsilon_projector_exact.sage（成分は QQ(i) = KG で厳密）、
# end は def_end_iso の文言どおりに組んだ写像（end_by_definition.sage）。
# ここで足すのは、本文の定め方どおりに組んだ H_1^{(-)}・P^{(-)}・F^{(-)} を張る数ベクトルと、数ベクトルの積である。
load("../../_shared/epsilon_projector_exact.sage")
load("../../_shared/end_by_definition.sage")


def bulk_sum(M):
    """S := Σ_{m=1}^{M-1} Y_m Z_{m+1}（def_finite_sum_of_matrices の左からの和）。"""
    return body_finite_sum([body_product(jw(M, m, 'y'), jw(M, m + 1, 'z')) for m in range(1, M)])


def boundary_term(M):
    """R := Y_M Z_1。"""
    return body_product(jw(M, M, 'y'), jw(M, 1, 'z'))


def H1_minus(M):
    """def_H1_minus: (Σ_{m=1}^{M-1} Y_m Z_{m+1}) + Y_M Z_1。Sage の `*`・`+` で組んだものと一致を確かめてから返す。"""
    H = body_sum(bulk_sum(M), boundary_term(M))
    n = 2 ** M
    Hs = sum((jw(M, m, 'y') * jw(M, m + 1, 'z') for m in range(1, M)), matrix(KG, n, n, 0)) + jw(M, M, 'y') * jw(M, 1, 'z')
    assert H == Hs
    return H


def projector_minus(M):
    """def_epsilon_minus_projector: P^{(-)} := (1/2)(I - ε)。def_matrix_difference・def_matrix_scalar_multiple の成分の式で組み、
    Sage の `-`・`/` で組んだものと一致を確かめてから返す。"""
    E = epsilon(M)
    n = 2 ** M
    P = body_scalar(KG(1) / 2, body_difference(body_identity(KG, n), E))
    assert P == (identity_matrix(KG, n) - E) / 2
    return P


def mat_vec(A, x):
    """mat_mult の成分の式で、n 行 1 列の行列として x を右から掛ける。"""
    col = matrix(A.base_ring(), A.ncols(), 1, list(x))
    return vector(A.base_ring(), body_product(A, col).list())


def std_vector(R, n, k):
    return vector(R, [1 if j == k else 0 for j in range(n)])


def odd_vectors(M):
    """F^{(-)} = {f | εf = -f} を張る f_k := e_k - εe_k（k = 1..2^M）。εf_k = -f_k を確かめてから返す。"""
    E = epsilon(M)
    n = 2 ** M
    out = []
    for k in range(n):
        e = std_vector(KG, n, k)
        f = e - mat_vec(E, e)
        assert mat_vec(E, f) == -f
        out.append(f)
    return out


def even_vectors(M):
    """対照: f_k := e_k + εe_k（εf = f。F^{(-)} の外）。"""
    E = epsilon(M)
    n = 2 ** M
    return [std_vector(KG, n, k) + mat_vec(E, std_vector(KG, n, k)) for k in range(n)]


def vec_balls_overlap(u, v):
    return all(a.overlaps(b) for a, b in zip(u, v))


def vec_balls_disjoint_somewhere(u, v):
    return any(not a.overlaps(b) for a, b in zip(u, v))


def broken_lines(ln):
    """隣の行と一致しない行の番号（第 k-1 行と第 k 行が違えば k）。"""
    return [k for k in range(1, len(ln)) if ln[k - 1] != ln[k]]


def random_KG_matrix(n):
    return matrix(KG, n, n, lambda r, s: KG(QQ.random_element(9, 9)) + i_K * QQ.random_element(9, 9))


def ball_trace(A):
    return sum(A[k, k] for k in range(A.nrows()))

# 対象ラベル: def_hat_number_operator・hat_number_operator_idempotent・hat_number_operators_commute・
#   trace_of_hat_number_operator_product・hat_joint_eigenspace_decomposition の検算の準備。
#  - Ẑ_μ・Ŷ_μ（本文の定め方の作用素）と def_hat_fermi の係数 (u^-_μ, u^+_μ, h) は anticommutator_of_hat_psi の検算の準備を読む。
#  - ψ̂†_μ = u^-_μ Ẑ_μ + h Ŷ_μ、ψ̂_μ = u^+_μ Ẑ_μ + h Ŷ_μ を、円分体 Q(ζ_{4M}) と全ての係数を含む数体 K（`number_field_elements_from_algebraics`）
#    の行列として厳密に作る。係数の |γ_2(θ_μ)| と √M_col は QQbar の元で、K へ移すのは代数的数の厳密な埋め込みである。浮動小数点は使わない。
#  - n̂_μ := ψ̂†_μ ψ̂_{μ̄}（def_hat_number_operator）。μ̄ は def_hat_index_set の共役添字（μ ∈ M̂° なら M_col − μ、μ = M_col なら M_col）。
#  - 結合定数は Y = exp(2K_1)、Z = exp(2K_2) の有理数で持ち、零モードの値 e(0) の符号は exp(e(0)) = X/Y と 1 の大小で決める
#    （gamma_2_theta_integer_momentum_nonzero の検算の準備）。e(0) > 0・< 0・= 0 の 3 組を使う。
load("../anticommutator_of_hat_psi/_prelude.sage")

COUPLINGS = [(QQ(3)/2, 3, "e(0) > 0"), (QQ(4), 3, "e(0) < 0"), (critical_Y(5), 5, "e(0) = 0")]
M_LIST = [2, 3, 4]


def e0_sign_matches(k, name):
    r = k['r']
    return {"e(0) > 0": r > 1, "e(0) < 0": r < 1, "e(0) = 0": r == 1}[name]


def self_conjugate_indices(M):
    return [mv for mv in range(1, M + 1) if hat_bar(M, mv) == mv]


class HatFermions:
    """一つの M_col と結合定数について、ψ̂†_μ・ψ̂_μ・n̂_μ を数体 K の 2^M 次行列として持つ。"""

    def __init__(self, M, Yv, Zv):
        self.M = M
        self.k = couplings(Yv, Zv)
        F = CyclotomicField(4 * M)
        Zh, Yh = hat_ZY_over(M, F)
        co = hat_coefficients(M, self.k)
        vals = [QQbar.zeta(4 * M)] + [c for mv in range(1, M + 1) for c in co[mv]]
        K, elts, emb = number_field_elements_from_algebraics(vals, minimal=True)
        assert emb(elts[0]) == QQbar.zeta(4 * M)
        self.K = K
        hom = F.hom([elts[0]])
        conv = lambda A: A.apply_map(hom, K)
        n = 2**M
        self.n = n
        self.I = identity_matrix(K, n)
        self.O = zero_matrix(K, n)
        self.psd = {}
        self.ps = {}
        for i, mv in enumerate(range(1, M + 1)):
            um, up, h = elts[1 + 3 * i: 4 + 3 * i]
            assert emb(um) == co[mv][0] and emb(up) == co[mv][1] and emb(h) == co[mv][2]
            Z = conv(Zh[mv]); Y = conv(Yh[mv])
            self.psd[mv] = um * Z + h * Y
            self.ps[mv] = up * Z + h * Y
        self.bar = {mv: hat_bar(M, mv) for mv in range(1, M + 1)}
        self.nop = {mv: self.psd[mv] * self.ps[self.bar[mv]] for mv in range(1, M + 1)}

    def R(self, mv, e):
        """R_μ^{(1)} := n̂_μ、R_μ^{(0)} := I − n̂_μ（trace_of_hat_number_operator_product の記号）。"""
        return self.nop[mv] if e == 1 else self.I - self.nop[mv]


def all_settings():
    """(M, 結合定数の名前, HatFermions) を M_LIST × COUPLINGS の全ての組で返す。"""
    out = []
    for M in M_LIST:
        for (Yv, Zv, name) in COUPLINGS:
            H = HatFermions(M, Yv, Zv)
            assert e0_sign_matches(H.k, name)
            out.append((M, name, H))
    return out


def chain_ok(rows):
    """式変形の鎖の行を左から並べたリスト。隣り合う行が全て等しいかを返す。"""
    return all(rows[j] == rows[j + 1] for j in range(len(rows) - 1))

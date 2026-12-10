# 章「ε の固有値 −1 の側の選択則」の、同時固有空間 im Q̂_ϵ が F^{(−)} に入る条件を決めるブロックの検算の共通の準備。
# 検算のディレクトリ（sagemath/check/<対象名>/）から load する。
#  - ε・Z_j・Y_j は _shared/pauli_sites_exact.sage（def_global_spin_flip_matrix・Jordan–Wigner の本文の定め方）。
#  - Ẑ_μ・Ŷ_μ・def_hat_fermi の係数・n̂_μ・Q̂_ϵ は def_hat_number_operator の検算の準備と同じ作り方で、数体 K の上で厳密に持つ。
#  - 結合定数・ExactV（V^{(−)} を数体 F の上で厳密に、w_μ = exp(ε̂_μ) を AA で）・Report は eigenvalues_of_V_minus の検算の準備。
#    K_2 = log 2（Z = exp(2K_2) = 4、X = exp(2K_2^*) = 5/3）、Y = exp(2K_1) は (11/10)^4（e(0) > 0）、16（e(0) < 0）、5/3（e(0) = 0）。
#    M_col = 2, 3, 4。
#  - 実数の値 exp(±K_i)・cosh・sinh・exp(ε̂_μ/2) はどれも代数的数なので AA で厳密に持つ（exp(K_1) = √Y、exp(K_2) = 2、
#    exp(K_2^*) = √X、exp(e(0)/2) = √(X/Y)、exp(ε̂_μ/2) = √w_μ）。浮動小数点は使わない。
load("../../_shared/pauli_sites_exact.sage")
load("../eigenvalues_of_V_minus/_prelude.sage")


def hat_w(M, k):
    """w_μ = exp(ε̂_μ) ∈ AA（ExactV と同じ作り方。V^{(−)} を作らない）。"""
    w = {}
    for m in range(1, M + 1):
        if m < M:
            Lc, I_, Ep, Em, c_, s_ = integer_angle(M, m)
            w[m] = arccosh_w(AA(to_QQbar(gamma1_by_definition(c_, k), M)))
        else:
            w[m] = AA(k['r'])
    return w


class Sel:
    """一つの M_col と Y について、ε・Ẑ・Ŷ・ψ̂・n̂・Q̂ を数体 K で、Λ̂_ϵ・η̂_ϵ などの実数を AA で持つ。"""

    def __init__(self, M, Yq):
        self.M, self.Yq = M, Yq
        k = couplings(Yq, XQ**2); self.k = k; self.r0 = AA(k['r'])      # exp(e(0)) = X/Y
        Fc = CyclotomicField(4 * M)
        Zh, Yh = hat_ZY_over(M, Fc)
        co = hat_coefficients(M, k)
        vals = [QQbar.zeta(4 * M)] + [c for mv in range(1, M + 1) for c in co[mv]]
        K, elts, emb = number_field_elements_from_algebraics(vals, minimal=True)
        assert emb(elts[0]) == QQbar.zeta(4 * M)
        self.K, self.emb = K, emb
        hom = Fc.hom([elts[0]])
        conv = lambda A: A.apply_map(hom, K)
        n = 2**M; self.n = n
        self.I = identity_matrix(K, n); self.O = zero_matrix(K, n)
        self.Z, self.Y, self.coef, self.psd, self.ps = {}, {}, {}, {}, {}
        for i, mv in enumerate(range(1, M + 1)):
            um, up, h = elts[1 + 3 * i: 4 + 3 * i]
            self.coef[mv] = (um, up, h)
            self.Z[mv] = conv(Zh[mv]); self.Y[mv] = conv(Yh[mv])
            self.psd[mv] = um * self.Z[mv] + h * self.Y[mv]
            self.ps[mv] = up * self.Z[mv] + h * self.Y[mv]
        self.bar = {mv: hat_bar(M, mv) for mv in range(1, M + 1)}
        self.nop = {mv: self.psd[mv] * self.ps[self.bar[mv]] for mv in range(1, M + 1)}
        Eg = epsilon(M)
        self.eps = matrix(K, n, n, lambda r_, c_: K(QQ(Eg[r_, c_])))
        self.words = eps_list(M)
        self.Qs = {e: self.Q(e) for e in self.words}
        self.eta = {e: self.eta_of(e) for e in self.words}
        # 実数の側
        self.w = hat_w(M, k)
        self.sw = {m: self.w[m].sqrt() for m in self.w}                # exp(ε̂_μ/2)
        self.P = AA(two_s2())**(QQ(M) / 2)                              # (2 sinh 2K_2)^{M_col/2}

    def Q(self, e):
        out = self.I
        for m in range(1, self.M + 1):
            out = out * (self.nop[m] if e[m - 1] == 1 else self.I - self.nop[m])
        return out

    def eta_of(self, e):
        """εQ̂_ϵ = c Q̂_ϵ を満たす c ∈ {1, −1}（無ければ None）。"""
        Q = self.Qs[e]; EQ = self.eps * Q
        for c in (1, -1):
            if EQ == c * Q:
                return c
        return None

    def Lam(self, e):
        """Λ̂_ϵ = (2 sinh 2K_2)^{M/2} exp(Σ_μ ε̂_μ(ϵ_μ − 1/2)) = P Π_μ (√w_μ)^{2ϵ_μ − 1}（AA）。"""
        return self.P * prod(self.sw[m + 1]**(2 * e[m] - 1) for m in range(self.M))

    def two_sinh_half(self, m):
        """2 sinh(ε̂_μ/2) = √w_μ − 1/√w_μ（def_cosh_sinh）。"""
        return self.sw[m] - 1 / self.sw[m]

    def kappa(self):
        return self.P * prod(self.two_sinh_half(m) for m in range(1, self.M + 1))

    def kappa_circ(self):
        return self.P * prod(self.two_sinh_half(m) for m in range(1, self.M))

    def col_space_basis(self, e):
        return self.Qs[e].column_space().basis()

    def tag(self):
        s = sign(self.r0 - 1)
        return f"M={self.M}, Y={self.Yq}（e(0) {'> 0' if s > 0 else ('< 0' if s < 0 else '= 0')}）"


def flip_last(e, v):
    return tuple(list(e[:-1]) + [v])


def all_sel():
    return [Sel(M, Yq) for M in MS for Yq in YS]


def hyperbolic_values(Yq):
    """A := 2exp(−K_2)cosh K_1、B := 2exp(K_2)sinh K_1 などを AA で返す。"""
    k = couplings(Yq, XQ**2)
    eK1 = AA(Yq).sqrt(); eK2 = AA(XQ); eK2s = AA(QQ(5) / 3).sqrt()
    coshK1 = (eK1 + 1 / eK1) / 2; sinhK1 = (eK1 - 1 / eK1) / 2
    coshK2 = (eK2 + 1 / eK2) / 2; sinhK2 = (eK2 - 1 / eK2) / 2
    tanhK2 = sinhK2 / coshK2
    eh = eK2s / eK1                                                     # exp(e(0)/2) = exp(K_2^* − K_1)
    assert eh**2 == AA(k['r'])
    return dict(eK1=eK1, eK2=eK2, eK2s=eK2s, coshK1=coshK1, sinhK1=sinhK1, coshK2=coshK2, sinhK2=sinhK2,
                tanhK2=tanhK2, eh=eh, s=(eh - 1 / eh) / 2,
                A=2 * (1 / eK2) * coshK1, B=2 * eK2 * sinhK1)


def chain_ok(rows):
    """式変形の鎖の行を左から並べたリスト。隣り合う行が全て等しいかを返す。"""
    return all(rows[j] == rows[j + 1] for j in range(len(rows) - 1))

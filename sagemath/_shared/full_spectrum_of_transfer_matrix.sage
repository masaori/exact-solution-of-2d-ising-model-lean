# 章「W の全固有値と有限の格子での Z」の検算の共通の準備。検算のディレクトリ（sagemath/check/<対象名>/）から load する。
#  - (+) の側: ../max_eigenvector_in_even_sector/_prelude.sage の MaxSetting(x, y, M)。結合定数 K_1 = 2 log y、K_2 = log x で、
#    ε・Q̌_ϵ・η_ϵ・V^{(+)}・Λ̌_ϵ（V^{(+)}Q̌_ϵ = Λ̌_ϵQ̌_ϵ の比）を数体 E_1 の上で厳密に持つ。x, y が有理数のときだけ作れる。
#  - (−) の側: _shared/minus_sector_selection_rule.sage の Sel(M, Y)。K_2 = log 2、Y = exp(2K_1) は (11/10)^4（e(0) > 0）、
#    16（e(0) < 0）、5/3（e(0) = 0。臨界点）。ε・Q̂_ϵ・η̂_ϵ を数体 K の上で、Λ̂_ϵ を AA で厳密に持つ。
#    MaxSetting(2, 11/10, M) と Sel(M, (11/10)^4)、MaxSetting(2, 2, M) と Sel(M, 16) は同じ (K_1, K_2) である。
#    臨界点 Y = 5/3 では y = Y^{1/4} が有理数でないので、(+) の側の Q̌_ϵ は作らず、Λ̌_ϵ を下の check_w の式で AA に持つ。
#  - W（def_symmetrized_transfer_matrix の (BV_2)B）: B = exp((1/2)K_1D) は def_transfer_matrix の成分の式で重み y^n、
#    V_2 は重み 2^n（exp(K_2) = 2）。成分は y を含む体の元で厳密。
#  - FullSel: Sel と同じ ε・Q̂_ϵ を、y = Y^{1/4} も含む数体 K' の上で作り、W を同じ体に置く（W と Q̂_ϵ の積を厳密に比べるため）。
#  - Λ̌_ϵ の AA の式: γ(θ̃_μ) = arccosh γ_1(θ̃_μ)（def_gamma_theta）で、exp(γ(θ̃_μ)) = w̌_μ := γ_1 + √(γ_1^2 − 1) は代数的数、
#    θ̃_μ = (2μ − 1)π/M_col（def_theta_tilde）の cos は円分体の元。Λ̌_ϵ = (2 sinh 2K_2)^{M/2} Π_μ (√w̌_μ)^{2ϵ_μ − 1}。
#  浮動小数点は使わない（実数の値はどれも代数的数なので AA・QQbar で厳密に持つ）。
load("../max_eigenvector_in_even_sector/_prelude.sage")
load("../../_shared/minus_sector_selection_rule.sage")
import itertools
import sys

Y_RATIONAL = {QQ(11) / 10: (QQ(11) / 10)**4, QQ(2): QQ(16)}     # y ↦ Y = y^4（MaxSetting と Sel の対応）
PLUS_POINTS = [(QQ(2), QQ(11) / 10), (QQ(2), QQ(2))]          # MaxSetting の (x, y)
PLUS_MS = [2, 3]


class FSReport:
    def __init__(self, title):
        self.title, self.n, self.fail = title, 0, 0
        print("==", title, flush=True)

    def check(self, ok, label):
        self.n += 1
        if not ok:
            self.fail += 1
        print(("PASS " if ok else "FAIL ") + label, flush=True)

    def finish(self):
        print(f"-- {self.title}: {self.n - self.fail}/{self.n} PASS")
        if self.fail:
            print("RESULT: FAIL")
            sys.exit(1)
        print("RESULT: PASS")


def bw_words(r):
    """{0,1}^r（def_sum_over_binary_words の添字）。"""
    return [tuple(e) for e in itertools.product([0, 1], repeat=r)]


def bw_sum(r, f):
    """def_sum_over_binary_words の再帰の定め方そのもの: r = 1 で f((1)) + f((0))、r + 1 で Σ_{ϵ'} (f((ϵ',1)) + f((ϵ',0)))。"""
    if r == 1:
        return f((1,)) + f((0,))
    return bw_sum(r - 1, lambda e: f(e + (1,)) + f(e + (0,)))


def W_over(M, y, R):
    """def_symmetrized_transfer_matrix の W = (BV_2)B。B は重み y^n（exp((1/2)K_1 n)）、V_2 は重み 2^n（exp(K_2 n)）。"""
    B = V1_by_components(M, lambda n: R(y)**n, R)
    V2 = V2_by_components(M, lambda n: R(XQ)**n, R)
    return body_product(body_product(B, V2), B)


def plus_projector(M, R):
    E = matrix(R, 2**M, 2**M, lambda r_, c_: R(QQ(epsilon(M)[r_, c_])))
    I = identity_matrix(R, 2**M)
    return (I + E) / 2, (I - E) / 2, E, I


def check_w(M, Yq):
    """w̌_μ = exp(γ(θ̃_μ)) ∈ AA（μ = 1, …, M）。γ_1(θ̃) = c_1c_2^* − s_1s_2^* cos θ̃（def_gamma1_gamma2_of_theta）。"""
    k = couplings(Yq, XQ**2)
    z = QQbar.zeta(4 * M)
    out = {}
    for m in range(1, M + 1):
        ph = z**(2 * (2 * m - 1))                      # exp(iθ̃_μ)、θ̃_μ = (2μ − 1)π/M
        co = (ph + 1 / ph) / 2
        g1 = AA(k['c1'] * k['c2s'] - k['s1'] * k['s2s'] * co)
        out[m] = arccosh_w(g1)
    return out


def check_Lam(M, Yq, e, cw=None):
    """Λ̌_ϵ = (2 sinh 2K_2)^{M/2} Π_μ (√w̌_μ)^{2ϵ_μ − 1}（AA）。"""
    cw = check_w(M, Yq) if cw is None else cw
    P = AA(two_s2())**(QQ(M) / 2)
    return P * prod(cw[m + 1].sqrt()**(2 * e[m] - 1) for m in range(M))


def parity(M, e):
    """(−1)^{M − |ϵ|}。"""
    return (-1)**(M - sum(e))


class FullSel(Sel):
    """Sel と同じ ε・Ẑ・Ŷ・ψ̂・n̂・Q̂_ϵ を、y = Y^{1/4} も含む数体 K の上で作り、W を同じ体に置く。"""

    def __init__(self, M, Yq):
        self.M, self.Yq = M, Yq
        k = couplings(Yq, XQ**2); self.k = k; self.r0 = AA(k['r'])
        Fc = CyclotomicField(4 * M)
        Zh, Yh = hat_ZY_over(M, Fc)
        co = hat_coefficients(M, k)
        yv = QQbar(AA(Yq)**(QQ(1) / 4))
        vals = [QQbar.zeta(4 * M)] + [c for mv in range(1, M + 1) for c in co[mv]] + [yv]
        K, elts, emb = number_field_elements_from_algebraics(vals, minimal=True)
        assert emb(elts[0]) == QQbar.zeta(4 * M) and emb(elts[-1]) == yv
        self.K, self.emb, self.yK = K, emb, elts[-1]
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
        self.w = hat_w(M, k)
        self.sw = {m: self.w[m].sqrt() for m in self.w}
        self.P = AA(two_s2())**(QQ(M) / 2)
        self.W = W_over(M, self.yK, K)
        self.Pp = (self.I + self.eps) / 2
        self.Pm = (self.I - self.eps) / 2

    def Vminus(self):
        """def_V_minus の V^{(−)} = ((V_1^{(−)})^{1/2}V_2)(V_1^{(−)})^{1/2} を K の上で（ExactV と同じ作り方）。"""
        Sm = exp_by_spectral_projectors(iH1_minus_integer_matrix(self.M), lambda lm: self.yK**lm, self.K)
        V2 = V2_by_components(self.M, lambda m: QQ(XQ)**m, self.K)
        return body_product(body_product(Sm, V2), Sm)

    def ratio(self, A, Q):
        """AQ = λQ を満たす λ ∈ K（無ければ None）。"""
        AQ = A * Q
        k0, l0 = next((a, b) for a in range(self.n) for b in range(self.n) if Q[a, b] != 0)
        lam = AQ[k0, l0] / Q[k0, l0]
        return lam if AQ == lam * Q else None


def full_sels(Ms):
    return [FullSel(M, Yq) for M in Ms for Yq in YS]


def plus_settings():
    return [MaxSetting(x, y, M) for (x, y) in PLUS_POINTS for M in PLUS_MS]


def plus_W(s):
    """MaxSetting s の (x, y) での W（E_1 の上）。x = 2 であることを確かめる。"""
    assert s.x == XQ
    return W_over(s.M, s.y, QQ).change_ring(s.F)


def spin_sum_Z(M, N, Yq):
    """def_partition_function_2d_ising をスピン配置の和で直接: Σ exp(K_1 n_1 + K_2 n_2)、n_1 は行の中の隣接、n_2 は行の間の隣接
    （どちらも周期境界）。exp(K_1) = √Y、exp(K_2) = 2 で AA の値を返す。n_1, n_2 ごとの個数を数えてから評価する。"""
    cnt = {}
    rows = list(itertools.product([1, -1], repeat=M))
    for cfg in itertools.product(range(len(rows)), repeat=N):
        R_ = [rows[i] for i in cfg]
        n1 = sum(R_[j][m] * R_[j][(m + 1) % M] for j in range(N) for m in range(M))
        n2 = sum(R_[j][m] * R_[(j + 1) % N][m] for j in range(N) for m in range(M)) if N > 1 else sum(R_[0][m] * R_[0][m] for m in range(M))
        cnt[(n1, n2)] = cnt.get((n1, n2), 0) + 1
    eK1 = AA(Yq).sqrt()
    return sum(c * eK1**a * AA(XQ)**b for (a, b), c in cnt.items())


def four_term_Z(M, N, Yq, sign_last=-1, hat_sw=None, half=QQ(1) / 2):
    """partition_function_four_term_formula の右辺（AA）。2cosh(Nx/2) = s^N + s^{−N}、2sinh(Nx/2) = s^N − s^{−N}（s = exp(x/2)）。"""
    cw = check_w(M, Yq)
    csw = {m: cw[m].sqrt() for m in cw}
    if hat_sw is None:
        hw = hat_w(M, couplings(Yq, XQ**2))
        hat_sw = {m: hw[m].sqrt() for m in hw}
    c = AA(two_s2())**(QQ(M) / 2)
    C_p = prod(csw[m]**N + csw[m]**(-N) for m in range(1, M + 1))
    S_p = prod(csw[m]**N - csw[m]**(-N) for m in range(1, M + 1))
    C_m = prod(hat_sw[m]**N + hat_sw[m]**(-N) for m in range(1, M + 1))
    S_m = prod(hat_sw[m]**N - hat_sw[m]**(-N) for m in range(1, M + 1))
    return half * c**N * (C_p + S_p + C_m + sign_last * S_m)


def y_tag(Yq):
    r0 = AA(couplings(Yq, XQ**2)['r'])
    s = sign(r0 - 1)
    return f"Y={Yq}（e(0) {'> 0' if s > 0 else ('< 0' if s < 0 else '= 0')}）"


# **浮動小数点（ボール）を使う所と理由**: M_col = 4 では、Λ̌_ϵ・Λ̂_ϵ が入れ子の平方根を持つ次数の高い代数的数になり、
# 固有多項式の係数や冪和を AA・QQbar で等号判定すると、厳密化が実用の時間で終わらない（M_col = 4 の次数 8 の比較で 10 分を超えた）。
# そこで M_col = 4 の値の比較だけを RealBallField・ComplexBallField（512 ビット）の区間で行い、両辺の区間が重なることと、
# 否定コントロールの区間が交わらないことで判定する。W・ε・射影の行列そのものは M_col = 4 でも数体の上で厳密に持つ。
RBB = RealBallField(512)
CBB = ComplexBallField(512)


def rb(a):
    return RBB(AA(a))


def cb(z):
    z = QQbar(z)
    return CBB(RBB(AA(z.real())), RBB(AA(z.imag())))


def four_term_Z_ball(M, N, Yq, sign_last=-1, abs_zero_mode=False, half=QQ(1) / 2):
    """four_term_Z の右辺を 512 ビットの実数のボールで。"""
    cw = check_w(M, Yq)
    csw = {m: rb(cw[m]).sqrt() for m in cw}
    hw = hat_w(M, couplings(Yq, XQ**2))
    hsw = {m: rb(hw[m]).sqrt() for m in hw}
    if abs_zero_mode:
        hsw[M] = max(hsw[M], 1 / hsw[M])
    c = rb(two_s2())**(QQ(M) / 2)
    C_p = prod(csw[m]**N + csw[m]**(-N) for m in range(1, M + 1))
    S_p = prod(csw[m]**N - csw[m]**(-N) for m in range(1, M + 1))
    C_m = prod(hsw[m]**N + hsw[m]**(-N) for m in range(1, M + 1))
    S_m = prod(hsw[m]**N - hsw[m]**(-N) for m in range(1, M + 1))
    return RBB(half) * c**N * (C_p + S_p + C_m + sign_last * S_m)


def spin_sum_Z_ball(M, N, Yq):
    cnt = {}
    rows = list(itertools.product([1, -1], repeat=M))
    for cfg in itertools.product(range(len(rows)), repeat=N):
        R_ = [rows[i] for i in cfg]
        n1 = sum(R_[j][m] * R_[j][(m + 1) % M] for j in range(N) for m in range(M))
        n2 = sum(R_[j][m] * R_[(j + 1) % N][m] for j in range(N) for m in range(M))
        cnt[(n1, n2)] = cnt.get((n1, n2), 0) + 1
    eK1 = rb(AA(Yq).sqrt())
    return sum(RBB(c) * eK1**a * RBB(XQ)**b for (a, b), c in cnt.items())


class SpectrumQQbar:
    """MaxSetting s（(+) の側、数体 E_1）と同じ (K_1, K_2)・M_col の FullSel（(−) の側、数体 K）から、W・Q̌_ϵ・Q̂_ϵ・λ̌_ϵ・λ̂_ϵ・χ^(±)_ϵ を
    QQbar へ移して一つの体に置く（Π_λ・m_λ のように両側の和を一つの式で持つ行を、そのまま厳密に比べるため）。
    δ_λ（def_indicator_of_complex_value）・Π_λ（def_eigenprojector_of_W_by_sector_weights）・m_λ（def_multiplicity_of_W_eigenvalue_by_sector_weights）を
    定義どおりに作る。lams は相異なる固有値の候補（χ = 1 の λ̌_ϵ・λ̂_ϵ を重複なく）、non は χ^(+) = 0 で lams に無い λ̌_ϵ。"""

    def __init__(self, s):
        self.s = s
        M = s.M; Yq = Y_RATIONAL[s.y]
        S = FullSel(M, Yq); self.S = S
        self.M, self.n = M, 2**M
        tq = lambda A: A.apply_map(s.to_qqbar, QQbar)
        kq = lambda A: A.apply_map(S.emb, QQbar)
        self.W = tq(plus_W(s))
        assert self.W == kq(S.W), "W の二つの作り方が一致しない"
        self.I = identity_matrix(QQbar, self.n); self.O = zero_matrix(QQbar, self.n)
        self.wc = list(s.words); self.wh = list(S.words)
        self.Qc = {w: tq(s.Q[w]) for w in self.wc}
        self.Qh = {e: kq(S.Qs[e]) for e in self.wh}
        VmK = S.Vminus()
        self.lc = {w: s.to_qqbar(s.lam[w]) for w in self.wc}
        self.lh = {e: S.emb(S.ratio(VmK, S.Qs[e])) for e in self.wh}
        self.chic = {w: QQbar((1 + s.eta[w]) / 2) for w in self.wc}
        self.chih = {e: QQbar((1 - S.eta[e]) / 2) for e in self.wh}
        self.lams = []
        for w in self.wc:
            if self.chic[w] == 1 and self.lc[w] not in self.lams:
                self.lams.append(self.lc[w])
        for e in self.wh:
            if self.chih[e] == 1 and self.lh[e] not in self.lams:
                self.lams.append(self.lh[e])
        self.non = [self.lc[w] for w in self.wc if self.chic[w] == 0 and self.lc[w] not in self.lams]
        self.tag = s.tag

    @staticmethod
    def delta(lam, z):
        return QQbar(1) if z == lam else QQbar(0)

    def cc(self, lam, w):
        return self.chic[w] * self.delta(lam, self.lc[w])

    def ch(self, lam, e):
        return self.chih[e] * self.delta(lam, self.lh[e])

    def msum(self, mats):
        t = self.O
        for A in mats:
            t = t + A
        return t

    def Pi(self, lam):
        return self.msum([self.cc(lam, w) * self.Qc[w] for w in self.wc]) + self.msum([self.ch(lam, e) * self.Qh[e] for e in self.wh])

    def m(self, lam):
        return sum((self.cc(lam, w) for w in self.wc), QQbar(0)) + sum((self.ch(lam, e) for e in self.wh), QQbar(0))

    def test_lams(self):
        """主張を試す λ: 固有値の全て、固有値でない λ̌_ϵ の一つ、どれでもない 0。"""
        return self.lams + self.non[:1] + [QQbar(0)]


def spectrum_settings(Ms=(2,)):
    return [SpectrumQQbar(s) for s in plus_settings() if s.M in Ms]

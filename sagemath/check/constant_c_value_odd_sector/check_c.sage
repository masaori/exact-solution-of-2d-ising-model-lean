# 対象ラベル: constant_c_value_odd_sector。厳密（F・AA・QQbar）に証明の各段を確かめる。
#  exp(S_1^{(−)}) = ((V_1^{(−)})^{1/2})^2（H = (1/2)S_1、exp(H)exp(H) = exp(S_1)）、exp(S_2) = a^{-1}V_2、exp(−S_2) = aV_2^{-1}
#  （V2_exponential_representation の V_2 = a exp(S_2)、a = (2s_2)^{M/2}）。t = tr V̂' = Π_μ 2cosh(ε̂_μ/2) は trace_of_hat_Vprime の値
#  （その検算は trace_of_hat_Vprime/ がボールで行う）で、ここでは Π_μ(√w_μ + 1/√w_μ) ∈ AA として使う。
load("../eigenvalues_of_V_minus/_prelude.sage")

rep = Report("constant_c_value_odd_sector")
for (M, Yq) in SETTINGS:
    E = ExactV(M, Yq); Q = E.toQ
    a = QQbar(E.a)
    eS1 = Q(E.Sm * E.Sm); emS1 = Q(E.Smi * E.Smi)
    eS2 = Q(E.V2) / a; emS2 = Q(E.V2i) * a
    tau = (eS1 * eS2).trace(); taup = (emS1 * emS2).trace()
    trV = Q(E.V).trace(); trR = Q(E.R).trace()
    rep.check(trV == a * tau, f"{E.tag()}: Step 1: tr V^(−) = a τ")
    rep.check(trR == taup / a, f"{E.tag()}: Step 1: tr (V^(−))^(−1) = a^(−1) τ′（(V^(−))^(−1) = R^(−)）")
    rep.check(tau == taup, f"{E.tag()}: Step 2: τ′ = τ")
    t = QQbar(E.t())
    c = trV / t
    rep.check(trR == t / c, f"{E.tag()}: Step 3: tr V^(−) = c t、tr (V^(−))^(−1) = c^(−1) t（c := tr V^(−)/t）")
    rep.check(c**2 == a**2, f"{E.tag()}: Step 4: c^2 = (a^2)_C")
    rep.check(c == a and c.imag() == 0 and c.real() > 0, f"{E.tag()}: Step 5・主張: c = ((2 sinh 2K_2)^(M/2))_C = {E.a}")
    rep.check(-a != c, f"{E.tag()}: 対照: c = −a は tr V^(−) > 0 と合わない", quiet=True)
    # Step 2 の共役: U による S_1^(−)・S_2 の符号反転（K を 1 に置いた形。スカラー倍は共役と可換）
    Em = [SX if m % 2 == 1 else I2 for m in range(1, M + 1)]
    U = kron(Em) * kron([SZ] * M); Ui = U.inverse()
    S1 = iH1_minus_integer_matrix(M).change_ring(KG)
    S2 = sum((site(M, m, 'x') for m in range(1, M + 1)), matrix(KG, 2**M, 2**M, 0))
    rep.check(U * S1 * Ui == -S1 and U * S2 * Ui == -S2, f"M={M}: Step 2: US_1^(−)U^(−1) = −S_1^(−)、US_2U^(−1) = −S_2", quiet=True)
    # 対照: τ′ = τ が e(0) の符号に依らない（臨界点を含む）こと: 三つの符号の全ての組で通ることを数える
rep.finish()

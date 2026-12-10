# 対象ラベル: difference_of_trace_bases_via_zero_mode_energy。
# exp(K_1) = √Y、exp(K_2) = 2、exp(K_2^*) = √X（X = 5/3）を AA で持ち、証明の Step 1〜4 の各行を厳密に確かめる。
# Y = (11/10)^4（e(0) > 0）、16（e(0) < 0）、5/3（e(0) = 0）に加え、Y = 3、1/2 ではない値として Y = 9/4 も使う。
#  Step 1 の 7 行: 指数の係数は (−2)(−1/2) = 2·(1/2) = 1、値は exp(−2K_2^*) = 1/X と t = tanh K_2（log は exp の逆写像として 1/X = t を確かめる）。
#  Step 2 の 5 行: ct = c(s/c) = c(sc^{−1}) = s(cc^{−1}) = s·1 = s。
#  Step 3 の 4 行: x ∈ ℝ について 2x/2 = (2x)(1/2) = x(2·(1/2)) = x·1 = x（x = K_2^* − K_1 の exp を取った形と、有理数の x で）。
#  Step 4 の 24 行（p = exp(K_1)、n = exp(−K_1)、exp(K_2^* − K_1) = √X/√Y）。指数の行は exp を取った値で比べる。
#  否定コントロール: 右辺の exp(−K_2^*) を exp(K_2^*) にすると等号が外れる。
load("../../_shared/minus_sector_selection_rule.sage")

rep = Report("difference_of_trace_bases_via_zero_mode_energy")
for x in [QQ(3), QQ(-5) / 7, QQ(0)]:
    rep.check(chain_ok([(2 * x) / 2, (2 * x) * QQ(1) / 2, x * (2 * (QQ(1) / 2)), x * 1, x]), f"x={x}: Step 3 の 4 行")
for Yq in YS + [QQ(9) / 4]:
    hv = hyperbolic_values(Yq)
    c, s, t = hv['coshK2'], hv['sinhK2'], hv['tanhK2']
    p, n = hv['eK1'], 1 / hv['eK1']
    eKs = hv['eK2s']; eK2 = hv['eK2']
    tag = f"Y={Yq}"
    coef = [QQ(-2) * QQ(-1 / 2), QQ(2) * QQ(1 / 2), QQ(1)]
    S1 = [1 / eKs**2, t]
    rep.check(chain_ok(coef) and chain_ok(S1) and AA(XQ**2 + 1) / AA(XQ**2 - 1) == eKs**2, f"{tag}: Step 1 の 7 行（係数 (−2)(−1/2) = 2·(1/2) = 1、exp(−2K_2^*) = tanh K_2）")
    rep.check(chain_ok([c * t, c * (s / c), c * (s * c**-1), s * (c * c**-1), s * 1, s]), f"{tag}: Step 2 の 5 行 ct = s")
    eA = eKs / p                                   # exp(K_2^* − K_1)
    rep.check(eA == hv['eh'], f"{tag}: Step 3（x → K_2^* − K_1）exp(2(K_2^* − K_1)/2) = exp(K_2^* − K_1) = exp(e(0)/2)")
    R = [2 * (1 / eK2) * hv['coshK1'] - 2 * eK2 * hv['sinhK1'],
         2 * (c - s) * hv['coshK1'] - 2 * eK2 * hv['sinhK1'],
         2 * (c - s) * hv['coshK1'] - 2 * (c + s) * hv['sinhK1'],
         2 * (c - s) * ((p + n) / 2) - 2 * (c + s) * ((p - n) / 2),
         2 * (c - s) * ((p + n) / 2) - 2 * (c + s) * ((p - n) / 2),
         (c - s) * (2 * ((p + n) / 2)) - (c + s) * (2 * ((p - n) / 2)),
         (c - s) * (p + n) - (c + s) * (p - n),
         (c * p + c * n - s * p - s * n) - (c * p - c * n + s * p - s * n),
         (c * n + c * n) - (s * p + s * p),
         2 * c * n - 2 * s * p,
         2 * c * n - 2 * ((c * t) * p),
         (2 * c) * n - (2 * c) * (t * p),
         2 * c * (n - t * p),
         2 * c * (n - (1 / eKs**2) * p),
         2 * c * (n - (1 / eKs**2) * p),          # exp(−K_1) − exp(−2K_2^*)exp(K_1)
         2 * c * (n - (p / eKs**2)),               # exp(−2K_2^* + K_1)
         2 * c * ((1 / eKs) * eA - (1 / eKs) / eA),  # exp(−K_2^* + (K_2^* − K_1)) − exp(−K_2^* + (−(K_2^* − K_1)))
         2 * c * ((1 / eKs) * eA - (1 / eKs) * (1 / eA)),
         2 * c * (1 / eKs) * (eA - 1 / eA),
         2 * c * (1 / eKs) * (2 * ((eA - 1 / eA) / 2)),
         2 * c * (1 / eKs) * (2 * hv['s']),
         4 * c * (1 / eKs) * hv['s'],
         4 * c * (1 / eKs) * hv['s'],              # sinh(2(K_2^* − K_1)/2)（Step 3）
         4 * c * (1 / eKs) * hv['s']]              # sinh(e(0)/2)
    rep.check(chain_ok(R) and 1 / eK2 == c - s and eK2 == c + s, f"{tag}: Step 4 の 24 行（exp(∓K_2) = cosh K_2 ∓ sinh K_2 も）")
    rep.check((1 / eKs) * eA == n and (1 / eKs) / eA == p / eKs**2, f"{tag}: Step 4 の指数の並べ替えの行（exp を取った値）")
    rep.check(R[0] == 4 * hv['coshK2'] * (1 / eKs) * hv['s'], f"{tag}: 主張 2exp(−K_2)cosh K_1 − 2exp(K_2)sinh K_1 = 4cosh K_2 exp(−K_2^*) sinh(e(0)/2)")
    rep.check(R[0] != 4 * c * eKs * hv['s'] or hv['s'] == 0, f"{tag}: 否定コントロール: exp(K_2^*) にすると外れる")
rep.finish()

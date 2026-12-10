# 対象ラベル: sum_over_binary_words_of_exponentials_is_product_of_cosh。
# a_j を exp(a_j/2) = p_j が有理数になる実数に取る（p_j ∈ {2, 1/3, 5/4, 7/2, 3/10}。a_j < 0 も含む）。すると
# exp(a_j(ϵ_j − 1/2)) = p_j^{2ϵ_j − 1}、2cosh(a_j/2) = p_j + 1/p_j（def_cosh_sinh）で、全ての行が QQ の元になり厳密に比べられる。
# r = 1, …, 5 で証明の鎖の行（Σ_ϵ Π_j v_j^{(ϵ_j)}・Π_j (v_j^{(1)} + v_j^{(0)})・Π_j (exp(a_j/2) + exp(−a_j/2))・Π_j 2·(…)/2・Π_j 2cosh(a_j/2)）を比べる。
# 最初の行の exp(Σ_j …) は exp(a_j(ϵ_j − 1/2)) の積として持つ（real_exp_of_finite_sum の内容）。
# 否定コントロール: Π_j 2sinh(a_j/2) とは一致しない。
load("../../_shared/full_spectrum_of_transfer_matrix.sage")

rep = FSReport("sum_over_binary_words_of_exponentials_is_product_of_cosh")
PS = [QQ(2), QQ(1) / 3, QQ(5) / 4, QQ(7) / 2, QQ(3) / 10]
for r in range(1, 6):
    p = PS[:r]
    v = lambda j, e: p[j]**(2 * e - 1)
    # E(j, t) := exp(a_j t)（2t が整数のとき p_j^{2t}）。行は証明の第二の鎖の行と一対一。
    E = lambda j, t: p[j]**ZZ(2 * t)
    hf = QQ(1) / 2
    rows = [bw_sum(r, lambda e: prod(E(j, e[j] - hf) for j in range(r))),
            bw_sum(r, lambda e: prod(v(j, e[j]) for j in range(r))),
            prod(v(j, 1) + v(j, 0) for j in range(r)),
            prod(E(j, 1 - hf) + E(j, 0 - hf) for j in range(r)),
            prod(E(j, hf) + E(j, 0 - hf) for j in range(r)),
            prod(E(j, hf) + E(j, -hf) for j in range(r)),
            prod(E(j, hf) + E(j, -(hf)) for j in range(r)),
            prod(p[j] + 1 / p[j] for j in range(r)),
            prod(2 * ((p[j] + 1 / p[j]) / 2) for j in range(r)),
            prod(2 * ((p[j] + 1 / p[j]) / 2) for j in range(r))]
    rep.check(chain_ok(rows), f"r={r}: 鎖の各行が隣と等しい（値 {rows[0]}）")
    rep.check(rows[0] != prod(p[j] - 1 / p[j] for j in range(r)), f"r={r}: 否定コントロール: Π 2sinh(a_j/2) とは違う")
rep.finish()

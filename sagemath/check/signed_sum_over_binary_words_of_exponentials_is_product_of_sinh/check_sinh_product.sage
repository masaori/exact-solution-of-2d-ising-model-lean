# 対象ラベル: signed_sum_over_binary_words_of_exponentials_is_product_of_sinh。
# sum_over_binary_words_of_exponentials_is_product_of_cosh の検算と同じく exp(a_j/2) = p_j を有理数に取り、QQ で厳密に比べる。
# w_j^{(e)} := u^{(e)} p_j^{2e − 1}（u^{(1)} = 1、u^{(0)} = −1）として、証明の鎖の行を比べる。符号は (−1)^{r−|ϵ|} を QQ の冪で持つ。
# 否定コントロール: 符号を外すと（cosh の積になり）一致しない。符号を (−1)^{|ϵ|} にすると r が奇数で一致しない。
load("../../_shared/full_spectrum_of_transfer_matrix.sage")

rep = FSReport("signed_sum_over_binary_words_of_exponentials_is_product_of_sinh")
PS = [QQ(2), QQ(1) / 3, QQ(5) / 4, QQ(7) / 2, QQ(3) / 10]
u = {1: QQ(1), 0: QQ(-1)}
for r in range(1, 6):
    p = PS[:r]
    ex = lambda e: prod(p[j]**(2 * e[j] - 1) for j in range(r))
    wj = lambda j, e: u[e] * p[j]**(2 * e - 1)
    E = lambda j, t: p[j]**ZZ(2 * t)   # exp(a_j t)
    hf = QQ(1) / 2
    rows = [bw_sum(r, lambda e: (-1)**(r - sum(e)) * ex(e)),
            bw_sum(r, lambda e: prod(u[e[j]] for j in range(r)) * ex(e)),
            bw_sum(r, lambda e: prod(wj(j, e[j]) for j in range(r))),
            prod(wj(j, 1) + wj(j, 0) for j in range(r)),
            prod(u[1] * E(j, 1 - hf) + u[0] * E(j, 0 - hf) for j in range(r)),
            prod(1 * E(j, 1 - hf) + (-1) * E(j, 0 - hf) for j in range(r)),
            prod(E(j, 1 - hf) + (-1) * E(j, 0 - hf) for j in range(r)),
            prod(E(j, 1 - hf) + (-E(j, 0 - hf)) for j in range(r)),
            prod(E(j, 1 - hf) - E(j, 0 - hf) for j in range(r)),
            prod(E(j, hf) - E(j, 0 - hf) for j in range(r)),
            prod(E(j, hf) - E(j, -hf) for j in range(r)),
            prod(E(j, hf) - E(j, -(hf)) for j in range(r)),
            prod(p[j] - 1 / p[j] for j in range(r)),
            prod(2 * ((p[j] - 1 / p[j]) / 2) for j in range(r)),
            prod(2 * ((p[j] - 1 / p[j]) / 2) for j in range(r))]
    rep.check(chain_ok(rows), f"r={r}: 鎖の各行が隣と等しい（値 {rows[0]}）")
    rep.check(bw_sum(r, ex) != rows[-1], f"r={r}: 否定コントロール: 符号を外すと一致しない")
    if r % 2 == 1:
        rep.check(bw_sum(r, lambda e: (-1)**sum(e) * ex(e)) != rows[-1], f"r={r}: 否定コントロール: 符号 (−1)^|ϵ| では一致しない")
rep.finish()

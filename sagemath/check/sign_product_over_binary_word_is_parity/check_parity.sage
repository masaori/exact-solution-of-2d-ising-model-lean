# 対象ラベル: sign_product_over_binary_word_is_parity。
# r = 1, …, 7 の全ての ϵ ∈ {0,1}^r で、def_finite_product_of_real_numbers の再帰（Π_1 := x_1、Π_{k+1} := Π_k x_{k+1}）で作った
# Π_j u^{(ϵ_j)}（u^{(1)} = 1、u^{(0)} = −1）が、def_power_of_real_number の再帰（a^0 := 1、a^{m+1} := a^m a）で作った (−1)^{r−|ϵ|} に等しい。
# 証明の帰納法の各段（k → k+1）の鎖の行を、ϵ_{k+1} = 1・0 の場合ごとに隣の行と比べる。全て QQ で厳密。
# 否定コントロール: u^{(1)} と u^{(0)} を取り違えると (−1)^{|ϵ|} になり、r が奇数で一致しない。
load("../../_shared/full_spectrum_of_transfer_matrix.sage")

rep = FSReport("sign_product_over_binary_word_is_parity")


def fprod(xs):
    t = xs[0]
    for x in xs[1:]:
        t = t * x
    return t


def rpow(a, m):
    t = QQ(1)
    for _ in range(m):
        t = t * a
    return t


u = {1: QQ(1), 0: QQ(-1)}
for r in range(1, 8):
    ok = all(fprod([u[x] for x in e]) == rpow(QQ(-1), r - sum(e)) for e in bw_words(r))
    rep.check(ok, f"r={r}: 全ての ϵ で Π_j u^(ϵ_j) = (−1)^(r−|ϵ|)")
    ok_chain = True
    for e in bw_words(r):
        for k in range(1, r):
            pk = fprod([u[x] for x in e[:k]]); ck = sum(e[:k])
            if e[k] == 1:
                rows = [fprod([u[x] for x in e[:k + 1]]), pk * u[e[k]], rpow(QQ(-1), k - ck) * u[e[k]], rpow(QQ(-1), k - ck) * u[1],
                        rpow(QQ(-1), k - ck) * 1, rpow(QQ(-1), k - ck), rpow(QQ(-1), (k + 1) - (ck + 1))]
            else:
                rows = [fprod([u[x] for x in e[:k + 1]]), pk * u[e[k]], rpow(QQ(-1), k - ck) * u[e[k]], rpow(QQ(-1), k - ck) * u[0],
                        rpow(QQ(-1), k - ck) * QQ(-1), rpow(QQ(-1), k - ck + 1), rpow(QQ(-1), (k + 1) - ck)]
            ok_chain = ok_chain and chain_ok(rows)
    rep.check(ok_chain, f"r={r}: 帰納法の段（ϵ_(k+1) = 1・0）の鎖の各行が隣と等しい（全ての ϵ と k）")
    if r % 2 == 1:
        bad = any(fprod([u[1 - x] for x in e]) != rpow(QQ(-1), r - sum(e)) for e in bw_words(r))
        rep.check(bad, f"r={r}: 否定コントロール: u^(1) と u^(0) を取り違えると一致しない ϵ がある")
rep.finish()

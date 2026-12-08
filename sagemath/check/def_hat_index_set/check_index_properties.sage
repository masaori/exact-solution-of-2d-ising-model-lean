# 対象ラベル: def_hat_index_set
# 定義の後の三つの性質と、その証明の各文を、M_col = 2..40 の全ての μ, ν ∈ M̂ = {1..M_col} で整数（ZZ）の上で全て確かめる。
# - 共役添字の閉性: μ = M なら μ̄ = M ∈ M̂。μ ∈ M̂° なら 1 ≤ μ ≤ M-1 → -(M-1) ≤ -μ ≤ -1 → 1 ≤ M-μ ≤ M-1 で μ̄ ∈ M̂° ⊂ M̂。
# - 対の判定 (⇐): μ ∈ M̂° なら μ+μ̄ = 1·M、μ = M なら μ+μ̄ = 2M。
#   (⇒): 2 ≤ μ+ν ≤ 2M、μ+ν = lM の l は {1, 2} に限る（l ≤ 0 と l ≥ 3 を外す）、l = 2 なら μ = ν = M = μ̄、
#   l = 1 なら μ ≤ M-1 で μ ∈ M̂° かつ ν = M-μ = μ̄。
#   デルタ: def_delta_M の δ^(M)_{(μ+ν,0)}（a ≡ b (mod M) なら 1、そうでなければ 0）と通常のクロネッカーのデルタ δ_{ν,μ̄} が全て等しい。
# - 自己共役な添字: μ̄ = μ ⟺ μ = M または 2μ = M。μ ∈ M̂° なら μ̄ = μ ⟺ M = 2μ、2μ = M なら μ ≤ M-1。
#   自己共役でない添字は {μ, μ̄}（μ ≠ μ̄）の対に分かれる（μ̄ の μ̄ が μ に戻る）ことも見る。
# - 共役添字の対合 μ̄̄ = μ: μ = M の場合の鎖 3 行と、μ ∈ M̂° の場合の鎖 6 行（M - (M - μ) = M + (-M + μ) = (M + (-M)) + μ = 0 + μ = μ）を各行ごとに。
# 対照: 半整数運動量の側の共役 μ ↦ M+1-μ を使うと、対の判定の「≡ 0 (mod M)」が崩れる組がある。
#   零モードの共役を M でなく M-M = 0 と定めると閉性が崩れる。
def bar(mu, M):
    """def_hat_index_set の共役添字。"""
    return M - mu if 1 <= mu <= M - 1 else M


def delta_M(a, b, M):
    """def_delta_M: a ≡ b (mod M) なら 1、そうでなければ 0。"""
    return 1 if (ZZ(a) - ZZ(b)) % M == 0 else 0


n_pairs = 0
n_self = 0
broke_plus = 0
broke_zero = 0
for M in range(2, 41):
    Mh = list(range(1, M + 1))
    Mo = list(range(1, M))
    # 閉性
    assert bar(M, M) == M and M in Mh
    for mu in Mo:
        assert 1 <= mu <= M - 1
        assert -(M - 1) <= -mu <= -1
        assert 1 <= M - mu <= M - 1
        assert bar(mu, M) in Mo and bar(mu, M) in Mh
    # 対の判定 (⇐)
    for mu in Mo:
        assert mu + bar(mu, M) == 1 * M and (mu + bar(mu, M)) % M == 0
    assert M + bar(M, M) == 2 * M and (M + bar(M, M)) % M == 0
    # 対の判定 (⇒) と デルタ
    for mu in Mh:
        for nu in Mh:
            s = mu + nu
            assert 2 <= s <= 2 * M
            if s % M == 0:
                l = s // M
                assert s == l * M
                assert not (l <= 0) and not (l >= 3)
                assert l in (1, 2)
                if l == 2:
                    assert mu == M and nu == M and nu == bar(mu, M)
                else:
                    assert mu == M - nu and mu <= M - 1 and mu in Mo and nu == M - mu == bar(mu, M)
            assert (s % M == 0) == (nu == bar(mu, M))
            assert delta_M(s, 0, M) == (1 if nu == bar(mu, M) else 0)
            n_pairs += 1
    # 自己共役
    for mu in Mh:
        assert (bar(mu, M) == mu) == (mu == M or 2 * mu == M)
        if mu in Mo:
            assert (bar(mu, M) == mu) == (M == 2 * mu)
        if 2 * mu == M:
            assert mu <= M - 1 and mu in Mo and bar(mu, M) == mu
        assert bar(bar(mu, M), M) == mu
        # 共役添字の対合の証明の鎖
        if mu == M:
            assert bar(mu, M) == M and bar(M, M) == M and M == mu                      # μ = M の場合の 3 行
        else:
            mb = bar(mu, M)
            assert mb in Mo                                                              # 閉性
            rows = [bar(mb, M), M - mb, M - (M - mu), M + (-M + mu), (M + (-M)) + mu, 0 + mu, mu]
            assert all(rows[j] == rows[j + 1] for j in range(len(rows) - 1))             # μ ∈ M̂° の場合の 6 行
        if bar(mu, M) == mu:
            n_self += 1
    # 対照
    if any(((mu + (M + 1 - mu)) % M == 0) != True for mu in Mh):
        broke_plus += 1
    if (M - M) not in Mh:
        broke_zero += 1
expected_self = sum(2 if M % 2 == 0 else 1 for M in range(2, 41))
assert n_self == expected_self
assert broke_plus == 39 and broke_zero == 39
print(f"  M_col = 2..40 の {n_pairs} 組 (M, μ, ν) で、閉性・対の判定（両向きと l ∈ {{1, 2}} の場合分け）・δ^(M)_(μ+ν,0) = δ_(ν,μ̄) が成り立つ")
print(f"  自己共役な添字は合計 {n_self} 個（M が偶数なら M と M/2 の 2 個、奇数なら M の 1 個）")
print("  共役添字の対合 μ̄̄ = μ の証明の鎖（μ = M の 3 行、μ ∈ M̂° の 6 行）が全ての M, μ で各行ごとに成り立つ")
print("  対照: 共役を M+1-μ にすると全ての M で ≡ 0 (mod M) が崩れ、零モードの共役を 0 にすると全ての M で閉性が崩れる")
print("RESULT: PASS")

# 対象ラベル: open_chain_bond_map_is_bijective
# Φ : 𝔐 → {-1,1} × {-1,1}^{M_col-1}、Φ(s) := (s(1); t_1(s),…,t_{M_col-1}(s))、t_m(s) := s(m)s(m+1) が全単射であること。
# 証明の各段（復元 s(1) := u、s(m+1) := s(m)τ_m が一意に定まること、s(m)s(m) = 1 による同値、
# 復元が Φ の逆であること、両側が 2^{M_col} 個であること）を M_col = 2..10 の全ての元で厳密（ZZ）に確かめる。
load("../../_shared/open_chain_spin_sums.sage")

count = 0
neg = 0

# 証明の段「s(m)s(m) = 1 なので s(m+1) = s(m)τ_m は τ_m = s(m)s(m+1) と同値」
for a in [-1, 1]:
    assert a * a == 1
    count += 1
    for b in [-1, 1]:
        for tau in [-1, 1]:
            assert (b == a * tau) == (tau == a * b)
            count += 1

for M in range(2, 11):
    S = configs(M)
    C = codomain(M)
    # 証明の段「両側の集合はともに 2^{M_col} 個の元をもつ」
    assert len(S) == 2 ^ M and len(set(S)) == 2 ^ M
    assert len(C) == 2 ^ M and len(set(C)) == 2 ^ M
    count += 2
    # Φ の値が {-1,1} × {-1,1}^{M_col-1} に入ること
    for s in S:
        assert Phi(s) in set(C)
        count += 1
    # 証明の段「(u; τ) から s(1) := u、s(m+1) := s(m)τ_m で s が一意に定まり、その s は Φ(s) として元の組を与える」
    for (u, taus) in C:
        s = Phi_inv(u, taus)
        assert s in set(S)
        assert spin(s, 1) == u
        assert all(spin(s, m + 1) == spin(s, m) * taus[m - 1] for m in range(1, M))
        # 一意性: 同じ漸化式を満たす 𝔐 の元は s だけ
        sols = [r for r in S if spin(r, 1) == u and all(spin(r, m + 1) == spin(r, m) * taus[m - 1] for m in range(1, M))]
        assert sols == [s]
        assert Phi(s) == (u, taus)
        count += 5
    # 復元が Φ の左逆でもあること、したがって Φ は全単射
    for s in S:
        assert Phi_inv(*Phi(s)) == s
        count += 1
    images = [Phi(s) for s in S]
    assert len(set(images)) == len(S) and set(images) == set(C)
    count += 1

    # 否定コントロール: 端のスピン s(1) を落とした写像 s ↦ (t_1(s),…,t_{M_col-1}(s)) は単射でない
    # （s と -s が同じ像を持つ）。全ての s で衝突が起きることを確かめる。
    bad = {}
    for s in S:
        bad.setdefault(Phi(s)[1], []).append(s)
    assert len(bad) == 2 ^ (M - 1) and all(len(v) == 2 for v in bad.values())
    neg += 1

print(f"open_chain_bond_map_is_bijective: PASS ({count} checks, negative controls {neg})")

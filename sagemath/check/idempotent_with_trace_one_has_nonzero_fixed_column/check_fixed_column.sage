# 対象ラベル: idempotent_with_trace_one_has_nonzero_fixed_column。
# QQ = Q かつ tr Q = 1 の Q ∈ Mat(2^M, C) について、証明の行を確かめる。
#  対象の Q: (a) 選択則の章の厳密な Q̂_ϵ（数体 K。M_col = 2, 3, 4、e(0) > 0・< 0・= 0、全ての ϵ）、
#            (b) 有理数の階数 1 の射影 Q = v w^T / (w^T v) を相似変換した冪等行列（M_col = 1, 2, 3, 4。成分は QQ、対角成分に 0 を含むものを含める）。
#  冒頭: q_k を Q の第 k 列（(q_k)_{i1} := Q_{ik}）とおくと Q = [q_1 … q_N]。
#  トレースの鎖: 全ての列が零なら Q_ii = (q_i)_{i1} = 0 で tr Q = Σ_i Q_ii = Σ_i 0 = 0。tr Q = 1 ≠ 0 なので零でない列がある。
#  列の鎖: 最初の零でない列 q_k について各 i で
#    (Q q_k)_{i1} = ([Qq_1 … Qq_N])_{ik} = (Q[q_1 … q_N])_{ik} = (QQ)_{ik} = Q_{ik} = (q_k)_{i1}。
#  否定コントロール: 冪等でない 2Q の最初の零でない列は 2Q で固定されない。冪等でトレースが 0 の零行列には零でない列が無い。
load("../../_shared/minus_sector_selection_rule.sage")

rep = Report("idempotent_with_trace_one_has_nonzero_fixed_column")


def check_one(Q, n, one, zero):
    cols = [Q.column(k).column() for k in range(n)]
    B = block_matrix([cols], nrows=1, subdivide=False)
    ok_cols = B == Q and all(cols[k][i, 0] == Q[i, k] for k in range(n) for i in range(n))
    ok_hyp = Q * Q == Q and Q.trace() == one
    ok_tr = chain_ok([Q.trace(), sum((Q[i, i] for i in range(n)), zero)]) and one != zero
    nz = [k for k in range(n) if cols[k] != 0]
    ok_tr = ok_tr and len(nz) > 0
    ok_chain = True
    QB = block_matrix([[Q * c for c in cols]], nrows=1, subdivide=False)
    for k in nz[:1]:
        q = cols[k]
        for i in range(n):
            rows = [(Q * q)[i, 0], QB[i, k], (Q * B)[i, k], (Q * Q)[i, k], Q[i, k], q[i, 0]]
            ok_chain = ok_chain and chain_ok(rows)
        ok_chain = ok_chain and q != 0 and Q * q == q
    q2 = (2 * Q).column(nz[0]).column()
    ok_neg = q2 != 0 and (2 * Q) * q2 != q2
    return ok_cols, ok_hyp, ok_tr, ok_chain, ok_neg


# (a) Q̂_ϵ
for S in all_sel():
    res = [True] * 5
    for e in S.words:
        r = check_one(S.Qs[e], S.n, S.K(1), S.K(0))
        res = [a and b for a, b in zip(res, r)]
    rep.check(res[0], f"{S.tag()}: Q̂_ϵ: 冒頭 Q = [q_1 … q_N]（全 ϵ）")
    rep.check(res[1], f"{S.tag()}: Q̂_ϵ: 仮定 QQ = Q、tr Q = 1（全 ϵ）")
    rep.check(res[2], f"{S.tag()}: Q̂_ϵ: トレースの鎖 tr Q = Σ_i Q_ii、1 ≠ 0、零でない列がある（全 ϵ）")
    rep.check(res[3], f"{S.tag()}: Q̂_ϵ: 列の鎖の 6 項（最初の零でない列 q_k、全 i）と q_k ≠ O、Qq_k = q_k（全 ϵ）")
    rep.check(res[4], f"{S.tag()}: Q̂_ϵ: 否定コントロール: 2Q の最初の零でない列は 2Q で固定されない（全 ϵ）")

# (b) 有理数の冪等行列
set_random_seed(20261210)
for M in (1, 2, 3, 4):
    n = 2**M
    res = [True] * 5
    count = 0
    while count < 6:
        v = random_matrix(QQ, n, 1, num_bound=3, den_bound=2)
        w = random_matrix(QQ, n, 1, num_bound=3, den_bound=2)
        d = (w.transpose() * v)[0, 0]
        if d == 0:
            continue
        P = (v * w.transpose()) / d
        G = random_matrix(QQ, n, n, num_bound=2, den_bound=2)
        if G.det() == 0:
            continue
        Q = G * P * G.inverse()
        if count == 0:
            # 対角成分に 0 を含む例: 第 1 成分が 0 の v・w の射影
            v[0, 0] = 0; w[0, 0] = 0
            d = (w.transpose() * v)[0, 0]
            if d == 0:
                continue
            Q = (v * w.transpose()) / d
            assert Q[0, 0] == 0
        r = check_one(Q, n, QQ(1), QQ(0))
        res = [a and b for a, b in zip(res, r)]
        count += 1
    rep.check(all(res), f"M_col={M}: 有理数の冪等行列 6 個（対角成分 0 を含む例を含む）で冒頭・仮定・トレースの鎖・列の鎖（最初の零でない列）・否定コントロール（2Q の最初の零でない列）")
    Z = zero_matrix(QQ, n)
    rep.check(Z * Z == Z and Z.trace() == 0 and all(Z.column(k) == 0 for k in range(n)), f"M_col={M}: 否定コントロール: 冪等でトレース 0 の零行列には零でない列が無い（tr = 1 の仮定が要る）")
rep.finish()

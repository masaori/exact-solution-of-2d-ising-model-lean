# 参照用ノートの周期性（もと periodicity_of_check_fermi (2)）の具体値。
load("_prelude.sage")
rep = Report("参照用: 添字の周期性の具体値")
fails = {}
def tick(ok, key):
    if not ok:
        fails[key] = fails.get(key, 0) + 1
keys = set()
counts = {}
def T(ok, key):
    keys.add(key); counts[key] = counts.get(key, 0) + 1; tick(ok, key)
def ang(F, q):
    return Angle(F, QQ(q))
for M in M_RANGE:
    F = field_for(M)
    for (Yv, Zv) in COUPLINGS:
        k = couplings(Yv, Zv)
        # ---- (2): μ = -2M..3M、k = -3..3 ----
        for m in range(-2 * M, 3 * M + 1):
            for kk in range(-3, 4):
                qa = theta_tilde_over_pi(M, m + kk * M); qb = theta_tilde_over_pi(M, m)
                A, B = ang(F, qa), ang(F, qb)
                An, Bn = ang(F, -qa), ang(F, -qb)
                T(gamma1(A, k) == gamma1(ang(F, qb + 2 * kk), k) == gamma1(B, k), "(2) γ_1(θ~_(μ+kM)) = γ_1(θ~_μ + 2πk) = γ_1(θ~_μ)")
                T(gamma2(A, k) == gamma2(ang(F, qb + 2 * kk), k) == gamma2(B, k), "(2) γ_2(θ~_(μ+kM)) の鎖")
                T(gamma2(An, k) == gamma2(ang(F, -qb + 2 * (-kk)), k) == gamma2(Bn, k), "(2) γ_2(-θ~_(μ+kM)) の鎖")
for key in sorted(keys):
    rep.check(fails.get(key, 0) == 0, f"{key}（{counts[key]} 件）")
rep.finish()

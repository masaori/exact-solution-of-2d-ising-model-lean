# Step 2・Step 3: sin θ_μ = 0 の同値の鎖の各行と、k が奇数であること（k が偶数なら μ ∉ M̂°）、
# cos θ_μ = cos(kπ) = (-1)^k = -1。M_col = 2..40、μ ∈ M̂° = {1,…,M_col - 1}（def_hat_index_set）の全組で、
# 各行の真偽が一致することを厳密に確かめる。
load("_prelude.sage")
rep = Report("Step 2・Step 3（sin θ_μ = 0 が要求すること）")
MMAX = 40
n_zero = 0
n_mismatch = 0
n_parity_bad = 0
for M in range(2, MMAX + 1):
    for mu in range(1, M):
        F, I_, Ep, Em, co, si = integer_angle(M, mu)
        q = QQ(2 * mu) / M                       # θ_μ / π（組み込みの sin との照合にだけ使う）
        # 行 1: sin θ_μ = 0（円分体で厳密）。Sage 組み込みの sin と照合
        L1 = (si == 0)
        ok_builtin = (L1 == (QQbar(sin(pi * q)) == 0)) and (QQbar(co) == QQbar(cos(pi * q)))
        # ∃k の行は k を範囲 KR で探して判定する。0 < θ_μ < 2π（1 ≤ μ ≤ M - 1）なので θ_μ = kπ なら 0 < k < 2 で、
        # 範囲 -5..5 は全ての候補を含む。行 2 と行 3 は記号式、行 4・5 は QQ・ZZ の等式で別に作る。
        KR = range(-5, 6)
        theta = 2 * pi * mu / M
        L2 = any(bool((theta - k * pi).simplify_full() == 0) for k in KR)        # ∃k: θ_μ = kπ
        L3 = any(bool((2 * pi * mu / M) == k * pi) for k in KR)                  # ∃k: 2πμ/M = kπ（定義の代入）
        L4 = any(QQ(2 * mu) / M == k for k in KR)                                # ∃k: 2μ/M = k（π で割る）
        L5 = any(2 * mu == k * M for k in KR)                                    # ∃k: 2μ = kM（M 倍）
        ok = (L1 == L2 == L3 == L4 == L5) and ok_builtin
        if not ok:
            n_mismatch += 1
            rep.check(False, f"M={M} μ={mu}: 行の真偽 {L1},{L2},{L3},{L4},{L5} 組み込み照合 {ok_builtin}")
        # k が偶数 k = 2l の仮定からの含意の鎖 4 行: 2μ = kM ⇒ 2μ = 2(lM) ⇒ μ = lM ⇒ μ ≤ 0 または μ ≥ M ⇒ μ ∉ M̂°。
        # l = -20..20 の全てで、各含意が成り立つこと（前件が真なら後件が真）と、M̂° の μ では最初の前件が偽であることを確かめる
        for l in range(-20, 21):
            kk = 2 * l
            p0 = (2 * mu == kk * M)
            p1 = (2 * mu == 2 * (l * M))
            p2 = (mu == l * M)
            p3 = (mu <= 0 or mu >= M)
            p4 = (mu not in range(1, M))
            step_ok = (kk * M == 2 * (l * M)) and (p0 == p1) and ((not p1) or p2) and (p1 == p2) \
                      and ((not p2) or p3) and ((l * M <= 0) if l <= 0 else (l * M >= M)) and ((not p3) or p4)
            if not step_ok or p0:
                n_parity_bad += 1
        if L1:
            n_zero += 1
            k = ZZ(2 * mu / M)
            rep.check(k % 2 == 1 and 2 * mu == k * M, f"M={M} μ={mu}: 2μ = kM の k = {k} は奇数")
            # Step 3: cos θ_μ = cos(kπ) = (-1)^k = -1
            cos_kpi = QQbar(cos(k * pi))
            rep.check(QQbar(co) == cos_kpi, f"M={M} μ={mu}: cos θ_μ = cos(kπ)（θ_μ = kπ）")
            rep.check(cos_kpi == (-1)**k, f"M={M} μ={mu}: cos(kπ) = (-1)^k")
            rep.check((-1)**k == -1, f"M={M} μ={mu}: (-1)^k = -1（k は奇数）")
rep.check(n_mismatch == 0, f"M_col = 2..{MMAX} の全 μ ∈ M̂° で Step 2 の五行の真偽が一致（不一致 {n_mismatch} 件）")
rep.check(n_parity_bad == 0, f"k = 2l（l = -20..20）の含意の鎖 4 行がすべて成り立ち、M̂° の μ で 2μ = 2lM となる組は無い（不成立 {n_parity_bad} 件）")
rep.check(n_zero == len([M for M in range(2, MMAX + 1) if M % 2 == 0]),
          f"sin θ_μ = 0 となる組は M_col が偶数で μ = M_col/2 のときだけで {n_zero} 個あり、Step 2・Step 3 の鎖は空でない")
rep.check(all(QQbar(cos(k * pi)) == (-1)**k for k in range(-9, 10)), "cos(kπ) = (-1)^k（k = -9..9）")
# 対照: 零モード μ = M_col（M̂° の外）では sin θ_M = 0 で、2μ = kM の k = 2 は偶数、cos θ_M = 1。
# 奇偶の論法の第 3 行 μ = lM（l = 1）が μ ∉ M̂° を与えるので、M̂° に限ることが効いている
ok_ctrl = True
for M in range(2, 11):
    F, I_, Ep, Em, co, si = integer_angle(M, M)
    ok_ctrl = ok_ctrl and si == 0 and co == 1 and 2 * M == 2 * M and M == 1 * M and M not in range(1, M)
rep.check(ok_ctrl, "対照: 零モード μ = M_col（M_col = 2..10）では sin θ_M = 0、k = 2 は偶数、cos θ_M = 1、μ = 1·M_col ∉ M̂°")
rep.finish()

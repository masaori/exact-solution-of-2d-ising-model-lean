# 対象ラベル: T_V_minus_eq_T_hat_Vprime
#  (a) 準備 1 の第 1 の鎖: T_{(V^{(-)})}(X) = T_S∘T_{V_2}∘T_S(X) が (V^{(-)}X)(V^{(-)})^{-1} に等しい（数体 F で厳密。生成元と標本）。
#  (b) 準備 2 の復元公式 c Σ_μ a_{jμ} W_μ = U_j（c = (M_col)^{-1}、a_{jμ} = exp(i j θ_μ) = ζ_{M}^{jμ}。F で厳密）。
#      対照: 係数を exp(-i j θ_μ) にすると崩れる j がある（M_col ≥ 3。M_col = 2 では位相が実数で一致する）。c を掛け忘れると崩れる。
#  (c) Step 1 の鎖: 第 1〜第 6 等号は F で厳密、第 7 等号以降（T_{(V̂')} を含む行）はボールで隣り合う行が重なる。
#  (d) Step 2 の和・スカラー倍・積・単位元の鎖（標本）: V^{(-)} の側は厳密、V̂' の側はボール。
#  (e) 主張: すべての行列単位 e_{rs} と標本 x で、厳密な T_{(V^{(-)})}(x) を移した値が T_{(V̂')}(x) のボールと重なる。
#      対照: 逆向きの共役 (V^{(-)})^{-1} x V^{(-)} とは標本で一致しない。
load("../def_hat_Vprime/_prelude.sage")
sys.stdout.reconfigure(line_buffering=True)
rep = Report("T_V_minus_eq_T_hat_Vprime")

for M in MS:
    for Yq in YS:
        s = HatSetting(M, Yq)
        tg = s.tag(); J = s.J; n = s.n; F = s.F
        # F の ζ_{4M} は iF の作り方と同じく number_field_elements_from_algebraics の第 1 要素。埋め込みで確かめて選ぶ
        z4 = [r for r in F['x']([-1] + [0]*(4*M - 1) + [1]).roots(multiplicities=False)
              if abs(CC(s.embF(r)) - CC(exp(2*pi*I/(4*M)))) < 1e-9][0]
        c = F(1) / M
        a = {(j, m): z4**(4*j*m) for j in J for m in J}               # exp(i j θ_μ)、θ_μ = 2πμ/M_col
        T = s.T_composite
        Tg = lambda X: body_product(body_product(s.V, X), s.Vi)
        iF = z4**M
        samples = [body_product(s.ZrF[1], s.YrF[M]),
                   body_sum(body_product(s.YrF[1], s.ZrF[2]), body_scalar(iF, s.ZrF[M])),
                   body_sum(body_scalar(F(2), s.IF), body_product(s.ZrF[2], s.YrF[1]))]
        gens = [s.ZrF[j] for j in J] + [s.YrF[j] for j in J] + [s.ZF[m] for m in J] + [s.YF[m] for m in J]
        # (a)
        for k, X in enumerate(gens + samples):
            rep.check(T(X) == Tg(X), f"(a) {tg} X#{k}: 準備 1 の第 1 の鎖", quiet=True)
        rep.check(any(T(X) != body_product(body_product(s.Vi, X), s.V) for X in samples), f"対照 {tg}: 逆向きの共役とは一致しない")
        Vb, Vm = s.Vp, s.Vm
        Tv = s.Tvp
        cb = s.toCB(c)
        for nm, W, U in (("Ẑ→Z", s.ZF, s.ZrF), ("Ŷ→Y", s.YF, s.YrF)):
            bad = [body_scalar(c, body_finite_sum([body_scalar(a[(j, m)]**(-1), W[m]) for m in J])) != U[j] for j in J]
            # M_col = 2 では θ_μ ∈ {π, 2π} で exp(±i j θ_μ) = ±1 が一致するので、この対照は M_col ≥ 3 でだけ要求する
            if M >= 3:
                rep.check(any(bad), f"対照 {tg} {nm}: 係数 exp(-i j θ_μ) では崩れる j がある", quiet=True)
            else:
                rep.check(not any(bad), f"{tg} {nm}: M_col = 2 では係数 exp(-i j θ_μ) でも復元公式が成り立つ（位相が実数）", quiet=True)
            Wb = {m: s.mcb(W[m]) for m in J}
            TW = {m: T(W[m]) for m in J}; TgW = {m: Tg(W[m]) for m in J}
            TvW = {m: Tv(Wb[m]) for m in J}
            for j in J:
                inner = body_finite_sum([body_scalar(a[(j, m)], W[m]) for m in J])
                rec = body_scalar(c, inner)
                rep.check(rec == U[j], f"(b) {tg} {nm} j={j}: 復元公式", quiet=True)
                rep.check(inner != U[j], f"対照 {tg} {nm} j={j}: c を掛け忘れると崩れる", quiet=True)
                ex_rows = [T(U[j]), T(rec), Tg(rec), body_scalar(c, Tg(inner)),
                           body_scalar(c, body_finite_sum([Tg(body_scalar(a[(j, m)], W[m])) for m in J])),
                           body_scalar(c, body_finite_sum([body_scalar(a[(j, m)], TgW[m]) for m in J])),
                           body_scalar(c, body_finite_sum([body_scalar(a[(j, m)], TW[m]) for m in J]))]
                rep.check(all(ex_rows[t] == ex_rows[t + 1] for t in range(6)), f"(c) {tg} {nm} j={j}: Step 1 の第 1〜第 6 等号（厳密）", quiet=True)
                ab = {m: s.toCB(a[(j, m)]) for m in J}
                recb = body_scalar(cb, body_finite_sum([body_scalar(ab[m], Wb[m]) for m in J]))
                b_rows = [s.mcb(ex_rows[-1]),
                          body_scalar(cb, body_finite_sum([body_scalar(ab[m], TvW[m]) for m in J])),       # 第 7 等号（on_hat_Z_Y）
                          body_scalar(cb, body_finite_sum([Tv(body_scalar(ab[m], Wb[m])) for m in J])),       # 第 8・第 9 等号
                          body_scalar(cb, Tv(body_finite_sum([body_scalar(ab[m], Wb[m]) for m in J]))),       # 第 10 等号
                          Tv(recb),                                                                            # 第 11・第 12 等号
                          Tv(s.mcb(U[j]))]                                                                     # 第 13 等号
                rep.check(all(balls_overlap(b_rows[t], b_rows[t + 1]) for t in range(len(b_rows) - 1)),
                          f"(c) {tg} {nm} j={j}: Step 1 の第 7 等号以降（ボール）", quiet=True)
                rep.check(balls_overlap(s.mcb(T(U[j])), b_rows[-1]), f"(c) {tg} {nm} j={j}: Step 1 の両端", quiet=True)
        # (d) Step 2
        al = iF * 2 - F(1) / 3; alb = s.toCB(al)
        for k in range(len(samples)):
            xx, yy = samples[k], samples[(k + 1) % len(samples)]
            xb, yb = s.mcb(xx), s.mcb(yy)
            for name, ex, bl in (("和", body_sum(T(xx), T(yy)), [body_sum(Tv(xb), Tv(yb)), Tv(body_sum(xb, yb))]),
                                 ("スカラー倍", body_scalar(al, T(xx)), [body_scalar(alb, Tv(xb)), Tv(body_scalar(alb, xb))]),
                                 ("積", body_product(T(xx), T(yy)), [body_product(Tv(xb), Tv(yb)), Tv(body_product(xb, yb))])):
                lhs = {"和": T(body_sum(xx, yy)), "スカラー倍": T(body_scalar(al, xx)), "積": T(body_product(xx, yy))}[name]
                rows = [s.mcb(ex)] + bl
                rep.check(lhs == ex and all(balls_overlap(rows[t], rows[t + 1]) for t in range(len(rows) - 1)),
                          f"(d) {tg} 標本 {k}: Step 2 の{name}の鎖", quiet=True)
        rep.check(T(s.IF) == s.IF and balls_overlap(Tv(s.Ib), s.Ib), f"(d) {tg}: Step 2 の単位元の鎖", quiet=True)
        # (e) 主張
        # T_(V^(-))(e_rs) は 256 回の厳密な共役を避け、V^(-) e_rs (V^(-))^{-1} = (V^(-) の第 r 列)(V^(-)^{-1} の第 s 行) で作る
        # （(a) で T_(V^(-)) = (V^(-)X)(V^(-))^{-1} を確かめてあり、e_rs との積は行列の積の成分の式そのもの）。M_col = 2 では T_S∘T_{V_2}∘T_S でも作って一致を確かめる。
        okall = True
        for r_ in range(n):
            for c_ in range(n):
                lhs_ex = s.V.column(r_).column() * s.Vi.row(c_).row()
                if M == 2:
                    e = matrix(F, n, n, lambda p, q: F(1) if (p, q) == (r_, c_) else F(0))
                    okall &= T(e) == lhs_ex
                tv = s.Vp.column(r_).column() * s.Vm.row(c_).row()
                okall &= balls_overlap(s.mcb(lhs_ex), tv)
        rep.check(okall, f"(e) {tg}: 主張 T_(V^(-))(e_rs) = T_(V̂')(e_rs)（全 {n*n} 個の行列単位）")
        for k, X in enumerate(samples):
            rep.check(balls_overlap(s.mcb(T(X)), Tv(s.mcb(X))), f"(e) {tg}: 主張 標本 {k}", quiet=True)
        print(f"  {tg}: 済（累計 {rep.n} 件、失敗 {rep.fail} 件）")
rep.finish()

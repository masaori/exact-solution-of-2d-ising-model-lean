# 対象ラベル: trace_of_W_power_via_full_spectrum。
# 主張: Y = (11/10)^4・16・5/3（e(0) > 0・< 0・= 0）、M_col = 2, 3, 4、n = 0, …, 4 で、tr(W^n)（W は数体 F の上で厳密、def_exp (1) の冪）が
#   Σ_{χ^(+)=1} Λ̌_ϵ^n + Σ_{χ^(−)=1} Λ̂_ϵ^n（AA）に等しい。
# Step 1: (+) の側（V → V^(+)、Q → Q̌_ϵ。MaxSetting の E_1）と (−) の側（V → V^(−)、Q → Q̂_ϵ。FullSel の K）で、
#   n = 0 の鎖と帰納法の段の鎖の各行を n = 0, …, 3、M_col = 2, 3 で比べる。
# Step 2・Step 3: tr(V^nP) の鎖の各行を (+) の側（E_1）と (−) の側（K）で（tr Q_ϵ = 1 の仮定も見る）。
# Step 4: tr(W^n) = tr((V^(+))^nP^(+)) + tr((V^(−))^nP^(−)) = … の各行を QQbar で（y が有理数の点、M_col = 2, 3）。
# M_col = 4 の主張の比較だけは 512 ビットの実数のボールで行う（理由は _shared/full_spectrum_of_transfer_matrix.sage の「浮動小数点（ボール）を使う所と理由」）。
# 否定コントロール: 重みを外した Σ_ϵ Λ̌^n + Σ_ϵ Λ̂^n は tr(W^n) と違う（n = 1）。
load("../../_shared/full_spectrum_of_transfer_matrix.sage")

rep = FSReport("trace_of_W_power_via_full_spectrum")


def mpow(A, k):
    t = identity_matrix(A.base_ring(), A.nrows())
    for _ in range(k):
        t = t * A
    return t


for M in [2, 3, 4]:
    for Yq in YS:
        S = Sel(M, Yq); E = ExactV(M, Yq); W = W_over(M, E.yF, E.F); cw = check_w(M, Yq)
        plus = [check_Lam(M, Yq, e, cw) for e in S.words if parity(M, e) == 1]
        minus = [S.Lam(e) for e in S.words if S.eta[e] == -1]
        allv = [check_Lam(M, Yq, e, cw) for e in S.words] + [S.Lam(e) for e in S.words]
        if M <= 3:
            ok = all(QQbar(E.embF(mpow(W, k).trace())) == QQbar(sum(v**k for v in plus) + sum(v**k for v in minus)) for k in range(5))
            rep.check(ok, f"{S.tag()}: tr(W^n) = Σχ^(+)Λ̌^n + Σχ^(−)Λ̂^n（n = 0..4、厳密）")
            rep.check(QQbar(E.embF(W.trace())) != QQbar(sum(allv)), f"{S.tag()}: 否定コントロール: 重みを外すと tr W と違う")
        else:
            ok = all(cb(E.embF(mpow(W, k).trace())).real().overlaps(sum(rb(v)**k for v in plus) + sum(rb(v)**k for v in minus)) for k in range(5))
            rep.check(ok, f"{S.tag()}: tr(W^n) ≈ Σχ^(+)Λ̌^n + Σχ^(−)Λ̂^n（n = 0..4、ボールが重なる）")
            rep.check(not cb(E.embF(W.trace())).real().overlaps(sum(rb(v) for v in allv)), f"{S.tag()}: 否定コントロール: 重みを外すと tr W のボールと交わらない")
def step1_rows_zero(V, Q, l, I):
    return [mpow(V, 0) * Q, I * Q, Q, 1 * Q, l**0 * Q]


def step1_rows_succ(V, Q, l, k):
    """V^{k+1}Q の鎖（Step 1 の帰納法の段。帰納法の仮定の行は V^kQ = l^kQ を使う）。"""
    return [mpow(V, k + 1) * Q, (mpow(V, k) * V) * Q, mpow(V, k) * (V * Q), mpow(V, k) * (l * Q), l * (mpow(V, k) * Q),
            l * (l**k * Q), (l * l**k) * Q, (l * l**k) * Q, (l**k * l) * Q, l**(k + 1) * Q]


def step2_rows(V, P, Qs, chi, lam, words, k):
    M = len(words[0])
    return [(mpow(V, k) * P).trace(), (mpow(V, k) * bw_sum(M, lambda e: chi[e] * Qs[e])).trace(),
            bw_sum(M, lambda e: mpow(V, k) * (chi[e] * Qs[e])).trace(), bw_sum(M, lambda e: (mpow(V, k) * (chi[e] * Qs[e])).trace()),
            bw_sum(M, lambda e: (chi[e] * (mpow(V, k) * Qs[e])).trace()), bw_sum(M, lambda e: (chi[e] * (lam[e]**k * Qs[e])).trace()),
            bw_sum(M, lambda e: ((chi[e] * lam[e]**k) * Qs[e]).trace()), bw_sum(M, lambda e: (chi[e] * lam[e]**k) * Qs[e].trace()),
            bw_sum(M, lambda e: (chi[e] * lam[e]**k) * 1), bw_sum(M, lambda e: chi[e] * lam[e]**k)]


for s in plus_settings():
    M = s.M; Pp = plus_projector(M, s.F)[0]; V = s.V; I = identity_matrix(s.F, 2**M)
    chi = {w: (1 + s.eta[w]) / 2 for w in s.words}
    ok1 = all(V * s.Q[w] == s.lam[w] * s.Q[w] for w in s.words)
    ok1 = ok1 and all(chain_ok(step1_rows_zero(V, s.Q[w], s.lam[w], I)) for w in s.words)
    ok1 = ok1 and all(chain_ok(step1_rows_succ(V, s.Q[w], s.lam[w], k)) and mpow(V, k) * s.Q[w] == s.lam[w]**k * s.Q[w]
                      for w in s.words for k in range(4))
    rep.check(ok1, f"{s.tag}: Step 1（V → V^(+)、Q → Q̌_ϵ）の n = 0 の鎖と帰納法の段の鎖の各行（n = 0..3）")
    ok2 = all(Qw.trace() == 1 for Qw in s.Q.values()) and all(chain_ok(step2_rows(V, Pp, s.Q, chi, s.lam, s.words, k)) for k in range(4))
    rep.check(ok2, f"{s.tag}: Step 2・Step 3 の (+) の側 tr((V^(+))^nP^(+)) = Σχ^(+)Λ̌^n の鎖の各行（n = 0..3）")
    S = FullSel(M, Y_RATIONAL[s.y]); Vm = S.Vminus(); WK = S.W
    lam = {e: S.ratio(Vm, S.Qs[e]) for e in S.words}
    chim = {e: (1 - S.eta[e]) / 2 for e in S.words}
    ok1m = all(lam[e] is not None for e in S.words)
    ok1m = ok1m and all(chain_ok(step1_rows_zero(Vm, S.Qs[e], lam[e], S.I)) for e in S.words)
    ok1m = ok1m and all(chain_ok(step1_rows_succ(Vm, S.Qs[e], lam[e], k)) and mpow(Vm, k) * S.Qs[e] == lam[e]**k * S.Qs[e]
                        for e in S.words for k in range(4))
    rep.check(ok1m, f"{S.tag()}: Step 1（V → V^(−)、Q → Q̂_ϵ）の n = 0 の鎖と帰納法の段の鎖の各行（n = 0..3）")
    ok2m = all(S.Qs[e].trace() == 1 for e in S.words) and all(chain_ok(step2_rows(Vm, S.Pm, S.Qs, chim, lam, S.words, k)) for k in range(4))
    rep.check(ok2m, f"{S.tag()}: Step 2・Step 3 の (−) の側 tr((V^(−))^nP^(−)) = Σχ^(−)Λ̂^n の鎖の各行（n = 0..3）")
    ok4 = True
    for k in range(4):
        tp = s.to_qqbar((mpow(V, k) * Pp).trace()); tm = S.emb((mpow(Vm, k) * S.Pm).trace())
        sp = s.to_qqbar(bw_sum(M, lambda w: chi[w] * s.lam[w]**k)); sm = S.emb(bw_sum(M, lambda e: chim[e] * lam[e]**k))
        ok4 = ok4 and chain_ok([S.emb(mpow(WK, k).trace()), tp + tm, sp + tm, sp + sm])
    rep.check(ok4, f"{S.tag()}: Step 4 の鎖の各行（n = 0..3。W・V^(−) は数体 K、V^(+) は E_1 の上で、QQbar で比べる）")

rep.finish()

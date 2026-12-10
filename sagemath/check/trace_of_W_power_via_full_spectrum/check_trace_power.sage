# 対象ラベル: trace_of_W_power_via_full_spectrum。
# 主張: Y = (11/10)^4・16・5/3（e(0) > 0・< 0・= 0）、M_col = 2, 3, 4、n = 0, …, 4 で、tr(W^n)（W は数体 F の上で厳密、def_exp (1) の冪）が
#   Σ_{χ^(+)=1} Λ̌_ϵ^n + Σ_{χ^(−)=1} Λ̂_ϵ^n（AA）に等しい。
# Step 1: (V^(+))^nQ̌_ϵ = Λ̌_ϵ^nQ̌_ϵ を MaxSetting（E_1）で、(V^(−))^nQ̂_ϵ = Λ̂_ϵ^nQ̂_ϵ を FullSel（K）で、n = 0, …, 3、M_col = 2, 3。
#   帰納法の段の鎖の各行も比べる。
# Step 2: tr((V^(+))^nP^(+)) = Σχ^(+)Λ̌^n を E_1 で、tr((V^(−))^nP^(−)) = Σχ^(−)Λ̂^n を K で。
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
for s in plus_settings():
    M = s.M; Pp = plus_projector(M, s.F)[0]; V = s.V
    ok1 = True; ok2 = True
    for k in range(4):
        for w in s.words:
            Q = s.Q[w]; l = s.lam[w]
            ok1 = ok1 and mpow(V, k) * Q == l**k * Q
            if k >= 1:
                ok1 = ok1 and chain_ok([mpow(V, k) * Q, mpow(V, k - 1) * (V * Q), mpow(V, k - 1) * (l * Q), l * (mpow(V, k - 1) * Q),
                                        l * (l**(k - 1) * Q), (l * l**(k - 1)) * Q, l**k * Q])
        ok2 = ok2 and (mpow(V, k) * Pp).trace() == sum(((1 + s.eta[w]) / 2) * s.lam[w]**k for w in s.words)
    rep.check(ok1, f"{s.tag}: Step 1 (V^(+))^nQ̌_ϵ = Λ̌_ϵ^nQ̌_ϵ と帰納法の段の鎖（n = 0..3）")
    rep.check(ok2, f"{s.tag}: Step 2 tr((V^(+))^nP^(+)) = Σχ^(+)Λ̌^n（n = 0..3）")
for S in full_sels([2, 3]):
    M = S.M; V = S.Vminus(); ok1 = True; ok2 = True
    lam = {e: S.ratio(V, S.Qs[e]) for e in S.words}
    for k in range(4):
        ok1 = ok1 and all(mpow(V, k) * S.Qs[e] == lam[e]**k * S.Qs[e] for e in S.words)
        ok2 = ok2 and (mpow(V, k) * S.Pm).trace() == sum(((1 - S.eta[e]) / 2) * lam[e]**k for e in S.words)
    rep.check(ok1, f"{S.tag()}: Step 1 (V^(−))^nQ̂_ϵ = Λ̂_ϵ^nQ̂_ϵ（n = 0..3）")
    rep.check(ok2, f"{S.tag()}: Step 2 tr((V^(−))^nP^(−)) = Σχ^(−)Λ̂^n（n = 0..3）")
rep.finish()

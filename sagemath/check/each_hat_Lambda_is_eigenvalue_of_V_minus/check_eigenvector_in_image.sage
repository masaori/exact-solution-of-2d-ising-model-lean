# 対象ラベル: each_hat_Lambda_is_eigenvalue_of_V_minus。
# M_col = 2, 3, 4、Y = (11/10)^4・16・5/3（e(0) > 0・< 0・= 0）、全ての ϵ で確かめる。
#  (a) 厳密（数体 K）: Q̂_ϵ の階数は 1 で、零でない列 q（q = Q̂_ϵ e_j）を取ると Q̂_ϵ q = q（冪等の鎖の結論）。
#  (b) ボール（512 ビット）: V^(−) q = (Λ̂_ϵ)_C q（二つ目の鎖の結論）。V^(−) は数体 F、q は数体 K の上で厳密に作り、
#      体が違うので比べる所だけボールへ移す（eigenvalues_of_V_minus の検算と同じ扱い）。
#  否定コントロール: ϵ の零モードの成分を入れ替えた ϵ' で Λ̂_{ϵ'} ≠ Λ̂_ϵ のとき、V^(−) q = (Λ̂_{ϵ'})_C q は成り立たない。
load("../../_shared/minus_sector_selection_rule.sage")

rep = Report("each_hat_Lambda_is_eigenvalue_of_V_minus")
for S in all_sel():
    M = S.M
    E = ExactV(M, S.Yq)
    gF = CB(E.embF(E.F.gen())); gK = CB(S.emb(S.K.gen()))
    Vb = matrix(CB, S.n, S.n, lambda r_, c_: E.V[r_, c_].polynomial()(gF) if E.V[r_, c_] != 0 else CB(0))
    tK = lambda x: x.polynomial()(gK) if x != 0 else CB(0)
    oka = True; okb = True; okc = True
    for e in S.words:
        Q = S.Qs[e]
        j = [j for j in range(S.n) if Q.column(j) != 0][0]
        q = Q.column(j).column()
        oka = oka and Q.rank() == 1 and q != 0 and Q * q == q
        qb = matrix(CB, S.n, 1, lambda r_, c_: tK(q[r_, 0]))
        okb = okb and balls_overlap(body_product(Vb, qb), body_scalar(CB(S.Lam(e)), qb))
        e2 = flip_last(e, 1 - e[-1])
        if S.Lam(e2) != S.Lam(e):
            okc = okc and not balls_overlap(body_product(Vb, qb), body_scalar(CB(S.Lam(e2)), qb))
    rep.check(oka, f"{S.tag()}: (a) rank Q̂_ϵ = 1、零でない列 q で Q̂_ϵ q = q（全 ϵ、厳密）")
    rep.check(okb, f"{S.tag()}: (b) V^(−) q = (Λ̂_ϵ)_C q（全 ϵ、ボール）")
    rep.check(okc, f"{S.tag()}: 否定コントロール: 値の違う Λ̂_(ϵ') では V^(−) q = (Λ̂_(ϵ'))_C q は成り立たない")
rep.finish()

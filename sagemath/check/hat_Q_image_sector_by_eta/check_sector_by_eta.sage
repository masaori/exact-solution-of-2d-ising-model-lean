# 対象ラベル: hat_Q_image_sector_by_eta。
# 証明の行を、厳密な ε・Q̂_ϵ（数体 K の上の行列）で確かめる。範囲は M_col = 2, 3, 4、e(0) > 0・< 0・= 0 の 3 組、全ての ϵ。
#  準備の鎖: y = Q̂_ϵ x（x は標準基底の全て）について Q̂_ϵ y = Q̂_ϵ(Q̂_ϵ x) = (Q̂_ϵQ̂_ϵ)x = Q̂_ϵ x = y、
#            εy = ε(Q̂_ϵ y) = (εQ̂_ϵ)y = (η̂_ϵQ̂_ϵ)y = η̂_ϵ(Q̂_ϵ y) = η̂_ϵ y。
#  (1)(2) の ⟸: η̂_ϵ = −1 なら im Q̂_ϵ の全ての元が εy = −y、η̂_ϵ = +1 なら εy = y。
#  (1)(2) の ⟹: q を Q̂_ϵ の零でない列に取ると q ≠ O、Q̂_ϵq = q（hat_Q_has_nonzero_fixed_column）、η̂_ϵ = +1 なら εq ≠ −q、η̂_ϵ = −1 なら εq ≠ q（2q ≠ 0）。
#  否定コントロール: εQ̂_ϵ = −η̂_ϵQ̂_ϵ は成り立たない。
load("../../_shared/minus_sector_selection_rule.sage")

rep = Report("hat_Q_image_sector_by_eta")
for S in all_sel():
    ok_prep = True; ok_back = True; ok_fwd = True; ok_neg = True
    for e in S.words:
        Q = S.Qs[e]; h = S.eta[e]
        ok_fwd = ok_fwd and h in (1, -1)
        for j in range(S.n):
            x = matrix(S.K, S.n, 1, lambda r_, c_: 1 if r_ == j else 0)
            y = Q * x
            rows = [Q * y, Q * (Q * x), (Q * Q) * x, Q * x, y]
            ok_prep = ok_prep and chain_ok(rows)
            rows2 = [S.eps * y, S.eps * (Q * y), (S.eps * Q) * y, (h * Q) * y, h * (Q * y), h * y]
            ok_prep = ok_prep and chain_ok(rows2)
            ok_back = ok_back and (S.eps * y == h * y)
            if h == -1:
                ok_back = ok_back and chain_ok([S.eps * y, (-1) * y, -y])
            else:
                ok_back = ok_back and chain_ok([S.eps * y, 1 * y, y])
        q = Q.column([k for k in range(S.n) if Q.column(k) != 0][0]).column()
        ok_fwd = ok_fwd and q != 0 and Q * q == q
        ok_fwd = ok_fwd and S.eps * q == h * q and S.eps * q != (-h) * q and 2 * q != 0
        ok_neg = ok_neg and S.eps * Q != (-h) * Q
    rep.check(ok_prep, f"{S.tag()}: 準備の二つの鎖（全 ϵ、全ての標準基底 x）")
    rep.check(ok_back, f"{S.tag()}: (1)(2) の ⟸: im Q̂_ϵ の元は εy = η̂_ϵ y（η̂ = −1 なら F^(−)、+1 なら F^(+)）")
    rep.check(ok_fwd, f"{S.tag()}: (1)(2) の ⟹: Q̂_ϵ の零でない列 q は Q̂_ϵq = q で、 εq = η̂_ϵq で εq ≠ −η̂_ϵq")
    rep.check(ok_neg, f"{S.tag()}: 否定コントロール: εQ̂_ϵ ≠ −η̂_ϵQ̂_ϵ")
# F^(+) ∩ F^(−) = {0} の鎖。成分の鎖 y_i = (εy)_i = (−y)_i = −y_i、2_C = 1_C + 1_C = (1 + 1)_C = (2)_C、
# y_i = 1·y_i = (2^{−1}2)y_i = 2^{−1}(2y_i) = 2^{−1}((1 + 1)y_i) = 2^{−1}(y_i + y_i) までは任意の y_i で恒等式、
# そこから先は y_i = −y_i を使うので y_i = 0 だけで成り立つ。y_i ≠ 0 では y_i + y_i ≠ (−y_i) + y_i（否定コントロール）。
two = QQbar(1) + QQbar(1)
ok_c = two == QQbar(2) and two != 0
for z in [QQbar(0), QQbar(3) - QQbar.zeta(8), QQbar(-5) / 7]:
    rows = [z, 1 * z, (two**-1 * two) * z, two**-1 * (two * z), two**-1 * ((1 + 1) * z), two**-1 * (z + z)]
    ok_c = ok_c and chain_ok(rows)
    if z == 0:
        ok_c = ok_c and chain_ok([z, -z]) and chain_ok([two**-1 * (z + z), two**-1 * ((-z) + z), two**-1 * 0, QQbar(0)])
    else:
        ok_c = ok_c and two**-1 * (z + z) != two**-1 * ((-z) + z)
rep.check(ok_c, "(1)(2) の ⟹ の F^(+) ∩ F^(−) = {0} の鎖（2_C = (2)_C ≠ 0、y_i の 9 行。否定コントロール: y_i ≠ 0 では y_i = −y_i を使う行が外れる）")
rep.finish()

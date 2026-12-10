# 対象ラベル: identity_as_weighted_sum_of_joint_eigenprojectors。
# Q̌_ϵ（MaxSetting、数体 E_1）と Q̂_ϵ（Sel、数体 K）は別の数体に住むので、証明の鎖どおり
#   第 2 行の Σχ^(+)_ϵQ̌_ϵ が P^(+) に等しいこと（E_1 で）、第 3 行の Σχ^(−)_ϵQ̂_ϵ が P^(−) に等しいこと（K で）、
#   第 1 行の P^(+) + P^(−) = I（P^(±) の成分は有理数なので QQ で）
# を確かめ、つないで I = Σχ^(+)Q̌ + Σχ^(−)Q̂ とする。(+) の側は (x, y) = (2, 11/10)・(2, 2)（Y = (11/10)^4・16）、M_col = 2, 3。
# 加えて M_col = 2 では Q̌_ϵ と Q̂_ϵ を QQbar へ移して等式そのものを比べる。臨界点 Y = 5/3 では (−) の側の第 3 行だけを確かめる。
# 否定コントロール: (−) の側の重みを (1/2)(1 + η̂) にすると和は I でない。
load("../../_shared/full_spectrum_of_transfer_matrix.sage")

rep = FSReport("identity_as_weighted_sum_of_joint_eigenprojectors")
for s in plus_settings():
    M = s.M; Yq = Y_RATIONAL[s.y]
    S = Sel(M, Yq)
    PpE = plus_projector(M, s.F)[0]; PpQ, PmQ, EQ, IQ = plus_projector(M, QQ); PmK = plus_projector(M, S.K)[1]
    sp = bw_sum(M, lambda w: ((1 + s.eta[w]) / 2) * s.Q[w]); sm = bw_sum(M, lambda e: ((1 - S.eta[e]) / 2) * S.Qs[e])
    rep.check(PpQ + PmQ == IQ and sp == PpE and sm == PmK, f"{s.tag}, {S.tag()}: 鎖 I = P^(+) + P^(−) = Σχ^(+)Q̌ + P^(−) = Σχ^(+)Q̌ + Σχ^(−)Q̂ の各行")
    if M == 2:
        spQ = sp.apply_map(s.to_qqbar, QQbar); smQ = sm.apply_map(S.emb, QQbar)
        rep.check(spQ + smQ == identity_matrix(QQbar, 2**M), f"{s.tag}: QQbar で Σχ^(+)Q̌ + Σχ^(−)Q̂ = I")
        bad = bw_sum(M, lambda e: ((1 + S.eta[e]) / 2) * S.Qs[e]).apply_map(S.emb, QQbar)
        rep.check(spQ + bad != identity_matrix(QQbar, 2**M), f"{s.tag}: 否定コントロール: (−) の側の重みを (1/2)(1 + η̂) にすると I でない")
for M in [2, 3, 4]:
    S = Sel(M, YS[2])
    rep.check(bw_sum(M, lambda e: ((1 - S.eta[e]) / 2) * S.Qs[e]) == plus_projector(M, S.K)[1], f"{S.tag()}: 臨界点で Σχ^(−)Q̂ = P^(−)")
rep.finish()

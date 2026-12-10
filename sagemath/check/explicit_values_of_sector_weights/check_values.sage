# 対象ラベル: explicit_values_of_sector_weights。
# (1) MaxSetting（(x, y) = (2, 11/10)・(2, 2)、M_col = 2, 3）で χ^(+)_ϵ = 1 ⟺ (−1)^{M−|ϵ|} = 1、それ以外は 0。
# (2) Sel の e(0) ≠ 0 の点（Y = (11/10)^4・16、M_col = 2, 3, 4）で χ^(−)_ϵ = 1 ⟺ (−1)^{M−|ϵ|} = −1、それ以外は 0。
# (3) Sel の臨界点（Y = 5/3、M_col = 2, 3, 4）で、ϵ_M = 0 の ϵ と ϵ♯ = ϵ[M→1] の χ^(−) のちょうど一方が 1、Λ̂_{ϵ♯} = Λ̂_ϵ（AA）。
# η_ϵ・η̂_ϵ は数体の上の厳密な εQ = ηQ から取る。
# 否定コントロール: e(0) ≠ 0 では Λ̂_{ϵ♯} ≠ Λ̂_ϵ（(3) の等号は臨界点に固有）。
load("../../_shared/full_spectrum_of_transfer_matrix.sage")

rep = FSReport("explicit_values_of_sector_weights")
for s in plus_settings():
    M = s.M
    ok = all(((1 + s.eta[w]) / 2) == (1 if parity(M, w) == 1 else 0) for w in s.words)
    rep.check(ok, f"{s.tag}: (1) χ^(+)_ϵ = 1 ⟺ (−1)^(M−|ϵ|) = 1、それ以外は 0")
for S in all_sel():
    M = S.M; chi = {e: (1 - S.eta[e]) / 2 for e in S.words}
    if S.r0 != 1:
        rep.check(all(chi[e] == (1 if parity(M, e) == -1 else 0) for e in S.words), f"{S.tag()}: (2) χ^(−)_ϵ = 1 ⟺ (−1)^(M−|ϵ|) = −1")
        rep.check(any(S.Lam(e + (1,)) != S.Lam(e + (0,)) for e in bw_words(M - 1)), f"{S.tag()}: 否定コントロール: e(0) ≠ 0 では Λ̂_ϵ♯ ≠ Λ̂_ϵ")
    else:
        ok3 = all({chi[e + (0,)], chi[e + (1,)]} == {0, 1} and S.Lam(e + (1,)) == S.Lam(e + (0,)) for e in bw_words(M - 1))
        rep.check(ok3, f"{S.tag()}: (3) χ^(−)_ϵ と χ^(−)_ϵ♯ のちょうど一方が 1、Λ̂_ϵ♯ = Λ̂_ϵ")
rep.finish()

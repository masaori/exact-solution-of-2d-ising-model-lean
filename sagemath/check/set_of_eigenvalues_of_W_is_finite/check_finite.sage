# 対象ラベル: set_of_eigenvalues_of_W_is_finite。
# M_col = 2・3、(x, y) = (2, 11/10)・(2, 2) で SpectrumQQbar（QQbar）に置き、証明の言うとおり固有値の全体が
# {λ̌_ϵ | ϵ} ∪ {λ̂_ϵ | ϵ}（高々 2·2^M 個の有限集合）の部分集合であることと、それが W の固有多項式の根の集合（重複なし）に等しいことを見る。
# 否定コントロール: 固有値でない λ̌_ϵ は根の集合に入らない。
load("../../_shared/full_spectrum_of_transfer_matrix.sage")

rep = FSReport("set_of_eigenvalues_of_W_is_finite")
for D in spectrum_settings((2, 3)):
    roots = set(r for r, _ in D.W.charpoly().roots(QQbar))
    image = set(D.lc.values()) | set(D.lh.values())
    rep.check(roots <= image and len(image) <= 2 * D.n and roots == set(D.lams),
              f"{D.tag}: 固有値の全体（{len(roots)} 個）は像の和集合（{len(image)} 個 ≤ 2·2^M）の部分集合で、χ = 1 の値の集合に等しい")
    rep.check(len(D.non) > 0 and all(z not in roots for z in D.non), f"{D.tag}: 否定コントロール: 固有値でない λ̌_ϵ は根でない")
rep.finish()

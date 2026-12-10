# 対象ラベル: set_of_eigenvalues_of_W_is_finite。
# M_col = 2・3、(x, y) = (2, 11/10)・(2, 2) で SpectrumQQbar（QQbar）に置き、証明の行を見る。
#  列: binary_words_form_a_finite_list の構成の列 ϵ^(1), …, ϵ^(N)（N = N_{M_col} = 2^{M_col}）が {0,1}^𝓜̌ = {0,1}^𝓜̂ を尽くす。
#  各固有値 λ（W の固有多項式の根）が、2N 個の複素数 λ̌_{ϵ^(1)}, …, λ̌_{ϵ^(N)}, λ̂_{ϵ^(1)}, …, λ̂_{ϵ^(N)} のどれかに等しい。
#  結論: 固有値の全体はこの 2N 個の集合の部分集合で、χ = 1 の値の集合に等しい。
# 否定コントロール: 固有値でない λ̌_ϵ は根でない。
load("../../_shared/full_spectrum_of_transfer_matrix.sage")

rep = FSReport("set_of_eigenvalues_of_W_is_finite")


def listing(r):
    L = [(1,), (0,)]
    for _ in range(r - 1):
        L = [w for e in L for w in (e + (1,), e + (0,))]
    return L


for D in spectrum_settings((2, 3)):
    L = listing(D.M)
    N = len(L)
    rep.check(N == 2**D.M and set(D.wc) <= set(L) and set(D.wh) <= set(L), f"{D.tag}: 列 ϵ^(1), …, ϵ^(N)（N = {N}）が {{0,1}}^𝓜̌ = {{0,1}}^𝓜̂ を尽くす")
    roots = set(r for r, _ in D.W.charpoly().roots(QQbar))
    listed = [D.lc[e] for e in L] + [D.lh[e] for e in L]
    rep.check(len(listed) == 2 * N and all(any(lam == z for z in listed) for lam in roots),
              f"{D.tag}: 各固有値（{len(roots)} 個）が 2N = {2 * N} 個の λ̌_(ϵ^(k))・λ̂_(ϵ^(k)) のどれかに等しい")
    rep.check(roots <= set(listed) and roots == set(D.lams), f"{D.tag}: 固有値の全体は 2N 個の集合の部分集合で、χ = 1 の値の集合に等しい")
    rep.check(len(D.non) > 0 and all(z not in roots for z in D.non), f"{D.tag}: 否定コントロール: 固有値でない λ̌_ϵ は根でない")
rep.finish()

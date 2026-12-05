# 先行研究との対応

我々の論文（`structured-latex/content/`）と先行研究の対応を、論文ごとに1ファイルで整理する。
目的は、(−) セクター（全スピン反転 ε の固有値 −1 の側）の `V^{(−)}` の対角化と転送行列 `W` の全固有値を本文へ足し、
Kaufman と Schultz–Mattis–Lieb の方法と我々の論文が対応するようにする作業
（[minus-sector-full-spectrum-runbook.md](../tasks/minus-sector-full-spectrum-runbook.md)）の材料にすることである。

| ファイル | 論文 | 本文をどこから読んだか |
| --- | --- | --- |
| [kaufman-1949.md](kaufman-1949.md) | B. Kaufman, Phys. Rev. 76, 1232 (1949) | 原著は序文と第1節だけ（UCLA の転記）。第2節以降は二次文献（arXiv:2504.09661 第6章、Kastening cond-mat/0104398・0111380）。APS の PDF は購読が要る |
| [schultz-mattis-lieb-1964.md](schultz-mattis-lieb-1964.md) | T. D. Schultz, D. C. Mattis, E. H. Lieb, Rev. Mod. Phys. 36, 856 (1964) | 原著の全16ページ |

PDF と原著の本文はリポジトリに入れない（著作権）。

**対応の正本は SML である**（2026-12-05 の代表の指示「基本はSMLの方法との対応が説明できれば良い」）。Kaufman のファイルは参考で、Kaufman にだけあるもの（下の 6）は段のゴールに入れない。

## 二つの論文に共通して、我々の論文に無いもの

各ファイルの「どこにも無いもの」の節が詳しい。要点は次の6つで、二つの論文の読みは一致している。

1. `V^{(−)}` の固有ベクトルのうち、どれが `𝓕^{(−)}` に入るかを決める主張（(+) 側の `epsilon_eigenvalue_on_check_Q`・`max_eigenvector_in_even_sector` の対応物）。
2. 零モード `θ = 0` の符号。Kaufman の `γ_0` と SML の `ε_0` は符号つきで、我々の `κ = 2K_1 − 2K_2^*`（`def_kappa`）に当たる。
   我々の `γ(θ) = arccosh(…) ≥ 0` では `γ(0) = |κ|` となり、1 の規則が低温側と高温側で入れ替わる。
3. `tr(εV^{(−)}) = (2e^{−K_2}cosh K_1)^M − (2e^{K_2}sinh K_1)^M`。(+) 側の `trace_of_epsilon_V_plus` の和が差に変わった形で、
   符号は `K_2^* − K_1` の符号に等しい。数値でだけ確かめた（両ファイルで独立に）。1 の符号はこれで決まる見込みである。
4. `c_−(M)` の値。低温側で `Λ^{(0)}_M`、高温側で `Λ^{(0)}_M e^{−|κ|}`。本文 `c_between_Lambda_half_and_twice_Lambda_half` の注記にある
   比 0.1102 は `e^{−|κ|}` に一致する。
5. `W` の全 `2^M` 個の固有値を、`𝓕^{(+)}` 側と `𝓕^{(−)}` 側の和集合として述べる主張。数値では、両側の一覧が `W` の固有値と一致した（`M = 2,…,6`、奇数の `M` を含む）。
6. 有限の `M, N` での `Z` の4項の式（Kaufman にだけある。段のゴールに入れない）。

ノート `structured-latex/notes/minus_sector_not_adopted.ts` と `integer_momentum_route_not_adopted.ts` には、`𝓕^{(−)}`・`Z` のセクター分解・
`c_− ≤ c_+`・整数運動量での `V^{(−)}` の全空間での対角化がある。ただし退避したときの古い記法（`μ ∈ {−M,…,M}∖{0}`、〔ラベル〕の文字列での参照）のままで、
いまの本文の記法（`μ = 1,…,M`、`ň_μ`、`Q̌_ε`）に揃っていない。また、ノート `minus_sector_not_adopted.ts` の最後の注意
「`V^{(−)}` の最大固有ベクトルがどちらのセクターに落ちるかは同じ方法では決められない」は、3 の式と食い違う。

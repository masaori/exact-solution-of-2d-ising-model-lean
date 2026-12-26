# 先行研究との対応

我々の論文（`structured-latex/content/`）と先行研究の対応を、論文ごとに1ファイルで整理する。
目的は、(−) セクター（全スピン反転 ε の固有値 −1 の側）の `V^{(−)}` の対角化と転送行列 `W` の全固有値を本文へ足し、
Kaufman と Schultz–Mattis–Lieb の方法と我々の論文が対応するようにする作業
（[minus-sector-full-spectrum-runbook.md](../tasks/minus-sector-full-spectrum-runbook.md)）の材料にすることである。

| ファイル | 論文 | 本文をどこから読んだか |
| --- | --- | --- |
| [kaufman-1949.md](kaufman-1949.md) | B. Kaufman, Phys. Rev. 76, 1232 (1949) | 原著は序文と第1節だけ（UCLA の転記）。第2節以降は二次文献（arXiv:2504.09661 第6章、Kastening cond-mat/0104398・0111380）。APS の PDF は購読が要る |
| [schultz-mattis-lieb-1964.md](schultz-mattis-lieb-1964.md) | T. D. Schultz, D. C. Mattis, E. H. Lieb, Rev. Mod. Phys. 36, 856 (1964) | 原著の全16ページ |

先行する Lean の形式化との違いは [existing-lean-formalizations.md](existing-lean-formalizations.md) にまとめる。arXiv の論文の関連研究の節の根拠である。

投稿先の要項と、同じ分野の論文の書き方は [formalization-paper-venues-and-conventions.md](formalization-paper-venues-and-conventions.md) にまとめる。原稿の構成の根拠である。

PDF と原著の本文はリポジトリに入れない（著作権）。

論文の対応の節は、SML と Kaufman の両方と段ごとに対応させる（2026-12-05 の代表の指示）。何を入れて何を入れないかの判定は、runbook の「入れるもの・入れないもの」が正本である。Kaufman の第2節以降は原著を読めていないので、Kaufman のファイルの第2節以降は解説論文による。

## 二つの論文に共通して、我々の論文に無かったもの

段の作業の前に、二つの論文にあって我々の論文に無かったものは次の6つで、二つの論文の読みは一致していた。
いずれも本文の固有値問題の部の最後の三章（`eigenvalue_problem_minus_sector_diagonalization.ts`・
`eigenvalue_problem_minus_sector_selection_rule.ts`・`eigenvalue_problem_full_spectrum_of_transfer_matrix.ts`）へ足した。
各ファイルの「`V^{(−)}` の対角化と全固有値」の節が詳しい。

1. `V^{(−)}` の固有ベクトルのうち、どれが `𝓕^{(−)}` に入るかを決める主張（(+) 側の `epsilon_eigenvalue_on_check_Q`・`max_eigenvector_in_even_sector` の対応物）。
   本文の `epsilon_eigenvalue_on_hat_Q`・`selection_rule_of_V_minus_off_critical_point`・`selection_rule_of_V_minus_at_critical_point`。
2. 零モード `θ = 0` の符号。Kaufman の `γ_0` と SML の `ε_0` は符号つきで、我々の `κ = 2K_1 − 2K_2^*`（`def_kappa`）に当たる。
   本文は零モードを符号つきの `e(0) = 2(K_2^* − K_1) = −κ`（`def_zero_mode_energy`）で持ち、`V^{(−)}` の対角化に使う（`diagonalization_of_A_theta_zero_mode_signed`）。
3. `tr(εV^{(−)}) = (2e^{−K_2}cosh K_1)^M − (2e^{K_2}sinh K_1)^M`。(+) 側の `trace_of_epsilon_V_plus` の和が差に変わった形で、
   符号は `e(0)` の符号に等しい。本文の `trace_of_epsilon_V_minus`・`difference_of_trace_bases_via_zero_mode_energy`。
4. `𝓕^{(−)}` の側の最大固有値の値。低温側で `Λ^{(0)}_M`、高温側で `Λ^{(0)}_M e^{−e(0)}`。本文の `value_of_max_odd_sector_eigenvalue_of_V_minus`。
   `c_between_Lambda_half_and_twice_Lambda_half` の注記（参照用ノート `thermodynamic_limit_column_limit_and_closed_form_remarks.ts`）の
   比 0.1102 は `e^{−e(0)}` に一致する。Rayleigh 商の上限としての `c_−(M)` がこの値に等しいことは、閉形式に要らないので本文に置いていない。
5. `W` の全固有値を、`𝓕^{(+)}` 側と `𝓕^{(−)}` 側の和集合として述べる主張。本文の `full_spectrum_of_symmetrized_transfer_matrix`（固有値の集合）。
   重複を込めた `2^M` 個は、`trace_of_eigenprojector_of_W_is_multiplicity`（重複度は射影のトレース）と `sum_of_multiplicities_over_distinct_eigenvalues_of_W`（重複度の和が `2^M`）で述べる。
6. 有限の `M, N` での `Z` の4項の式（Kaufman にだけある）。本文の `partition_function_four_term_formula`。

ノート `structured-latex/notes/minus_sector_not_adopted.ts` と `integer_momentum_route_not_adopted.ts` に残るのは、
本文の三章にも (+) の側の章にも同じ中身が無いもの（Rayleigh 商の上限の比較 `c_− ≤ c_+`、`𝓕^{(−)}` の部分空間性、
(+) 側に整数運動量を使わない理由、共役写像の定義域をクリフォード群に限らない理由など）である。各ブロックに残す理由を書いてある。

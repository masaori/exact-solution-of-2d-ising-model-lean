# SageMath Check: H1_minus_in_sigma_z_form

## 対象

**対象ラベル**: `H1_minus_in_sigma_z_form`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_selection_rule.ts`
- ブロック: `minus_sector_selection_rule_claim_H1_minus_in_sigma_z_form`（M_col ∈ ℤ_{≥2} について iH_1^{(−)} = D_0 − εG。H_1^{(−)} は def_H1_minus の (Σ_{m=1}^{M_col−1} Y_mZ_{m+1}) + Y_{M_col}Z_1、D_0 = Σ_{m=1}^{M_col−1} σ_m^zσ_{m+1}^z、G = σ_{M_col}^zσ_1^z）
- 範囲: 証明の準備 1〜4 と最後の鎖の全ての行と、主張そのもの。

## 証明の行との対応

| 証明の行 | 検算 | 確かめ方 |
|---|---|---|
| 準備 1 の (k)、Z_m・Y_m の表示、Y_m・Z_{m+1}、σ_m^zσ_{m+1}^z の各行（(+) の側の H1_plus_in_sigma_z_form と同じ行） | `check_chain.sage` | 厳密（QQ(i)） |
| 準備 2 の Y_M・Z_1・ε・σ_M^zσ_1^z の各行 | `check_chain.sage` | 厳密 |
| 準備 3 の 11 行（i(Y_mZ_{m+1}) から σ_m^zσ_{m+1}^z まで） | `check_chain.sage` | 厳密 |
| 準備 4 の 17 行（−(i(Y_MZ_1)) から εG まで） | `check_chain.sage` | 厳密 |
| 最後の鎖の 8 行（iH_1^{(−)} から、def_H1_minus、scalar_multiple_distributes_over_matrix_sum、finite_sum_of_scalar_multiples、準備 3、def_D0_open_chain_operator、matrix_double_negation、準備 4、matrix_difference_is_sum_with_negation を経て D_0 − εG まで） | `check_chain.sage` | 厳密 |
| 引いた 1 サイトの積 σ^yσ^x = (−i)σ^z・σ^xσ^z = (−i)σ^y | `../pauli_y_times_pauli_x/`・`../pauli_x_times_pauli_z/` | 厳密 |

各行の組み方は `../H1_plus_in_sigma_z_form/overview.md` と同じである（サイトの積は mat_mult の成分の式、「A_1⊠⋯⊠A_M」は def_kronecker (2) の成分の式、
スカラー倍・和・有限和・符号反転・差は本文の定義の成分の式、スカラーの積は definition_of_cc の積）。H_1^{(−)} は ε の固有値 −1 の側の共有の準備
`../../_shared/minus_sector_exact.sage` の `H1_minus`（def_H1_minus の形で組み、Sage の `*`・`+` で組んだものとの一致を確かめる）を使う。
M_col = 2..5、準備 1 の表示は全ての m ∈ {1,…,M_col}、準備 1 の残りと準備 3 は全ての m ∈ {1,…,M_col−1}。

構成上一致する比較は (+) の側の overview に書いたものと同じで、最後の鎖では「iH_1^{(−)}」と「i((ΣY_mZ_{m+1}) + Y_MZ_1)」（`H1_minus` は同じ式）、
「Σσ_m^zσ_{m+1}^z + …」と「D_0 + …」（def_D0_open_chain_operator で同じ式）が構成上一致する。

主張そのものは、Sage の tensor_product・`*`・`+`・`-` だけで組んだ独立な経路（iH = D_0 − ε(σ_M^zσ_1^z)）でも確かめ、本文の経路の iH・D_0 と一致することも見る。

否定コントロール（各 M_col で 4 件と、準備 1 の各 m で 1 件）: (+) の側の符号の D_0 + εG は iH_1^{(−)} と一致しない（対照）。ε を落とした D_0 − G、
二重の符号反転を落とした i(Y_MZ_1) = εG、σ^yσ^x を (+i)σ^z に替えた準備 3 の行、第 m 因子の文字を y に取り違えた並びは、いずれも外れる。

浮動小数点は使わない。

## 結果

| ファイル | 検査内容 | ステータス | 結果 |
|---|---|---|---|
| `check_chain.sage` | 準備 1〜4 と最後の鎖の全ての行、主張（M_col = 2..5） | 実行済み | PASS（等号・主張 490 件、否定コントロール 30 件） |

## 実行方法

```sh
bash sagemath/tools/run-all-checks.sh H1_minus_in_sigma_z_form
```

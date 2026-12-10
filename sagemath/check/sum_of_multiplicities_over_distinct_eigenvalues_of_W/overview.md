# SageMath Check: sum_of_multiplicities_over_distinct_eigenvalues_of_W

## 対象

**対象ラベル**: `sum_of_multiplicities_over_distinct_eigenvalues_of_W`

- ファイル: `structured-latex/content/eigenvalue_problem_full_spectrum_of_transfer_matrix.ts`
- ブロック: `full_spectrum_claim_sum_of_multiplicities_over_distinct_eigenvalues_of_W`（Σ_j m_{λ_j} = 2^{M_col}）

## 証明の行との対応

`check_multiplicities.sage`。

| 証明の行 | 検査内容 | ステータス |
|---|---|---|
| (Q1) の χ = 0 の 4 行・χ = 1 の 8 行 | (+)・(−) の全ての ϵ、λ_j は固有多項式の根 | **PASS** |
| (Q2) の t = 1 の 2 行、t → t+1 の 13 行 | M_col = 2, 3、s = 1..4、QQ(i) の乱数（種を固定） | **PASS** |
| 最後の鎖の 5 行 |  | **PASS** |
| 否定コントロール | 同じ固有値を二度数えると 2^M と違う | **PASS** |

## 計算の帰属と範囲

- 共通の準備は `sagemath/_shared/full_spectrum_of_transfer_matrix.sage`（その中で `max_eigenvector_in_even_sector/_prelude.sage` と `_shared/minus_sector_selection_rule.sage` を読む）。
- W・Q̌_ϵ・Q̂_ϵ・λ̌_ϵ・λ̂_ϵ・χ^(±)_ϵ を、(+) の側は MaxSetting（数体 E_1）、(−) の側は FullSel（数体 K）で厳密に作り、`SpectrumQQbar` で QQbar へ移して一つの体に置く（Π_λ・m_λ のように両側の和を一つの式で持つ行をそのまま比べるため）。点は (x, y) = (2, 11/10)・(2, 2)（K_1 = 2 log y、K_2 = log 2。e(0) > 0・< 0）、M_col = 2, 3。浮動小数点は使わない。臨界点は y が有理数にならないので含まない。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh sum_of_multiplicities_over_distinct_eigenvalues_of_W
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。

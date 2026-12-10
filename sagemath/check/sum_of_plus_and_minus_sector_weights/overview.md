# SageMath Check: sum_of_plus_and_minus_sector_weights

## 対象

**対象ラベル**: `sum_of_plus_and_minus_sector_weights`

- ファイル: `structured-latex/content/eigenvalue_problem_full_spectrum_of_transfer_matrix.ts`
- ブロック: `full_spectrum_claim_sum_of_plus_and_minus_sector_weights`（Σχ^(+) + Σχ^(−) = 2^{M_col}）

## 証明の行との対応

`check_weights_sum.sage`。

| 証明の行 | 検査内容 | ステータス |
|---|---|---|
| 鎖の 6 行 | Y = (11/10)^4・16・5/3（e(0) > 0・< 0・= 0）、M_col = 2, 3, 4。χ^(+) は (1 + (−1)^{M−|ϵ|})/2、χ^(−) は Sel の η̂_ϵ から | **PASS** |
| 否定コントロール | 2^{M−1} とは違う | **PASS** |

## 計算の帰属と範囲

- 共通の準備は `sagemath/_shared/full_spectrum_of_transfer_matrix.sage`（その中で `max_eigenvector_in_even_sector/_prelude.sage` と `_shared/minus_sector_selection_rule.sage` を読む）。
- QQ で厳密。η̂_ϵ は数体 K で厳密に決めたもの。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh sum_of_plus_and_minus_sector_weights
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。

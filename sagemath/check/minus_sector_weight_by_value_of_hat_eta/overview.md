# SageMath Check: minus_sector_weight_by_value_of_hat_eta

## 対象

**対象ラベル**: `minus_sector_weight_by_value_of_hat_eta`

- ファイル: `structured-latex/content/eigenvalue_problem_full_spectrum_of_transfer_matrix.ts`
- ブロック: `full_spectrum_claim_minus_sector_weight_by_value_of_hat_eta`（χ^(−)_ϵ は η̂_ϵ = −1_ℂ なら 1_ℂ、η̂_ϵ = 1_ℂ なら 0_ℂ）

## 証明の行との対応

`check_values.sage`。

| 証明の行 | 検査内容 | ステータス |
|---|---|---|
| 定義域 | η̂_ϵ ∈ {1, −1}（全 ϵ） | **PASS** |
| η̂_ϵ = −1 の鎖 | ½(1 − η̂_ϵ) = ½(1 + (−η̂_ϵ)) = ½(1 + (−(−1))) = ½(1 + 1) = ½·1 + ½·1 = ½ + ½ = 1 の各行 | **PASS** |
| η̂_ϵ = 1 の鎖 | ½(1 − η̂_ϵ) = ½(1 + (−η̂_ϵ)) = ½(1 + (−1)) = ½((−1) + 1) = ½·0 = 0 の各行 | **PASS** |
| 否定コントロール | 差を和に取り違えた ½(1 + η̂_ϵ) は η̂_ϵ = −1 で 1 にならない | **PASS** |

## 計算の帰属と範囲

- 共通の準備は `sagemath/_shared/full_spectrum_of_transfer_matrix.sage`（その中で `sagemath/_shared/minus_sector_selection_rule.sage` を読む）。
- Sel（M_col = 2, 3, 4、K_2 = log 2、Y = exp(2K_1) は (11/10)^4（e(0) > 0）・16（e(0) < 0）・5/3（e(0) = 0））の全ての ϵ。η̂_ϵ は数体 K の上の厳密な εQ̂_ϵ = η̂_ϵQ̂_ϵ から取る。浮動小数点は使わない。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh minus_sector_weight_by_value_of_hat_eta
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。

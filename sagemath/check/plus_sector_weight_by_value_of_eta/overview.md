# SageMath Check: plus_sector_weight_by_value_of_eta

## 対象

**対象ラベル**: `plus_sector_weight_by_value_of_eta`

- ファイル: `structured-latex/content/eigenvalue_problem_full_spectrum_of_transfer_matrix.ts`
- ブロック: `full_spectrum_claim_plus_sector_weight_by_value_of_eta`（χ^(+)_ϵ は η_ϵ = 1_ℂ なら 1_ℂ、η_ϵ = −1_ℂ なら 0_ℂ）

## 証明の行との対応

`check_values.sage`。

| 証明の行 | 検査内容 | ステータス |
|---|---|---|
| 定義域 | η_ϵ ∈ {1, −1}（全 ϵ） | **PASS** |
| η_ϵ = 1 の鎖 | ½(1 + η_ϵ) = ½(1 + 1) = ½·1 + ½·1 = ½ + ½ = 1 の各行 | **PASS** |
| η_ϵ = −1 の鎖 | ½(1 + η_ϵ) = ½(1 + (−1)) = ½((−1) + 1) = ½·0 = 0 の各行 | **PASS** |
| 否定コントロール | ½ を落とした 1 + η_ϵ は η_ϵ = 1 で 1 にならない | **PASS** |

## 計算の帰属と範囲

- 共通の準備は `sagemath/_shared/full_spectrum_of_transfer_matrix.sage`。
- MaxSetting（M_col = 2, 3、(x, y) = (2, 11/10)・(2, 2)。K_1 = 2 log y、K_2 = log x）の全ての ϵ。η_ϵ は数体の上の厳密な εQ̌_ϵ = η_ϵQ̌_ϵ から取る。浮動小数点は使わない。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh plus_sector_weight_by_value_of_eta
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。

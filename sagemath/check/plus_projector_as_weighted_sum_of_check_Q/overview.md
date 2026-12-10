# SageMath Check: plus_projector_as_weighted_sum_of_check_Q

## 対象

**対象ラベル**: `plus_projector_as_weighted_sum_of_check_Q`

- ファイル: `structured-latex/content/eigenvalue_problem_full_spectrum_of_transfer_matrix.ts`
- ブロック: `full_spectrum_claim_plus_projector_as_weighted_sum_of_check_Q`（P^(+) = Σ χ^(+)_ϵ Q̌_ϵ）

## 証明の行との対応

`check_plus_projector.sage`。

| 証明の行 | 検査内容 | ステータス |
|---|---|---|
| (1) の前提 | εQ̌_ϵ = Q̌_ϵε = η_ϵQ̌_ϵ | **PASS** |
| (1) の左右の鎖 | P^(+)Q̌_ϵ = (1/2)(1 + η_ϵ)Q̌_ϵ = χ^(+)_ϵQ̌_ϵ と右から掛けたものの各行 | **PASS** |
| (2) の鎖 | 各行を隣と比べる | **PASS** |
| 否定コントロール | 重み (1/2)(1 − η) の和は P^(−) | **PASS** |

## 計算の帰属と範囲

- 共通の準備は `sagemath/_shared/full_spectrum_of_transfer_matrix.sage`（その中で `max_eigenvector_in_even_sector/_prelude.sage` と `_shared/minus_sector_selection_rule.sage` を読む）。
- (+) の側は MaxSetting（K_1 = 2 log y、K_2 = log x、(x, y) = (2, 11/10)・(2, 2)、M_col = 2, 3。ε・Q̌_ϵ・η_ϵ・V^(+)・Λ̌_ϵ は数体 E_1 で厳密）。浮動小数点は使わない（実数の値はどれも代数的数なので AA・QQbar・数体で厳密に判定する）。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh plus_projector_as_weighted_sum_of_check_Q
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。

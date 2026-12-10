# SageMath Check: minus_projector_as_weighted_sum_of_hat_Q

## 対象

**対象ラベル**: `minus_projector_as_weighted_sum_of_hat_Q`

- ファイル: `structured-latex/content/eigenvalue_problem_full_spectrum_of_transfer_matrix.ts`
- ブロック: `full_spectrum_claim_minus_projector_as_weighted_sum_of_hat_Q`（P^(−) = Σ χ^(−)_ϵ Q̂_ϵ）

## 証明の行との対応

`check_minus_projector.sage`。

| 証明の行 | 検査内容 | ステータス |
|---|---|---|
| (1) の前提 | εQ̂_ϵ = Q̂_ϵε = η̂_ϵQ̂_ϵ | **PASS** |
| (1) の左右の鎖 | P^(−)Q̂_ϵ = (1/2)(1 − η̂_ϵ)Q̂_ϵ = χ^(−)_ϵQ̂_ϵ と右から掛けたものの各行（臨界点を含む） | **PASS** |
| (2) の鎖 | 各行を隣と比べる | **PASS** |
| 否定コントロール | 重み (1/2)(1 + η̂) の和は P^(+) | **PASS** |

## 計算の帰属と範囲

- 共通の準備は `sagemath/_shared/full_spectrum_of_transfer_matrix.sage`（その中で `max_eigenvector_in_even_sector/_prelude.sage` と `_shared/minus_sector_selection_rule.sage` を読む）。
- (−) の側は Sel（K_2 = log 2、Y = exp(2K_1) は (11/10)^4（e(0) > 0）・16（e(0) < 0）・5/3（e(0) = 0。臨界点）、M_col = 2, 3, 4。ε・Q̂_ϵ・η̂_ϵ は数体 K で、Λ̂_ϵ は AA で厳密）。MaxSetting(2, 11/10)・(2, 2) は Sel の Y = (11/10)^4・16 と同じ (K_1, K_2) である。浮動小数点は使わない（実数の値はどれも代数的数なので AA・QQbar・数体で厳密に判定する）。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh minus_projector_as_weighted_sum_of_hat_Q
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。

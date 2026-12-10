# SageMath Check: W_on_weighted_hat_Q

## 対象

**対象ラベル**: `W_on_weighted_hat_Q`

- ファイル: `structured-latex/content/eigenvalue_problem_full_spectrum_of_transfer_matrix.ts`
- ブロック: `full_spectrum_claim_W_on_weighted_hat_Q`（W(χ^(−)Q̂) = (χ^(−)Q̂)W = χ^(−)Λ̂Q̂）

## 証明の行との対応

`check_W_on_hat_Q.sage`。

| 証明の行 | 検査内容 | ステータス |
|---|---|---|
| 前提 | WP^(−) = V^(−)P^(−)、P^(−)W = WP^(−)、P^(−)V^(−) = V^(−)P^(−) | **PASS** |
| 左から掛けた鎖 | 各行を隣と比べる（全ての ϵ） | **PASS** |
| 右から掛けた鎖 | 各行を隣と比べる（全ての ϵ） | **PASS** |
| Λ̂_ϵ | V^(−)Q̂ の比が AA の Λ̂_ϵ に一致 | **PASS** |
| 否定コントロール | χ^(−) = 0 の ϵ に WQ̂ ≠ Λ̂Q̂ のものがある | **PASS** |

## 計算の帰属と範囲

- 共通の準備は `sagemath/_shared/full_spectrum_of_transfer_matrix.sage`（その中で `max_eigenvector_in_even_sector/_prelude.sage` と `_shared/minus_sector_selection_rule.sage` を読む）。
- (−) の側は Sel（K_2 = log 2、Y = exp(2K_1) は (11/10)^4（e(0) > 0）・16（e(0) < 0）・5/3（e(0) = 0。臨界点）、M_col = 2, 3, 4。ε・Q̂_ϵ・η̂_ϵ は数体 K で、Λ̂_ϵ は AA で厳密）。MaxSetting(2, 11/10)・(2, 2) は Sel の Y = (11/10)^4・16 と同じ (K_1, K_2) である。FullSel は Sel と同じ Q̂_ϵ を y = Y^{1/4} も含む数体の上で作り、W = (BV_2)B と V^(−) を同じ体に置く。範囲は M_col = 2, 3（臨界点を含む）。浮動小数点は使わない（実数の値はどれも代数的数なので AA・QQbar・数体で厳密に判定する）。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh W_on_weighted_hat_Q
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。

# SageMath Check: W_as_weighted_sum_of_joint_eigenprojectors

## 対象

**対象ラベル**: `W_as_weighted_sum_of_joint_eigenprojectors`

- ファイル: `structured-latex/content/eigenvalue_problem_full_spectrum_of_transfer_matrix.ts`
- ブロック: `full_spectrum_claim_W_as_weighted_sum_of_joint_eigenprojectors`（W = Σ(χ^(+)Λ̌)Q̌ + Σ(χ^(−)Λ̂)Q̂）

## 証明の行との対応

`check_W_decomposition.sage`。

| 証明の行 | 検査内容 | ステータス |
|---|---|---|
| (+) の側 | WP^(+) = WΣχ^(+)Q̌ = ΣW(χ^(+)Q̌) = Σ(χ^(+)Λ̌)Q̌（E_1） | **PASS** |
| (−) の側 | 同じ鎖（K。臨界点を含む） | **PASS** |
| W = WI = W(P^(+) + P^(−)) = WP^(+) + WP^(−) | QQ | **PASS** |
| 主張そのもの | M_col = 2 で QQbar | **PASS** |
| 否定コントロール | 重みを 1 − χ に替えると崩れる | **PASS** |

## 計算の帰属と範囲

- 共通の準備は `sagemath/_shared/full_spectrum_of_transfer_matrix.sage`（その中で `max_eigenvector_in_even_sector/_prelude.sage` と `_shared/minus_sector_selection_rule.sage` を読む）。
- (+) の側は MaxSetting（K_1 = 2 log y、K_2 = log x、(x, y) = (2, 11/10)・(2, 2)、M_col = 2, 3。ε・Q̌_ϵ・η_ϵ・V^(+)・Λ̌_ϵ は数体 E_1 で厳密）。(−) の側は Sel（K_2 = log 2、Y = exp(2K_1) は (11/10)^4（e(0) > 0）・16（e(0) < 0）・5/3（e(0) = 0。臨界点）、M_col = 2, 3, 4。ε・Q̂_ϵ・η̂_ϵ は数体 K で、Λ̂_ϵ は AA で厳密）。MaxSetting(2, 11/10)・(2, 2) は Sel の Y = (11/10)^4・16 と同じ (K_1, K_2) である。FullSel は Sel と同じ Q̂_ϵ を y = Y^{1/4} も含む数体の上で作り、W = (BV_2)B と V^(−) を同じ体に置く。浮動小数点は使わない（実数の値はどれも代数的数なので AA・QQbar・数体で厳密に判定する）。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh W_as_weighted_sum_of_joint_eigenprojectors
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。

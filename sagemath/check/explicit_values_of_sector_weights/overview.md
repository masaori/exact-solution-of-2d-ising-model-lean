# SageMath Check: explicit_values_of_sector_weights

## 対象

**対象ラベル**: `explicit_values_of_sector_weights`

- ファイル: `structured-latex/content/eigenvalue_problem_full_spectrum_of_transfer_matrix.ts`
- ブロック: `full_spectrum_claim_explicit_values_of_sector_weights`（χ^(±)_ϵ の値（選択則の言い直し））

## 証明の行との対応

`check_values.sage`。

| 証明の行 | 検査内容 | ステータス |
|---|---|---|
| (1) | χ^(+)_ϵ = 1 ⟺ (−1)^(M−|ϵ|) = 1 | **PASS** |
| (2) | e(0) ≠ 0 で χ^(−)_ϵ = 1 ⟺ (−1)^(M−|ϵ|) = −1 | **PASS** |
| (3) | 臨界点で χ^(−)_ϵ と χ^(−)_ϵ♯ のちょうど一方が 1、Λ̂_ϵ♯ = Λ̂_ϵ | **PASS** |
| 否定コントロール | e(0) ≠ 0 では Λ̂_ϵ♯ ≠ Λ̂_ϵ | **PASS** |

## 計算の帰属と範囲

- 共通の準備は `sagemath/_shared/full_spectrum_of_transfer_matrix.sage`（その中で `max_eigenvector_in_even_sector/_prelude.sage` と `_shared/minus_sector_selection_rule.sage` を読む）。
- (+) の側は MaxSetting（K_1 = 2 log y、K_2 = log x、(x, y) = (2, 11/10)・(2, 2)、M_col = 2, 3。ε・Q̌_ϵ・η_ϵ・V^(+)・Λ̌_ϵ は数体 E_1 で厳密）。(−) の側は Sel（K_2 = log 2、Y = exp(2K_1) は (11/10)^4（e(0) > 0）・16（e(0) < 0）・5/3（e(0) = 0。臨界点）、M_col = 2, 3, 4。ε・Q̂_ϵ・η̂_ϵ は数体 K で、Λ̂_ϵ は AA で厳密）。MaxSetting(2, 11/10)・(2, 2) は Sel の Y = (11/10)^4・16 と同じ (K_1, K_2) である。浮動小数点は使わない（実数の値はどれも代数的数なので AA・QQbar・数体で厳密に判定する）。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh explicit_values_of_sector_weights
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。

# SageMath Check: identity_as_weighted_sum_of_joint_eigenprojectors

## 対象

**対象ラベル**: `identity_as_weighted_sum_of_joint_eigenprojectors`

- ファイル: `structured-latex/content/eigenvalue_problem_full_spectrum_of_transfer_matrix.ts`
- ブロック: `full_spectrum_claim_identity_as_weighted_sum_of_joint_eigenprojectors`（I = Σχ^(+)Q̌ + Σχ^(−)Q̂）

## 証明の行との対応

`check_identity.sage`。

| 証明の行 | 検査内容 | ステータス |
|---|---|---|
| 鎖の各行 | P^(+) + P^(−) = I（QQ）、Σχ^(+)Q̌ = P^(+)（E_1）、Σχ^(−)Q̂ = P^(−)（K） | **PASS** |
| 主張そのもの | M_col = 2 で Q̌・Q̂ を QQbar へ移して比べる | **PASS** |
| 臨界点 | (−) の側の Σχ^(−)Q̂ = P^(−) | **PASS** |
| 否定コントロール | (−) の側の重みを (1/2)(1 + η̂) にすると I でない | **PASS** |

## 計算の帰属と範囲

- 共通の準備は `sagemath/_shared/full_spectrum_of_transfer_matrix.sage`（その中で `max_eigenvector_in_even_sector/_prelude.sage` と `_shared/minus_sector_selection_rule.sage` を読む）。
- (+) の側は MaxSetting（K_1 = 2 log y、K_2 = log x、(x, y) = (2, 11/10)・(2, 2)、M_col = 2, 3。ε・Q̌_ϵ・η_ϵ・V^(+)・Λ̌_ϵ は数体 E_1 で厳密）。(−) の側は Sel（K_2 = log 2、Y = exp(2K_1) は (11/10)^4（e(0) > 0）・16（e(0) < 0）・5/3（e(0) = 0。臨界点）、M_col = 2, 3, 4。ε・Q̂_ϵ・η̂_ϵ は数体 K で、Λ̂_ϵ は AA で厳密）。MaxSetting(2, 11/10)・(2, 2) は Sel の Y = (11/10)^4・16 と同じ (K_1, K_2) である。Q̌_ϵ と Q̂_ϵ は別の数体に住むので、鎖の各行をそれぞれの体で確かめ、M_col = 2 では QQbar で等式そのものを比べる。臨界点では y が有理数でないので (+) の側の Q̌_ϵ を作らない。浮動小数点は使わない（実数の値はどれも代数的数なので AA・QQbar・数体で厳密に判定する）。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh identity_as_weighted_sum_of_joint_eigenprojectors
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。

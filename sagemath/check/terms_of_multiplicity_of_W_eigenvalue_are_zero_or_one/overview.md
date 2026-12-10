# SageMath Check: terms_of_multiplicity_of_W_eigenvalue_are_zero_or_one

## 対象

**対象ラベル**: `terms_of_multiplicity_of_W_eigenvalue_are_zero_or_one`

- ファイル: `structured-latex/content/eigenvalue_problem_full_spectrum_of_transfer_matrix.ts`
- ブロック: `full_spectrum_claim_terms_of_multiplicity_of_W_eigenvalue_are_zero_or_one`（m_λ の F^(+) の側の各項 χ^(+)_ϵ δ_λ(λ̌_ϵ) は 0_ℂ か 1_ℂ）

## 証明の行との対応

`check_terms.sage`。

| 証明の行 | 検査内容 | ステータス |
|---|---|---|
| 重みと δ_λ | η_ϵ ∈ {1, −1}、χ^(+)_ϵ ∈ {0, 1}（全 ϵ）、δ_λ(λ̌_ϵ) ∈ {0, 1} | **PASS** |
| 四つの場合の積 | 0·0 = 0、0·1 = 0、1·0 = 0、1·1 = 1 | **PASS** |
| 結論 | χ^(+)_ϵ δ_λ(λ̌_ϵ) ∈ {0, 1}（λ は固有値の全て・固有値でない λ̌_ϵ・0） | **PASS** |
| 否定コントロール | 重みを 1 + η にすると {0, 1} に入らない項がある | **PASS** |

## 計算の帰属と範囲

- 共通の準備は `sagemath/_shared/full_spectrum_of_transfer_matrix.sage`。
- `SpectrumQQbar`（M_col = 2, 3、(x, y) = (2, 11/10)・(2, 2)。K_1 = 2 log y、K_2 = log x）で QQbar に置いて厳密に比べる。浮動小数点は使わない。
- F^(−) の側の項は `minus_terms_of_multiplicity_of_W_eigenvalue_are_zero_or_one`、m_λ が重み 1 で固有値が λ に等しい項だけ 1 を足した和であることは `multiplicity_of_W_eigenvalue_is_sum_of_matching_ones` の検算が見る。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh terms_of_multiplicity_of_W_eigenvalue_are_zero_or_one
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。

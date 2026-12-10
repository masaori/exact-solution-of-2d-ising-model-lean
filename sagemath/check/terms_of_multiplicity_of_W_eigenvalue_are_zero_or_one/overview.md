# SageMath Check: terms_of_multiplicity_of_W_eigenvalue_are_zero_or_one

## 対象

**対象ラベル**: `terms_of_multiplicity_of_W_eigenvalue_are_zero_or_one`

- ファイル: `structured-latex/content/eigenvalue_problem_full_spectrum_of_transfer_matrix.ts`
- ブロック: `full_spectrum_claim_terms_of_multiplicity_of_W_eigenvalue_are_zero_or_one`（m_λ の各項は 0_ℂ か 1_ℂ で、m_λ は重み 1 で固有値が λ に等しい項の個数）

## 証明の行との対応

`check_terms.sage`。

| 証明の行 | 検査内容 | ステータス |
|---|---|---|
| 四つの場合の積 | 0·0 = 0、0·1 = 0、1·0 = 0、1·1 = 1 | **PASS** |
| (+)・(−) の重み | χ^(±)_ϵ ∈ {0, 1}（全 ϵ。(−) は臨界点を含む） | **PASS** |
| 各項 | δ_λ ∈ {0, 1}、χ^(±)_ϵ δ_λ(·) ∈ {0, 1}（λ は固有値の全て・固有値でない λ̌_ϵ・0） | **PASS** |
| とくに | m_λ = 重み 1 で固有値が λ に等しい項の個数 | **PASS** |
| 否定コントロール | 重みを 1 + η̂ にすると {0, 1} に入らない項がある | **PASS** |

## 計算の帰属と範囲

- 共通の準備は `sagemath/_shared/full_spectrum_of_transfer_matrix.sage`。
- `SpectrumQQbar`（M_col = 2, 3、(x, y) = (2, 11/10)・(2, 2)。K_1 = 2 log y、K_2 = log x）で QQbar に置いて厳密に比べる。
  臨界点の χ^(−) は Sel（M_col = 2, 3, 4、K_2 = log 2、Y = exp(2K_1) は (11/10)^4・16・5/3）の η̂_ϵ で見る。浮動小数点は使わない。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh terms_of_multiplicity_of_W_eigenvalue_are_zero_or_one
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。

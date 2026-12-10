# SageMath Check: multiplicity_of_W_eigenvalue_is_sum_of_matching_ones

## 対象

**対象ラベル**: `multiplicity_of_W_eigenvalue_is_sum_of_matching_ones`

- ファイル: `structured-latex/content/eigenvalue_problem_full_spectrum_of_transfer_matrix.ts`
- ブロック: `full_spectrum_claim_multiplicity_of_W_eigenvalue_is_sum_of_matching_ones`（m_λ = Σ_ϵ č^λ_ϵ + Σ_ϵ ĉ^λ_ϵ。č^λ_ϵ・ĉ^λ_ϵ は定義 `def_plus_matching_indicator_of_W_eigenvalue`・`def_minus_matching_indicator_of_W_eigenvalue` の、重みが 1_ℂ で固有値が λ に等しい項で 1_ℂ、それ以外で 0_ℂ）

## 証明の行との対応

`check_sum.sage`。

| 証明の行 | 検査内容 | ステータス |
|---|---|---|
| 準備（重みと固有値の一致の判定） の χ = 1 かつ μ = λ の鎖 | χδ_λ(μ) = 1·δ_λ(μ) = 1·1 = 1 = c | **PASS** |
| 準備（重みと固有値の一致の判定） の χ = 0 の鎖 | χδ_λ(μ) = 0·δ_λ(μ) = 0 = c | **PASS** |
| 準備（重みと固有値の一致の判定） の χ = 1 かつ μ ≠ λ の鎖 | χδ_λ(μ) = χ·0 = 0 = c | **PASS** |
| 当てはめ | χ^(±)_ϵ ∈ {0, 1}、χ^(+)_ϵ δ_λ(λ̌_ϵ) = č^λ_ϵ、χ^(−)_ϵ δ_λ(λ̂_ϵ) = ĉ^λ_ϵ（全 ϵ） | **PASS** |
| 本体の鎖 | m_λ = Σχ^(+)δ + Σχ^(−)δ = Σč + Σχ^(−)δ = Σč + Σĉ | **PASS** |
| 否定コントロール | c から χ = 1 の条件を落とすと m_λ と一致しない λ がある | **PASS** |

## 計算の帰属と範囲

- 共通の準備は `sagemath/_shared/full_spectrum_of_transfer_matrix.sage`。
- `SpectrumQQbar`（M_col = 2, 3、(x, y) = (2, 11/10)・(2, 2)。K_1 = 2 log y、K_2 = log x）で QQbar に置いて厳密に比べる。
  λ は固有値の全て・固有値でない λ̌_ϵ の一つ・0、準備の μ は全ての λ̌_ϵ・λ̂_ϵ と 0。浮動小数点は使わない。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh multiplicity_of_W_eigenvalue_is_sum_of_matching_ones
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。

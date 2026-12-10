# SageMath Check: set_of_eigenvalues_of_W_is_finite

## 対象

**対象ラベル**: `set_of_eigenvalues_of_W_is_finite`

- ファイル: `structured-latex/content/eigenvalue_problem_full_spectrum_of_transfer_matrix.ts`
- ブロック: `full_spectrum_claim_set_of_eigenvalues_of_W_is_finite`（W の固有値の全体は有限集合）

## 証明の行との対応

`check_finite.sage`。

| 証明の行 | 検査内容 | ステータス |
|---|---|---|
| 列の取り方 | binary_words_form_a_finite_list の構成の列 ϵ^(1), …, ϵ^(N)（N = 2^M）が {0,1}^𝓜̌ = {0,1}^𝓜̂ を尽くす | **PASS** |
| 各固有値の行 | 各固有値（固有多項式の根）が 2N 個の λ̌_(ϵ^(k))・λ̂_(ϵ^(k)) のどれかに等しい | **PASS** |
| 結論 | 固有値の全体が 2N 個の集合の部分集合で、χ = 1 の値の集合に等しい | **PASS** |
| 否定コントロール | 固有値でない λ̌_ϵ は根でない | **PASS** |

## 計算の帰属と範囲

- 共通の準備は `sagemath/_shared/full_spectrum_of_transfer_matrix.sage`（その中で `max_eigenvector_in_even_sector/_prelude.sage` と `_shared/minus_sector_selection_rule.sage` を読む）。
- W・Q̌_ϵ・Q̂_ϵ・λ̌_ϵ・λ̂_ϵ・χ^(±)_ϵ を、(+) の側は MaxSetting（数体 E_1）、(−) の側は FullSel（数体 K）で厳密に作り、`SpectrumQQbar` で QQbar へ移して一つの体に置く（Π_λ・m_λ のように両側の和を一つの式で持つ行をそのまま比べるため）。点は (x, y) = (2, 11/10)・(2, 2)（K_1 = 2 log y、K_2 = log 2。e(0) > 0・< 0）、M_col = 2, 3。浮動小数点は使わない。臨界点は y が有理数にならないので含まない。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh set_of_eigenvalues_of_W_is_finite
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。

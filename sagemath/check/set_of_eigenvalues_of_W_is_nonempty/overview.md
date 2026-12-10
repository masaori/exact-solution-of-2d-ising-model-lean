# SageMath Check: set_of_eigenvalues_of_W_is_nonempty

## 対象

**対象ラベル**: `set_of_eigenvalues_of_W_is_nonempty`

- ファイル: `structured-latex/content/eigenvalue_problem_full_spectrum_of_transfer_matrix.ts`
- ブロック: `full_spectrum_claim_set_of_eigenvalues_of_W_is_nonempty`（W の固有値の全体は空でない）

## 証明の行との対応

`check_nonempty.sage`。

| 証明の行 | 検査内容 | ステータス |
|---|---|---|
| 背理の鎖の 6 行 | M_col = 2..6、QQ(i) の 0 で、和は def_sum_over_binary_words_of_complex_numbers の再帰 | **PASS** |
| 結論 | Σχ^(+) = 2^{M−1} ≠ 0、χ^(+)_(1,…,1) = 1、その λ̌_ϵ が W の固有値 | **PASS** |
| 否定コントロール | χ^(+) を全て 0 にすると 2^{M−1} と違う | **PASS** |

## 計算の帰属と範囲

- 共通の準備は `sagemath/_shared/full_spectrum_of_transfer_matrix.sage`（その中で `max_eigenvector_in_even_sector/_prelude.sage` と `_shared/minus_sector_selection_rule.sage` を読む）。
- W・Q̌_ϵ・Q̂_ϵ・λ̌_ϵ・λ̂_ϵ・χ^(±)_ϵ を、(+) の側は MaxSetting（数体 E_1）、(−) の側は FullSel（数体 K）で厳密に作り、`SpectrumQQbar` で QQbar へ移して一つの体に置く（Π_λ・m_λ のように両側の和を一つの式で持つ行をそのまま比べるため）。点は (x, y) = (2, 11/10)・(2, 2)（K_1 = 2 log y、K_2 = log 2。e(0) > 0・< 0）、M_col = 2, 3。浮動小数点は使わない。臨界点は y が有理数にならないので含まない。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh set_of_eigenvalues_of_W_is_nonempty
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。

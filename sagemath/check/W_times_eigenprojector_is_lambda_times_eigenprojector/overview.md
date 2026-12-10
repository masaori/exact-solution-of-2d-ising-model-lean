# SageMath Check: W_times_eigenprojector_is_lambda_times_eigenprojector

## 対象

**対象ラベル**: `W_times_eigenprojector_is_lambda_times_eigenprojector`

- ファイル: `structured-latex/content/eigenvalue_problem_full_spectrum_of_transfer_matrix.ts`
- ブロック: `full_spectrum_claim_W_times_eigenprojector_is_lambda_times_eigenprojector`（WΠ_λ = λΠ_λ）

## 証明の行との対応

`check_W_Pi.sage`。

| 証明の行 | 検査内容 | ステータス |
|---|---|---|
| (P1) の二つの場合の鎖 | λ̌_ϵ・λ̂_ϵ・λ の全ての z で、z = λ の 1 行、z ≠ λ の 4 行 | **PASS** |
| (P2) の 12 行と (P3) の当てはめ | (+)・(−) の全ての ϵ で仮定 W(χQ) = (χμ)Q と鎖の各行 | **PASS** |
| (P4) の 2 行 | (λI)X = λ(IX) = λX | **PASS** |
| 最後の鎖の 10 行 | λ を固有値の全て・固有値でない λ̌_ϵ・0 にして各行 | **PASS** |
| 否定コントロール | δ_λ を落とした和 P では WP ≠ λP | **PASS** |

## 計算の帰属と範囲

- 共通の準備は `sagemath/_shared/full_spectrum_of_transfer_matrix.sage`（その中で `max_eigenvector_in_even_sector/_prelude.sage` と `_shared/minus_sector_selection_rule.sage` を読む）。
- W・Q̌_ϵ・Q̂_ϵ・λ̌_ϵ・λ̂_ϵ・χ^(±)_ϵ を、(+) の側は MaxSetting（数体 E_1）、(−) の側は FullSel（数体 K）で厳密に作り、`SpectrumQQbar` で QQbar へ移して一つの体に置く（Π_λ・m_λ のように両側の和を一つの式で持つ行をそのまま比べるため）。点は (x, y) = (2, 11/10)・(2, 2)（K_1 = 2 log y、K_2 = log 2。e(0) > 0・< 0）、M_col = 2, 3。浮動小数点は使わない。臨界点は y が有理数にならないので含まない。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh W_times_eigenprojector_is_lambda_times_eigenprojector
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。

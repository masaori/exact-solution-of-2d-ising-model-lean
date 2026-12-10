# SageMath Check: eigenprojector_fixes_eigenvectors_of_W

## 対象

**対象ラベル**: `eigenprojector_fixes_eigenvectors_of_W`

- ファイル: `structured-latex/content/eigenvalue_problem_full_spectrum_of_transfer_matrix.ts`
- ブロック: `full_spectrum_claim_eigenprojector_fixes_eigenvectors_of_W`（Wx = λx ⇒ x = Π_λx）

## 証明の行との対応

`check_fixes.sage`。

| 証明の行 | 検査内容 | ステータス |
|---|---|---|
| (P1) の 2 行と 5 行 | μ ≠ λ の項の v = (χQ)x（av = bv を満たす）で各行 | **PASS** |
| (P2) の μv の 9 行、μ = λ の 2 行、μ ≠ λ の 6 行 | (+)・(−) の全ての ϵ、仮定 (χQ)W = (χμ)Q も | **PASS** |
| 最後の鎖の 9 行 | 各固有値 λ、x は ker(W − λI) の基底の各ベクトルとその和 | **PASS** |
| 否定コントロール | 固有ベクトルでない x では x ≠ Π_λx になる λ がある | **PASS** |

## 計算の帰属と範囲

- 共通の準備は `sagemath/_shared/full_spectrum_of_transfer_matrix.sage`（その中で `max_eigenvector_in_even_sector/_prelude.sage` と `_shared/minus_sector_selection_rule.sage` を読む）。
- W・Q̌_ϵ・Q̂_ϵ・λ̌_ϵ・λ̂_ϵ・χ^(±)_ϵ を、(+) の側は MaxSetting（数体 E_1）、(−) の側は FullSel（数体 K）で厳密に作り、`SpectrumQQbar` で QQbar へ移して一つの体に置く（Π_λ・m_λ のように両側の和を一つの式で持つ行をそのまま比べるため）。点は (x, y) = (2, 11/10)・(2, 2)（K_1 = 2 log y、K_2 = log 2。e(0) > 0・< 0）、M_col = 2, 3。浮動小数点は使わない。臨界点は y が有理数にならないので含まない。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh eigenprojector_fixes_eigenvectors_of_W
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。

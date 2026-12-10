# SageMath Check: eigenprojector_of_W_is_idempotent

## 対象

**対象ラベル**: `eigenprojector_of_W_is_idempotent`

- ファイル: `structured-latex/content/eigenvalue_problem_full_spectrum_of_transfer_matrix.ts`
- ブロック: `full_spectrum_claim_eigenprojector_of_W_is_idempotent`（Π_λΠ_λ = Π_λ）

## 証明の行との対応

`check_idempotent.sage`。

| 証明の行 | 検査内容 | ステータス |
|---|---|---|
| Π_λ = [b_1 … b_p] | 列に並べた行列が Π_λ に等しい | **PASS** |
| (Wb_k)_i の 7 行 | 全ての k, i | **PASS** |
| b_k = Π_λb_k |  | **PASS** |
| Π_λΠ_λ の 4 行 |  | **PASS** |
| 否定コントロール | δ_λ を落とした和に W を掛けた WP は冪等でない | **PASS** |

## 計算の帰属と範囲

- 共通の準備は `sagemath/_shared/full_spectrum_of_transfer_matrix.sage`（その中で `max_eigenvector_in_even_sector/_prelude.sage` と `_shared/minus_sector_selection_rule.sage` を読む）。
- W・Q̌_ϵ・Q̂_ϵ・λ̌_ϵ・λ̂_ϵ・χ^(±)_ϵ を、(+) の側は MaxSetting（数体 E_1）、(−) の側は FullSel（数体 K）で厳密に作り、`SpectrumQQbar` で QQbar へ移して一つの体に置く（Π_λ・m_λ のように両側の和を一つの式で持つ行をそのまま比べるため）。点は (x, y) = (2, 11/10)・(2, 2)（K_1 = 2 log y、K_2 = log 2。e(0) > 0・< 0）、M_col = 2, 3。浮動小数点は使わない。臨界点は y が有理数にならないので含まない。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh eigenprojector_of_W_is_idempotent
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。

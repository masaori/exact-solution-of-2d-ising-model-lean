# SageMath Check: hat_Q_has_nonzero_fixed_column

## 対象

**対象ラベル**: `hat_Q_has_nonzero_fixed_column`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_selection_rule.ts`
- ブロック: `minus_sector_selection_rule_claim_hat_Q_has_nonzero_fixed_column`（Q̂_ϵ の零でない列 q があり、Q̂_ϵq = q を満たす）

## 証明の行との対応

`check_nonzero_fixed_column.sage`。

| 証明の行 | 検査内容 | ステータス |
|---|---|---|
| 冒頭（列 q_k の置き方） | Q̂_ϵ = [q_1 … q_N]（全 ϵ） | **PASS** |
| トレースの鎖 | tr Q̂_ϵ = Σ_i (Q̂_ϵ)_ii = 1 ≠ 0、零でない列がある（全 ϵ） | **PASS** |
| 列の鎖 | (Q̂_ϵq)_i = ([Q̂_ϵq_1 … Q̂_ϵq_N])_ik = (Q̂_ϵ[q_1 … q_N])_ik = (Q̂_ϵQ̂_ϵ)_ik = (Q̂_ϵ)_ik = (q)_i（零でない列 q = q_k、全 ϵ、全 i）と q ≠ O、Q̂_ϵq = q | **PASS** |
| 否定コントロール | 冪等でない 2Q̂_ϵ の零でない列は 2Q̂_ϵ で固定されない。零行列のトレースは 0 で 1 ではない | **PASS** |

## 計算の帰属と範囲

- 共通の準備は `sagemath/_shared/minus_sector_selection_rule.sage`（その中で `eigenvalues_of_V_minus/_prelude.sage` と `_shared/pauli_sites_exact.sage` を読む）。
- 範囲: M_col = 2, 3, 4。K_2 = log 2（Z = exp(2K_2) = 4、X = exp(2K_2^*) = 5/3）、Y = exp(2K_1) は (11/10)^4（e(0) > 0）、16（e(0) < 0）、5/3（e(0) = 0。臨界点）。
- **浮動小数点は使わない。** Q̂_ϵ は数体 K の上の行列で厳密に持つ。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh hat_Q_has_nonzero_fixed_column
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。

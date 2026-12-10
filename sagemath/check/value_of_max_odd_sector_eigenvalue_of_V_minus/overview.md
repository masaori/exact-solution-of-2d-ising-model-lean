# SageMath Check: value_of_max_odd_sector_eigenvalue_of_V_minus

## 対象

**対象ラベル**: `value_of_max_odd_sector_eigenvalue_of_V_minus`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_selection_rule.ts`
- ブロック: `minus_sector_selection_rule_theorem_value_of_max_odd_sector_eigenvalue_of_V_minus`（Λ̂_{(1,…,1,0)} = Λ^{(0)}_{M_col} exp(−(e(0) + |e(0)|)/2)）

## 証明の行との対応

`check_value.sage`。

| 証明の行 | 検査内容 | ステータス |
|---|---|---|
| Step 1 | θ^{(0)}_{M,μ} = θ_μ（円分体で exp(iθ) を比べる） | **PASS** |
| Step 2 | Π_μ exp(γ(θ^{(0)}_μ)) = Π_{μ<M} exp(γ(θ_μ))·exp(\|e(0)\|) | **PASS** |
| (1) の鎖 | Λ^{(0)} = (2 sinh 2K_2)^{M/2} exp((S° + \|e(0)\|)/2) | **PASS** |
| Step 3 | exp(ĝ(ϵ°)) = exp(S°/2)·exp(−e(0)/2) | **PASS** |
| (2) の鎖 | Λ̂_{ϵ°} = Λ^{(0)} exp(−(e(0) + \|e(0)\|)/2)（Sel の Λ̂ とも一致） | **PASS** |
| (3) | e(0) ≤ 0 なら Λ^{(0)}、e(0) ≥ 0 なら Λ^{(0)}e^{−e(0)} | **PASS** |
| 否定コントロール | e(0) > 0 では Λ̂_{ϵ°} ≠ Λ^{(0)} | **PASS** |

## 計算の帰属と範囲

- 共通の準備は `sagemath/_shared/minus_sector_selection_rule.sage`。
- 範囲: K_2 = log 2（Z = 4）、Y = (11/10)^4（e(0) > 0）、16（e(0) < 0）、5/3（e(0) = 0）、M_col = 2, 3, 4。行列から作る Sel の Λ̂_ϵ とも比べる。
- **浮動小数点は使わない。** γ・e(0) は実対数なので exp を取った形（exp(γ(θ)) = γ_1 + √(γ_1² − 1)、exp(e(0)) = X/Y、exp(|e(0)|) = max(X/Y, Y/X)）で AA の上で厳密に比べる。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh value_of_max_odd_sector_eigenvalue_of_V_minus
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。

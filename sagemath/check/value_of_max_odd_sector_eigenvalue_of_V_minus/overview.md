# SageMath Check: value_of_max_odd_sector_eigenvalue_of_V_minus

## 対象

**対象ラベル**: `value_of_max_odd_sector_eigenvalue_of_V_minus`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_selection_rule.ts`
- ブロック: `minus_sector_selection_rule_theorem_value_of_max_odd_sector_eigenvalue_of_V_minus`（Λ̂_{(1,…,1,0)} = Λ^{(0)}_{M_col} exp(−(e(0) + |e(0)|)/2)。Λ^{(0)} を γ(θ_μ) と |e(0)| で書く式は Lambda_zero_via_integer_momentum_energies に切り出した）

## 証明の行との対応

`check_value.sage`。

| 証明の行 | 検査内容 | ステータス |
|---|---|---|
| Step 1 の 13 行 | ĝ(ϵ°) の各行の係数の組（零モード以外の γ の係数、e(0) の係数）が全て (1/2, −1/2)、exp(ĝ(ϵ°)) = exp(S°/2)·exp(−e(0)/2) | **PASS** |
| (1) の 8 行 | Λ̂_{ϵ°} = P exp(ĝ(ϵ°)) = … = Λ^{(0)} exp(−(e(0) + \|e(0)\|)/2)（Λ^{(0)} は Lambda_zero_via_integer_momentum_energies の右辺。Sel の Λ̂ とも一致） | **PASS** |
| (2) | e(0) + \|e(0)\| = 0 の二つの鎖（e(0) < 0・= 0）、e(0) ≤ 0 の 6 行で Λ^{(0)}、e(0) ≥ 0 の 7 行で Λ^{(0)}e^{−e(0)} | **PASS** |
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

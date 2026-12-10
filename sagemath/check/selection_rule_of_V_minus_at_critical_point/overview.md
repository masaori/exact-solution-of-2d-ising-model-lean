# SageMath Check: selection_rule_of_V_minus_at_critical_point

## 対象

**対象ラベル**: `selection_rule_of_V_minus_at_critical_point`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_selection_rule.ts`
- ブロック: `minus_sector_selection_rule_claim_selection_rule_of_V_minus_at_critical_point`（e(0) = 0 なら Λ̂_{ϵ♯} = Λ̂_ϵ、η̂_{ϵ♯} = −η̂_ϵ、ちょうど一方が F^{(−)} に入る）

## 証明の行との対応

`check_critical_pairs.sage`。

| 証明の行 | 検査内容 | ステータス |
|---|---|---|
| (1) の鎖 | exp(g(ϵ♯)) の鎖の 11 行（exp を取った形。ε̂_M = 0 は w_M = 1）と Λ̂_{ϵ♯} = P exp(g(ϵ♯)) = P exp(g(ϵ)) = Λ̂_ϵ の 3 行 | **PASS** |
| (2) | η̂_{ϵ♯} = −η̂_ϵ | **PASS** |
| (3) の二つの鎖 | η̂_{ϵ♯} = −η̂_ϵ = −(−1) = 1、η̂_{ϵ♯} = −η̂_ϵ = −1 | **PASS** |
| (3) | im Q̂_ϵ と im Q̂_{ϵ♯} のちょうど一方が F^{(−)} に入る（全ての列で判定） | **PASS** |
| (4) | 全 ϵ' に、同じ固有値を持ち F^{(−)} に入る ϵ'' がある | **PASS** |
| (3) の 1_C ≠ −1_C の鎖 | 2_C = 1_C + 1_C = (−1_C) + 1_C = 0_C の各行（仮定の行は外れることを否定コントロールとして確かめる）と 2_C ≠ 0_C | **PASS** |
| 否定コントロール | e(0) ≠ 0 では Λ̂_{ϵ♯} ≠ Λ̂_ϵ | **PASS** |

(1) の鎖は exp を取った形（exp(g) = Π_μ(√w_μ)^{2ϵ_μ−1}）で比べる。g そのものは実対数を含むが、exp は単射なので等号は同値である。

## 計算の帰属と範囲

- 共通の準備は `sagemath/_shared/minus_sector_selection_rule.sage`（その中で `eigenvalues_of_V_minus/_prelude.sage` と `_shared/pauli_sites_exact.sage` を読む）。
- 範囲: M_col = 2, 3, 4。K_2 = log 2（Z = exp(2K_2) = 4、X = exp(2K_2^*) = 5/3）、Y = exp(2K_1) は (11/10)^4（e(0) > 0）、16（e(0) < 0）、5/3（e(0) = 0。臨界点）。
- **浮動小数点は使わない。** ε・Ẑ・Ŷ・ψ̂・n̂・Q̂_ϵ は数体 K（円分体と def_hat_fermi の係数を含む）の上の行列、V^{(−)} は数体 F = Q(ζ_{4M}, Y^{1/4}) の上の行列で厳密に持つ。
  ε̂_μ は実対数だが exp(ε̂_μ) = w_μ が代数的数なので、Λ̂_ϵ・sinh(ε̂_μ/2)・ϰ̂ は AA で厳密に書ける。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh selection_rule_of_V_minus_at_critical_point
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。

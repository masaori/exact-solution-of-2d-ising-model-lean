# SageMath Check: max_odd_sector_eigenvalue_of_V_minus

## 対象

**対象ラベル**: `max_odd_sector_eigenvalue_of_V_minus`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_selection_rule.ts`
- ブロック: `minus_sector_selection_rule_theorem_max_odd_sector_eigenvalue_of_V_minus`（E^{(−)} の最大元は Λ̂_{(1,…,1,0)}）

## 証明の行との対応

`check_max.sage`。

| 証明の行 | 検査内容 | ステータス |
|---|---|---|
| (1) | η̂_{ϵ°} = −1、\|ϵ°\| = M − 1、(−1)^{M−\|ϵ°\|} = −1 | **PASS** |
| (2) Step 1 の鎖 | exp(ĝ(ϵ°) − ĝ(ϵ)) = exp(S°)·exp(−e(0)ϵ_M)（η̂_ϵ = −1 の全 ϵ） | **PASS** |
| (2) Step 2 の三つの場合 | ϵ_M = 0、ϵ_M = 1 かつ e(0) ≤ 0、ϵ_M = 1 かつ e(0) > 0（ϵ ≠ (1,…,1) と w_{μ0} > exp(e(0))）。各場合の鎖の各行を exp を取った形で確かめる | **PASS** |
| (2) Step 3 | Λ̂_ϵ ≤ Λ̂_{ϵ°}、max = Λ̂_{ϵ°} | **PASS** |
| (2) Step 2 の 1_C ≠ −1_C の鎖 | 2_C = 1_C + 1_C = (−1_C) + 1_C = 0_C の各行（仮定の行は外れることを否定コントロールとして確かめる）と 2_C ≠ 0_C | **PASS** |
| 否定コントロール | e(0) > 0 では F^{(−)} の外の Λ̂_{(1,…,1)} が Λ̂_{ϵ°} より大きい | **PASS** |

## 計算の帰属と範囲

- 共通の準備は `sagemath/_shared/minus_sector_selection_rule.sage`（その中で `eigenvalues_of_V_minus/_prelude.sage` と `_shared/pauli_sites_exact.sage` を読む）。
- 範囲: M_col = 2, 3, 4。K_2 = log 2（Z = exp(2K_2) = 4、X = exp(2K_2^*) = 5/3）、Y = exp(2K_1) は (11/10)^4（e(0) > 0）、16（e(0) < 0）、5/3（e(0) = 0。臨界点）。
- ε・Q̂_ϵ・η̂_ϵ は数体 K の上で、V^{(−)} は数体 F = Q(ζ_{4M}, Y^{1/4}) の上で厳密に持つ。ε̂_μ は実対数だが exp(ε̂_μ) = w_μ が代数的数なので、Λ̂_ϵ は AA で厳密に書ける。
- ĝ は実対数を含むので、差 D を exp を取った形 exp(D) で比べる。exp は狭義単調増加なので D ≥ 0 ⟺ exp(D) ≥ 1。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh max_odd_sector_eigenvalue_of_V_minus
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。

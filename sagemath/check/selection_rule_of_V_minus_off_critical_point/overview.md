# SageMath Check: selection_rule_of_V_minus_off_critical_point

## 対象

**対象ラベル**: `selection_rule_of_V_minus_off_critical_point`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_selection_rule.ts`
- ブロック: `minus_sector_selection_rule_theorem_selection_rule_of_V_minus_off_critical_point`（e(0) ≠ 0 なら η̂_(1,…,1) = +1、η̂_ϵ = (−1)^{M−|ϵ|}、im Q̂_ϵ ⊆ F^{(−)} ⟺ (−1)^{M−|ϵ|} = −1）
- 2026-12-13: この項目は参照用ノートへ移した（(3) im Q̂_ϵ ⊆ F^{(−)} ⟺ (−1)^{M−|ϵ|} = −1 と、その証明の Step 6。ノート `note_minus_sector_selection_rule_selection_rule_of_V_minus_off_critical_point_unused_item_image_sector`）。

## 証明の行との対応

`check_selection_rule.sage`。

| 証明の行 | 検査内容 | ステータス |
|---|---|---|
| 準備 | A > 0、B > 0、S > 0（A^M − B^M = (A − B)S）、q > 0、ϰ̂° > 0 | **PASS** |
| Step 1 | s = sinh(e(0)/2) ≠ 0 で符号は e(0) の符号 | **PASS** |
| Step 2 | A^M − B^M = (A − B)S = (2e^{−K_2}cosh K_1 − 2e^{K_2}sinh K_1)S = … = qs の 6 行 | **PASS** |
| Step 3 | 鎖の 9 行 (qs) = Π A − Π B = A^M − B^M = (2e^{−K_2}cosh K_1)^M − (2e^{K_2}sinh K_1)^M = tr(εV^{(−)}) = η̂_(1,…,1)ϰ̂ = ĥϰ̂ = ĥ(ϰ̂°·2sinh(e(0)/2)) = ĥ(ϰ̂°·2s) = (2ĥϰ̂°)s（tr は F の上の厳密な V^{(−)} から）、qs = (2ĥϰ̂°)s と q = q·1 = … = 2ĥϰ̂° の 7 行 | **PASS** |
| Step 4 (1) | ĥ = η̂_(1,…,1) = +1。ĥ = −1 なら q = 2(−1)ϰ̂° = (−1)(2ϰ̂°) = −(2ϰ̂°) < 0、0 < 2、2ϰ̂° > 0 | **PASS** |
| Step 5 (2) | 全 ϵ で η̂_ϵ = (−1)^{M−|ϵ|} | **PASS** |
| Step 6 (3) | Q̂_ϵ の全ての列で、F^{(−)} に入る ⟺ (−1)^{M−|ϵ|} = −1、F^{(+)} に入る ⟺ = +1 | **PASS** |
| 否定コントロール | e(0) = 0 では s = 0 で ĥ = ±1 のどちらでも Step 3 の等式が成り立つ | **PASS** |

## 計算の帰属と範囲

- 共通の準備は `sagemath/_shared/minus_sector_selection_rule.sage`（その中で `eigenvalues_of_V_minus/_prelude.sage` と `_shared/pauli_sites_exact.sage` を読む）。
- 範囲: M_col = 2, 3, 4。K_2 = log 2（Z = exp(2K_2) = 4、X = exp(2K_2^*) = 5/3）、Y = exp(2K_1) は (11/10)^4（e(0) > 0）、16（e(0) < 0）、5/3（e(0) = 0。臨界点）。
- **浮動小数点は使わない。** ε・Ẑ・Ŷ・ψ̂・n̂・Q̂_ϵ は数体 K（円分体と def_hat_fermi の係数を含む）の上の行列、V^{(−)} は数体 F = Q(ζ_{4M}, Y^{1/4}) の上の行列で厳密に持つ。
  ε̂_μ は実対数だが exp(ε̂_μ) = w_μ が代数的数なので、Λ̂_ϵ・sinh(ε̂_μ/2)・ϰ̂ は AA で厳密に書ける。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh selection_rule_of_V_minus_off_critical_point
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。

# SageMath Check: difference_of_trace_bases_via_zero_mode_energy

## 対象

**対象ラベル**: `difference_of_trace_bases_via_zero_mode_energy`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_selection_rule.ts`
- ブロック: `minus_sector_selection_rule_claim_difference_of_trace_bases_via_zero_mode_energy`（2exp(−K_2)cosh K_1 − 2exp(K_2)sinh K_1 = 4cosh K_2 exp(−K_2^*) sinh(e(0)/2)）

## 証明の行との対応

`check_identity.sage`。

| 証明の行 | 検査内容 | ステータス |
|---|---|---|
| Step 1 の 7 行 | 係数 (−2)(−1/2) = 2·(1/2) = 1、exp(−2K_2^*) = 1/X = tanh K_2 | **PASS** |
| Step 2 の 5 行 | ct = c(s/c) = c(sc^{−1}) = s(cc^{−1}) = s·1 = s | **PASS** |
| Step 3 の 4 行 | 2x/2 = (2x)(1/2) = x(2·(1/2)) = x·1 = x（有理数の x と、x = K_2^* − K_1 の exp の形） | **PASS** |
| Step 4 の 24 行 | 左辺から右辺までの各行（exp(∓K_2) = cosh K_2 ∓ sinh K_2 も。指数の行は exp を取った値で比べる） | **PASS** |
| 主張 | 左辺 = 右辺（Y = 9/4 も加えた 4 つの Y） | **PASS** |
| 否定コントロール | 右辺の exp(−K_2^*) を exp(K_2^*) にすると外れる（e(0) ≠ 0） | **PASS** |

## 計算の帰属と範囲

- 共通の準備は `sagemath/_shared/minus_sector_selection_rule.sage`（その中で `eigenvalues_of_V_minus/_prelude.sage` と `_shared/pauli_sites_exact.sage` を読む）。
- 範囲: M_col = 2, 3, 4。K_2 = log 2（Z = exp(2K_2) = 4、X = exp(2K_2^*) = 5/3）、Y = exp(2K_1) は (11/10)^4（e(0) > 0）、16（e(0) < 0）、5/3（e(0) = 0。臨界点）。
- **浮動小数点は使わない。** ε・Ẑ・Ŷ・ψ̂・n̂・Q̂_ϵ は数体 K（円分体と def_hat_fermi の係数を含む）の上の行列、V^{(−)} は数体 F = Q(ζ_{4M}, Y^{1/4}) の上の行列で厳密に持つ。
  ε̂_μ は実対数だが exp(ε̂_μ) = w_μ が代数的数なので、Λ̂_ϵ・sinh(ε̂_μ/2)・ϰ̂ は AA で厳密に書ける。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh difference_of_trace_bases_via_zero_mode_energy
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。

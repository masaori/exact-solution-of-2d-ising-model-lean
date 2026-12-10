# SageMath Check: trace_of_epsilon_V_minus_via_hat_eigenvalues

## 対象

**対象ラベル**: `trace_of_epsilon_V_minus_via_hat_eigenvalues`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_selection_rule.ts`
- ブロック: `minus_sector_selection_rule_claim_trace_of_epsilon_V_minus_via_hat_eigenvalues`（tr(εV^{(−)}) = η̂_(1,…,1) ϰ̂_ℂ、ϰ̂ = (2sinh 2K_2)^{M/2} Π_μ 2sinh(ε̂_μ/2)）

## 証明の行との対応

`check_trace_chain.sage`。

| 証明の行 | 検査内容 | ステータス |
|---|---|---|
| 準備 | ExactV の Λ̂_ϵ と準備の Λ̂_ϵ が同じ値 | **PASS** |
| Step 1 | tr(εV^{(−)}) = Σ_ϵ η̂_ϵΛ̂_ϵ（tr は F の上の厳密な V^{(−)} から） | **PASS** |
| Step 2 | Π_μ û^{(ϵ_μ)} = (−1)^{M−|ϵ|}。帰納法の四つの鎖（k = 1 で ϵ_1 = 1・0、k → k+1 で ϵ_{k+1} = 1・0）の全ての行 | **PASS** |
| Step 3 | η̂_ϵΛ̂_ϵ = t̂_ϵĥ の鎖の 7 行 | **PASS** |
| Step 4 | t̂_ϵ = (Π ŵ)P、Σ t̂ = Π(ŵ^{(1)} + ŵ^{(0)})P、ŵ^{(1)} + ŵ^{(0)} = 2sinh(ε̂_μ/2)、Σ t̂ = ϰ̂ | **PASS** |
| Step 5（主張） | tr(εV^{(−)}) = η̂_(1,…,1)ϰ̂ の鎖の 8 行 | **PASS** |
| 対照 | trace_of_epsilon_V_minus の右辺 A^M − B^M とも一致 | **PASS** |

## 計算の帰属と範囲

- 共通の準備は `sagemath/_shared/minus_sector_selection_rule.sage`（その中で `eigenvalues_of_V_minus/_prelude.sage` と `_shared/pauli_sites_exact.sage` を読む）。
- 範囲: M_col = 2, 3, 4。K_2 = log 2（Z = exp(2K_2) = 4、X = exp(2K_2^*) = 5/3）、Y = exp(2K_1) は (11/10)^4（e(0) > 0）、16（e(0) < 0）、5/3（e(0) = 0。臨界点）。
- **浮動小数点は使わない。** ε・Ẑ・Ŷ・ψ̂・n̂・Q̂_ϵ は数体 K（円分体と def_hat_fermi の係数を含む）の上の行列、V^{(−)} は数体 F = Q(ζ_{4M}, Y^{1/4}) の上の行列で厳密に持つ。
  ε̂_μ は実対数だが exp(ε̂_μ) = w_μ が代数的数なので、Λ̂_ϵ・sinh(ε̂_μ/2)・ϰ̂ は AA で厳密に書ける。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh trace_of_epsilon_V_minus_via_hat_eigenvalues
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。

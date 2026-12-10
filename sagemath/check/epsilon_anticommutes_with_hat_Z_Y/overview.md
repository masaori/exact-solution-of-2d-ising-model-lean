# SageMath Check: epsilon_anticommutes_with_hat_Z_Y

## 対象

**対象ラベル**: `epsilon_anticommutes_with_hat_Z_Y`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_selection_rule.ts`
- ブロック: `minus_sector_selection_rule_claim_epsilon_anticommutes_with_hat_Z_Y`（ε は Z_j・Y_j・Ẑ_μ・Ŷ_μ・ψ̂_μ と反可換、n̂_μ・Q̂_ϵ と可換）

## 証明の行との対応

`check_anticommutation.sage`。

| 証明の行 | 検査内容 | ステータス |
|---|---|---|
| (1) | εZ_j = −(Z_jε)、εY_j = −(Y_jε)（本文の定め方の ε・Z_j・Y_j、全 j） | **PASS** |
| (2) の鎖 | Ŵ_μ = Σ_j c_j W_j（c_j = exp(−i jθ_μ)）と、鎖の 10 行が隣どうし等しいこと（Ẑ・Ŷ、全 μ） | **PASS** |
| (3) の鎖 | εψ̂†_μ = ε(u^-Ẑ + hŶ) = u^-(εẐ) + h(εŶ) = … = −(ψ̂†_με)。ψ̂_μ も同じ | **PASS** |
| (4) の鎖 | εn̂_μ = ε(ψ̂†_μψ̂_μ̄) = … = n̂_με、全 ϵ で εQ̂_ϵ = Q̂_ϵε | **PASS** |
| 否定コントロール | εẐ_μ ≠ Ẑ_με、εψ̂_μ ≠ ψ̂_με | **PASS** |

## 計算の帰属と範囲

- 共通の準備は `sagemath/_shared/minus_sector_selection_rule.sage`（その中で `eigenvalues_of_V_minus/_prelude.sage` と `_shared/pauli_sites_exact.sage` を読む）。
- 範囲: M_col = 2, 3, 4。K_2 = log 2（Z = exp(2K_2) = 4、X = exp(2K_2^*) = 5/3）、Y = exp(2K_1) は (11/10)^4（e(0) > 0）、16（e(0) < 0）、5/3（e(0) = 0。臨界点）。
- **浮動小数点は使わない。** ε・Ẑ・Ŷ・ψ̂・n̂・Q̂_ϵ は数体 K（円分体と def_hat_fermi の係数を含む）の上の行列、V^{(−)} は数体 F = Q(ζ_{4M}, Y^{1/4}) の上の行列で厳密に持つ。
  ε̂_μ は実対数だが exp(ε̂_μ) = w_μ が代数的数なので、Λ̂_ϵ・sinh(ε̂_μ/2)・ϰ̂ は AA で厳密に書ける。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh epsilon_anticommutes_with_hat_Z_Y
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。

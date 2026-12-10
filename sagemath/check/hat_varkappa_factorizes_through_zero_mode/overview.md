# SageMath Check: hat_varkappa_factorizes_through_zero_mode

## 対象

**対象ラベル**: `hat_varkappa_factorizes_through_zero_mode`

- ファイル: `structured-latex/content/eigenvalue_problem_minus_sector_selection_rule.ts`
- ブロック: `minus_sector_selection_rule_claim_hat_varkappa_factorizes_through_zero_mode`（ϰ̂ = ϰ̂°·2sinh(e(0)/2)、ϰ̂° > 0）

## 証明の行との対応

`check_factorization.sage`。

| 証明の行 | 検査内容 | ステータス |
|---|---|---|
| (1) の鎖 | ϰ̂ = P Π_{μ=1}^{M} 2sinh(ε̂_μ/2) = … = ϰ̂°·2sinh(e(0)/2) の 6 行（exp(ε̂_M/2) = exp(e(0)/2) = √(X/Y)） | **PASS** |
| (2) の 5 つの鎖 | μ < M_col で γ(θ_μ) > 0、各因子 > 0、積 > 0、ϰ̂° > 0 | **PASS** |
| 対照 | ϰ̂ の符号は e(0) の符号（e(0) = 0 で ϰ̂ = 0） | **PASS** |

## 計算の帰属と範囲

- 共通の準備は `sagemath/_shared/minus_sector_selection_rule.sage`（その中で `eigenvalues_of_V_minus/_prelude.sage` と `_shared/pauli_sites_exact.sage` を読む）。
- 範囲: M_col = 2, 3, 4。K_2 = log 2（Z = exp(2K_2) = 4、X = exp(2K_2^*) = 5/3）、Y = exp(2K_1) は (11/10)^4（e(0) > 0）、16（e(0) < 0）、5/3（e(0) = 0。臨界点）。
- **浮動小数点は使わない。** ε・Ẑ・Ŷ・ψ̂・n̂・Q̂_ϵ は数体 K（円分体と def_hat_fermi の係数を含む）の上の行列、V^{(−)} は数体 F = Q(ζ_{4M}, Y^{1/4}) の上の行列で厳密に持つ。
  ε̂_μ は実対数だが exp(ε̂_μ) = w_μ が代数的数なので、Λ̂_ϵ・sinh(ε̂_μ/2)・ϰ̂ は AA で厳密に書ける。

## 実行方法

```bash
bash sagemath/tools/run-all-checks.sh hat_varkappa_factorizes_through_zero_mode
```

`sage` が PATH に無いときは、SageMath を入れたディレクトリの `bin` を PATH に足す。実行ログは `logs/` に保存する。

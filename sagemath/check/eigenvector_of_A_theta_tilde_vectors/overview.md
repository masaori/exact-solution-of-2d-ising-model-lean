# SageMath Check: A(θ̃) の固有値の式と固有ベクトル

**対象ラベル**: `eigenvector_of_A_theta_tilde`

- 本文: `structured-latex/content/eigenvalue_problem_diagonalization_and_exponential_form.ts` の `Athetatilde_004_claim_eigenvector`。
- 範囲: `λ± = γ₁ ± |γ₂|` の値と、`v± = (∓|γ₂|, γ₂(−θ̃))` が非零で `A v± = λ± v±` を満たすこと。
- 検算: `sagemath/check/048_claim_A_theta_tilde/check_03_eigen_and_diagonalization.sage` が半整数運動量の全指定例で、平方根の値と二つの固有ベクトルの各成分の残差を調べる。
- 固有値がこの二つに限ることの行列式の鎖は参照用に分けた。

実行は `bash sagemath/tools/run-all-checks.sh 048_claim_A_theta_tilde`（`048_claim_A_theta_tilde` の検算を全て走らせる。`check_03_eigen_and_diagonalization.sage` のログは `048_claim_A_theta_tilde/logs/` に出る）。

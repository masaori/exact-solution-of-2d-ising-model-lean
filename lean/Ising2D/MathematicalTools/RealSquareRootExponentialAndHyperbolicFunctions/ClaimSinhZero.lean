/-
# `sinh 0 = 0`（**具体版**）

人手証明（正本は `structured-latex/content/020_critical_point.ts`）:
- `critical_claim_sinh_zero`（ラベル `sinh_zero`）

人手の 4 行の鎖と `sinh_zero_real` の `calc` は 1 対 1 である。`def_cosh_sinh` は Lean で定義し直しておらず、
mathlib の `Real.sinh` の等式 `Real.sinh_eq`（`sinh x = (exp x − exp(−x))/2`）が人手の定義の式の役を担う。
`real_negation_of_zero_is_zero` は具体版 `real_negation_of_zero_is_zero`、`scalar_exp_zero` は具体版
`real_scalar_exp_zero`（`ClaimScalarExpProductAndZero.lean`）で引く。mathlib の `Real.sinh_zero` は使わない。
-/
import Mathlib.Analysis.Complex.Trigonometric
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealNegationOfZeroIsZero
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimScalarExpProductAndZero

namespace Ising2D

/-- **`sinh_zero`**: `sinh 0 = 0`。人手の 4 行の鎖と 1 対 1 の `calc`。 -/
theorem sinh_zero_real : Real.sinh 0 = 0 :=
  calc Real.sinh 0
      = (Real.exp 0 - Real.exp (-0)) / 2 := Real.sinh_eq 0
                                                        -- `sinh` の定義（`def_cosh_sinh`）
    _ = (Real.exp 0 - Real.exp 0) / 2 := by rw [real_negation_of_zero_is_zero]
                                                        -- `real_negation_of_zero_is_zero`
    _ = (1 - 1) / 2 := by rw [real_scalar_exp_zero]   -- `scalar_exp_zero` を 2 箇所へ
    _ = 0 := by norm_num                              -- `ℝ` の四則

end Ising2D

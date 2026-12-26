/-
# 1 より小さい正の実数の実対数は負（具体版）

対応する人手証明（正本は `structured-latex/content/partition_function_transfer_matrix_representation.ts`）:

* `transfer_matrix_claim_real_log_negative_below_one`（ラベル **`real_log_negative_below_one`**）

原文の主張: `y ∈ ℝ`、`0 < y < 1` なら `log y < 0`。

| 人手の段 | Lean |
| --- | --- |
| `log y < log 1`（`y < 1` と `real_log_strictly_increasing`） | `calc` の 1 段目 |
| `= log(exp 0)`（`scalar_exp_zero`） | `calc` の 2 段目（具体版 `real_scalar_exp_zero`） |
| `= 0`（`def_real_logarithm_positive` の `log(exp x) = x`） | `calc` の 3 段目 |

人手の `log` は `def_real_logarithm_positive` で、Lean は mathlib の `Real.log` で表す。その定義の `log(exp x) = x` は
`real_exp_log_and_log_exp` の二つ目の成分で引く。
-/
import Ising2D.PartitionFunction.TransferMatrixRepresentation.ClaimRealLogStrictlyIncreasing
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimScalarExpProductAndZero
import Ising2D.PartitionFunction.TransferMatrixRepresentation.DefinitionRealLogarithmPositive
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealZeroLessThanOne

namespace Ising2D

/-- **人手 `real_log_negative_below_one`**: `y ∈ ℝ`、`0 < y < 1` なら `log y < 0`。 -/
theorem real_log_negative_below_one {y : ℝ} (h0 : 0 < y) (h1 : y < 1) : Real.log y < 0 :=
  calc Real.log y
      < Real.log 1 := real_log_strictly_increasing h0 real_zero_less_than_one h1
                                        -- `y < 1` と `real_log_strictly_increasing`
    _ = Real.log (Real.exp 0) := by rw [real_scalar_exp_zero]
                                        -- `scalar_exp_zero`
    _ = 0 := real_exp_log_and_log_exp.2 0
                                        -- `def_real_logarithm_positive` の `log(exp x) = x`

end Ising2D

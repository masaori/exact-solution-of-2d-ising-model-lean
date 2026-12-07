/-
# `sinh 0 = 0`（**具体版**）

人手証明（正本は `structured-latex/content/020_critical_point.ts`）:
- `critical_claim_sinh_zero`（ラベル `sinh_zero`）

人手の 4 行の鎖と 1 対 1 の `calc` である。
- `def_cosh_sinh` は Lean で定義し直しておらず、`Real.sinh_eq` が人手の定義の式の役を担う。
- `scalar_exp_zero` は具体版 `real_scalar_exp_zero`（`ClaimScalarExpProductAndZero.lean`）で引く。
- mathlib の `Real.sinh_zero` は使わない。名前を `real_sinh_zero` にしたのは、`open Real` の下で `Real.sinh_zero` と
  同じ短い名前にならないようにするためである。

必要十分版は置かない。証明が使うのは実数の `exp` の値 `exp(0) = 1` と四則だけで、取り除ける構造が無い。
-/
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimScalarExpProductAndZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealNegationOfZeroIsZero
import Mathlib.Analysis.SpecialFunctions.Trigonometric.Deriv

namespace Ising2D

/-- **人手 `sinh_zero`**: `sinh 0 = 0`。人手の 4 行の鎖と 1 対 1。 -/
theorem real_sinh_zero : Real.sinh 0 = 0 :=
  calc Real.sinh 0
      = (Real.exp 0 - Real.exp (-0)) / 2 := Real.sinh_eq 0
                                                      -- `sinh` の定義（`def_cosh_sinh`）
    _ = (Real.exp 0 - Real.exp 0) / 2 := by rw [real_negation_of_zero_is_zero]
                                                      -- `real_negation_of_zero_is_zero`
    _ = (1 - 1) / 2 := by rw [real_scalar_exp_zero]   -- `scalar_exp_zero` を 2 箇所へ
    _ = 0 := by norm_num                              -- ℝ の四則

end Ising2D

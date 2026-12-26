/-
# 実数の cosh・sinh の包含と、`Complex.cosh`・`Complex.sinh` の値（**具体版**）

本文の `cosh`・`sinh` は実数の写像（`def_cosh_sinh`）で、複素数の行列の成分には包含 `(cosh x)_ℂ` が現れる。
Lean の `Complex.cosh`・`Complex.sinh` は指数関数の式で定義された複素数の写像なので、実数の点での値が包含と一致することを、
両方の定義の式と、実数の点での複素数の exp（`complex_exp_of_real_argument`）から示す。

必要十分版は置かない: 本文の主張に対応する宣言ではなく、定義の読み替えである。
-/
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimComplexExpOfRealArgument
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ComplexScalarVectorMatrixCalculationsByComponents

namespace Ising2D

/-- `(cosh x)_ℂ = Complex.cosh x_ℂ`（両辺とも `(exp x + exp(-x)) / 2`）。 -/
theorem real_inclusion_cosh (x : ℝ) : ((Real.cosh x : ℝ) : ℂ) = Complex.cosh (x : ℂ) := by
  have h2 : (2 : ℝ) ≠ 0 := fun h => by linarith
  rw [Real.cosh_eq, real_inclusion_div_by_components _ _ h2, ← complex_exp_of_real_argument_add,
    ← complex_exp_of_real_argument x, ← complex_exp_of_real_argument (-x), Complex.ofReal_neg]
  rfl

/-- `(sinh x)_ℂ = Complex.sinh x_ℂ`（両辺とも `(exp x - exp(-x)) / 2`）。 -/
theorem real_inclusion_sinh (x : ℝ) : ((Real.sinh x : ℝ) : ℂ) = Complex.sinh (x : ℂ) := by
  have h2 : (2 : ℝ) ≠ 0 := fun h => by linarith
  rw [Real.sinh_eq, real_inclusion_div_by_components _ _ h2, ← complex_exp_of_real_argument_sub,
    ← complex_exp_of_real_argument x, ← complex_exp_of_real_argument (-x), Complex.ofReal_neg]
  rfl

end Ising2D

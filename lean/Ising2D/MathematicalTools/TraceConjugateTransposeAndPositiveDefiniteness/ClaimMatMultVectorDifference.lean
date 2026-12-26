/-
# 行列と数ベクトルの差の積は積の差（具体版）

正本: `structured-latex/content/000_calculation_formulae_45_46.ts`
（`finite_matrix_claim_vector_product_distributes_over_vector_difference`、ラベル **`mat_mult_vector_difference`**）。

人手の主張: `A ∈ Mat(m,n,ℂ)`、`u, w ∈ ℂ^n` について `A(u − w) = Au − Aw`。

人手の数ベクトル `u, w ∈ ℂ^n` は、引く側（`trace_of_idempotent` の具体版）と同じく Lean の `n` 行 1 列の行列
`Matrix n (Fin 1) ℂ` で、行列と数ベクトルの積は行列の積である。人手の成分 `(·)_i` は Lean の `(·) i k`（`k : Fin 1`）。
人手の証明の 6 行の鎖は `calc` の 6 段と 1 対 1 である。行列の積の成分は `Matrix.mul_apply`（`mat_mult`）、
差の成分は `Matrix.sub_apply`（`def_matrix_difference`）、分配律は `complex_numbers_form_a_field_mul_add`、有限和の差は `complex_finset_sum_sub_by_components` で当てる。

人手の添字の集合 `{1,…,m}`・`{1,…,n}` は、引く側に合わせて有限な添字の型 `m`・`n` で書く。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ComplexScalarVectorMatrixCalculationsByComponents
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimNegationInProductAndNegationPlusSelfInCC
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexNegationAndDifference
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Mathlib.Data.Matrix.Mul
import Mathlib.Data.Complex.Basic

namespace Ising2D

/-- **`mat_mult_vector_difference`**: `A(u − w) = Au − Aw`（`A ∈ Mat(m,n,ℂ)`、`u, w ∈ ℂ^n` は `n` 行 1 列の行列）。
人手の成分の 6 行の鎖と 1 対 1。 -/
theorem mat_mult_vector_difference {m n : Type*} [Fintype n] (A : Matrix m n ℂ) (u w : Matrix n (Fin 1) ℂ) :
    A * (u - w) = A * u - A * w := by
  ext i k
  calc (A * (u - w)) i k
      = ∑ j, A i j * (u - w) j k := Matrix.mul_apply                       -- `mat_mult`
    _ = ∑ j, A i j * (u j k - w j k) := by simp only [Matrix.sub_apply]    -- `def_matrix_difference`
    _ = ∑ j, (A i j * u j k - A i j * w j k) := by
        simp only [complex_sub_eq_add_neg, complex_numbers_form_a_field_mul_add,
          mul_neg_eq_neg_mul_complex]                                      -- 分配律（`def_complex_difference` の `z - w = z + (-w)` へ）
    _ = ∑ j, A i j * u j k - ∑ j, A i j * w j k := by rw [complex_finset_sum_sub_by_components]
                                                                           -- 有限和の差は項ごとの差の和
    _ = (A * u) i k - (A * w) i k := by rw [Matrix.mul_apply, Matrix.mul_apply]  -- `mat_mult`
    _ = (A * u - A * w) i k := (Matrix.sub_apply _ _ _ _).symm              -- `def_matrix_difference`

end Ising2D

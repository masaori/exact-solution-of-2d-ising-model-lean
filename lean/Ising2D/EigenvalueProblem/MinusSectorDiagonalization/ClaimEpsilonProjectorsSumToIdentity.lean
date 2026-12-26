/-
本文 `epsilon_projectors_sum_to_identity` の具体版。
本文の成分計算と同じ順序で和を単位行列へ変形する。
-/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimMinusProjectorCommutes
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimOnePlusOneIsTwoInCC
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ComplexScalarVectorMatrixCalculationsByComponents

namespace Ising2D

open Matrix

/-- **本文 `epsilon_projectors_sum_to_identity`**: `P⁽⁺⁾ + P⁽⁻⁾ = I`。 -/
theorem epsilon_projectors_sum_to_identity (M : ℕ) :
    epsProjPlus M + epsProjMinus M = 1 := by
  ext i j
  let a : ℂ := (1 : TensorPow M) i j
  let b : ℂ := (epsilon M) i j
  let h : ℂ := 1 / 2
  have hsum : (a + b) + (a - b) = a + a := by
    calc
      (a + b) + (a - b) = (a + b) + (a + -b) := by rw [sub_eq_add_neg]
      _ = a + (b + (a + -b)) := complex_numbers_form_a_field_add_assoc _ _ _
      _ = a + (a + (b + -b)) := by
        rw [← complex_numbers_form_a_field_add_assoc b a (-b),
          complex_numbers_form_a_field_add_comm b a,
          complex_numbers_form_a_field_add_assoc a b (-b)]
      _ = a + (a + 0) := by rw [complex_numbers_form_a_field_add_neg]
      _ = a + a := by rw [complex_numbers_form_a_field_add_zero]
  calc
    (epsProjPlus M + epsProjMinus M) i j
        = (epsProjPlus M) i j + (epsProjMinus M) i j := tensorPow_add_apply _ _ _ _
    _ = ((1 / 2 : ℂ) • (1 + epsilon M)) i j
          + ((1 / 2 : ℂ) • (1 - epsilon M)) i j := by
            rw [epsProjPlus, epsProjMinus]
    _ = (1 / 2 : ℂ) * (1 + epsilon M) i j
          + (1 / 2 : ℂ) * (1 - epsilon M) i j := by
            rw [tensorPow_smul_apply, tensorPow_smul_apply]
    _ = (1 / 2 : ℂ) * ((1 : TensorPow M) i j + (epsilon M) i j)
          + (1 / 2 : ℂ) * (1 - epsilon M) i j := by rw [tensorPow_add_apply]
    _ = (1 / 2 : ℂ) * ((1 : TensorPow M) i j + (epsilon M) i j)
          + (1 / 2 : ℂ) * ((1 : TensorPow M) i j - (epsilon M) i j) := by
            rw [tensorPow_sub_apply]
    _ = h * ((a + b) + (a - b)) := by
          exact (complex_numbers_form_a_field_mul_add h (a + b) (a - b)).symm
    _ = h * (a + a) := by rw [hsum]
    _ = h * (2 * a) := by
          congr 1
          calc
            a + a = (1 : ℂ) * a + 1 * a := by rw [complex_numbers_form_a_field_one_mul]
            _ = ((1 : ℂ) + 1) * a := (complex_numbers_form_a_field_add_mul _ _ _).symm
            _ = 2 * a := by rw [complex_one_add_one]
    _ = (h * 2) * a := (complex_numbers_form_a_field_mul_assoc h 2 a).symm
    _ = a := by
          dsimp only [h]
          have hhalf : (1 / 2 : ℂ) = ((1 / 2 : ℝ) : ℂ) := real_inclusion_half_by_components.symm
          rw [hhalf]
          change (((1 / 2 : ℝ) : ℂ) * ((2 : ℝ) : ℂ)) * a = a
          rw [real_inclusion_mul, show (1 / 2 : ℝ) * 2 = 1 by norm_num]
          change (1 : ℂ) * a = a
          exact complex_numbers_form_a_field_one_mul a

end Ising2D

/-
本文 `integer_momentum_special_values` の具体版。
-/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.DefinitionIntegerMomentumIndexSet
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesProduct
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealMinusOneTimesIsNegation
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealTimesNegationIsNegationOfProduct
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField

namespace Ising2D

/-- 本文 (1): 零モード `μ=M` の角は `2π`。 -/
theorem integerMomentum_theta_zero_mode (M : ℕ) (hM : 2 ≤ M) :
    thetaInteger M (inclusionNNtoZZ M) = 2 * Real.pi := by
  have hMr : (((inclusionNNtoZZ M : ℤ) : ℝ)) ≠ 0 := by
    rw [inclusionNNtoZZ_eq_natCast]
    exact Nat.cast_ne_zero.mpr (by omega)
  calc
    thetaInteger M (inclusionNNtoZZ M)
        = (2 * Real.pi * (((inclusionNNtoZZ M : ℤ) : ℝ))) /
            (((inclusionNNtoZZ M : ℤ) : ℝ)) := rfl
    _ = (2 * Real.pi * (((inclusionNNtoZZ M : ℤ) : ℝ))) *
          (((inclusionNNtoZZ M : ℤ) : ℝ))⁻¹ := by rw [div_eq_mul_inv]
    _ = 2 * Real.pi *
          ((((inclusionNNtoZZ M : ℤ) : ℝ)) *
            (((inclusionNNtoZZ M : ℤ) : ℝ))⁻¹) := by ring
    _ = 2 * Real.pi * 1 := by rw [mul_inv_cancel₀ hMr]
    _ = 2 * Real.pi := by rw [mul_one]

/-- 本文 (3) の第一式: 零モードの負の位相は `1`。 -/
theorem integerMomentum_zero_mode_negative_phase (M : ℕ) (hM : 2 ≤ M) (j : ℤ) :
    Complex.exp ((-Complex.I) *
      (((((j : ℝ) * thetaInteger M (inclusionNNtoZZ M)) : ℝ) : ℂ))) = 1 := by
  have hθ := integerMomentum_theta_zero_mode M hM
  have hreal : (j : ℝ) * thetaInteger M (inclusionNNtoZZ M) =
      2 * Real.pi * (j : ℝ) := by
    rw [hθ]
    ring
  calc
    Complex.exp ((-Complex.I) *
        (((((j : ℝ) * thetaInteger M (inclusionNNtoZZ M)) : ℝ) : ℂ)))
        = Complex.exp ((-Complex.I) * (((2 * Real.pi * (j : ℝ) : ℝ) : ℂ))) := by rw [hreal]
    _ = 1 := exp_neg_I_two_pi_integer_eq_one j

/-- 本文 (3) の第二式: 零モードの正の位相も `1`。 -/
theorem integerMomentum_zero_mode_positive_phase (M : ℕ) (hM : 2 ≤ M) (j : ℤ) :
    Complex.exp (Complex.I *
      (((((j : ℝ) * thetaInteger M (inclusionNNtoZZ M)) : ℝ) : ℂ))) = 1 := by
  have hθ := integerMomentum_theta_zero_mode M hM
  have hreal : (j : ℝ) * thetaInteger M (inclusionNNtoZZ M) =
      2 * Real.pi * (j : ℝ) := by
    rw [hθ]
    ring
  have hneg : (((-j : ℤ) : ℝ)) = -(j : ℝ) := by push_cast; rfl
  have harg : (-Complex.I) * (((2 * Real.pi * ((-j : ℤ) : ℝ) : ℝ) : ℂ)) =
      Complex.I * (((2 * Real.pi * (j : ℝ) : ℝ) : ℂ)) := by
    calc
      (-Complex.I) * (((2 * Real.pi * ((-j : ℤ) : ℝ) : ℝ) : ℂ))
          = (-Complex.I) * (((-(2 * Real.pi * (j : ℝ)) : ℝ) : ℂ)) := by
            rw [hneg]
            rw [real_times_negation_is_negation_of_product]
      _ = (-Complex.I) * ((((-1 : ℝ) * (2 * Real.pi * (j : ℝ)) : ℝ) : ℂ)) := by
            rw [real_minus_one_times_is_negation]
      _ = (-Complex.I) * (((-1 : ℝ) : ℂ) * (((2 * Real.pi * (j : ℝ) : ℝ) : ℂ))) := by
            rw [← real_inclusion_mul]
      _ = (((-1 : ℝ) : ℂ) * Complex.I) * (((-1 : ℝ) : ℂ) * (((2 * Real.pi * (j : ℝ) : ℝ) : ℂ))) := by
            rw [complex_neg_eq_ofReal_neg_one_mul]
      _ = (((-1 : ℝ) : ℂ) * ((-1 : ℝ) : ℂ)) * (Complex.I * (((2 * Real.pi * (j : ℝ) : ℝ) : ℂ))) := by
            let z : ℂ := ((2 * Real.pi * (j : ℝ) : ℝ) : ℂ)
            let a : ℂ := ((-1 : ℝ) : ℂ)
            change (a * Complex.I) * (a * z) = (a * a) * (Complex.I * z)
            calc
              (a * Complex.I) * (a * z) = a * (Complex.I * (a * z)) :=
                complex_numbers_form_a_field_mul_assoc a Complex.I (a * z)
              _ = a * ((Complex.I * a) * z) := by
                rw [complex_numbers_form_a_field_mul_assoc Complex.I a z]
              _ = a * ((a * Complex.I) * z) := by
                rw [complex_numbers_form_a_field_mul_comm Complex.I a]
              _ = (a * (a * Complex.I)) * z := by
                rw [complex_numbers_form_a_field_mul_assoc a (a * Complex.I) z]
              _ = ((a * a) * Complex.I) * z := by
                rw [complex_numbers_form_a_field_mul_assoc a a Complex.I]
              _ = (a * a) * (Complex.I * z) :=
                complex_numbers_form_a_field_mul_assoc (a * a) Complex.I z
      _ = (1 : ℂ) * (Complex.I * (((2 * Real.pi * (j : ℝ) : ℝ) : ℂ))) := by
            let a : ℂ := ((-1 : ℝ) : ℂ)
            have ha : a = -(1 : ℂ) := by
              change ((-1 : ℝ) : ℂ) = -(1 : ℂ)
              rw [Complex.ofReal_neg, Complex.ofReal_one]
            have ha_add : a + 1 = 0 := by
              rw [ha, complex_numbers_form_a_field_add_comm]
              exact complex_numbers_form_a_field_add_neg 1
            have ha_zero : a * 0 = 0 := by
              have hdouble : a * 0 = a * 0 + a * 0 :=
                calc
                  a * 0 = a * (0 + 0) := by rw [complex_numbers_form_a_field_add_zero]
                  _ = a * 0 + a * 0 := complex_numbers_form_a_field_mul_add a 0 0
              calc
                a * 0 = a * 0 + 0 := (complex_numbers_form_a_field_add_zero _).symm
                _ = a * 0 + (a * 0 + -(a * 0)) := by
                  rw [complex_numbers_form_a_field_add_neg]
                _ = (a * 0 + a * 0) + -(a * 0) :=
                  (complex_numbers_form_a_field_add_assoc _ _ _).symm
                _ = a * 0 + -(a * 0) :=
                  congrArg (fun x : ℂ => x + -(a * 0)) hdouble.symm
                _ = 0 := complex_numbers_form_a_field_add_neg _
            have ha_mul : a * a + a = 0 := by
              calc
                a * a + a = a * a + a * 1 := by
                  rw [complex_numbers_form_a_field_mul_one]
                _ = a * (a + 1) :=
                  (complex_numbers_form_a_field_mul_add a a 1).symm
                _ = a * 0 := by rw [ha_add]
                _ = 0 := ha_zero
            have ha_square : a * a = 1 := by
              have heq : a * a + a = 1 + a := calc
                a * a + a = 0 := ha_mul
                _ = 1 + a := by
                  rw [ha]
                  exact (complex_numbers_form_a_field_add_neg 1).symm
              calc
                a * a = a * a + 0 := (complex_numbers_form_a_field_add_zero _).symm
                _ = a * a + (a + -a) := by
                  rw [complex_numbers_form_a_field_add_neg]
                _ = (a * a + a) + -a :=
                  (complex_numbers_form_a_field_add_assoc _ _ _).symm
                _ = (1 + a) + -a := by rw [heq]
                _ = 1 + (a + -a) := complex_numbers_form_a_field_add_assoc _ _ _
                _ = 1 + 0 := by rw [complex_numbers_form_a_field_add_neg]
                _ = 1 := complex_numbers_form_a_field_add_zero _
            change (a * a) * (Complex.I * _) = 1 * (Complex.I * _)
            rw [ha_square]
      _ = Complex.I * (((2 * Real.pi * (j : ℝ) : ℝ) : ℂ)) :=
            complex_numbers_form_a_field_one_mul _
  calc
    Complex.exp (Complex.I *
        (((((j : ℝ) * thetaInteger M (inclusionNNtoZZ M)) : ℝ) : ℂ)))
        = Complex.exp (Complex.I * (((2 * Real.pi * (j : ℝ) : ℝ) : ℂ))) := by rw [hreal]
    _ = Complex.exp ((-Complex.I) * (((2 * Real.pi * ((-j : ℤ) : ℝ) : ℝ) : ℂ))) := by rw [harg]
    _ = 1 := exp_neg_I_two_pi_integer_eq_one (-j)

end Ising2D

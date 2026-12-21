import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimExpOfIPiIsMinusOne
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimScalarExpProductAndZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimMinusOneTimesMinusOneIsOneInCC
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexTimesZeroIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealTimesZeroIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealSumOfTwoEqualTermsIsTwice
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesSum
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexNumbers
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimInclusionOfIntegersIntoRealNumbers

namespace Ising2D

/-- **人手 `exp_of_i_two_pi_integer_is_one`**: `exp(i2πn)=1` を整数の正負について指数法則から示す。 -/
theorem exp_of_i_two_pi_integer_is_one (n : ℤ) :
    Complex.exp (Complex.I * ((2 * Real.pi * (n : ℝ) : ℝ) : ℂ)) = 1 := by
  have htwo : Complex.exp (Complex.I * ((2 * Real.pi : ℝ) : ℂ)) = 1 := by
    calc
      Complex.exp (Complex.I * ((2 * Real.pi : ℝ) : ℂ))
          = Complex.exp (Complex.I * ((Real.pi + Real.pi : ℝ) : ℂ)) := by
              rw [real_sum_of_two_equal_terms_is_twice]
      _ = Complex.exp (Complex.I * ((Real.pi : ℂ) + (Real.pi : ℂ))) := by
              rw [real_inclusion_add]
      _ = Complex.exp (Complex.I * (Real.pi : ℂ) + Complex.I * (Real.pi : ℂ)) := by
              rw [complex_numbers_form_a_field_mul_add]
      _ = Complex.exp (Complex.I * (Real.pi : ℂ)) * Complex.exp (Complex.I * (Real.pi : ℂ)) :=
        (complex_scalar_exp_product _ _).symm
      _ = (-1 : ℂ) * (-1 : ℂ) := by rw [exp_of_i_pi_is_minus_one]
      _ = 1 := by simpa only [Complex.ofReal_neg, Complex.ofReal_one] using complex_minus_one_mul_minus_one
  let phase (k : ℤ) : ℂ := Complex.I * ((2 * Real.pi * (k : ℝ) : ℝ) : ℂ)
  have hnonneg : ∀ m : ℕ, Complex.exp (phase (m : ℤ)) = 1 := by
    intro m
    induction m with
    | zero =>
        calc
          Complex.exp (phase ((0 : ℕ) : ℤ))
              = Complex.exp (Complex.I * ((2 * Real.pi * ((0 : ℤ) : ℝ) : ℝ) : ℂ)) := rfl
          _ = Complex.exp (Complex.I * ((2 * Real.pi * (0 : ℝ) : ℝ) : ℂ)) := by
                rw [inclusion_zz_to_rr_zero_intCast]
          _ = Complex.exp (Complex.I * ((0 : ℝ) : ℂ)) := by rw [real_times_zero_is_zero]
          _ = Complex.exp (Complex.I * (0 : ℂ)) := by rw [← complex_zero_eq_ofReal_zero]
          _ = Complex.exp 0 := by rw [complex_times_zero_is_zero]
          _ = 1 := complex_scalar_exp_zero
    | succ m ih =>
        have hphase : phase (((m + 1 : ℕ) : ℤ)) = phase (m : ℤ) +
            Complex.I * ((2 * Real.pi : ℝ) : ℂ) := by
          change Complex.I * ((2 * Real.pi * ((((m + 1 : ℕ) : ℤ) : ℝ)) : ℝ) : ℂ) =
            Complex.I * ((2 * Real.pi * (((m : ℤ) : ℝ)) : ℝ) : ℂ) +
              Complex.I * ((2 * Real.pi : ℝ) : ℂ)
          rw [show (((m + 1 : ℕ) : ℤ) : ℝ) = ((((m : ℤ) + 1 : ℤ) : ℝ)) by norm_cast,
            inclusion_zz_to_rr_of_successor]
          rw [show 2 * Real.pi * (((m : ℤ) : ℝ) + 1) =
            2 * Real.pi * ((m : ℤ) : ℝ) + 2 * Real.pi by ring,
            ← real_inclusion_add, complex_numbers_form_a_field_mul_add]
        calc
          Complex.exp (phase (((m + 1 : ℕ) : ℤ)))
              = Complex.exp (phase (m : ℤ) + Complex.I * ((2 * Real.pi : ℝ) : ℂ)) := by rw [hphase]
          _ = Complex.exp (phase (m : ℤ)) * Complex.exp (Complex.I * ((2 * Real.pi : ℝ) : ℂ)) :=
                (complex_scalar_exp_product _ _).symm
          _ = 1 * 1 := by rw [ih, htwo]
          _ = 1 := complex_numbers_form_a_field_one_mul _
  change Complex.exp (phase n) = 1
  cases n with
  | ofNat m => exact hnonneg m
  | negSucc m =>
      let k : ℤ := ((m + 1 : ℕ) : ℤ)
      have hneg : (Int.negSucc m : ℤ) = -k := by
        simp only [k, Int.natCast_add, Int.natCast_one]
        omega
      have hcast : (((Int.negSucc m : ℤ) : ℝ)) = -((k : ℤ) : ℝ) := by
        calc
          ((Int.negSucc m : ℤ) : ℝ) = inclusionZZtoRR (Int.negSucc m) :=
            (inclusionZZtoRR_eq_intCast _).symm
          _ = -inclusionZZtoRR k := rfl
          _ = -((k : ℤ) : ℝ) := by rw [inclusionZZtoRR_eq_intCast]
      have hsum : phase (Int.negSucc m) + phase k = 0 := by
        calc
          phase (Int.negSucc m) + phase k
              = Complex.I * ((2 * Real.pi * ((Int.negSucc m : ℤ) : ℝ) : ℝ) : ℂ) +
                  Complex.I * ((2 * Real.pi * (k : ℝ) : ℝ) : ℂ) := rfl
          _ = Complex.I * (((2 * Real.pi * ((Int.negSucc m : ℤ) : ℝ) : ℝ) : ℂ) +
                  ((2 * Real.pi * (k : ℝ) : ℝ) : ℂ)) :=
                (complex_numbers_form_a_field_mul_add _ _ _).symm
          _ = Complex.I * ((2 * Real.pi * ((Int.negSucc m : ℤ) : ℝ) +
                  2 * Real.pi * (k : ℝ) : ℝ) : ℂ) := by rw [real_inclusion_add]
          _ = Complex.I * ((2 * Real.pi * (((Int.negSucc m : ℤ) : ℝ) + (k : ℝ)) : ℝ) : ℂ) := by ring
          _ = Complex.I * ((2 * Real.pi * (-(k : ℝ) + (k : ℝ)) : ℝ) : ℂ) := by rw [hcast]
          _ = Complex.I * ((2 * Real.pi * (0 : ℝ) : ℝ) : ℂ) := by rw [neg_add_cancel]
          _ = Complex.I * ((0 : ℝ) : ℂ) := by rw [real_times_zero_is_zero]
          _ = Complex.I * (0 : ℂ) := by rw [← complex_zero_eq_ofReal_zero]
          _ = 0 := complex_times_zero_is_zero _
      have hk : Complex.exp (phase k) = 1 := by simpa [k] using hnonneg (m + 1)
      calc
        Complex.exp (phase (Int.negSucc m))
            = Complex.exp (phase (Int.negSucc m)) * 1 :=
                (complex_numbers_form_a_field_mul_one _).symm
        _ = Complex.exp (phase (Int.negSucc m)) * Complex.exp (phase k) := by rw [hk]
        _ = Complex.exp (phase (Int.negSucc m) + phase k) := complex_scalar_exp_product _ _
        _ = Complex.exp 0 := by rw [hsum]
        _ = 1 := complex_scalar_exp_zero

end Ising2D

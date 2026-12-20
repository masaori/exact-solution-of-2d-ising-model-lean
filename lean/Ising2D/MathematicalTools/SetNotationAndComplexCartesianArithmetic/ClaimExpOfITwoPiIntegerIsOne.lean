/- 本文 `exp_of_i_two_pi_integer_is_one` の具体版。 -/
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimExpOfIPiIsMinusOne
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexTimesZeroIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimMinusOneTimesMinusOneIsOneInCC
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealSumOfTwoEqualTermsIsTwice
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealTimesZeroIsZero
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesSum
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimScalarExpProductAndZero
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimInclusionOfIntegersIntoRealNumbers

namespace Ising2D

/-- 本文の準備: `exp(i(2π)_ℂ) = 1_ℂ`。 -/
private theorem exp_of_i_two_pi_is_one :
    Complex.exp (Complex.I * (((2 : ℝ) * Real.pi : ℝ) : ℂ)) = 1 := by
  calc
    Complex.exp (Complex.I * (((2 : ℝ) * Real.pi : ℝ) : ℂ))
        = Complex.exp (Complex.I * (((Real.pi + Real.pi : ℝ) : ℝ) : ℂ)) := by
          rw [real_sum_of_two_equal_terms_is_twice]
    _ = Complex.exp (Complex.I * ((Real.pi : ℂ) + (Real.pi : ℂ))) := by
          rw [real_inclusion_add]
    _ = Complex.exp (Complex.I * (Real.pi : ℂ) + Complex.I * (Real.pi : ℂ)) := by
          rw [complex_numbers_form_a_field_mul_add]
    _ = Complex.exp (Complex.I * (Real.pi : ℂ)) * Complex.exp (Complex.I * (Real.pi : ℂ)) :=
          (complex_scalar_exp_product _ _).symm
    _ = (-1 : ℂ) * (-1 : ℂ) := by rw [exp_of_i_pi_is_minus_one]
    _ = 1 := by simpa only [Complex.ofReal_neg, Complex.ofReal_one] using complex_minus_one_mul_minus_one

/-- 本文 `exp_of_i_two_pi_integer_is_one`。非負整数の帰納法の後、負整数を正の整数に戻す。 -/
theorem exp_of_i_two_pi_integer_is_one (n : ℤ) :
    Complex.exp (Complex.I * (((2 : ℝ) * Real.pi * (n : ℝ) : ℝ) : ℂ)) = 1 := by
  have hnonneg : ∀ m : ℕ,
      Complex.exp (Complex.I * (((2 : ℝ) * Real.pi * (m : ℝ) : ℝ) : ℂ)) = 1 := by
    intro m
    induction m with
    | zero =>
        calc
          Complex.exp (Complex.I * (((2 : ℝ) * Real.pi * ((0 : ℕ) : ℝ) : ℝ) : ℂ))
              = Complex.exp (Complex.I * (((2 : ℝ) * Real.pi * 0 : ℝ) : ℂ)) := by
                  rw [Nat.cast_zero]
          _ = Complex.exp (Complex.I * ((0 : ℝ) : ℂ)) := by
                rw [real_times_zero_is_zero]
          _ = Complex.exp (Complex.I * (0 : ℂ)) := rfl
          _ = Complex.exp 0 := by rw [complex_times_zero_is_zero]
          _ = 1 := complex_scalar_exp_zero
    | succ m ih =>
        calc
          Complex.exp (Complex.I * (((2 : ℝ) * Real.pi * ((m + 1 : ℕ) : ℝ) : ℝ) : ℂ))
              = Complex.exp (Complex.I * (((2 : ℝ) * Real.pi * ((m : ℝ) + 1) : ℝ) : ℂ)) := by
                  have hsucc : (((m + 1 : ℕ) : ℝ)) = (m : ℝ) + 1 := by
                    calc
                      (((m + 1 : ℕ) : ℝ)) = (((m : ℤ) + 1 : ℤ) : ℝ) := by norm_cast
                      _ = ((m : ℤ) : ℝ) + 1 := inclusion_zz_to_rr_of_successor (m : ℤ)
                      _ = (m : ℝ) + 1 := by norm_cast
                  exact congrArg
                    (fun x : ℝ => Complex.exp (Complex.I * (((2 : ℝ) * Real.pi * x : ℝ) : ℂ))) hsucc
          _ = Complex.exp (Complex.I * ((((2 : ℝ) * Real.pi * (m : ℝ)) + (2 : ℝ) * Real.pi * 1 : ℝ) : ℂ)) := by
                rw [mul_add]
          _ = Complex.exp (Complex.I * ((((2 : ℝ) * Real.pi * (m : ℝ)) + (2 : ℝ) * Real.pi : ℝ) : ℂ)) := by
                rw [mul_one]
          _ = Complex.exp (Complex.I * (((2 : ℝ) * Real.pi * (m : ℝ) : ℝ) : ℂ) +
                Complex.I * (((2 : ℝ) * Real.pi : ℝ) : ℂ)) := by
                rw [← real_inclusion_add, complex_numbers_form_a_field_mul_add]
          _ = Complex.exp (Complex.I * (((2 : ℝ) * Real.pi * (m : ℝ) : ℝ) : ℂ)) *
                Complex.exp (Complex.I * (((2 : ℝ) * Real.pi : ℝ) : ℂ)) :=
                (complex_scalar_exp_product _ _).symm
          _ = 1 * Complex.exp (Complex.I * (((2 : ℝ) * Real.pi : ℝ) : ℂ)) := by rw [ih]
          _ = 1 * 1 := by rw [exp_of_i_two_pi_is_one]
          _ = 1 := complex_numbers_form_a_field_one_mul 1
  cases n with
  | ofNat m => simpa using hnonneg m
  | negSucc m =>
      let u : ℂ := Complex.I * (((2 : ℝ) * Real.pi * ((Int.negSucc m : ℤ) : ℝ) : ℝ) : ℂ)
      let v : ℂ := Complex.I * (((2 : ℝ) * Real.pi * ((m + 1 : ℕ) : ℝ) : ℝ) : ℂ)
      have hv : Complex.exp v = 1 := hnonneg (m + 1)
      have hneg : ((Int.negSucc m : ℤ) : ℝ) = -((m + 1 : ℕ) : ℝ) := by
        calc
          ((Int.negSucc m : ℤ) : ℝ) = ((-((m + 1 : ℕ) : ℤ) : ℤ) : ℝ) := by
            simp only [Int.negSucc_eq, Nat.cast_add, Nat.cast_one]
          _ = inclusionZZtoRR (-((m + 1 : ℕ) : ℤ)) :=
            (inclusionZZtoRR_eq_intCast _).symm
          _ = -inclusionZZtoRR ((m + 1 : ℕ) : ℤ) := rfl
          _ = -((((m + 1 : ℕ) : ℤ) : ℝ)) := by rw [inclusionZZtoRR_eq_intCast]
          _ = -((m + 1 : ℕ) : ℝ) := by norm_cast
      have huv : u + v = 0 := by
        calc
          u + v = Complex.I * (((2 : ℝ) * Real.pi * ((Int.negSucc m : ℤ) : ℝ) : ℝ) : ℂ) +
                Complex.I * (((2 : ℝ) * Real.pi * ((m + 1 : ℕ) : ℝ) : ℝ) : ℂ) := rfl
          _ = Complex.I * (((((2 : ℝ) * Real.pi * ((Int.negSucc m : ℤ) : ℝ) : ℝ) : ℂ) +
                (((2 : ℝ) * Real.pi * ((m + 1 : ℕ) : ℝ) : ℝ) : ℂ))) :=
                (complex_numbers_form_a_field_mul_add _ _ _).symm
          _ = Complex.I * (((2 : ℝ) * Real.pi * ((Int.negSucc m : ℤ) : ℝ) +
                (2 : ℝ) * Real.pi * ((m + 1 : ℕ) : ℝ) : ℝ) : ℂ) := by
                rw [real_inclusion_add]
          _ = Complex.I * (((2 : ℝ) * Real.pi *
                (((Int.negSucc m : ℤ) : ℝ) + ((m + 1 : ℕ) : ℝ)) : ℝ) : ℂ) := by
                rw [mul_add]
          _ = Complex.I * (((2 : ℝ) * Real.pi *
                (-((m + 1 : ℕ) : ℝ) + ((m + 1 : ℕ) : ℝ)) : ℝ) : ℂ) := by rw [hneg]
          _ = Complex.I * (((2 : ℝ) * Real.pi * 0 : ℝ) : ℂ) := by rw [neg_add_cancel]
          _ = Complex.I * ((0 : ℝ) : ℂ) := by rw [real_times_zero_is_zero]
          _ = Complex.I * (0 : ℂ) := rfl
          _ = 0 := complex_times_zero_is_zero Complex.I
      calc
        Complex.exp (Complex.I * (((2 : ℝ) * Real.pi * ((Int.negSucc m : ℤ) : ℝ) : ℝ) : ℂ))
            = Complex.exp u := rfl
        _ = Complex.exp u * 1 := (complex_numbers_form_a_field_mul_one _).symm
        _ = Complex.exp u * Complex.exp v := by rw [hv]
        _ = Complex.exp (u + v) := complex_scalar_exp_product u v
        _ = Complex.exp 0 := by rw [huv]
        _ = 1 := complex_scalar_exp_zero

end Ising2D

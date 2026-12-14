/- 本文 `exp_of_i_pi_is_minus_one` の具体版。 -/
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexTimesZeroIsZero
import Mathlib.Analysis.SpecialFunctions.Trigonometric.Basic

namespace Ising2D

/-- 本文の Euler の公式、`cos π = -1`、`sin π = 0` の五段。 -/
theorem exp_of_i_pi_is_minus_one : Complex.exp (Complex.I * (Real.pi : ℂ)) = -1 := by
  calc
    Complex.exp (Complex.I * (Real.pi : ℂ))
        = ((Real.cos Real.pi : ℝ) : ℂ) + Complex.I * ((Real.sin Real.pi : ℝ) : ℂ) := by
          rw [mul_comm Complex.I, Complex.exp_mul_I, ← Complex.ofReal_cos,
            ← Complex.ofReal_sin, mul_comm _ Complex.I]
    _ = -1 + Complex.I * ((Real.sin Real.pi : ℝ) : ℂ) := by rw [Real.cos_pi]; norm_num
    _ = -1 + Complex.I * 0 := by rw [Real.sin_pi]; rfl
    _ = -1 + 0 := by rw [complex_times_zero_is_zero]
    _ = -1 := complex_numbers_form_a_field_add_zero (-1)

end Ising2D

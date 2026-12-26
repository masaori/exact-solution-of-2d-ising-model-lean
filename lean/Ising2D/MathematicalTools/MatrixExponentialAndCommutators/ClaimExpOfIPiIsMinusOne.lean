import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.TheoremRealCosSinAndPiUsedWithoutProof
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexTimesZeroIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField

namespace Ising2D

/-- **人手 `exp_of_i_pi_is_minus_one`**: Euler の公式と余弦・正弦の π での値。 -/
theorem exp_of_i_pi_is_minus_one :
    Complex.exp (Complex.I * (Real.pi : ℂ)) = -1 := by
  calc
    Complex.exp (Complex.I * (Real.pi : ℂ))
        = (Real.cos Real.pi : ℂ) + Complex.I * (Real.sin Real.pi : ℂ) :=
          imported_real_euler Real.pi
    _ = (-1 : ℂ) + Complex.I * (Real.sin Real.pi : ℂ) := by
          rw [imported_real_cos_pi, Complex.ofReal_neg, Complex.ofReal_one]
    _ = (-1 : ℂ) + Complex.I * (0 : ℂ) := by
          rw [imported_real_sin_pi, Complex.ofReal_zero]
    _ = (-1 : ℂ) + 0 := by
          rw [complex_times_zero_is_zero]
    _ = -1 := complex_numbers_form_a_field_add_zero _

end Ising2D

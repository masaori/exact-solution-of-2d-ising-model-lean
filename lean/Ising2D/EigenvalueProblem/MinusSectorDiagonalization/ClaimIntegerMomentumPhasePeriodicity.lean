/-
本文 `exp_of_negative_i_two_pi_integer_is_one` と
`integer_momentum_phase_periodicity` の具体版。
-/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.DefinitionIntegerMomentumFourier
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimExpOfNegativeIRealAsCosMinusISin
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexTimesZeroIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimEulerFormulaCosSin

namespace Ising2D

/-- 本文 `exp_of_negative_i_two_pi_integer_is_one`: 整数回転の位相。 -/
theorem exp_neg_I_two_pi_integer_eq_one (n : ℤ) :
    Complex.exp ((-Complex.I) * (((2 * Real.pi * (n : ℝ) : ℝ) : ℂ))) = 1 := by
  calc
    Complex.exp ((-Complex.I) * (((2 * Real.pi * (n : ℝ) : ℝ) : ℂ)))
        = Complex.exp (-(Complex.I * (((2 * Real.pi * (n : ℝ) : ℝ) : ℂ)))) := by
          rw [neg_I_mul_eq_neg_of_I_mul]
    _ = ((Real.cos (2 * Real.pi * (n : ℝ)) : ℝ) : ℂ) -
          Complex.I * ((Real.sin (2 * Real.pi * (n : ℝ)) : ℝ) : ℂ) :=
            exp_neg_I_mul_real_eq_cos_sub_I_mul_sin _
    _ = ((1 : ℝ) : ℂ) -
          Complex.I * ((Real.sin (2 * Real.pi * (n : ℝ)) : ℝ) : ℂ) := by
            rw [mul_comm (2 * Real.pi) (n : ℝ), Real.cos_int_mul_two_pi]
    _ = ((1 : ℝ) : ℂ) - Complex.I * ((0 : ℝ) : ℂ) := by
          rw [show 2 * Real.pi * (n : ℝ) = ((2 * n : ℤ) : ℝ) * Real.pi by
            push_cast
            ring, Real.sin_int_mul_pi]
    _ = (1 : ℂ) - Complex.I * 0 := rfl
    _ = (1 : ℂ) - 0 := by rw [complex_times_zero_is_zero]
    _ = (1 : ℂ) + (-0) := by rw [sub_eq_add_neg]
    _ = (1 : ℂ) + (-1 : ℂ) * 0 := by rw [neg_one_mul]
    _ = (1 : ℂ) + 0 := by rw [complex_times_zero_is_zero]
    _ = (1 : ℂ) := by rw [add_zero]

/-- 本文 `integer_momentum_phase_periodicity`: 整数運動量の位相は一周期で 1。 -/
theorem integerMomentum_phase_periodicity (r : ℕ) (μ : ℤ) :
    Complex.exp ((-Complex.I) *
      (((((inclusionNNtoZZ (r + 2) : ℤ) : ℝ) * thetaInteger (r + 2) μ : ℝ) : ℂ))) = 1 := by
  have hM : (((inclusionNNtoZZ (r + 2) : ℤ) : ℝ)) ≠ 0 := by
    rw [inclusionNNtoZZ_eq_natCast]
    exact Nat.cast_ne_zero.mpr (by omega)
  have hθ : (((inclusionNNtoZZ (r + 2) : ℤ) : ℝ)) * thetaInteger (r + 2) μ =
      2 * Real.pi * (μ : ℝ) := by
    calc
      (((inclusionNNtoZZ (r + 2) : ℤ) : ℝ)) * thetaInteger (r + 2) μ
          = (((inclusionNNtoZZ (r + 2) : ℤ) : ℝ)) *
              ((2 * Real.pi * (μ : ℝ)) / (((inclusionNNtoZZ (r + 2) : ℤ) : ℝ))) := rfl
      _ = (((inclusionNNtoZZ (r + 2) : ℤ) : ℝ)) *
          ((2 * Real.pi * (μ : ℝ)) * (((inclusionNNtoZZ (r + 2) : ℤ) : ℝ))⁻¹) := by
            rw [div_eq_mul_inv]
      _ = (2 * Real.pi * (μ : ℝ)) *
          ((((inclusionNNtoZZ (r + 2) : ℤ) : ℝ)) *
            (((inclusionNNtoZZ (r + 2) : ℤ) : ℝ))⁻¹) := by ring
      _ = (2 * Real.pi * (μ : ℝ)) * 1 := by rw [mul_inv_cancel₀ hM]
      _ = 2 * Real.pi * (μ : ℝ) := by rw [mul_one]
  calc
    Complex.exp ((-Complex.I) *
        (((((inclusionNNtoZZ (r + 2) : ℤ) : ℝ) * thetaInteger (r + 2) μ : ℝ) : ℂ)))
        = Complex.exp ((-Complex.I) * (((2 * Real.pi * (μ : ℝ) : ℝ) : ℂ))) := by
          rw [hθ]
    _ = 1 := exp_neg_I_two_pi_integer_eq_one μ

end Ising2D

/-
本文 `exp_of_negative_i_two_pi_integer_is_one` と
`integer_momentum_phase_periodicity` の具体版。
-/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.DefinitionIntegerMomentumFourier
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimExpOfNegativeIRealAsCosMinusISin
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexTimesZeroIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimEulerFormulaCosSin
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimITimesNegatedRealIsNegationOfITimes
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealTimesNegationIsNegationOfProduct
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionRealDifference
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimExpOfITwoPiIntegerIsOne
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimInclusionOfIntegersIntoRealNumbers

namespace Ising2D

/-- 本文 `exp_of_negative_i_two_pi_integer_is_one`: 整数回転の位相。 -/
theorem exp_neg_I_two_pi_integer_eq_one (n : ℤ) :
    Complex.exp ((-Complex.I) * (((2 * Real.pi * (n : ℝ) : ℝ) : ℂ))) = 1 := by
  -- 準備: `(-n)_ℝ = -(n_ℝ)`
  have hneg : (((-n : ℤ) : ℝ)) = -((n : ℤ) : ℝ) :=
    calc (((-n : ℤ) : ℝ))
        = (((0 - n : ℤ) : ℝ)) := by rw [zero_sub]
                                  -- `def_theta_tilde` の `a_ℝ := ι(a)` と ℤ で `-n = 0_ℤ - n`
      _ = ((0 : ℤ) : ℝ) - ((n : ℤ) : ℝ) := inclusion_zz_to_rr_preserves_difference 0 n
                                  -- `inclusion_zz_to_rr_preserves_difference`（`a → 0_ℤ`, `b → n`）
      _ = 0 - ((n : ℤ) : ℝ) := by rw [inclusion_zz_to_rr_zero_intCast]
                                  -- `inclusion_zz_to_rr` の `ι(0_ℤ) := 0_ℝ`
      _ = 0 + -((n : ℤ) : ℝ) := real_sub_eq_add_neg _ _
                                  -- `def_real_difference`（`y → 0_ℝ`, `z → n_ℝ`）
      _ = -((n : ℤ) : ℝ) := zero_add _
                                  -- `0_ℝ` は ℝ の加法の単位元（`set_and_algebra_notation`）
  calc
    Complex.exp ((-Complex.I) * (((2 * Real.pi * (n : ℝ) : ℝ) : ℂ)))
        = Complex.exp (-(Complex.I * (((2 * Real.pi * (n : ℝ) : ℝ) : ℂ)))) := by
          rw [neg_I_mul_eq_neg_of_I_mul]
          -- `negative_i_times_complex_is_negation_of_i_times`（`z → (2πn_ℝ)_ℂ`）
    _ = Complex.exp (Complex.I * (((-(2 * Real.pi * (n : ℝ)) : ℝ) : ℂ))) := by
          rw [I_mul_real_neg_eq_neg_I_mul]
          -- `i_times_negated_real_is_negation_of_i_times`（`θ → 2πn_ℝ`）を右辺から左辺へ
    _ = Complex.exp (Complex.I * (((2 * Real.pi * (-((n : ℤ) : ℝ)) : ℝ) : ℂ))) := by
          rw [real_times_negation_is_negation_of_product]
          -- `real_times_negation_is_negation_of_product`（`x → 2π`, `t → n_ℝ`）を右辺から左辺へ
    _ = Complex.exp (Complex.I * (((2 * Real.pi * (((-n : ℤ) : ℝ)) : ℝ) : ℂ))) := by
          rw [hneg]
          -- 準備の `(-n)_ℝ = -(n_ℝ)` を右辺から左辺へ
          -- 本文の次の行（`def_theta_tilde` の `a_ℝ := ι(a)`（`a → -n`））は、Lean では同じ式なので要らない
    _ = 1 := exp_of_i_two_pi_integer_is_one (-n)
          -- `exp_of_i_two_pi_integer_is_one`（`n → -n`）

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

/- 本文 `conjugate_index_of_hat_Z_Y` の角度の主張の具体版。 -/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.DefinitionIntegerMomentumFourier
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimInclusionOfIntegersIntoRealNumbers
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionRealDifference
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealTimesNegationIsNegationOfProduct
namespace Ising2D

/-- 本文 (1): `θ_{M-μ}=2π-θ_μ`。 -/
theorem thetaInteger_conjugate (M : ℕ) (hM : 2 ≤ M) (μ : ℤ) :
    thetaInteger M ((M : ℤ) - μ) = 2 * Real.pi - thetaInteger M μ := by
  have hMR : (((inclusionNNtoZZ M : ℤ) : ℝ)) ≠ 0 := by
    rw [inclusionNNtoZZ_eq_natCast]
    exact Nat.cast_ne_zero.mpr (by omega)
  calc
    thetaInteger M ((M : ℤ) - μ)
        = 2 * Real.pi * (((((M : ℤ) - μ : ℤ) : ℝ))) /
            (((inclusionNNtoZZ M : ℤ) : ℝ)) := rfl
    _ = 2 * Real.pi * ((((M : ℤ) : ℝ) + (-(μ : ℝ)))) /
            (((inclusionNNtoZZ M : ℤ) : ℝ)) := by
              rw [inclusion_zz_to_rr_preserves_difference]
              rw [real_sub_eq_add_neg]
    _ = (2 * Real.pi * (((M : ℤ) : ℝ) + (-(μ : ℝ)))) *
            (((inclusionNNtoZZ M : ℤ) : ℝ))⁻¹ := by rw [div_eq_mul_inv]
    _ = (2 * Real.pi * ((M : ℤ) : ℝ) + 2 * Real.pi * (-(μ : ℝ))) *
            (((inclusionNNtoZZ M : ℤ) : ℝ))⁻¹ := by rw [mul_add]
    _ = (2 * Real.pi * ((M : ℤ) : ℝ)) *
            (((inclusionNNtoZZ M : ℤ) : ℝ))⁻¹ +
          (2 * Real.pi * (-(μ : ℝ))) *
            (((inclusionNNtoZZ M : ℤ) : ℝ))⁻¹ := by rw [add_mul]
    _ = 2 * Real.pi *
          (((M : ℤ) : ℝ) * (((inclusionNNtoZZ M : ℤ) : ℝ))⁻¹) +
          (-(2 * Real.pi * (μ : ℝ))) *
            (((inclusionNNtoZZ M : ℤ) : ℝ))⁻¹ := by
          rw [mul_assoc, real_times_negation_is_negation_of_product]
    _ = 2 * Real.pi * 1 +
          (-(2 * Real.pi * (μ : ℝ))) *
            (((inclusionNNtoZZ M : ℤ) : ℝ))⁻¹ := by
          have hnat : (M : ℝ) ≠ 0 := Nat.cast_ne_zero.mpr (by omega)
          simp only [inclusionNNtoZZ_eq_natCast, Int.cast_natCast]
          rw [mul_inv_cancel₀ hnat]
    _ = 2 * Real.pi +
          -((2 * Real.pi * (μ : ℝ)) *
            (((inclusionNNtoZZ M : ℤ) : ℝ))⁻¹) := by
              rw [real_negation_times_is_negation_of_product, mul_one]
    _ = 2 * Real.pi + -(2 * Real.pi * (μ : ℝ) /
            (((inclusionNNtoZZ M : ℤ) : ℝ))) := by rw [div_eq_mul_inv]
    _ = 2 * Real.pi + -thetaInteger M μ := rfl
    _ = 2 * Real.pi - thetaInteger M μ := by rw [sub_eq_add_neg]

end Ising2D

/-
本文 `integer_momentum_special_values` の具体版。
-/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.DefinitionIntegerMomentumIndexSet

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

/-- 本文 (2): `M=2m` のときの角は `π`。 -/
theorem integerMomentum_theta_pi_mode (M : ℕ) (hM : 2 ≤ M) (m : ℤ)
    (hEven : (inclusionNNtoZZ M : ℤ) = 2 * m) :
    thetaInteger M m = Real.pi := by
  have hMr : (((inclusionNNtoZZ M : ℤ) : ℝ)) ≠ 0 := by
    rw [inclusionNNtoZZ_eq_natCast]
    exact Nat.cast_ne_zero.mpr (by omega)
  have hcast : (((inclusionNNtoZZ M : ℤ) : ℝ)) = 2 * (m : ℝ) := by
    rw [hEven]
    push_cast
    ring
  have hmr : (m : ℝ) ≠ 0 := by
    intro hm
    rw [hcast, hm, mul_zero] at hMr
    exact hMr rfl
  calc
    thetaInteger M m
        = (2 * Real.pi * (m : ℝ)) /
            (((inclusionNNtoZZ M : ℤ) : ℝ)) := rfl
    _ = (2 * Real.pi * (m : ℝ)) / (2 * (m : ℝ)) := by rw [hcast]
    _ = (2 * Real.pi * (m : ℝ)) * (2 * (m : ℝ))⁻¹ := by rw [div_eq_mul_inv]
    _ = (2 * Real.pi * (m : ℝ)) * ((2 : ℝ)⁻¹ * (m : ℝ)⁻¹) := by
      rw [mul_inv_rev]
      ring
    _ = Real.pi * (2 * (2 : ℝ)⁻¹) * ((m : ℝ) * (m : ℝ)⁻¹) := by ring
    _ = Real.pi * 1 * 1 := by rw [mul_inv_cancel₀ (by norm_num : (2 : ℝ) ≠ 0), mul_inv_cancel₀ hmr]
    _ = Real.pi := by ring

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
            ring
      _ = (-Complex.I) * ((((-1 : ℝ) * (2 * Real.pi * (j : ℝ)) : ℝ) : ℂ)) := by ring
      _ = (-Complex.I) * ((-1 : ℂ) * (((2 * Real.pi * (j : ℝ) : ℝ) : ℂ))) := by
            push_cast
            rfl
      _ = ((-1 : ℂ) * Complex.I) * ((-1 : ℂ) * (((2 * Real.pi * (j : ℝ) : ℝ) : ℂ))) := by ring
      _ = ((-1 : ℂ) * (-1 : ℂ)) * (Complex.I * (((2 * Real.pi * (j : ℝ) : ℝ) : ℂ))) := by ring
      _ = (1 : ℂ) * (Complex.I * (((2 * Real.pi * (j : ℝ) : ℝ) : ℂ))) := by ring
      _ = Complex.I * (((2 * Real.pi * (j : ℝ) : ℝ) : ℂ)) := by rw [one_mul]
  calc
    Complex.exp (Complex.I *
        (((((j : ℝ) * thetaInteger M (inclusionNNtoZZ M)) : ℝ) : ℂ)))
        = Complex.exp (Complex.I * (((2 * Real.pi * (j : ℝ) : ℝ) : ℂ))) := by rw [hreal]
    _ = Complex.exp ((-Complex.I) * (((2 * Real.pi * ((-j : ℤ) : ℝ) : ℝ) : ℂ))) := by rw [harg]
    _ = 1 := exp_neg_I_two_pi_integer_eq_one (-j)

end Ising2D

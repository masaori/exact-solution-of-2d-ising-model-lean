/-
参照用ノート「零モードと整数運動量の特別値」から移した、偶数列幅での π モード。
最終定理の証明経路では使わない。
-/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.DefinitionIntegerMomentumIndexSet

namespace Ising2D

/-- `M=2m` のときの角は `π`。 -/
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

end Ising2D

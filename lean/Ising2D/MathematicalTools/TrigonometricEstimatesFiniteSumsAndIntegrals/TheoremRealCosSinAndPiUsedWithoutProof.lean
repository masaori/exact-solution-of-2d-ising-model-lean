import Mathlib.Analysis.SpecialFunctions.Trigonometric.Bounds
import Mathlib.Analysis.Real.Pi.Bounds

namespace Ising2D

/-- **人手 `real_cos_sin_and_pi_used_without_proof`**: Euler の公式。 -/
theorem imported_real_euler (θ : ℝ) :
    Complex.exp (Complex.I * (θ : ℂ)) = (Real.cos θ : ℂ) + Complex.I * (Real.sin θ : ℂ) := by
  calc
    _ = Complex.cos (θ : ℂ) + Complex.sin (θ : ℂ) * Complex.I := by
      rw [mul_comm Complex.I (θ : ℂ)]
      exact Complex.exp_mul_I _
    _ = _ := by rw [← Complex.ofReal_cos, ← Complex.ofReal_sin, mul_comm (Real.sin θ : ℂ) Complex.I]

/-- **人手 `real_cos_sin_and_pi_used_without_proof`**: 偶奇性。 -/
theorem imported_real_cos_neg (θ : ℝ) : Real.cos (-θ) = Real.cos θ := Real.cos_neg θ

theorem imported_real_sin_neg (θ : ℝ) : Real.sin (-θ) = -Real.sin θ := Real.sin_neg θ

/-- **人手 `real_cos_sin_and_pi_used_without_proof`**: 2π 周期性。 -/
theorem imported_real_cos_period (θ : ℝ) (k : ℤ) :
    Real.cos (θ + 2 * Real.pi * (k : ℝ)) = Real.cos θ := by
  convert Real.cos_add_int_mul_two_pi θ k using 1 <;> ring

theorem imported_real_sin_period (θ : ℝ) (k : ℤ) :
    Real.sin (θ + 2 * Real.pi * (k : ℝ)) = Real.sin θ := by
  convert Real.sin_add_int_mul_two_pi θ k using 1 <;> ring

/-- **人手 `real_cos_sin_and_pi_used_without_proof`**: 零角での値。 -/
theorem imported_real_cos_zero : Real.cos 0 = 1 := Real.cos_zero

theorem imported_real_sin_zero : Real.sin 0 = 0 := Real.sin_zero

/-- **人手 `real_cos_sin_and_pi_used_without_proof`**: 原点近傍の正弦の評価。 -/
theorem imported_real_sin_near_zero (t : ℝ) (ht : t ∈ Set.Icc 0 (Real.pi / 2)) :
    t - t ^ 3 / 6 ≤ Real.sin t ∧ Real.sin t ≤ t :=
  ⟨Real.sin_ge_sub_cube ht.1, Real.sin_le ht.1⟩

/-- **人手 `real_cos_sin_and_pi_used_without_proof`**: 円周率の数値。 -/
theorem imported_real_pi_bounds : (3.141592 : ℝ) ≤ Real.pi ∧ Real.pi ≤ 3.141593 :=
  ⟨Real.pi_gt_d6.le, Real.pi_lt_d6.le⟩

end Ising2D

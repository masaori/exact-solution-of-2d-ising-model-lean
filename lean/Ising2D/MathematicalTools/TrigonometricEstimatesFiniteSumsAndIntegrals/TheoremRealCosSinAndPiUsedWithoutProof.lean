/-
The real sine, cosine, and pi properties imported without proof in
`real_cos_sin_and_pi_used_without_proof`.
-/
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

/-- **人手 `real_cos_sin_and_pi_used_without_proof`**: 0 と π での値。 -/
theorem imported_real_cos_zero : Real.cos 0 = 1 := Real.cos_zero

theorem imported_real_sin_zero : Real.sin 0 = 0 := Real.sin_zero

theorem imported_real_cos_pi : Real.cos Real.pi = -1 := Real.cos_pi

theorem imported_real_sin_pi : Real.sin Real.pi = 0 := Real.sin_pi

/-- **人手 `real_cos_sin_and_pi_used_without_proof`**: π から引いた角。 -/
theorem imported_real_sin_pi_sub (θ : ℝ) : Real.sin (Real.pi - θ) = Real.sin θ :=
  Real.sin_pi_sub θ

/-- **人手 `real_cos_sin_and_pi_used_without_proof`**: 半角の公式。 -/
theorem imported_real_cos_half_angle (θ : ℝ) :
    Real.cos θ = 1 - 2 * (Real.sin (θ / 2)) ^ 2 := by
  convert Real.cos_two_mul_eq_one_sub (θ / 2) using 1 <;> ring

/-- **人手 `real_cos_sin_and_pi_used_without_proof`**: 上界。 -/
theorem imported_real_cos_le_one (θ : ℝ) : Real.cos θ ≤ 1 := Real.cos_le_one θ

theorem imported_real_sin_sq_le_one (θ : ℝ) : (Real.sin θ) ^ 2 ≤ 1 :=
  Real.sin_sq_le_one θ

/-- **人手 `real_cos_sin_and_pi_used_without_proof`**: 余弦が 1 になる点。 -/
theorem imported_real_cos_eq_one (θ : ℝ) (h : Real.cos θ = 1) :
    ∃ k : ℤ, θ = 2 * Real.pi * (k : ℝ) := by
  obtain ⟨k, hk⟩ := (Real.cos_eq_one_iff θ).mp h
  exact ⟨k, by rw [← hk]; ring⟩

/-- **人手 `real_cos_sin_and_pi_used_without_proof`**: 正弦が 0 になる点。 -/
theorem imported_real_sin_eq_zero (θ : ℝ) (h : Real.sin θ = 0) :
    ∃ k : ℤ, θ = (k : ℝ) * Real.pi := by
  obtain ⟨k, hk⟩ := Real.sin_eq_zero_iff.mp h
  exact ⟨k, hk.symm⟩

/-- **人手 `real_cos_sin_and_pi_used_without_proof`**: 両関数に共通の δ による連続性。 -/
theorem imported_real_cos_sin_continuous (θ₀ : ℝ) (ε : ℝ) (hε : 0 < ε) :
    ∃ δ : ℝ, 0 < δ ∧ ∀ θ : ℝ, |θ - θ₀| < δ →
      |Real.cos θ - Real.cos θ₀| < ε ∧ |Real.sin θ - Real.sin θ₀| < ε := by
  refine ⟨ε, hε, ?_⟩
  intro θ hθ
  exact ⟨(Real.abs_cos_sub_cos_le θ θ₀).trans_lt hθ,
    (Real.abs_sin_sub_sin_le θ θ₀).trans_lt hθ⟩

/-- **人手 `real_cos_sin_and_pi_used_without_proof`**: 原点の近くの正弦の評価。 -/
theorem imported_real_sin_near_zero (t : ℝ) (ht : t ∈ Set.Icc 0 (Real.pi / 2)) :
    t - t ^ 3 / 6 ≤ Real.sin t ∧ Real.sin t ≤ t :=
  ⟨Real.sin_ge_sub_cube ht.1, Real.sin_le ht.1⟩

/-- **人手 `real_cos_sin_and_pi_used_without_proof`**: 円周率の数値。 -/
theorem imported_real_pi_bounds : (3.141592 : ℝ) ≤ Real.pi ∧ Real.pi ≤ 3.141593 :=
  ⟨Real.pi_gt_d6.le, Real.pi_lt_d6.le⟩

end Ising2D

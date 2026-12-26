import Mathlib.Analysis.SpecialFunctions.Trigonometric.Bounds
import Mathlib.Analysis.Real.Pi.Bounds

namespace Ising2D

/-- **人手 `real_cos_sin_and_pi_used_without_proof`**: Euler の公式。 -/
theorem imported_real_euler (θ : ℝ) :
    Complex.exp (Complex.I * (θ : ℂ)) = (Real.cos θ : ℂ) + Complex.I * (Real.sin θ : ℂ) := by
  -- 本文に無い Lean だけの読み替え: mathlib の公式は `i` を実数の右に掛けた形なので、両辺の成分を比べて本文の向きに直す
  have hI : ∀ r : ℝ, (r : ℂ) * Complex.I = Complex.I * (r : ℂ) := fun r =>
    Complex.ext (by rw [Complex.mul_re, Complex.mul_re]; ring) (by rw [Complex.mul_im, Complex.mul_im]; ring)
  calc Complex.exp (Complex.I * (θ : ℂ))
      = Complex.exp ((θ : ℂ) * Complex.I) := by rw [hI]
    _ = Complex.cos (θ : ℂ) + Complex.sin (θ : ℂ) * Complex.I := Complex.exp_mul_I _
    _ = (Real.cos θ : ℂ) + Complex.I * (Real.sin θ : ℂ) := by
      rw [← Complex.ofReal_cos, ← Complex.ofReal_sin, hI]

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

/-- **人手 `real_cos_sin_and_pi_used_without_proof`**: π における余弦の値。 -/
theorem imported_real_cos_pi : Real.cos Real.pi = -1 := Real.cos_pi

/-- **人手 `real_cos_sin_and_pi_used_without_proof`**: π における正弦の値。 -/
theorem imported_real_sin_pi : Real.sin Real.pi = 0 := Real.sin_pi

/-- **人手 `real_cos_sin_and_pi_used_without_proof`**: π から引いた角の正弦。 -/
theorem imported_real_sin_pi_sub (θ : ℝ) : Real.sin (Real.pi - θ) = Real.sin θ :=
  Real.sin_pi_sub θ

/-- **人手 `real_cos_sin_and_pi_used_without_proof`**: 半角の公式。 -/
theorem imported_real_cos_half_angle (θ : ℝ) :
    Real.cos θ = 1 - 2 * Real.sin (θ / 2) ^ 2 := by
  have harg : θ = 2 * (θ / 2) := by ring
  exact (congrArg Real.cos harg).trans (Real.cos_two_mul_eq_one_sub (θ / 2))

/-- **人手 `real_cos_sin_and_pi_used_without_proof`**: 余弦と正弦の二乗の上界。 -/
theorem imported_real_cos_le_one (θ : ℝ) : Real.cos θ ≤ 1 := Real.cos_le_one θ

theorem imported_real_sin_sq_le_one (θ : ℝ) : Real.sin θ ^ 2 ≤ 1 := Real.sin_sq_le_one θ

/-- **人手 `real_cos_sin_and_pi_used_without_proof`**: 余弦が一になる点。 -/
theorem imported_real_cos_eq_one (θ : ℝ) (h : Real.cos θ = 1) :
    ∃ k : ℤ, θ = 2 * Real.pi * (k : ℝ) := by
  obtain ⟨k, hk⟩ := (Real.cos_eq_one_iff θ).mp h
  exact ⟨k, by rw [← hk]; ring⟩

/-- **人手 `real_cos_sin_and_pi_used_without_proof`**: 正弦が零になる点。 -/
theorem imported_real_sin_eq_zero (θ : ℝ) (h : Real.sin θ = 0) :
    ∃ k : ℤ, θ = (k : ℝ) * Real.pi := by
  obtain ⟨k, hk⟩ := Real.sin_eq_zero_iff.mp h
  exact ⟨k, hk.symm⟩

/-- **人手 `real_cos_sin_and_pi_used_without_proof`**: 余弦と正弦の連続性。 -/
theorem imported_real_cos_sin_continuity (θ₀ ε : ℝ) (hε : 0 < ε) :
    ∃ δ : ℝ, 0 < δ ∧ ∀ θ : ℝ, |θ - θ₀| < δ →
      |Real.cos θ - Real.cos θ₀| < ε ∧ |Real.sin θ - Real.sin θ₀| < ε := by
  obtain ⟨δc, hδc, hc⟩ := (Metric.continuous_iff.mp Real.continuous_cos) θ₀ ε hε
  obtain ⟨δs, hδs, hs⟩ := (Metric.continuous_iff.mp Real.continuous_sin) θ₀ ε hε
  refine ⟨min δc δs, lt_min hδc hδs, ?_⟩
  intro θ hθ
  rw [← Real.dist_eq] at hθ
  constructor
  · rw [← Real.dist_eq]
    exact hc θ (lt_of_lt_of_le hθ (min_le_left _ _))
  · rw [← Real.dist_eq]
    exact hs θ (lt_of_lt_of_le hθ (min_le_right _ _))

/-- **人手 `real_cos_sin_and_pi_used_without_proof`**: 原点近傍の正弦の評価。 -/
theorem imported_real_sin_near_zero (t : ℝ) (ht : t ∈ Set.Icc 0 (Real.pi / 2)) :
    t - t ^ 3 / 6 ≤ Real.sin t ∧ Real.sin t ≤ t :=
  ⟨Real.sin_ge_sub_cube ht.1, Real.sin_le ht.1⟩

/-- **人手 `real_cos_sin_and_pi_used_without_proof`**: 円周率の数値。 -/
theorem imported_real_pi_bounds : (3.141592 : ℝ) ≤ Real.pi ∧ Real.pi ≤ 3.141593 :=
  ⟨Real.pi_gt_d6.le, Real.pi_lt_d6.le⟩

end Ising2D

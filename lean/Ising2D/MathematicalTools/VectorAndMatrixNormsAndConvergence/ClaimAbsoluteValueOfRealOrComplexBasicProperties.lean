/-
# 実数・複素数の絶対値の乗法性・三角不等式・非退化性（具体版）

対応する人手証明: `structured-latex/content/002_linear_space_general.ts` の
`absolute_value_of_real_or_complex_basic_properties`。`RCLike` の実数型・複素数型を
それぞれ実部と複素成分へ写し、本文の実数・複素数の具体補題を適用する。
-/
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimRealAbsoluteValueBoundsTriangleAndProduct
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimAbsBasicProperties
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionRealAbsoluteValue
import Mathlib.Analysis.Complex.Basic

namespace Ising2D

variable {𝕂 : Type*} [RCLike 𝕂]

/-- 本文の `K = ℝ` または `K = ℂ` における絶対値の三つの性質。 -/
theorem absolute_value_of_real_or_complex_basic_properties (z w : 𝕂) :
    ‖z * w‖ = ‖z‖ * ‖w‖ ∧ ‖z + w‖ ≤ ‖z‖ + ‖w‖ ∧ (‖z‖ = 0 ↔ z = 0) := by
  rcases RCLike.I_eq_zero_or_im_I_eq_one (K := 𝕂) with hI | hI
  · let e : 𝕂 ≃+* ℝ := RCLike.realRingEquiv hI
    have hnorm (x : 𝕂) : ‖x‖ = |e x| := by
      have hx : ((RCLike.re x : ℝ) : 𝕂) = x := e.symm_apply_apply x
      calc ‖x‖ = ‖((RCLike.re x : ℝ) : 𝕂)‖ := by rw [hx]
        _ = |RCLike.re x| := RCLike.norm_ofReal _
    refine ⟨?_, ?_, ?_⟩
    · rw [hnorm, map_mul, real_abs_of_product, ← hnorm, ← hnorm]
    · calc ‖z + w‖ = |e (z + w)| := hnorm _
        _ = |e z + e w| := by rw [map_add]
        _ ≤ |e z| + |e w| := real_abs_triangle_inequality _ _
        _ = ‖z‖ + ‖w‖ := by rw [hnorm z, hnorm w]
    · rw [hnorm]
      rcases le_or_gt 0 (e z) with hz | hz
      · rw [(real_abs_of_nonneg_and_of_neg _).1 hz]
        exact ⟨fun h => e.injective (h.trans (map_zero e).symm), fun h => by rw [h, map_zero]⟩
      · rw [(real_abs_of_nonneg_and_of_neg _).2.1 hz]
        constructor
        · intro h
          have : 0 < -(e z) := neg_pos.mpr hz
          exact False.elim ((ne_of_gt this) h)
        · intro h
          exact False.elim ((ne_of_lt hz) (by rw [h, map_zero]))
  · let e : 𝕂 ≃+* ℂ := RCLike.complexRingEquiv hI
    have hnorm (x : 𝕂) : ‖x‖ = ‖e x‖ := by
      exact (RCLike.norm_to_complex x).symm
    refine ⟨?_, ?_, ?_⟩
    · rw [hnorm, map_mul, abs_basic_properties_mul, ← hnorm, ← hnorm]
    · calc ‖z + w‖ = ‖e (z + w)‖ := hnorm _
        _ = ‖e z + e w‖ := by rw [map_add]
        _ ≤ ‖e z‖ + ‖e w‖ := abs_basic_properties_add_le _ _
        _ = ‖z‖ + ‖w‖ := by rw [hnorm z, hnorm w]
    · rw [hnorm, abs_basic_properties_eq_zero_iff]
      exact ⟨fun h => e.injective (h.trans (map_zero e).symm), fun h => by rw [h, map_zero]⟩

end Ising2D

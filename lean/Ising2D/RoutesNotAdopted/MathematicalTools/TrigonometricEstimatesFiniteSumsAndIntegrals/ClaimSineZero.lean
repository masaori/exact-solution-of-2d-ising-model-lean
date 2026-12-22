/-
# `sin 0 = 0`（**具体版**）

参照用: `structured-latex/notes/trigonometry_and_polar_form_replaced_by_imported_properties.ts`。

- 人手の `sin`（`def_sin`。`[-π/2, π/2]` 上で `arcsin` の逆写像）は Lean の `Real.sin` で、
  `def_sin` の「`θ ∈ [-π/2, π/2]` なら `sin θ ∈ [-1,1]` かつ `arcsin(sin θ) = θ`」は `real_sin_mem_and_arcsin_sin`（`DefinitionSin.lean`）で読む。
- `def_arcsin` の第二の式（`-1 ≤ x < 0` で `arcsin(x) = -arcsin(-x)`）は `real_arcsin_of_negative`（`DefinitionArcsin.lean`）で、
  `arcsin_is_bijection` の狭義単調増加は具体版 `arcsin_is_bijection`（`ClaimArcsinIsBijection.lean`）の第二の成分で受ける。
- 人手の場合分け（`y_0 > 0` と `y_0 < 0` を矛盾で退ける）をそのまま写す。

必要十分版は置かない。主張は特定の関数 `sin` の特定の点での値で、抽象度を上げる対象の構造を持たない。
-/
import Mathlib.Analysis.SpecialFunctions.Trigonometric.Inverse
import Ising2D.RoutesNotAdopted.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimZeroInClosedIntervalFromMinusHalfPiToHalfPi
import Ising2D.RoutesNotAdopted.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionSin
import Ising2D.RoutesNotAdopted.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionArcsin
import Ising2D.RoutesNotAdopted.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimArcsinIsBijection

namespace Ising2D

/-- **人手 `sine_zero`**: `sin 0 = 0`。 -/
theorem sine_zero : Real.sin 0 = 0 := by
  -- `zero_in_closed_interval_from_minus_half_pi_to_half_pi` より `0` は `def_sin` の `sin` の定義域に入る
  have h0 := zero_in_closed_interval_from_minus_half_pi_to_half_pi
  -- `def_sin` より `y_0 := sin 0 ∈ [-1,1]` かつ `arcsin(y_0) = 0`
  have hdef := real_sin_mem_and_arcsin_sin 0 h0.1 h0.2
  set y0 : ℝ := Real.sin 0 with hy0
  have hmem : ∀ y : ℝ, y = y0 ∨ y = -y0 → y ∈ Set.Icc (-1 : ℝ) 1 := by
    rintro y (rfl | rfl)
    · exact hdef.1
    · exact ⟨by linarith [hdef.1.2], by linarith [hdef.1.1]⟩
  have harc : Real.arcsin y0 = 0 := hdef.2
  rcases lt_trichotomy y0 0 with hneg | hz | hpos
  · -- `y_0 < 0` と仮定する
    have hchain : Real.arcsin (-y0) = 0 :=
      calc Real.arcsin (-y0)
          = -(-Real.arcsin (-y0)) := (neg_neg _).symm          -- ℝ の四則
        _ = -Real.arcsin y0 := by                              -- `def_arcsin` の第二の式（`-1 ≤ y_0 < 0`）
            rw [real_arcsin_of_negative y0 hdef.1.1 hneg]
        _ = -0 := by rw [harc]                                 -- `arcsin(y_0) = 0`
        _ = 0 := neg_zero
    -- `y_0 < -y_0` と `arcsin_is_bijection` の狭義単調増加より `0 = arcsin(y_0) < arcsin(-y_0)`
    have hlt : Real.arcsin y0 < Real.arcsin (-y0) :=
      arcsin_is_bijection.2.1 _ (hmem _ (Or.inl rfl)) _ (hmem _ (Or.inr rfl)) (by linarith)
    rw [harc, hchain] at hlt
    exact absurd hlt (lt_irrefl 0)
  · exact hz
  · -- `y_0 > 0` と仮定する
    have hchain : Real.arcsin (-y0) = 0 :=
      calc Real.arcsin (-y0)
          = -Real.arcsin (-(-y0)) :=                           -- `def_arcsin` の第二の式（`-1 ≤ -y_0 < 0`）
            real_arcsin_of_negative (-y0) (hmem _ (Or.inr rfl)).1 (by linarith)
        _ = -Real.arcsin y0 := by rw [neg_neg]                 -- `-(-y_0) = y_0`
        _ = -0 := by rw [harc]                                 -- `arcsin(y_0) = 0`
        _ = 0 := neg_zero
    -- `-y_0 < y_0` と `arcsin_is_bijection` の狭義単調増加より `arcsin(-y_0) < arcsin(y_0) = 0`
    have hlt : Real.arcsin (-y0) < Real.arcsin y0 :=
      arcsin_is_bijection.2.1 _ (hmem _ (Or.inr rfl)) _ (hmem _ (Or.inl rfl)) (by linarith)
    rw [harc, hchain] at hlt
    exact absurd hlt (lt_irrefl 0)

end Ising2D

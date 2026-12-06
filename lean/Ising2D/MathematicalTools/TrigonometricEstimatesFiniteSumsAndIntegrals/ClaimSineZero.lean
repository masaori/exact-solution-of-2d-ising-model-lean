/-
# `sin 0 = 0`（**具体版**）

正本: `structured-latex/content/020_critical_point.ts`（`critical_claim_sine_zero`、ラベル `sine_zero`）

- 人手の `sin`（`def_sin`。`[-π/2, π/2]` 上で `arcsin` の逆写像）は Lean の `Real.sin` で、
  `def_sin` の「`θ ∈ [-π/2, π/2]` なら `arcsin(sin θ) = θ`」は `Real.arcsin_sin` で読む。
- `def_arcsin` の第二の式（`-1 ≤ x < 0` で `arcsin(x) = -arcsin(-x)`）は `Real.arcsin_neg` で、
  `arcsin_is_bijection` の狭義単調増加は `Real.strictMonoOn_arcsin` で、`sin` の値が `[-1,1]` に入ることは
  `Real.neg_one_le_sin`・`Real.sin_le_one` で読む。
- 人手の場合分け（`y_0 > 0` と `y_0 < 0` を矛盾で退ける）をそのまま写す。

必要十分版は置かない。主張は特定の関数 `sin` の特定の点での値で、抽象度を上げる対象の構造を持たない。
-/
import Mathlib.Analysis.SpecialFunctions.Trigonometric.Inverse
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimZeroInClosedIntervalFromMinusHalfPiToHalfPi

namespace Ising2D

/-- **人手 `sine_zero`**: `sin 0 = 0`。 -/
theorem sine_zero : Real.sin 0 = 0 := by
  -- `zero_in_closed_interval_from_minus_half_pi_to_half_pi` より `0` は `def_sin` の `sin` の定義域に入る
  have h0 := zero_in_closed_interval_from_minus_half_pi_to_half_pi
  -- `y_0 := sin 0 ∈ [-1,1]`
  set y0 : ℝ := Real.sin 0 with hy0
  have hmem : ∀ y : ℝ, y = y0 ∨ y = -y0 → y ∈ Set.Icc (-1 : ℝ) 1 := by
    rintro y (rfl | rfl)
    · exact ⟨Real.neg_one_le_sin 0, Real.sin_le_one 0⟩
    · exact ⟨by linarith [Real.sin_le_one 0], by linarith [Real.neg_one_le_sin 0]⟩
  -- `def_sin` より `arcsin(y_0) = 0`
  have harc : Real.arcsin y0 = 0 := Real.arcsin_sin h0.1 h0.2
  rcases lt_trichotomy y0 0 with hneg | hz | hpos
  · -- `y_0 < 0` と仮定する
    have hchain : Real.arcsin (-y0) = 0 :=
      calc Real.arcsin (-y0)
          = -(-Real.arcsin (-y0)) := (neg_neg _).symm          -- ℝ の四則
        _ = -Real.arcsin y0 := by                              -- `def_arcsin` の第二の式（`-1 ≤ y_0 < 0`）
            rw [← Real.arcsin_neg (-y0), neg_neg]
        _ = -0 := by rw [harc]                                 -- `arcsin(y_0) = 0`
        _ = 0 := neg_zero
    -- `y_0 < -y_0` と `arcsin_is_bijection` の狭義単調増加より `0 = arcsin(y_0) < arcsin(-y_0)`
    have hlt : Real.arcsin y0 < Real.arcsin (-y0) :=
      Real.strictMonoOn_arcsin (hmem _ (Or.inl rfl)) (hmem _ (Or.inr rfl)) (by linarith)
    rw [harc, hchain] at hlt
    exact absurd hlt (lt_irrefl 0)
  · exact hz
  · -- `y_0 > 0` と仮定する
    have hchain : Real.arcsin (-y0) = 0 :=
      calc Real.arcsin (-y0)
          = -Real.arcsin (-(-y0)) := by                        -- `def_arcsin` の第二の式（`-1 ≤ -y_0 < 0`）
            rw [neg_neg, Real.arcsin_neg]
        _ = -Real.arcsin y0 := by rw [neg_neg]                 -- `-(-y_0) = y_0`
        _ = -0 := by rw [harc]                                 -- `arcsin(y_0) = 0`
        _ = 0 := neg_zero
    -- `-y_0 < y_0` と `arcsin_is_bijection` の狭義単調増加より `arcsin(-y_0) < arcsin(y_0) = 0`
    have hlt : Real.arcsin (-y0) < Real.arcsin y0 :=
      Real.strictMonoOn_arcsin (hmem _ (Or.inr rfl)) (hmem _ (Or.inl rfl)) (by linarith)
    rw [harc, hchain] at hlt
    exact absurd hlt (lt_irrefl 0)

end Ising2D

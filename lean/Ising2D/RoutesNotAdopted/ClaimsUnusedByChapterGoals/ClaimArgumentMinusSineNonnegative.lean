/-
# `t - sin t ≥ 0`（`0 ≤ t ≤ π/2`）（**具体版**）

正本: `structured-latex/notes/trigonometry_and_polar_form_replaced_by_imported_properties.ts`
（`critical_claim_argument_minus_sine_nonnegative`、ラベル `argument_minus_sine_nonnegative`）

- 人手の (R4)（微分積分学の基本定理）は `intervalIntegral.integral_eq_sub_of_hasDerivAt`、(R3) の単調性は
  `intervalIntegral.integral_mono_on` で読む。導関数（`remark_real_analysis_facts_R3_R4` の微分の公式と正弦・余弦の導関数）は
  mathlib の `Real.hasDerivAt_sin`・`Real.hasDerivAt_cos` と和・差・冪の微分で、導関数の連続は `fun_prop` で受ける。
- 人手の場合分け（`t = 0` と `t > 0`）と、`t > 0` の 5 行の鎖を `calc` で 1 行ずつ写す。

必要十分版は置かない。主張は特定の関数 `sin`・`cos` についての評価で、抽象度を上げる対象の構造を持たない。
-/
import Mathlib.Analysis.SpecialFunctions.Integrals.Basic
import Ising2D.RoutesNotAdopted.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimSineZero
import Ising2D.RoutesNotAdopted.ClaimsUnusedByChapterGoals.ClaimCosineAtMostOne
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealMinusZeroIsSelf

namespace Ising2D

open MeasureTheory

/-- **人手 `argument_minus_sine_nonnegative`**: `t ∈ [0, π/2]` なら `t - sin t ≥ 0`。 -/
theorem argument_minus_sine_nonnegative {t : ℝ} (h0 : 0 ≤ t) (ht : t ≤ Real.pi / 2) :
    0 ≤ t - Real.sin t := by
  rcases eq_or_lt_of_le h0 with hz | hpos
  · -- `t = 0` なら `sine_zero` より `t - sin t = 0 - 0 = 0`
    rw [← hz, sine_zero, real_minus_zero_is_self]
  · -- `t > 0`。`F(u) := u - sin u` は微分可能で `F'(u) = 1 - cos u`、`F'` は連続
    have hderiv : ∀ u ∈ Set.uIcc 0 t,
        HasDerivAt (fun u : ℝ => u - Real.sin u) (1 - Real.cos u) u :=
      fun u _ => (hasDerivAt_id u).sub (Real.hasDerivAt_sin u)
    have hint : IntervalIntegrable (fun u : ℝ => 1 - Real.cos u) volume 0 t :=
      (by fun_prop : Continuous fun u : ℝ => 1 - Real.cos u).intervalIntegrable _ _
    calc t - Real.sin t
        = (t - Real.sin t) - (0 - Real.sin 0) := by
          rw [sine_zero, real_minus_zero_is_self, real_minus_zero_is_self]
                                  -- `sine_zero` より `0 - sin 0 = 0`
      _ = ∫ u in (0:ℝ)..t, (1 - Real.cos u) := by
          rw [intervalIntegral.integral_eq_sub_of_hasDerivAt hderiv hint]
                                  -- (R4) を `F` に
      _ ≥ ∫ _ in (0:ℝ)..t, (0:ℝ) := by
          refine intervalIntegral.integral_mono_on h0 intervalIntegrable_const hint ?_
          intro u hu
          -- `u ∈ [0,t] ⊂ [-π/2, π/2]` で `1 - cos u ≥ 0`（`cosine_at_most_one`）
          have hc := cosine_at_most_one (v := u) (by linarith [hu.1, Real.pi_pos]) (by linarith [hu.2])
          linarith
                                  -- (R3) の単調性
      _ = 0 - 0 :=
          intervalIntegral.integral_eq_sub_of_hasDerivAt (f := fun _ : ℝ => (0 : ℝ))
            (fun u _ => hasDerivAt_const u (0 : ℝ)) intervalIntegrable_const
                                  -- (R4) を定数関数 `0` に
      _ = 0 := real_minus_zero_is_self 0
                                  -- `real_minus_zero_is_self`（`a → 0`）

end Ising2D

/-
# `cos t - 1 + t²/2 ≥ 0`（`0 ≤ t ≤ π/2`）（**具体版**）

正本: `structured-latex/notes/trigonometry_and_polar_form_replaced_by_imported_properties.ts`
（`critical_claim_cosine_quadratic_lower_bound`、ラベル `cosine_quadratic_lower_bound`）

- 人手の (R4)（微分積分学の基本定理）は `intervalIntegral.integral_eq_sub_of_hasDerivAt`、(R3) の単調性は
  `intervalIntegral.integral_mono_on` で読む。導関数（`remark_real_analysis_facts_R3_R4` の微分の公式と正弦・余弦の導関数）は
  mathlib の `Real.hasDerivAt_sin`・`Real.hasDerivAt_cos` と和・差・冪の微分で、導関数の連続は `fun_prop` で受ける。
- 人手の場合分け（`t = 0` と `t > 0`）と、`t > 0` の 5 行の鎖を `calc` で 1 行ずつ写す。

必要十分版は置かない。主張は特定の関数 `sin`・`cos` についての評価で、抽象度を上げる対象の構造を持たない。
-/
import Mathlib.Analysis.SpecialFunctions.Integrals.Basic
import Ising2D.RoutesNotAdopted.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimCosineZero
import Ising2D.RoutesNotAdopted.ClaimsUnusedByChapterGoals.ClaimArgumentMinusSineNonnegative

namespace Ising2D

open MeasureTheory

/-- **人手 `cosine_quadratic_lower_bound`**: `t ∈ [0, π/2]` なら `cos t - 1 + t²/2 ≥ 0`。 -/
theorem cosine_quadratic_lower_bound {t : ℝ} (h0 : 0 ≤ t) (ht : t ≤ Real.pi / 2) :
    0 ≤ Real.cos t - 1 + t ^ 2 / 2 := by
  rcases eq_or_lt_of_le h0 with hz | hpos
  · -- `t = 0` なら `cosine_zero` より `cos t - 1 + t²/2 = 1 - 1 + 0 = 0`
    rw [← hz, cosine_zero]
    norm_num
  · -- `t > 0`。`G(u) := cos u - 1 + u²/2` は微分可能で `G'(u) = -sin u + u = u - sin u`、`G'` は連続
    have hderiv : ∀ u ∈ Set.uIcc 0 t,
        HasDerivAt (fun u : ℝ => Real.cos u - 1 + u ^ 2 / 2) (u - Real.sin u) u := by
      intro u _
      have h := (((Real.hasDerivAt_cos u).sub_const 1).add ((hasDerivAt_pow 2 u).div_const 2))
      exact h.congr_deriv (by norm_num; ring)
    have hint : IntervalIntegrable (fun u : ℝ => u - Real.sin u) volume 0 t :=
      (by fun_prop : Continuous fun u : ℝ => u - Real.sin u).intervalIntegrable _ _
    calc Real.cos t - 1 + t ^ 2 / 2
        = (Real.cos t - 1 + t ^ 2 / 2) - (Real.cos 0 - 1 + (0:ℝ) ^ 2 / 2) := by
          rw [cosine_zero]
          norm_num
                                  -- `cosine_zero` より `cos 0 - 1 + 0²/2 = 0`
      _ = ∫ u in (0:ℝ)..t, (u - Real.sin u) := by
          rw [intervalIntegral.integral_eq_sub_of_hasDerivAt hderiv hint]
                                  -- (R4) を `G` に
      _ ≥ ∫ _ in (0:ℝ)..t, (0:ℝ) := by
          refine intervalIntegral.integral_mono_on h0 intervalIntegrable_const hint ?_
          intro u hu
          -- `u ∈ [0,t]` で `u - sin u ≥ 0`（`argument_minus_sine_nonnegative`）
          exact argument_minus_sine_nonnegative hu.1 (le_trans hu.2 ht)
                                  -- (R3) の単調性
      _ = 0 - 0 :=
          intervalIntegral.integral_eq_sub_of_hasDerivAt (f := fun _ : ℝ => (0 : ℝ))
            (fun u _ => hasDerivAt_const u (0 : ℝ)) intervalIntegrable_const
                                  -- (R4) を定数関数 `0` に
      _ = 0 := real_minus_zero_is_self 0
                                  -- `real_minus_zero_is_self`（`a → 0`）

end Ising2D

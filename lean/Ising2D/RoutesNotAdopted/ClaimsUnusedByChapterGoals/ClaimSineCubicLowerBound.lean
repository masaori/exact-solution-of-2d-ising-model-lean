/-
# `sin t - t + t³/6 ≥ 0`（`0 ≤ t ≤ π/2`）（**具体版**）

参照用ノート: `structured-latex/notes/trigonometry_and_polar_form_replaced_by_imported_properties.ts`
（`critical_claim_sine_cubic_lower_bound`、ラベル `sine_cubic_lower_bound`）

- 人手の (R4)（微分積分学の基本定理）は `intervalIntegral.integral_eq_sub_of_hasDerivAt`、(R3) の単調性は
  `intervalIntegral.integral_mono_on` で読む。導関数（`remark_real_analysis_facts_R3_R4` の微分の公式と正弦・余弦の導関数）は
  mathlib の `Real.hasDerivAt_sin`・`Real.hasDerivAt_cos` と和・差・冪の微分で、導関数の連続は `fun_prop` で受ける。
- 人手の場合分け（`t = 0` と `t > 0`）と、`t > 0` の 5 行の鎖を `calc` で 1 行ずつ写す。

必要十分版は置かない。主張は特定の関数 `sin`・`cos` についての評価で、抽象度を上げる対象の構造を持たない。
-/
import Mathlib.Analysis.SpecialFunctions.Integrals.Basic
import Ising2D.RoutesNotAdopted.ClaimsUnusedByChapterGoals.ClaimCosineQuadraticLowerBound

namespace Ising2D

open MeasureTheory

/-- **人手 `sine_cubic_lower_bound`**: `t ∈ [0, π/2]` なら `sin t - t + t³/6 ≥ 0`。 -/
theorem sine_cubic_lower_bound {t : ℝ} (h0 : 0 ≤ t) (ht : t ≤ Real.pi / 2) :
    0 ≤ Real.sin t - t + t ^ 3 / 6 := by
  rcases eq_or_lt_of_le h0 with hz | hpos
  · -- `t = 0` なら `sine_zero` より `sin t - t + t³/6 = 0 - 0 + 0 = 0`
    rw [← hz, sine_zero]
    norm_num
  · -- `t > 0`。`H(v) := sin v - v + v³/6` は微分可能で `H'(v) = cos v - 1 + v²/2`、`H'` は連続
    have hderiv : ∀ v ∈ Set.uIcc 0 t,
        HasDerivAt (fun v : ℝ => Real.sin v - v + v ^ 3 / 6) (Real.cos v - 1 + v ^ 2 / 2) v := by
      intro v _
      have h := (((Real.hasDerivAt_sin v).sub (hasDerivAt_id v)).add ((hasDerivAt_pow 3 v).div_const 6))
      exact h.congr_deriv (by norm_num; ring)
    have hint : IntervalIntegrable (fun v : ℝ => Real.cos v - 1 + v ^ 2 / 2) volume 0 t :=
      (by fun_prop : Continuous fun v : ℝ => Real.cos v - 1 + v ^ 2 / 2).intervalIntegrable _ _
    calc Real.sin t - t + t ^ 3 / 6
        = (Real.sin t - t + t ^ 3 / 6) - (Real.sin 0 - 0 + (0:ℝ) ^ 3 / 6) := by
          rw [sine_zero]
          norm_num
                                  -- `sine_zero` より `sin 0 - 0 + 0³/6 = 0`
      _ = ∫ v in (0:ℝ)..t, (Real.cos v - 1 + v ^ 2 / 2) := by
          rw [intervalIntegral.integral_eq_sub_of_hasDerivAt hderiv hint]
                                  -- (R4) を `H` に
      _ ≥ ∫ _ in (0:ℝ)..t, (0:ℝ) := by
          refine intervalIntegral.integral_mono_on h0 intervalIntegrable_const hint ?_
          intro v hv
          -- `v ∈ [0,t]` で `cos v - 1 + v²/2 ≥ 0`（`cosine_quadratic_lower_bound`）
          exact cosine_quadratic_lower_bound hv.1 (le_trans hv.2 ht)
                                  -- (R3) の単調性
      _ = 0 - 0 :=
          intervalIntegral.integral_eq_sub_of_hasDerivAt (f := fun _ : ℝ => (0 : ℝ))
            (fun u _ => hasDerivAt_const u (0 : ℝ)) intervalIntegrable_const
                                  -- (R4) を定数関数 `0` に
      _ = 0 := real_minus_zero_is_self 0
                                  -- `real_minus_zero_is_self`（`a → 0`）

end Ising2D

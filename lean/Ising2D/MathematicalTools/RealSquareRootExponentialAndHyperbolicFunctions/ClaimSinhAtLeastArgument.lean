/-
# `t ≤ sinh t`（`t ≥ 0`）（**具体版**）

人手証明（正本は `structured-latex/content/020_critical_point.ts`）:
- `critical_claim_sinh_at_least_argument`（ラベル `sinh_at_least_argument`）

人手の `t = 0` の場合と、`t > 0` の準備（`cosh` の連続性）と 6 行の鎖に 1 対 1 に書く。
- 準備の「`cosh` は微分の公式（和・定数倍・合成と `exp' = exp`）より微分可能なので連続」は
  `cosh_continuous_by_derivative_formulas` に置く。人手 `sinh_at_most_argument_times_cosh` の証明が
  「`sinh_at_least_argument` の証明と同じく `cosh` は連続」と引くのはこの宣言である。
- `sinh_zero` は具体版 `real_sinh_zero`、`sinh_derivative` は具体版 `sinh_derivative`、`cosh_at_least_one` は具体版
  `cosh_at_least_one`、`real_minus_zero_is_self` は具体版 `real_minus_zero_is_self` で引く。
- 人手が `remark_real_analysis_facts_R3_R4` から持ち込む (R4)（微分積分学の基本定理）は
  `intervalIntegral.integral_eq_sub_of_hasDerivAt`、(R3) の単調性は `intervalIntegral.integral_mono_on`、
  微分の公式は mathlib の `Real.hasDerivAt_exp`・`hasDerivAt_neg`・`HasDerivAt.add`・`HasDerivAt.comp`・
  `HasDerivAt.const_mul`・`hasDerivAt_id'`、「微分可能な関数は連続」は `HasDerivAt.continuousAt` である。
- mathlib の `Real.self_le_sinh_iff`・`Real.continuous_cosh` は使わない。

必要十分版は置かない。証明は実数の区間上の積分を使い、取り除ける構造が無い。
-/
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimSinhZero
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimSinhCoshDerivative
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimCoshAtLeastOne
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealMinusZeroIsSelf
import Mathlib.MeasureTheory.Integral.IntervalIntegral.FundThmCalculus

namespace Ising2D

/-- **人手 `sinh_at_least_argument` の証明の準備**: `cosh` は微分の公式（和・定数倍・合成と `exp' = exp`）より
微分可能なので連続である。 -/
theorem cosh_continuous_by_derivative_formulas : Continuous Real.cosh := by
  -- `cosh = ½(exp + exp∘(−·))`（`def_cosh_sinh`）
  have hfun : Real.cosh = fun s : ℝ => (1 / 2 : ℝ) * (Real.exp s + Real.exp (-s)) := by
    funext s; rw [Real.cosh_eq]; ring
  rw [continuous_iff_continuousAt]
  intro x
  -- 微分の公式の定数倍・和・合成と `exp' = exp` で、`cosh` は `x` で微分可能
  have h : HasDerivAt (fun s : ℝ => (1 / 2 : ℝ) * (Real.exp s + Real.exp (-s)))
      ((1 / 2 : ℝ) * (Real.exp x + Real.exp (-x) * (-1))) x :=
    ((Real.hasDerivAt_exp x).add ((Real.hasDerivAt_exp (-x)).comp x (hasDerivAt_neg x))).const_mul
      (1 / 2 : ℝ)
  -- 微分可能な関数は連続
  rw [hfun]
  exact h.continuousAt

/-- **人手 `sinh_at_least_argument`**: `t ∈ ℝ_{≥0}` について `t ≤ sinh t`。 -/
theorem sinh_at_least_argument {t : ℝ} (ht : 0 ≤ t) : t ≤ Real.sinh t := by
  rcases ht.eq_or_lt with h0 | hpos
  · -- `t = 0`: `sinh_zero` より `sinh t = 0 = t`
    rw [← h0, real_sinh_zero]
  · -- `t > 0`。準備: `cosh` は連続
    have hcont : Continuous Real.cosh := cosh_continuous_by_derivative_formulas
    calc t
        = t - 0 := (real_minus_zero_is_self t).symm
                                  -- `real_minus_zero_is_self`（`a → t`）を右辺から左辺へ
      _ = ∫ _u in (0:ℝ)..t, (1:ℝ) :=
          (intervalIntegral.integral_eq_sub_of_hasDerivAt (f := fun u : ℝ => u)
            (fun u _ => hasDerivAt_id' u) intervalIntegrable_const).symm
                                  -- (R4) を `F(u) = u` に。微分の公式で `F' = 1`
      _ ≤ ∫ u in (0:ℝ)..t, Real.cosh u :=
          intervalIntegral.integral_mono_on hpos.le intervalIntegrable_const
            (hcont.intervalIntegrable _ _) (fun u _ => cosh_at_least_one u)
                                  -- (R3) の単調性と、`u ∈ [0,t]` で `1 ≤ cosh u`（`cosh_at_least_one`）
      _ = Real.sinh t - Real.sinh 0 :=
          intervalIntegral.integral_eq_sub_of_hasDerivAt (fun u _ => sinh_derivative u)
            (hcont.intervalIntegrable _ _)
                                  -- (R4) を `F = sinh` に（`sinh_derivative`）
      _ = Real.sinh t - 0 := by rw [real_sinh_zero]
                                  -- `sinh_zero`
      _ = Real.sinh t := real_minus_zero_is_self _
                                  -- `real_minus_zero_is_self`（`a → sinh t`）

end Ising2D

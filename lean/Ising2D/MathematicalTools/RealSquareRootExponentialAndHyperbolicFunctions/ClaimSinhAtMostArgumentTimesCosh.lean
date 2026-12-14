/-
# `sinh t ≤ t cosh t`（`t ≥ 0`）（**具体版**）

人手証明（正本は `structured-latex/content/020_critical_point.ts`）:
- `critical_claim_sinh_at_most_argument_times_cosh`（ラベル `sinh_at_most_argument_times_cosh`）

人手の `t = 0` の場合と、`t > 0` の準備と 7 行の鎖に 1 対 1 に書く。
- 準備の `cosh` の連続性は、本文のとおり `cosh_derivative` の微分可能性から得る。
- `sinh_zero` は具体版 `real_sinh_zero`、`sinh_derivative` は具体版 `sinh_derivative`、`cosh_monotone_on_nonnegative` は
  具体版 `cosh_monotone_on_nonnegative`、`real_zero_times_is_zero`・`real_minus_zero_is_self` はそれぞれの具体版で引く。
- (R4) は `intervalIntegral.integral_eq_sub_of_hasDerivAt`、(R3) の単調性は `intervalIntegral.integral_mono_on` である。

必要十分版は `Ising2D/NecSuf/HyperbolicBounds.lean` の `NecSuf.sinh_le_mul_cosh` にあり、同じ主張をその特殊化として
得ることは `ClaimCoshAdditionAndHalfAngleFromNecSuf.lean` の `sinh_le_mul_cosh_of_nonneg_of_necSuf` が述べる。
-/
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimSinhZero
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimSinhAtLeastArgument
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimSinhCoshDerivative
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimCoshMonotoneOnNonnegative
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealZeroTimesIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealMinusZeroIsSelf

namespace Ising2D

/-- **人手 `sinh_at_most_argument_times_cosh`**: `t ∈ ℝ_{≥0}` について `sinh t ≤ t cosh t`。 -/
theorem sinh_at_most_argument_times_cosh {t : ℝ} (ht : 0 ≤ t) :
    Real.sinh t ≤ t * Real.cosh t := by
  rcases ht.eq_or_lt with h0 | hpos
  · -- `t = 0`: `sinh_zero` より `sinh t = 0 = t cosh t`
    rw [← h0, real_sinh_zero, real_zero_times_is_zero]
  · -- `t > 0`。`cosh_derivative` より微分可能なので `cosh` は連続
    have hcont : Continuous Real.cosh :=
      continuous_iff_continuousAt.mpr (fun u => (cosh_derivative u).continuousAt)
    calc Real.sinh t
        = Real.sinh t - 0 := (real_minus_zero_is_self (Real.sinh t)).symm
                                  -- `real_minus_zero_is_self`（`a → sinh t`）を右辺から左辺へ
      _ = Real.sinh t - Real.sinh 0 := by rw [real_sinh_zero]
                                  -- `sinh_zero`
      _ = ∫ u in (0:ℝ)..t, Real.cosh u :=
          (intervalIntegral.integral_eq_sub_of_hasDerivAt (fun u _ => sinh_derivative u)
            (hcont.intervalIntegrable _ _)).symm
                                  -- (R4) を `F = sinh` に（`sinh_derivative`）
      _ ≤ ∫ _u in (0:ℝ)..t, Real.cosh t :=
          intervalIntegral.integral_mono_on hpos.le (hcont.intervalIntegrable _ _)
            intervalIntegrable_const (fun u hu => cosh_monotone_on_nonnegative hu.1 hu.2)
                                  -- (R3) の単調性と、`u ∈ [0,t]` で `cosh u ≤ cosh t`（`cosh_monotone_on_nonnegative`）
      _ = t * Real.cosh t - 0 * Real.cosh t :=
          intervalIntegral.integral_eq_sub_of_hasDerivAt (f := fun u => u * Real.cosh t)
            (fun u _ => by simpa using (hasDerivAt_id u).mul_const (Real.cosh t))
            intervalIntegrable_const
                                  -- (R4) を `F(u) = u cosh t` に。微分の公式で `F' = cosh t`
      _ = t * Real.cosh t - 0 := by rw [real_zero_times_is_zero (Real.cosh t)]
                                  -- `real_zero_times_is_zero`（`x → cosh t`）
      _ = t * Real.cosh t := real_minus_zero_is_self _
                                  -- `real_minus_zero_is_self`（`a → t cosh t`）

end Ising2D

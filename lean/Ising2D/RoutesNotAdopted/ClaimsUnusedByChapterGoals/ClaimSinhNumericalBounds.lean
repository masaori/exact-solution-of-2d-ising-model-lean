/-
数値評価の別経路。最終定理の証明には使わない。
-/
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimCoshAdditionAndHalfAngle

namespace Ising2D

/-- `t ≤ sinh t`（`t ≥ 0`）。本文 `kappa_of_K_basic` が証明せずに持ち込む `sinh 0.1`・`sinh 0.2` の数値の評価
（`ClaimKappaOfKBasic.lean` の `cosh_02_bounds`・`sinh_02_bounds`）だけが使う。本文の主張 `sinh_at_least_argument` の具体版は
`ClaimSinhAtLeastArgument.lean` にあり、`kappa_of_K_basic` はそれを引かないので、ここでは使わない。 -/
theorem self_le_sinh_of_nonneg {t : ℝ} (ht : 0 ≤ t) : t ≤ Real.sinh t :=
  Real.self_le_sinh_iff.2 ht

/-- `sinh t ≤ t cosh t`（`t ≥ 0`）。本文 `kappa_of_K_basic` が証明せずに持ち込む `sinh 0.1`・`sinh 0.2` の数値の評価
（`ClaimKappaOfKBasic.lean` の `cosh_02_bounds`・`sinh_02_bounds`）だけが使う。本文の主張 `sinh_at_most_argument_times_cosh` の
具体版は `ClaimSinhAtMostArgumentTimesCosh.lean` にあり、`kappa_of_K_basic` は本文の `sinh_zero` 以外のその根拠を引かないので、
ここでは `sinh_zero`・`sinh_derivative`・`cosh_monotone_on_nonnegative` を mathlib の `Real.sinh_zero`・`Real.hasDerivAt_sinh`・
`Real.cosh_le_cosh` で受ける。 -/
theorem sinh_le_mul_cosh_of_nonneg {t : ℝ} (ht : 0 ≤ t) : Real.sinh t ≤ t * Real.cosh t := by
  rcases ht.eq_or_lt with h0 | hpos
  · -- `t = 0`: `sinh_zero` より `sinh t = 0 = t cosh t`（`0 · cosh 0 = 0` は本文が書いていない段）
    rw [← h0, Real.sinh_zero, zero_mul]
  · have hcont : Continuous Real.cosh := Real.continuous_cosh
    calc Real.sinh t
        = Real.sinh t - 0 := (sub_zero (Real.sinh t)).symm  -- real_minus_zero_is_self（a → sinh t）を右辺から左辺へ
      _ = Real.sinh t - Real.sinh 0 := by rw [Real.sinh_zero]  -- sinh_zero
      _ = ∫ u in (0:ℝ)..t, Real.cosh u :=  -- (R4) を F = sinh に。sinh_derivative
          (intervalIntegral.integral_eq_sub_of_hasDerivAt (fun u _ => Real.hasDerivAt_sinh u)
            (hcont.intervalIntegrable _ _)).symm
      _ ≤ ∫ _u in (0:ℝ)..t, Real.cosh t :=  -- (R3) の単調性と、u ∈ [0,t] で cosh u ≤ cosh t（cosh_monotone_on_nonnegative）
          intervalIntegral.integral_mono_on hpos.le (hcont.intervalIntegrable _ _) intervalIntegrable_const
            (fun u hu => Real.cosh_le_cosh.2 (by
              -- |u| ≤ |t| へ読み替える段（0 ≤ u, 0 ≤ t で絶対値を外す）は本文に無い Lean だけの段
              rw [abs_of_nonneg hu.1, abs_of_nonneg hpos.le]
              exact hu.2))
      _ = t * Real.cosh t - 0 * Real.cosh t :=  -- (R4) を F(u) = u cosh t に。微分の公式で F' = cosh t
          intervalIntegral.integral_eq_sub_of_hasDerivAt (f := fun u => u * Real.cosh t)
            (fun u _ => by simpa using (hasDerivAt_id u).mul_const (Real.cosh t)) intervalIntegrable_const
      _ = t * Real.cosh t - 0 := by rw [zero_mul]  -- real_zero_times_is_zero（x → cosh t）
      _ = t * Real.cosh t := sub_zero (t * Real.cosh t)  -- real_minus_zero_is_self（a → t cosh t）

end Ising2D

/-
# 非負実数の平方の単調性（具体版）

対応する人手証明: `structured-latex/content/002_linear_space_general.ts` の
`nonnegative_real_square_is_monotone`。平方を積に開き、非負数を掛ける
不等式を二度適用する。
-/
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimSquareOfRealNumberIsProduct
import Mathlib.Data.Real.Basic

namespace Ising2D

/-- `u, v ∈ ℝ_{≥0}` かつ `u ≤ v` ならば `u² ≤ v²`。 -/
theorem nonnegative_real_square_is_monotone {u v : ℝ} (hu : 0 ≤ u) (hv : 0 ≤ v)
    (h : u ≤ v) : u ^ 2 ≤ v ^ 2 :=
  calc u ^ 2 = u * u := square_of_real_number_is_product u
    _ ≤ v * u := mul_le_mul_of_nonneg_right h hu
    _ ≤ v * v := mul_le_mul_of_nonneg_left h hv
    _ = v ^ 2 := (square_of_real_number_is_product v).symm

end Ising2D

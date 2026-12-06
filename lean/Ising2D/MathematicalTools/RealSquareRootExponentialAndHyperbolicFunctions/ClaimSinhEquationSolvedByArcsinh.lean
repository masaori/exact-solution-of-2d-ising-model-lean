/-
# `sinh u = y ⟺ u = arcsinh(y)`（**具体版**）

人手証明（正本は `structured-latex/content/020_critical_point.ts`）:
- `critical_claim_sinh_equation_solved_by_arcsinh`（ラベル `sinh_equation_solved_by_arcsinh`）

人手の両方向の 2 行の含意を、`sinh_eq_iff_eq_arsinh` の二つの枝に 1 対 1 で書く。
`sinh_of_arcsinh` は具体版 `sinh_of_arcsinh_real`、`sinh_is_injective` は具体版 `sinh_injective_real` で引く。
mathlib の `Real.sinh_arsinh`・`Real.arsinh_sinh` は使わない。
-/
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimSinhOfArcsinh

namespace Ising2D

/-- **`sinh_equation_solved_by_arcsinh`**: `u, y ∈ ℝ` について `sinh u = y ⟺ u = arcsinh(y)`。 -/
theorem sinh_eq_iff_eq_arsinh (u y : ℝ) : Real.sinh u = y ↔ u = Real.arsinh y := by
  constructor
  · intro h
    have h1 : Real.sinh u = Real.sinh (Real.arsinh y) := by
      rw [sinh_of_arcsinh_real y]; exact h               -- `sinh_of_arcsinh`
    exact sinh_injective_real h1                          -- `sinh_is_injective`
  · intro h
    have h1 : Real.sinh u = Real.sinh (Real.arsinh y) := by
      rw [h]                                              -- 等しい実数の `sinh` は等しい
    rw [sinh_of_arcsinh_real y] at h1                     -- `sinh_of_arcsinh`
    exact h1

end Ising2D

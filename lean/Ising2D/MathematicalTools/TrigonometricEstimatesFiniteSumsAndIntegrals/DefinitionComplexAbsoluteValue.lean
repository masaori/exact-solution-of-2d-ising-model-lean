/-
# 複素数の絶対値（具体版）

正本: `structured-latex/content/000_calculation_formulae_30_44.ts`
（`calculation_formulae_031_definition_abs_arg`、ラベル **`def_complex_absolute_value`**）

本文は `z=(x,y)∈ℂ` の絶対値を `|z|:=√(x²+y²)` と定める。
Lean では `Complex` のノルムをこれに当て、成分表示と値の非負性を確かめる。
平方根の引数 `x²+y²` が非負であることも定義の前提に合わせて示す。
-/
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimSquareOfRealNumberIsProduct
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionSqrtOfNonnegativeReal
import Mathlib.Analysis.Complex.Basic

namespace Ising2D

/-- **`def_complex_absolute_value`**: `x²+y² ≥ 0` であり、
`|(x,y)| = √(x²+y²) ∈ ℝ_{≥0}`。 -/
theorem complex_norm_mk_eq_sqrt_sq_add_sq (x y : ℝ) :
    0 ≤ x ^ 2 + y ^ 2 ∧
    ‖(⟨x, y⟩ : ℂ)‖ = Real.sqrt (x ^ 2 + y ^ 2) ∧
    0 ≤ ‖(⟨x, y⟩ : ℂ)‖ := by
  have hx : 0 ≤ x ^ 2 := sq_nonneg x
  have hy : 0 ≤ y ^ 2 := sq_nonneg y
  have hsum : 0 ≤ x ^ 2 + y ^ 2 :=
    calc
      0 = 0 + 0 := (zero_add 0).symm
      _ ≤ 0 + y ^ 2 := add_le_add_right hy 0
      _ ≤ x ^ 2 + y ^ 2 := add_le_add_left hx _
  have hnorm : ‖(⟨x, y⟩ : ℂ)‖ = Real.sqrt (x ^ 2 + y ^ 2) := by
    rw [Complex.norm_def, Complex.normSq_mk, ← square_of_real_number_is_product,
      ← square_of_real_number_is_product]
  exact ⟨hsum, hnorm, hnorm.symm ▸ (real_sqrt_nonneg_and_sq _ hsum).1⟩

end Ising2D

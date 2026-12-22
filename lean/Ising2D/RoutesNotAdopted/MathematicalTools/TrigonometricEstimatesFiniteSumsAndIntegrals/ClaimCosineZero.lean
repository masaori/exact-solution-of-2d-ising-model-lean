/-
# `cos 0 = 1`（**具体版**）

参照用: `structured-latex/notes/trigonometry_and_polar_form_replaced_by_imported_properties.ts`。

- 人手の `cos`（`def_cos`。`θ ∈ [-π/2, π/2]` で `cos θ = √(1-(sin θ)^2)`）は Lean の `Real.cos` で、
  `def_cos` の式は `real_cos_eq_sqrt_one_sub_sin_sq`（`DefinitionCos.lean`）で読む。人手の `√·^{(ℝ_{≥0})}` は `Real.sqrt` である。
- 人手の 6 行の鎖を `calc` で 1 行ずつ写す。

必要十分版は置かない。主張は特定の関数 `cos` の特定の点での値で、抽象度を上げる対象の構造を持たない。
-/
import Mathlib.Analysis.SpecialFunctions.Trigonometric.Basic
import Ising2D.RoutesNotAdopted.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimSineZero
import Ising2D.RoutesNotAdopted.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionCos
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimSquareOfRealNumberIsProduct
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimSqrtOfRealOneIsOne
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealZeroTimesIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealMinusZeroIsSelf

namespace Ising2D

/-- **人手 `cosine_zero`**: `cos 0 = 1`。 -/
theorem cosine_zero : Real.cos 0 = 1 := by
  have h0 := zero_in_closed_interval_from_minus_half_pi_to_half_pi
  calc Real.cos 0
      = Real.sqrt (1 - Real.sin 0 ^ 2) := real_cos_eq_sqrt_one_sub_sin_sq 0 h0.1 h0.2
                                  -- `def_cos` の `θ → 0`。`0 ∈ [-π/2,π/2]` は `zero_in_closed_interval_from_minus_half_pi_to_half_pi`
    _ = Real.sqrt (1 - 0 ^ 2) := by rw [sine_zero]                       -- `sine_zero`
    _ = Real.sqrt (1 - 0 * 0) := by rw [square_of_real_number_is_product 0] -- `square_of_real_number_is_product`（`r → 0`）
    _ = Real.sqrt (1 - 0) := by rw [real_zero_times_is_zero 0]           -- `real_zero_times_is_zero`（`x → 0`）
    _ = Real.sqrt 1 := by rw [real_minus_zero_is_self 1]                 -- `real_minus_zero_is_self`（`a → 1`）
    _ = 1 := sqrt_of_real_one_is_one                                     -- `sqrt_of_real_one_is_one`

end Ising2D

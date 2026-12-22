/-
# `arctan 0 = 0`（**具体版**）

参照用: `structured-latex/notes/trigonometry_and_polar_form_replaced_by_imported_properties.ts`。

- 人手の `arctan`（`def_arctan`）は Lean の `Real.arctan` で、定義の式は `real_arctan_eq_arcsin_div_sqrt` で読む。
- 人手の 8 行の鎖を `calc` で 1 行ずつ写す。最後の行の `arcsin(sin 0) = 0`（`def_sin` を `0 ∈ [−π/2, π/2]` で）は、
  `def_sin` の具体版 `real_sin_mem_and_arcsin_sin` の二つ目の成分で受ける。

必要十分版は置かない。主張は特定の関数 `arctan` の特定の点での値である。
-/
import Ising2D.RoutesNotAdopted.MathematicalTools.AnglesPolarCoordinatesComplexProductsAndQuotients.DefinitionArctan
import Ising2D.RoutesNotAdopted.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimSineZero
import Ising2D.RoutesNotAdopted.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionSin
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimSquareOfRealNumberIsProduct
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimSqrtOfRealOneIsOne
import Ising2D.RoutesNotAdopted.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimZeroInClosedIntervalFromMinusHalfPiToHalfPi
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealZeroTimesIsZero
import Ising2D.RoutesNotAdopted.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealZeroDividedIsZero

namespace Ising2D

/-- **人手 `arctan_zero`**: `arctan 0 = 0`。 -/
theorem arctan_zero : Real.arctan 0 = 0 := by
  have h0 := zero_in_closed_interval_from_minus_half_pi_to_half_pi
  calc Real.arctan 0
      = Real.arcsin (0 / Real.sqrt (1 + 0 ^ 2)) := real_arctan_eq_arcsin_div_sqrt 0
                                                -- `def_arctan` の `x → 0`
    _ = Real.arcsin (0 / Real.sqrt (1 + 0 * 0)) := by rw [square_of_real_number_is_product 0]
                                                -- `square_of_real_number_is_product`（`r → 0`）
    _ = Real.arcsin (0 / Real.sqrt (1 + 0)) := by rw [real_zero_times_is_zero 0]
                                                -- `real_zero_times_is_zero`（`x → 0`）
    _ = Real.arcsin (0 / Real.sqrt 1) := by rw [add_zero]
                                                -- `0` は ℝ の加法の単位元 `x + 0 = x`（`x → 1`）
    _ = Real.arcsin (0 / 1) := by rw [sqrt_of_real_one_is_one]
                                                -- `sqrt_of_real_one_is_one`
    _ = Real.arcsin 0 := by rw [real_zero_divided_is_zero 1 one_ne_zero]
                                                -- `real_zero_divided_is_zero`（`x → 1`。`1 ≠ 0` は体 ℝ の公理 `0 ≠ 1`）
    _ = Real.arcsin (Real.sin 0) := by rw [sine_zero]
                                                -- `sine_zero`
    _ = 0 := (real_sin_mem_and_arcsin_sin 0 h0.1 h0.2).2          -- `def_sin` を `0 ∈ [−π/2, π/2]`（`zero_in_closed_interval_from_minus_half_pi_to_half_pi`）で

end Ising2D

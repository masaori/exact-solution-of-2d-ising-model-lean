/-
# 角度表現の切断は 0 の同値類を 0 へ送る（**具体版**）

参照用: `structured-latex/notes/trigonometry_and_polar_form_replaced_by_imported_properties.ts`。
（`calculation_formulae_claim_angle_section_of_zero_is_zero`、ラベル **`angle_section_of_zero_is_zero`**）

人手の 5 行の鎖を `calc` で写す（`section_of_angle_representation` の `θ → 0, n → n_0`、`angle_section_integer_of_zero_is_zero` の
`n_0 = 0`、`real_times_zero_is_zero`・`real_zero_times_is_zero`・`real_minus_zero_is_self`）。

必要十分版は置かない。主張は特定の同値類での値である。
-/
import Ising2D.RoutesNotAdopted.MathematicalTools.AnglesPolarCoordinatesComplexProductsAndQuotients.DefinitionSectionOfAngleRepresentation
import Ising2D.RoutesNotAdopted.MathematicalTools.AnglesPolarCoordinatesComplexProductsAndQuotients.ClaimAngleSectionIntegerOfZeroIsZero

namespace Ising2D

open Real

/-- **人手 `angle_section_of_zero_is_zero`**: `s_{[0,2π)}([0]_{∼_angle}) = 0`。 -/
theorem angle_section_of_zero_is_zero : angleSection (angleClass 0) = 0 := by
  have h0 := angle_section_integer_of_zero_is_zero.1
  calc angleSection (angleClass 0)
      = 0 - 2 * ((0 : ℤ) : ℝ) * π := angleSection_mk 0 0 h0
                                    -- `section_of_angle_representation`（`θ → 0, n → n_0`）と `angle_section_integer_of_zero_is_zero` の `n_0 = 0`
    _ = 0 - 2 * 0 * π := by rw [Int.cast_zero]
    _ = 0 - 0 * π := by rw [real_times_zero_is_zero 2]       -- `real_times_zero_is_zero`（`x → 2`）
    _ = 0 - 0 := by rw [real_zero_times_is_zero π]           -- `real_zero_times_is_zero`（`x → π`）
    _ = 0 := real_minus_zero_is_self 0                       -- `real_minus_zero_is_self`（`a → 0`）

end Ising2D

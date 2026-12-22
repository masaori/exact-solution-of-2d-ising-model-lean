/-
# 角度 0 に対する切断の整数は 0（**具体版**）

参照用: `structured-latex/notes/trigonometry_and_polar_form_replaced_by_imported_properties.ts`。
（`calculation_formulae_claim_angle_section_integer_of_zero_is_zero`、ラベル **`angle_section_integer_of_zero_is_zero`**）

人手の証明の段に対応させる: `0 − 2·0·π = 0` の 3 行の鎖（`real_times_zero_is_zero`・`real_zero_times_is_zero`・
`real_minus_zero_is_self`）、`0 ≤ 0` と `0 < 2π` に当てて `n = 0` が条件を満たすこと、`angle_section_existence_uniqueness` の一意性。
主張「条件を満たすただ一つの `n` は `0`」を、Lean では「`0` は条件を満たし、条件を満たす `n` は `0` に等しい」の二つの成分で述べる。
`0 < 2π` は人手が `pi_is_positive` から引く。

必要十分版は置かない。主張は特定の数についての値である。
-/
import Ising2D.RoutesNotAdopted.MathematicalTools.AnglesPolarCoordinatesComplexProductsAndQuotients.ClaimAngleSectionExistenceUniqueness
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealTimesZeroIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealZeroTimesIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealMinusZeroIsSelf

namespace Ising2D

open Real

/-- **人手 `angle_section_integer_of_zero_is_zero`**: `0 ≤ 0 − 2nπ < 2π` を満たすただ一つの `n ∈ ℤ` は `0` である
（`0` は条件を満たし、条件を満たす `n` は `0`）。 -/
theorem angle_section_integer_of_zero_is_zero :
    (0 ≤ (0 : ℝ) - 2 * ((0 : ℤ) : ℝ) * π ∧ (0 : ℝ) - 2 * ((0 : ℤ) : ℝ) * π < 2 * π) ∧
    ∀ n : ℤ, 0 ≤ (0 : ℝ) - 2 * (n : ℝ) * π ∧ (0 : ℝ) - 2 * (n : ℝ) * π < 2 * π → n = 0 := by
  have h2pi : 0 < 2 * π := mul_pos two_pos pi_is_positive       -- `pi_is_positive` の `0 < π` と `0 < 2`
  have hval : (0 : ℝ) - 2 * ((0 : ℤ) : ℝ) * π = 0 :=
    calc (0 : ℝ) - 2 * ((0 : ℤ) : ℝ) * π = 0 - 2 * 0 * π := by rw [Int.cast_zero]
      _ = 0 - 0 * π := by rw [real_times_zero_is_zero 2]       -- `real_times_zero_is_zero`（`x → 2`）
      _ = 0 - 0 := by rw [real_zero_times_is_zero π]           -- `real_zero_times_is_zero`（`x → π`）
      _ = 0 := real_minus_zero_is_self 0                       -- `real_minus_zero_is_self`（`a → 0`）
  have h0 : 0 ≤ (0 : ℝ) - 2 * ((0 : ℤ) : ℝ) * π ∧ (0 : ℝ) - 2 * ((0 : ℤ) : ℝ) * π < 2 * π := by
    rw [hval]; exact ⟨le_refl 0, h2pi⟩                        -- `0 ≤ 0` と `0 < 2π`
  exact ⟨h0, fun n hn => (angle_section_existence_uniqueness 0).unique hn h0⟩
                                                               -- `angle_section_existence_uniqueness` の一意性

end Ising2D

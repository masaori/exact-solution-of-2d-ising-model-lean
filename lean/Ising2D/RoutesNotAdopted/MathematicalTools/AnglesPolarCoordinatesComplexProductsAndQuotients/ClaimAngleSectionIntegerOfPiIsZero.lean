/-
# 角度 π に対する切断の整数は 0（**具体版**）

参照用: `structured-latex/notes/trigonometry_and_polar_form_replaced_by_imported_properties.ts`。
（`calculation_formulae_claim_angle_section_integer_of_pi_is_zero`、ラベル **`angle_section_integer_of_pi_is_zero`**）

人手の証明の段に対応させる: `π < 2π` の 5 行の鎖、`π − 2·0·π = π` の 3 行の鎖（`real_times_zero_is_zero`・
`real_zero_times_is_zero`・`real_minus_zero_is_self`）、`0 ≤ π` と `π < 2π` に当てて `n = 0` が条件を満たすこと、
`angle_section_existence_uniqueness` の一意性。主張は `angle_section_integer_of_zero_is_zero` と同じく二つの成分で述べる。
`0 < π` は人手が `pi_is_positive` から引く。

必要十分版は置かない。主張は特定の数についての値である。
-/
import Ising2D.RoutesNotAdopted.MathematicalTools.AnglesPolarCoordinatesComplexProductsAndQuotients.ClaimAngleSectionExistenceUniqueness
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealTimesZeroIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealZeroTimesIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealMinusZeroIsSelf
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionRealTwo

namespace Ising2D

open Real

/-- **人手 `angle_section_integer_of_pi_is_zero`**: `0 ≤ π − 2nπ < 2π` を満たすただ一つの `n ∈ ℤ` は `0` である
（`0` は条件を満たし、条件を満たす `n` は `0`）。 -/
theorem angle_section_integer_of_pi_is_zero :
    (0 ≤ π - 2 * ((0 : ℤ) : ℝ) * π ∧ π - 2 * ((0 : ℤ) : ℝ) * π < 2 * π) ∧
    ∀ n : ℤ, 0 ≤ π - 2 * (n : ℝ) * π ∧ π - 2 * (n : ℝ) * π < 2 * π → n = 0 := by
  have hpi : 0 < π := pi_is_positive                              -- `pi_is_positive`
  have hlt : π < 2 * π :=
    calc π = 0 + π := (zero_add π).symm                        -- `0 + x = x`（`x → π`）を右辺から左辺へ
      _ < π + π := by linarith                                 -- `0 < π` の両辺に `π` を足す
      _ = 1 * π + 1 * π := by rw [one_mul]                     -- `1·x = x`（`x → π`）を 2 箇所へ、右辺から左辺へ
      _ = (1 + 1) * π := (add_mul 1 1 π).symm                  -- 分配律
      _ = 2 * π := by rw [← real_two_eq_one_add_one]                  -- `def_real_two` を右辺から左辺へ
  have hval : π - 2 * ((0 : ℤ) : ℝ) * π = π :=
    calc π - 2 * ((0 : ℤ) : ℝ) * π = π - 2 * 0 * π := by rw [Int.cast_zero]
      _ = π - 0 * π := by rw [real_times_zero_is_zero 2]       -- `real_times_zero_is_zero`（`x → 2`）
      _ = π - 0 := by rw [real_zero_times_is_zero π]           -- `real_zero_times_is_zero`（`x → π`）
      _ = π := real_minus_zero_is_self π                       -- `real_minus_zero_is_self`（`a → π`）
  have h0 : 0 ≤ π - 2 * ((0 : ℤ) : ℝ) * π ∧ π - 2 * ((0 : ℤ) : ℝ) * π < 2 * π := by
    rw [hval]; exact ⟨hpi.le, hlt⟩                             -- `0 ≤ π` と `π < 2π`
  exact ⟨h0, fun n hn => (angle_section_existence_uniqueness π).unique hn h0⟩
                                                               -- `angle_section_existence_uniqueness` の一意性

end Ising2D

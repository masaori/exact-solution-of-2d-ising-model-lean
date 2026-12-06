/-
# 複素数から 0 を引いても変わらない（**具体版**）

正本: `structured-latex/content/000_calculation_formulae_20_29.ts`
（`calculation_formulae_claim_complex_minus_zero_is_self`、ラベル **`complex_minus_zero_is_self`**）

## 人手証明との対応

| 人手 | Lean |
| --- | --- |
| 4 行の鎖（`def_complex_difference` → `multiply_by_minus_one`（`z → 0_ℂ`） → `complex_times_zero_is_zero`（`z → -1_ℂ`） → 加法の単位元） | `complex_minus_zero_is_self` の `calc` の 4 段 |

- mathlib の `sub_zero` は使わない（人手の鎖をそのまま書くため）。

必要十分版は置かない: 鎖の各段は本文の定義・主張の具体版を引くだけで、主張に固有の構造が無い。
-/
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexNegationAndDifference
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexTimesZeroIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField

namespace Ising2D

/-- **人手 `complex_minus_zero_is_self`**: `z ∈ ℂ` について `z - 0_ℂ = z`（人手の 4 行の鎖と 1 対 1 の `calc`）。 -/
theorem complex_minus_zero_is_self (z : ℂ) : z - 0 = z :=
  calc z - 0
      = z + -0 := complex_sub_eq_add_neg z 0                               -- `def_complex_difference`（`z → z, w → 0_ℂ`）
    _ = z + ((-1 : ℝ) : ℂ) * 0 := by rw [complex_neg_eq_ofReal_neg_one_mul 0] -- `multiply_by_minus_one`（`z → 0_ℂ`）
    _ = z + 0 := by rw [complex_times_zero_is_zero]                         -- `complex_times_zero_is_zero`（`z → -1_ℂ`）
    _ = z := complex_numbers_form_a_field_add_zero z                       -- `complex_numbers_form_a_field` の加法の単位元

end Ising2D

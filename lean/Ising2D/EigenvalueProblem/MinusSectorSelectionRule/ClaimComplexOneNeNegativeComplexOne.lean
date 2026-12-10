/-
# `1_ℂ ≠ −1_ℂ`（具体版）

正本: `structured-latex/content/eigenvalue_problem_minus_sector_selection_rule.ts`
（`minus_sector_selection_rule_claim_complex_one_ne_negative_complex_one`、ラベル **`complex_one_ne_negative_complex_one`**）

## 人手証明との対応

| 人手証明 | Lean |
| --- | --- |
| `1_ℂ = −1_ℂ` と仮定したときの 3 行の鎖 `2_ℂ = 1_ℂ + 1_ℂ = (−1_ℂ) + 1_ℂ = 0_ℂ` | `complex_one_ne_negative_complex_one` の `calc` |
| `inclusion_rr_to_cc_is_injective`（`a → 2, b → 0`）で `2 = 0`、`real_two_is_nonzero` に反する | 同じ宣言の最後の行 |

人手の `1_ℂ, 0_ℂ, 2_ℂ`（`inclusion_rr_to_cc` の略記 `r_ℂ`）は `((1 : ℝ) : ℂ)` などで、`1 : ℂ` と定義で一致する。

必要十分版は置かない。
-/
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimOnePlusOneIsTwoInCC
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimNegationInProductAndNegationPlusSelfInCC
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealTwoIsNonzero
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.DefinitionRealMatrixOfRealEntryMatrix

namespace Ising2D

/-- **本文 `complex_one_ne_negative_complex_one`**: `1_ℂ ≠ −1_ℂ`。 -/
theorem complex_one_ne_negative_complex_one : (1 : ℂ) ≠ -1 := by
  intro h                                               -- `1_ℂ = −1_ℂ` と仮定する
  have h20 : ((2 : ℝ) : ℂ) = ((0 : ℝ) : ℂ) :=
    calc ((2 : ℝ) : ℂ)
        = (1 : ℂ) + 1 := complex_one_add_one_eq_ofReal_two.symm
                                                        -- `one_plus_one_is_two_in_cc` を右辺から左辺へ
      _ = (-1 : ℂ) + 1 := congrArg (fun z : ℂ => z + 1) h -- 仮定 `1_ℂ = −1_ℂ` を第 1 項へ
      _ = ((0 : ℝ) : ℂ) := by rw [neg_add_self_complex]; simp
                                                        -- `negation_plus_self_is_zero_in_cc`（`x → 1_ℂ`）
  exact real_two_is_nonzero (inclusion_rr_to_cc_is_injective h20)
                                                        -- `inclusion_rr_to_cc_is_injective`（`a → 2, b → 0`）で `2 = 0`、`real_two_is_nonzero` に反する

end Ising2D

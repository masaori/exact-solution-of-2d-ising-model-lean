/-
# 正の実数の有限積は正（**具体版**）

正本: `structured-latex/content/000_calculation_formulae_20_29.ts`
（`calculation_formulae_claim_finite_product_of_positive_reals_is_positive`、ラベル **`finite_product_of_positive_reals_is_positive`**）

## 人手証明との対応

| 人手 | Lean |
| --- | --- |
| `m = 1` の 2 行（`def_finite_product_of_real_numbers` → 仮定 `r_1 > 0`） | `finite_product_of_positive_reals_is_positive` の `0` の節の `calc` の 2 段 |
| `m → m+1` の前置き（帰納法の仮定で `Π_{j=1}^{m} r_j > 0`、仮定で `r_{m+1} > 0`） | `m + 1` の節の `hprod`・`hlast` |
| `m → m+1` の 2 行（`def_finite_product_of_real_numbers` → ℝ で `a > 0, b > 0` なら `ab > 0`） | `m + 1` の節の `calc` の 2 段 |

- 人手の `r_1, …, r_m`（`m ≥ 1`）は Lean の `r : Fin (m + 1) → ℝ` である（人手の `m` は Lean の `m + 1`。添字は 0 始まりで、人手の `j` は `j - 1`）。
- 人手の有限積（`def_finite_product_of_real_numbers`）は Lean の `∏ j, r j`（`Finset.prod`）で、定義の 2 つの式は
  定義の具体版 `finset_prod_fin_real_eq_finite_product_of_real_numbers`（`DefinitionFiniteProductOverIndexSet.lean`）の二つの式で受ける。
  人手の添字 `1`・`m+1` に当たる Lean の添字が `0 : Fin 1`・`Fin.last (m + 1)` であることは `finIndexToZZ_one_zero_of_positive_reals`・`finIndexToZZ_last_of_positive_reals`。
- 人手が引く `real_product_of_positives_is_positive` は同じ名前の具体版で読む。mathlib の `Finset.prod_pos` は使わない。

必要十分版は `Ising2D/NecSuf/FiniteProductOfPositiveElementsIsPositive.lean`、具体版をその系として導くのは
`ClaimFiniteProductOfPositiveRealsIsPositiveFromNecSuf.lean`。
-/
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealProductOfPositivesIsPositive
import Mathlib.Algebra.BigOperators.Fin
import Mathlib.Algebra.Order.Ring.Defs
import Mathlib.Data.Real.Basic
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionFiniteProductOverIndexSet

namespace Ising2D

/-- Lean の添字 `0 : Fin 1` の像は人手の添字 `1`。 -/
private theorem finIndexToZZ_one_zero_of_positive_reals : finIndexToZZ 1 0 = 1 := by
  simp [finIndexToZZ, inclusionNNtoZZ_eq_natCast]

/-- Lean の添字 `Fin.last m : Fin (m+1)` の像は人手の添字 `ι_{ℕ→ℤ}(m+1)`。 -/
private theorem finIndexToZZ_last_of_positive_reals (m : ℕ) : finIndexToZZ (m + 1) (Fin.last m) = inclusionNNtoZZ (m + 1) :=
  (finIndexToZZ_eq_iff_val_add_one_eq (m + 1) (Fin.last m)).2 (by simp)

/-- **人手 `finite_product_of_positive_reals_is_positive`**: すべての `j` で `r_j > 0` なら `Π_{j=1}^{m} r_j > 0`
（人手の `m` は Lean の `m + 1`）。 -/
theorem finite_product_of_positive_reals_is_positive :
    ∀ (m : ℕ) (r : Fin (m + 1) → ℝ), (∀ j, 0 < r j) → ∏ j, r j > 0
  | 0, r, hr =>
    calc ∏ j, r j
        = r 0 := finset_prod_fin_real_eq_finite_product_of_real_numbers.1 r 0 finIndexToZZ_one_zero_of_positive_reals
                                                                              -- `def_finite_product_of_real_numbers`
      _ > 0 := hr 0                                                           -- 仮定 `r_1 > 0`
  | m + 1, r, hr =>
    have hprod : ∏ j : Fin (m + 1), r (Fin.castSucc j) > 0 :=
      finite_product_of_positive_reals_is_positive m (fun j => r (Fin.castSucc j)) (fun j => hr _)
                                                                              -- 帰納法の仮定（`r_1, …, r_m` に当てる）
    have hlast : r (Fin.last (m + 1)) > 0 := hr _                             -- 仮定 `r_{m+1} > 0`
    calc ∏ j, r j
        = (∏ j : Fin (m + 1), r (Fin.castSucc j)) * r (Fin.last (m + 1)) :=
          finset_prod_fin_real_eq_finite_product_of_real_numbers.2 (m + 1) (Nat.le_add_left 1 m) r
            (fun j => r (Fin.castSucc j))
            (fun i j hij => congrArg r (Fin.ext (by
              simp only [finIndexToZZ, inclusionNNtoZZ_eq_natCast] at hij
              simp only [Fin.val_castSucc]; omega)))
            (Fin.last (m + 1)) (finIndexToZZ_last_of_positive_reals (m + 1))                    -- `def_finite_product_of_real_numbers`
      _ > 0 := real_product_of_positives_is_positive _ _ hprod hlast  -- `real_product_of_positives_is_positive`
                                                                              -- （`a → Π_{j=1}^{m} r_j`、`b → r_{m+1}`）

end Ising2D

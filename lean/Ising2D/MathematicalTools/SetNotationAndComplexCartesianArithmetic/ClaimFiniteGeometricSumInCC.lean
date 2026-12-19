/-
# 複素数の有限等比和（具体版）

正本: `structured-latex/content/000_calculation_formulae_30_44.ts`
（ラベル **`finite_geometric_sum_in_cc`**）。

人手と同じく、分母の非零、`r^1 = r`、初項、分子の整理、帰納の式の順に示す。
有限和の添字 `j = 1, …, n` は、`Fin n` の元 `j` に `j.val + 1` を対応させる。
-/
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionFiniteSumOverIndexSet
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionNonzeroComplexNumbers
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexQuotient
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexInverse
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexZeroPlusIsOriginal
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimNegationInProductAndNegationPlusSelfInCC
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionPowerOfComplexNumber

namespace Ising2D

/-- 本文 `finite_geometric_sum_in_cc`: `n ≥ 1` における分母の定義域と有限和。 -/
theorem finite_geometric_sum_in_cc (r : ℂ) (hr : r ≠ 1) (n : ℕ) (hn : 1 ≤ n) :
    (1 - r) ∈ nonzeroComplexNumbers ∧
      (∑ j : Fin n, r ^ (j.val + 1)) = r * (1 - r ^ n) / (1 - r) := by
  have hden : 1 - r ≠ 0 := by
    intro hzero
    apply hr
    calc
      r = 0 + r := (complex_zero_plus_is_original r).symm
      _ = (1 - r) + r := by rw [hzero]
      _ = (1 + -r) + r := by rw [sub_eq_add_neg]
      _ = 1 + (-r + r) := complex_numbers_form_a_field_add_assoc 1 (-r) r
      _ = 1 + 0 := by rw [neg_add_self_complex]
      _ = 1 := complex_numbers_form_a_field_add_zero 1
  refine ⟨(mem_nonzeroComplexNumbers _).2 hden, ?_⟩
  have hr1 : r ^ 1 = r := by
    calc
      r ^ 1 = r ^ 0 * r := by rw [← Nat.zero_add 1]; exact ((complex_pow_zero_and_succ r).2 0)
      _ = 1 * r := by rw [(complex_pow_zero_and_succ r).1]
      _ = r := complex_numbers_form_a_field_one_mul r
  rcases n with _ | m
  · omega
  induction m with
  | zero =>
      calc
        (∑ j : Fin 1, r ^ (j.val + 1)) = r ^ 1 := by rw [Fin.sum_univ_one]; rfl
        _ = r := hr1
        _ = r * 1 := (complex_numbers_form_a_field_mul_one r).symm
        _ = r * ((1 - r) * (1 - r)⁻¹) := by rw [complex_mul_inv_cancel _ hden]
        _ = (r * (1 - r)) * (1 - r)⁻¹ := (complex_numbers_form_a_field_mul_assoc _ _ _).symm
        _ = (r * (1 - r ^ 1)) * (1 - r)⁻¹ := by rw [hr1]
        _ = r * (1 - r ^ 1) / (1 - r) := (complex_div_eq_mul_inv _ _ hden).symm
  | succ m ih =>
      have hnum : r * (1 - r ^ (m + 1)) + r ^ (m + 2) * (1 - r) =
          r * (1 - r ^ (m + 2)) := by
        calc
          r * (1 - r ^ (m + 1)) + r ^ (m + 2) * (1 - r)
              = r * (1 + -(r ^ (m + 1))) + r ^ (m + 2) * (1 + -r) := by rw [sub_eq_add_neg, sub_eq_add_neg]
          _ = (r * 1 + r * -(r ^ (m + 1))) + (r ^ (m + 2) * 1 + r ^ (m + 2) * -r) := by
                rw [complex_numbers_form_a_field_mul_add, complex_numbers_form_a_field_mul_add]
          _ = (r + r * -(r ^ (m + 1))) + (r ^ (m + 2) + r ^ (m + 2) * -r) := by
                rw [complex_numbers_form_a_field_mul_one, complex_numbers_form_a_field_mul_one]
          _ = (r + -(r * r ^ (m + 1))) + (r ^ (m + 2) + -(r ^ (m + 2) * r)) := by
                rw [mul_neg_eq_neg_mul_complex, mul_neg_eq_neg_mul_complex]
          _ = (r + -(r ^ (m + 1) * r)) + (r ^ (m + 2) + -(r ^ (m + 2) * r)) := by
                rw [complex_numbers_form_a_field_mul_comm r (r ^ (m + 1))]
          _ = (r + -(r ^ (m + 2))) + (r ^ (m + 2) + -(r ^ (m + 2) * r)) := by
                rw [← (complex_pow_zero_and_succ r).2 (m + 1)]
          _ = r + (-(r ^ (m + 2)) + (r ^ (m + 2) + -(r ^ (m + 2) * r))) :=
                complex_numbers_form_a_field_add_assoc _ _ _
          _ = r + ((-(r ^ (m + 2)) + r ^ (m + 2)) + -(r ^ (m + 2) * r)) := by
                rw [complex_numbers_form_a_field_add_assoc (-(r ^ (m + 2))) (r ^ (m + 2)) (-(r ^ (m + 2) * r))]
          _ = r + (0 + -(r ^ (m + 2) * r)) := by rw [neg_add_self_complex]
          _ = r + -(r ^ (m + 2) * r) := by rw [complex_zero_plus_is_original]
          _ = r + -(r * r ^ (m + 2)) := by rw [complex_numbers_form_a_field_mul_comm]
          _ = r * 1 + -(r * r ^ (m + 2)) := by rw [complex_numbers_form_a_field_mul_one]
          _ = r * 1 + r * -(r ^ (m + 2)) := by rw [mul_neg_eq_neg_mul_complex]
          _ = r * (1 + -(r ^ (m + 2))) := (complex_numbers_form_a_field_mul_add _ _ _).symm
          _ = r * (1 - r ^ (m + 2)) := by rw [sub_eq_add_neg]
      calc
        (∑ j : Fin (m + 2), r ^ (j.val + 1))
            = (∑ j : Fin (m + 1), r ^ (j.val + 1)) + r ^ (m + 2) := by
                rw [Fin.sum_univ_castSucc]; rfl
        _ = r * (1 - r ^ (m + 1)) / (1 - r) + r ^ (m + 2) := by rw [ih (by omega)]
        _ = (r * (1 - r ^ (m + 1))) * (1 - r)⁻¹ + r ^ (m + 2) := by
              rw [complex_div_eq_mul_inv _ _ hden]
        _ = (r * (1 - r ^ (m + 1))) * (1 - r)⁻¹ + r ^ (m + 2) * 1 := by
              rw [complex_numbers_form_a_field_mul_one]
        _ = (r * (1 - r ^ (m + 1))) * (1 - r)⁻¹ + r ^ (m + 2) * ((1 - r) * (1 - r)⁻¹) := by
              rw [complex_mul_inv_cancel _ hden]
        _ = (r * (1 - r ^ (m + 1))) * (1 - r)⁻¹ + (r ^ (m + 2) * (1 - r)) * (1 - r)⁻¹ := by
              rw [complex_numbers_form_a_field_mul_assoc (r ^ (m + 2)) (1 - r) ((1 - r)⁻¹)]
        _ = (r * (1 - r ^ (m + 1)) + r ^ (m + 2) * (1 - r)) * (1 - r)⁻¹ := by
              rw [complex_numbers_form_a_field_add_mul]
        _ = (r * (1 - r ^ (m + 2))) * (1 - r)⁻¹ := by rw [hnum]
        _ = r * (1 - r ^ (m + 2)) / (1 - r) := (complex_div_eq_mul_inv _ _ hden).symm

end Ising2D

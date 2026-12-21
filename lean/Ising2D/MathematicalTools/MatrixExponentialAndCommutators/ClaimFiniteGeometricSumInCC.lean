import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionFiniteSumOverIndexSet
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexQuotient
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexNegationAndDifference
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexInverse
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimNegationInProductAndNegationPlusSelfInCC
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexZeroPlusIsOriginal
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimMultiplicativeGroupOfCC
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionPowerOfComplexNumber

namespace Ising2D

/-- **人手 `finite_geometric_sum_in_cc`**: 正の項数の等比数列の和。 -/
theorem finite_geometric_sum_in_cc (r : ℂ) (hr : r ≠ 1) (n : ℕ) :
    1 - r ≠ 0 ∧
      (∑ j : Fin (n + 1), r ^ (j.val + 1)) = r * (1 - r ^ (n + 1)) / (1 - r) := by
  have hden : (1 : ℂ) - r ≠ 0 := by
    intro h
    have : r = 1 := by
      calc r = 0 + r := (complex_zero_plus_is_original r).symm
        _ = (1 - r) + r := by rw [h]
        _ = (1 + -r) + r := by rw [complex_sub_eq_add_neg]
        _ = 1 + (-r + r) := complex_numbers_form_a_field_add_assoc _ _ _
        _ = 1 + 0 := by rw [neg_add_self_complex]
        _ = 1 := complex_numbers_form_a_field_add_zero _
    exact hr this
  refine ⟨hden, ?_⟩
  induction n with
  | zero =>
      calc
        (∑ j : Fin 1, r ^ (j.val + 1)) = r ^ 1 := by
          have h := finset_sum_fin_complex_eq_finite_sum_of_complex_numbers.2.1
            (fun j : Fin 1 => r ^ (j.val + 1)) (0 : Fin 1)
            (by simp [finIndexToZZ, inclusionNNtoZZ_eq_natCast])
          simpa only [Fin.val_zero, zero_add] using h
        _ = r := by rw [(complex_pow_zero_and_succ r).2 0, (complex_pow_zero_and_succ r).1, complex_numbers_form_a_field_one_mul]
        _ = r * 1 := (complex_numbers_form_a_field_mul_one _).symm
        _ = r * ((1 - r) * (1 - r)⁻¹) := by rw [multiplicative_group_of_cc_mul_inv_cancel _ hden]
        _ = (r * (1 - r)) * (1 - r)⁻¹ :=
          (complex_numbers_form_a_field_mul_assoc _ _ _).symm
        _ = (r * (1 - r ^ 1)) * (1 - r)⁻¹ := by rw [(complex_pow_zero_and_succ r).2 0, (complex_pow_zero_and_succ r).1, complex_numbers_form_a_field_one_mul]
        _ = r * (1 - r ^ 1) / (1 - r) := (complex_div_eq_mul_inv _ _ hden).symm
  | succ n ih =>
      have hnum : r * (1 - r ^ (n + 1)) + r ^ (n + 2) * (1 - r) =
          r * (1 - r ^ (n + 2)) := by
        calc
          r * (1 - r ^ (n + 1)) + r ^ (n + 2) * (1 - r)
              = r * (1 + -(r ^ (n + 1))) + r ^ (n + 2) * (1 + -r) := by
                  rw [complex_sub_eq_add_neg, complex_sub_eq_add_neg]
          _ = (r * 1 + r * -(r ^ (n + 1))) +
                (r ^ (n + 2) * 1 + r ^ (n + 2) * -r) := by
                  rw [complex_numbers_form_a_field_mul_add, complex_numbers_form_a_field_mul_add]
          _ = (r + r * -(r ^ (n + 1))) + (r ^ (n + 2) + r ^ (n + 2) * -r) := by
                  rw [complex_numbers_form_a_field_mul_one, complex_numbers_form_a_field_mul_one]
          _ = (r + -(r * r ^ (n + 1))) + (r ^ (n + 2) + -(r ^ (n + 2) * r)) := by
                  rw [mul_neg_eq_neg_mul_complex, mul_neg_eq_neg_mul_complex]
          _ = (r + -(r ^ (n + 1) * r)) + (r ^ (n + 2) + -(r ^ (n + 2) * r)) := by
                  rw [complex_numbers_form_a_field_mul_comm r (r ^ (n + 1))]
          _ = (r + -(r ^ (n + 2))) + (r ^ (n + 2) + -(r ^ (n + 2) * r)) := by
                  rw [show n + 2 = (n + 1) + 1 by omega, (complex_pow_zero_and_succ r).2 (n + 1)]
          _ = r + (-(r ^ (n + 2)) + (r ^ (n + 2) + -(r ^ (n + 2) * r))) :=
                complex_numbers_form_a_field_add_assoc _ _ _
          _ = r + ((-(r ^ (n + 2)) + r ^ (n + 2)) + -(r ^ (n + 2) * r)) := by
                congr 1
                exact (complex_numbers_form_a_field_add_assoc _ _ _).symm
          _ = r + (0 + -(r ^ (n + 2) * r)) := by rw [neg_add_self_complex]
          _ = r + -(r ^ (n + 2) * r) := by rw [complex_zero_plus_is_original]
          _ = r + -(r * r ^ (n + 2)) := by rw [complex_numbers_form_a_field_mul_comm r (r ^ (n + 2))]
          _ = r * 1 + -(r * r ^ (n + 2)) := by rw [complex_numbers_form_a_field_mul_one]
          _ = r * 1 + r * -(r ^ (n + 2)) := by rw [mul_neg_eq_neg_mul_complex]
          _ = r * (1 + -(r ^ (n + 2))) := by rw [complex_numbers_form_a_field_mul_add]
          _ = r * (1 - r ^ (n + 2)) := by rw [complex_sub_eq_add_neg]
      calc
        (∑ j : Fin (n + 2), r ^ (j.val + 1))
            = (∑ j : Fin (n + 1), r ^ (j.val + 1)) + r ^ (n + 2) := by
              have hcompat : ∀ (i : Fin (n + 1)) (j : Fin (n + 2)),
                  finIndexToZZ (n + 1) i = finIndexToZZ (n + 2) j →
                  r ^ (i.val + 1) = r ^ (j.val + 1) := by
                intro i j hij
                simp only [finIndexToZZ, inclusionNNtoZZ_eq_natCast] at hij
                congr 1
                omega
              have hlast : finIndexToZZ (n + 2) (Fin.last (n + 1)) =
                  inclusionNNtoZZ (n + 2) := by
                simp only [finIndexToZZ, inclusionNNtoZZ_eq_natCast, Fin.val_last]
                omega
              have h := finset_sum_fin_complex_eq_finite_sum_of_complex_numbers.2.2
                (n + 1) (by omega)
                (fun j : Fin (n + 2) => r ^ (j.val + 1))
                (fun j : Fin (n + 1) => r ^ (j.val + 1)) hcompat
                (Fin.last (n + 1)) hlast
              simpa only [Fin.val_last] using h
        _ = r * (1 - r ^ (n + 1)) / (1 - r) + r ^ (n + 2) := by rw [ih]
        _ = (r * (1 - r ^ (n + 1))) * (1 - r)⁻¹ + r ^ (n + 2) := by
              rw [complex_div_eq_mul_inv _ _ hden]
        _ = (r * (1 - r ^ (n + 1))) * (1 - r)⁻¹ +
              (r ^ (n + 2) * (1 - r)) * (1 - r)⁻¹ := by
                congr 1
                calc
                  r ^ (n + 2) = r ^ (n + 2) * 1 :=
                    (complex_numbers_form_a_field_mul_one _).symm
                  _ = r ^ (n + 2) * ((1 - r) * (1 - r)⁻¹) := by rw [multiplicative_group_of_cc_mul_inv_cancel _ hden]
                  _ = (r ^ (n + 2) * (1 - r)) * (1 - r)⁻¹ :=
                    (complex_numbers_form_a_field_mul_assoc _ _ _).symm
        _ = (r * (1 - r ^ (n + 1)) + r ^ (n + 2) * (1 - r)) * (1 - r)⁻¹ := (complex_numbers_form_a_field_add_mul _ _ _).symm
        _ = (r * (1 - r ^ (n + 2))) * (1 - r)⁻¹ := by rw [hnum]
        _ = r * (1 - r ^ (n + 2)) / (1 - r) := (complex_div_eq_mul_inv _ _ hden).symm

end Ising2D

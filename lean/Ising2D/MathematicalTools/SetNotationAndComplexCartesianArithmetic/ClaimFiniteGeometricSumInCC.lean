import Mathlib.Algebra.BigOperators.Fin
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexZeroPlusIsOriginal
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimNegationInProductAndNegationPlusSelfInCC
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimMultiplicativeGroupOfCC
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionPowerOfComplexNumber

namespace Ising2D

/-- 本文の最初の段: `r ≠ 1` から `1-r ∈ ℂˣ`。 -/
theorem finite_geometric_sum_in_cc_denominator (r : ℂ) (hr : r ≠ 1) : 1 - r ≠ 0 := by
  intro hzero
  apply hr
  calc
    r = 0 + r := (complex_zero_plus_is_original r).symm
    _ = (1 - r) + r := by rw [hzero]
    _ = (1 + -r) + r := rfl
    _ = 1 + (-r + r) := complex_numbers_form_a_field_add_assoc 1 (-r) r
    _ = 1 + 0 := by rw [neg_add_self_complex]
    _ = 1 := complex_numbers_form_a_field_add_zero 1

/-- 本文の帰納段で使う分子の整理。 -/
private theorem finite_geometric_sum_in_cc_numerator (r : ℂ) (n : ℕ) :
    r * (1 - r ^ n) + r ^ (n + 1) * (1 - r) = r * (1 - r ^ (n + 1)) := by
  calc
    r * (1 - r ^ n) + r ^ (n + 1) * (1 - r)
        = r * (1 + -r ^ n) + r ^ (n + 1) * (1 + -r) := rfl
    _ = (r * 1 + r * (-r ^ n)) + (r ^ (n + 1) * 1 + r ^ (n + 1) * (-r)) := by
      rw [complex_numbers_form_a_field_mul_add, complex_numbers_form_a_field_mul_add]
    _ = (r + r * (-r ^ n)) + (r ^ (n + 1) + r ^ (n + 1) * (-r)) := by
      rw [complex_numbers_form_a_field_mul_one, complex_numbers_form_a_field_mul_one]
    _ = (r + -(r * r ^ n)) + (r ^ (n + 1) + -(r ^ (n + 1) * r)) := by
      rw [mul_neg_eq_neg_mul_complex, mul_neg_eq_neg_mul_complex]
    _ = (r + -(r ^ n * r)) + (r ^ (n + 1) + -(r ^ (n + 1) * r)) := by
      rw [complex_numbers_form_a_field_mul_comm r (r ^ n)]
    _ = (r + -r ^ (n + 1)) + (r ^ (n + 1) + -(r ^ (n + 1) * r)) := by
      rw [(complex_pow_zero_and_succ r).2 n]
    _ = r + (-r ^ (n + 1) + (r ^ (n + 1) + -(r ^ (n + 1) * r))) :=
      complex_numbers_form_a_field_add_assoc _ _ _
    _ = r + ((-r ^ (n + 1) + r ^ (n + 1)) + -(r ^ (n + 1) * r)) := by
      exact congrArg (fun z : ℂ => r + z)
        (complex_numbers_form_a_field_add_assoc (-r ^ (n + 1)) (r ^ (n + 1)) (-(r ^ (n + 1) * r))).symm
    _ = r + (0 + -(r ^ (n + 1) * r)) := by rw [neg_add_self_complex]
    _ = r + -(r ^ (n + 1) * r) := by rw [complex_zero_plus_is_original]
    _ = r + -(r * r ^ (n + 1)) := by
      rw [complex_numbers_form_a_field_mul_comm (r ^ (n + 1)) r]
    _ = r * 1 + -(r * r ^ (n + 1)) := by rw [complex_numbers_form_a_field_mul_one]
    _ = r * 1 + r * (-r ^ (n + 1)) := by rw [mul_neg_eq_neg_mul_complex]
    _ = r * (1 + -r ^ (n + 1)) := (complex_numbers_form_a_field_mul_add _ _ _).symm
    _ = r * (1 - r ^ (n + 1)) := rfl

/-- 本文 `finite_geometric_sum_in_cc`。`n+1` が本文の正整数である。 -/
theorem finite_geometric_sum_in_cc (r : ℂ) (hr : r ≠ 1) (n : ℕ) :
    (∑ j ∈ Finset.range (n + 1), r ^ (j + 1)) = r * (1 - r ^ (n + 1)) / (1 - r) := by
  have hden := finite_geometric_sum_in_cc_denominator r hr
  have hinv : (1 - r) * (1 - r)⁻¹ = 1 := by
    obtain ⟨w, ⟨_, hw, _⟩, _⟩ := (multiplicative_group_of_cc).2.2.2.1 (1 - r) hden
    have heq : w = (1 - r)⁻¹ := (inv_eq_of_mul_eq_one_right hw).symm
    rw [← heq]
    exact hw
  induction n with
  | zero =>
      have hpow : r ^ 1 = r := by
        calc
          r ^ 1 = r ^ 0 * r := (complex_pow_zero_and_succ r).2 0
          _ = 1 * r := by rw [(complex_pow_zero_and_succ r).1]
          _ = r := complex_numbers_form_a_field_one_mul r
      calc
        (∑ j ∈ Finset.range (0 + 1), r ^ (j + 1)) = r ^ 1 := by simp only [Nat.zero_add, Finset.range_one, Finset.sum_singleton]
        _ = r := hpow
        _ = r * 1 := (complex_numbers_form_a_field_mul_one r).symm
        _ = r * ((1 - r) * (1 - r)⁻¹) := by rw [hinv]
        _ = (r * (1 - r)) * (1 - r)⁻¹ := (complex_numbers_form_a_field_mul_assoc _ _ _).symm
        _ = (r * (1 - r ^ 1)) * (1 - r)⁻¹ := by rw [hpow]
        _ = r * (1 - r ^ 1) / (1 - r) := (complex_div_eq_mul_inv _ _ hden).symm
  | succ n ih =>
      have hnum := finite_geometric_sum_in_cc_numerator r (n + 1)
      calc
        (∑ j ∈ Finset.range ((n + 1) + 1), r ^ (j + 1))
            = (∑ j ∈ Finset.range (n + 1), r ^ (j + 1)) + r ^ ((n + 1) + 1) := by
              rw [Finset.sum_range_succ]
        _ = r * (1 - r ^ (n + 1)) / (1 - r) + r ^ ((n + 1) + 1) := by rw [ih]
        _ = (r * (1 - r ^ (n + 1))) * (1 - r)⁻¹ + r ^ ((n + 1) + 1) := by
          rw [complex_div_eq_mul_inv _ _ hden]
        _ = (r * (1 - r ^ (n + 1))) * (1 - r)⁻¹ + r ^ ((n + 1) + 1) * 1 := by
          rw [complex_numbers_form_a_field_mul_one]
        _ = (r * (1 - r ^ (n + 1))) * (1 - r)⁻¹ +
              r ^ ((n + 1) + 1) * ((1 - r) * (1 - r)⁻¹) := by rw [hinv]
        _ = (r * (1 - r ^ (n + 1))) * (1 - r)⁻¹ +
              (r ^ ((n + 1) + 1) * (1 - r)) * (1 - r)⁻¹ := by
          exact congrArg (fun z : ℂ => (r * (1 - r ^ (n + 1))) * (1 - r)⁻¹ + z)
            (complex_numbers_form_a_field_mul_assoc (r ^ ((n + 1) + 1)) (1 - r) (1 - r)⁻¹).symm
        _ = (r * (1 - r ^ (n + 1)) + r ^ ((n + 1) + 1) * (1 - r)) * (1 - r)⁻¹ :=
          (complex_numbers_form_a_field_add_mul _ _ _).symm
        _ = (r * (1 - r ^ ((n + 1) + 1))) * (1 - r)⁻¹ := by rw [hnum]
        _ = r * (1 - r ^ ((n + 1) + 1)) / (1 - r) :=
          (complex_div_eq_mul_inv _ _ hden).symm

end Ising2D

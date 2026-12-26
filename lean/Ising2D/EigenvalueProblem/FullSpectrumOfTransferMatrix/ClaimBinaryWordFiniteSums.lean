import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.DefinitionSumOverBinaryWords
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimExpansionOfFiniteProductOfTwoTermSumsOfRealNumbers
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimRealExpOfFiniteSum
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimFiniteProductOfRealProducts
import Ising2D.EigenvalueProblem.MinusSectorSelectionRule.ClaimTraceOfEpsilonVMinusViaHatEigenvalues
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealOneMinusHalfIsHalf
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealTimesHalfIsQuotientByTwo
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealTimesNegationIsNegationOfProduct
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealTwiceQuotientByTwoIsOriginal
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealMinusOneTimesIsNegation
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField

namespace Ising2D

/-- 本文 `def_signs_and_weight_of_binary_word` の符号。 -/
def binaryWordSign (e : Fin 2) : ℝ := if e = 1 then 1 else -1

/-- 本文 `def_signs_and_weight_of_binary_word` の重み。 -/
def binaryWordWeight (r : ℕ) (_hr : 1 ≤ r) (ε : Fin r → Fin 2) : ℕ :=
  (CheckFermi.finsetOfWord ε).card

private theorem binaryWordSign_cases (e : Fin 2) : e = 1 ∨ e = 0 := by
  fin_cases e <;> simp

/-- **人手 `sign_product_over_binary_word_is_parity`**: 実数の符号の積を `1` の個数で表す。 -/
theorem sign_product_over_binary_word_is_parity :
    ∀ (r : ℕ) (ε : Fin (r + 1) → Fin 2),
      (∏ j, binaryWordSign (ε j) : ℝ) =
        (-1 : ℝ) ^ ((r + 1) - binaryWordWeight (r + 1) (by omega) ε)
  | 0, ε => by
      rcases binaryWordSign_cases (ε 0) with he | he
      · have hc : (CheckFermi.finsetOfWord ε).card = 1 := by
          rw [card_finsetOfWord_one, he]; rfl
        calc (∏ j, binaryWordSign (ε j) : ℝ)
            = binaryWordSign (ε 0) := Fin.prod_univ_one _
          _ = binaryWordSign 1 := by rw [he]
          _ = 1 := show binaryWordSign 1 = 1 from rfl
          _ = (-1 : ℝ) ^ 0 := by norm_num
          _ = (-1 : ℝ) ^ ((0 + 1) - (CheckFermi.finsetOfWord ε).card) := by rw [hc]
      · have hc : (CheckFermi.finsetOfWord ε).card = 0 := by
          rw [card_finsetOfWord_one, he]; rfl
        calc (∏ j, binaryWordSign (ε j) : ℝ)
            = binaryWordSign (ε 0) := Fin.prod_univ_one _
          _ = binaryWordSign 0 := by rw [he]
          _ = -1 := show binaryWordSign 0 = -1 from rfl
          _ = 1 * (-1 : ℝ) := by ring
          _ = (-1 : ℝ) ^ 0 * (-1 : ℝ) := by norm_num
          _ = (-1 : ℝ) ^ 1 := (pow_succ (-1 : ℝ) 0).symm
          _ = (-1 : ℝ) ^ ((0 + 1) - (CheckFermi.finsetOfWord ε).card) := by rw [hc]
  | r + 1, ε => by
      let ε' : Fin (r + 1) → Fin 2 := fun j => ε (Fin.castSucc j)
      have ih := sign_product_over_binary_word_is_parity r ε'
      simp only [binaryWordWeight] at ih
      have hcount := card_finsetOfWord_castSucc ε
      have hle := card_finsetOfWord_le ε'
      rcases binaryWordSign_cases (ε (Fin.last (r + 1))) with he | he
      · have hk : (r + 1 + 1) - (CheckFermi.finsetOfWord ε).card =
            (r + 1) - (CheckFermi.finsetOfWord ε').card := by
          simp only [ε'] at hle ⊢
          rw [hcount, he]; simp only [Fin.val_one]; omega
        calc (∏ j, binaryWordSign (ε j) : ℝ)
            = (∏ j : Fin (r + 1), binaryWordSign (ε (Fin.castSucc j))) *
                binaryWordSign (ε (Fin.last (r + 1))) := Fin.prod_univ_castSucc _
          _ = (-1 : ℝ) ^ ((r + 1) - (CheckFermi.finsetOfWord ε').card) *
                binaryWordSign (ε (Fin.last (r + 1))) := by rw [ih]
          _ = (-1 : ℝ) ^ ((r + 1) - (CheckFermi.finsetOfWord ε').card) *
                binaryWordSign 1 := by rw [he]
          _ = (-1 : ℝ) ^ ((r + 1) - (CheckFermi.finsetOfWord ε').card) * 1 := by rw [show binaryWordSign 1 = 1 from rfl]
          _ = (-1 : ℝ) ^ ((r + 1) - (CheckFermi.finsetOfWord ε').card) := by ring
          _ = (-1 : ℝ) ^ ((r + 1 + 1) - (CheckFermi.finsetOfWord ε).card) := by rw [hk]
      · have hk : (r + 1 + 1) - (CheckFermi.finsetOfWord ε).card =
            ((r + 1) - (CheckFermi.finsetOfWord ε').card) + 1 := by
          simp only [ε'] at hle ⊢
          rw [hcount, he]; simp only [Fin.val_zero, add_zero]; omega
        calc (∏ j, binaryWordSign (ε j) : ℝ)
            = (∏ j : Fin (r + 1), binaryWordSign (ε (Fin.castSucc j))) *
                binaryWordSign (ε (Fin.last (r + 1))) := Fin.prod_univ_castSucc _
          _ = (-1 : ℝ) ^ ((r + 1) - (CheckFermi.finsetOfWord ε').card) *
                binaryWordSign (ε (Fin.last (r + 1))) := by rw [ih]
          _ = (-1 : ℝ) ^ ((r + 1) - (CheckFermi.finsetOfWord ε').card) *
                binaryWordSign 0 := by rw [he]
          _ = (-1 : ℝ) ^ ((r + 1) - (CheckFermi.finsetOfWord ε').card) * (-1 : ℝ) := by rw [show binaryWordSign 0 = -1 from rfl]
          _ = (-1 : ℝ) ^ (((r + 1) - (CheckFermi.finsetOfWord ε').card) + 1) :=
                (pow_succ (-1 : ℝ) _).symm
          _ = (-1 : ℝ) ^ ((r + 1 + 1) - (CheckFermi.finsetOfWord ε).card) := by rw [hk]

/-- **人手 `sum_over_binary_words_of_real_ones`**: `r+1` 成分の二進語の上で `1` を足す。 -/
theorem sum_over_binary_words_of_real_ones :
    ∀ r : ℕ, binaryWordRealSum r (fun _ => (1 : ℝ)) = (2 : ℝ) ^ (r + 1)
  | 0 => by
      calc binaryWordRealSum 0 (fun _ => (1 : ℝ))
          = 1 + 1 := binaryWordRealSum_zero _
        _ = 2 := by norm_num
        _ = 1 * (2 : ℝ) := (one_mul (2 : ℝ)).symm
        _ = (2 : ℝ) ^ 0 * 2 := by rw [pow_zero]
        _ = (2 : ℝ) ^ (0 + 1) := (pow_succ (2 : ℝ) 0).symm
  | r + 1 => by
      calc binaryWordRealSum (r + 1) (fun _ => (1 : ℝ))
          = binaryWordRealSum r (fun _ => (1 : ℝ) + 1) := binaryWordRealSum_succ r _
        _ = binaryWordRealSum r (fun _ => (2 : ℝ)) := by
            congr 1; funext _; norm_num
        _ = binaryWordRealSum r (fun _ => (1 : ℝ) * 2) := by
            congr 1; funext _; exact (one_mul (2 : ℝ)).symm
        _ = binaryWordRealSum r (fun _ => (1 : ℝ)) * 2 := (binaryWordRealSum_mul r _ 2).symm
        _ = (2 : ℝ) ^ (r + 1) * 2 := by rw [sum_over_binary_words_of_real_ones r]
        _ = (2 : ℝ) ^ ((r + 1) + 1) := (pow_succ (2 : ℝ) (r + 1)).symm

private theorem complex_two_term_linear_rearrangement
    (a b z1 z0 w1 w0 : ℂ) :
    (a * z1 + b * w1) + (a * z0 + b * w0) =
      a * (z1 + z0) + b * (w1 + w0) := by
  calc (a * z1 + b * w1) + (a * z0 + b * w0)
      = a * z1 + (b * w1 + (a * z0 + b * w0)) :=
        complex_numbers_form_a_field_add_assoc _ _ _
    _ = a * z1 + ((b * w1 + a * z0) + b * w0) := by
        rw [← complex_numbers_form_a_field_add_assoc (b * w1)]
    _ = a * z1 + ((a * z0 + b * w1) + b * w0) := by
        rw [complex_numbers_form_a_field_add_comm (b * w1) (a * z0)]
    _ = a * z1 + (a * z0 + (b * w1 + b * w0)) := by
        rw [complex_numbers_form_a_field_add_assoc (a * z0)]
    _ = (a * z1 + a * z0) + (b * w1 + b * w0) :=
        (complex_numbers_form_a_field_add_assoc _ _ _).symm
    _ = a * (z1 + z0) + b * (w1 + w0) := by
        rw [complex_numbers_form_a_field_mul_add, complex_numbers_form_a_field_mul_add]

/-- **人手 `linearity_of_sum_over_binary_words_of_complex_numbers`**: 複素数の二進語の和の線形性。 -/
theorem linearity_of_sum_over_binary_words_of_complex_numbers :
    ∀ (r : ℕ) (a b : ℂ) (z w : (Fin (r + 1) → Fin 2) → ℂ),
      binaryWordComplexSum r (fun ε => a * z ε + b * w ε) =
        a * binaryWordComplexSum r z + b * binaryWordComplexSum r w
  | 0, a, b, z, w => by
      calc binaryWordComplexSum 0 (fun ε => a * z ε + b * w ε)
          = (a * z (fun _ => 1) + b * w (fun _ => 1)) +
              (a * z (fun _ => 0) + b * w (fun _ => 0)) := binaryWordComplexSum_zero _
        _ = a * (z (fun _ => 1) + z (fun _ => 0)) +
              b * (w (fun _ => 1) + w (fun _ => 0)) :=
            complex_two_term_linear_rearrangement a b _ _ _ _
        _ = a * binaryWordComplexSum 0 z + b * binaryWordComplexSum 0 w := by
            rw [binaryWordComplexSum_zero, binaryWordComplexSum_zero]
  | r + 1, a, b, z, w => by
      let z1 : (Fin (r + 1) → Fin 2) → ℂ := fun ε' => z (Fin.snoc ε' 1)
      let z0 : (Fin (r + 1) → Fin 2) → ℂ := fun ε' => z (Fin.snoc ε' 0)
      let w1 : (Fin (r + 1) → Fin 2) → ℂ := fun ε' => w (Fin.snoc ε' 1)
      let w0 : (Fin (r + 1) → Fin 2) → ℂ := fun ε' => w (Fin.snoc ε' 0)
      let z' : (Fin (r + 1) → Fin 2) → ℂ := fun ε' => z1 ε' + z0 ε'
      let w' : (Fin (r + 1) → Fin 2) → ℂ := fun ε' => w1 ε' + w0 ε'
      calc binaryWordComplexSum (r + 1) (fun ε => a * z ε + b * w ε)
          = binaryWordComplexSum r (fun ε' =>
              (a * z1 ε' + b * w1 ε') + (a * z0 ε' + b * w0 ε')) :=
            binaryWordComplexSum_succ r _
        _ = binaryWordComplexSum r (fun ε' =>
              a * z1 ε' + (b * w1 ε' + (a * z0 ε' + b * w0 ε'))) := by
            congr 1; funext ε'; exact complex_numbers_form_a_field_add_assoc _ _ _
        _ = binaryWordComplexSum r (fun ε' =>
              a * z1 ε' + ((b * w1 ε' + a * z0 ε') + b * w0 ε')) := by
            congr 1; funext ε'; rw [← complex_numbers_form_a_field_add_assoc (b * w1 ε')]
        _ = binaryWordComplexSum r (fun ε' =>
              a * z1 ε' + ((a * z0 ε' + b * w1 ε') + b * w0 ε')) := by
            congr 1; funext ε'; rw [complex_numbers_form_a_field_add_comm (b * w1 ε') (a * z0 ε')]
        _ = binaryWordComplexSum r (fun ε' =>
              a * z1 ε' + (a * z0 ε' + (b * w1 ε' + b * w0 ε'))) := by
            congr 1; funext ε'; rw [complex_numbers_form_a_field_add_assoc (a * z0 ε')]
        _ = binaryWordComplexSum r (fun ε' =>
              (a * z1 ε' + a * z0 ε') + (b * w1 ε' + b * w0 ε')) := by
            congr 1; funext ε'; exact (complex_numbers_form_a_field_add_assoc _ _ _).symm
        _ = binaryWordComplexSum r (fun ε' =>
              a * (z1 ε' + z0 ε') + b * (w1 ε' + w0 ε')) := by
            congr 1; funext ε'; rw [complex_numbers_form_a_field_mul_add, complex_numbers_form_a_field_mul_add]
        _ = binaryWordComplexSum r (fun ε' => a * z' ε' + b * w' ε') := rfl
        _ = a * binaryWordComplexSum r z' + b * binaryWordComplexSum r w' :=
            linearity_of_sum_over_binary_words_of_complex_numbers r a b z' w'
        _ = a * binaryWordComplexSum r (fun ε' => z1 ε' + z0 ε') +
            b * binaryWordComplexSum r (fun ε' => w1 ε' + w0 ε') := rfl
        _ = a * binaryWordComplexSum (r + 1) z +
            b * binaryWordComplexSum (r + 1) w := by
            rw [binaryWordComplexSum_succ, binaryWordComplexSum_succ]

/-- **人手 `sum_over_binary_words_of_exponentials_is_product_of_cosh`**: 指数の和を `cosh` の積にする。 -/
theorem sum_over_binary_words_of_exponentials_is_product_of_cosh
    (r : ℕ) (a : Fin (r + 1) → ℝ) :
    binaryWordRealSum r (fun ε =>
      Real.exp (∑ j, a j * (((ε j : Fin 2).val : ℝ) - 1 / 2))) =
      ∏ j, 2 * Real.cosh (a j / 2) := by
  let v : Fin (r + 1) → Fin 2 → ℝ :=
    fun j e => Real.exp (a j * ((e.val : ℝ) - 1 / 2))
  have hfactor (j : Fin (r + 1)) : v j 1 + v j 0 = 2 * Real.cosh (a j / 2) := by
    calc v j 1 + v j 0
        = Real.exp (a j * ((1 : ℝ) - 1 / 2)) +
            Real.exp (a j * ((0 : ℝ) - 1 / 2)) := by
          simp only [v, Fin.val_one, Fin.val_zero, inclusion_zz_to_rr_of_one, inclusion_zz_to_rr_zero]
      _ = Real.exp (a j * (1 / 2)) + Real.exp (a j * ((0 : ℝ) - 1 / 2)) := by
        rw [real_one_minus_half_is_half]
      _ = Real.exp (a j * (1 / 2)) + Real.exp (a j * (-(1 / 2))) := by rw [zero_sub]
      _ = Real.exp (a j * (1 / 2)) + Real.exp (-(a j * (1 / 2))) := by
        rw [real_times_negation_is_negation_of_product]
      _ = Real.exp (a j / 2) + Real.exp (-(a j / 2)) := by
        rw [real_times_half_is_quotient_by_two]
      _ = 2 * ((Real.exp (a j / 2) + Real.exp (-(a j / 2))) / 2) :=
        (real_twice_quotient_by_two_is_original _).symm
      _ = 2 * Real.cosh (a j / 2) := by rw [Real.cosh_eq]
  calc binaryWordRealSum r (fun ε =>
        Real.exp (∑ j, a j * (((ε j : Fin 2).val : ℝ) - 1 / 2)))
      = binaryWordRealSum r (fun ε =>
          ∏ j, Real.exp (a j * (((ε j : Fin 2).val : ℝ) - 1 / 2))) := by
          congr 1
          funext ε
          exact real_exp_of_finite_sum r (fun j => a j * ((ε j).val - 1 / 2))
    _ = binaryWordRealSum r (fun ε => ∏ j, v j (ε j)) := rfl
    _ = ∏ j, (v j 1 + v j 0) :=
          (expansion_of_finite_product_of_two_term_sums_of_real r v).symm
    _ = ∏ j, 2 * Real.cosh (a j / 2) := by congr 1; funext j; exact hfactor j

/-- **人手 `signed_sum_over_binary_words_of_exponentials_is_product_of_sinh`**: 符号つきの指数の和を `sinh` の積にする。 -/
theorem signed_sum_over_binary_words_of_exponentials_is_product_of_sinh
    (r : ℕ) (a : Fin (r + 1) → ℝ) :
    binaryWordRealSum r (fun ε =>
      (-1 : ℝ) ^ ((r + 1) - (CheckFermi.finsetOfWord ε).card) *
        Real.exp (∑ j, a j * (((ε j : Fin 2).val : ℝ) - 1 / 2))) =
      ∏ j, 2 * Real.sinh (a j / 2) := by
  let v : Fin (r + 1) → Fin 2 → ℝ :=
    fun j e => binaryWordSign e * Real.exp (a j * ((e.val : ℝ) - 1 / 2))
  have hfactor (j : Fin (r + 1)) : v j 1 + v j 0 = 2 * Real.sinh (a j / 2) := by
    calc v j 1 + v j 0
        = binaryWordSign 1 * Real.exp (a j * ((1 : ℝ) - 1 / 2)) +
            binaryWordSign 0 * Real.exp (a j * ((0 : ℝ) - 1 / 2)) := by
          simp only [v, Fin.val_one, Fin.val_zero, inclusion_zz_to_rr_of_one, inclusion_zz_to_rr_zero]
      _ = (1 : ℝ) * Real.exp (a j * ((1 : ℝ) - 1 / 2)) +
            binaryWordSign 0 * Real.exp (a j * ((0 : ℝ) - 1 / 2)) := by rw [show binaryWordSign 1 = 1 from rfl]
      _ = (1 : ℝ) * Real.exp (a j * ((1 : ℝ) - 1 / 2)) +
            (-1 : ℝ) * Real.exp (a j * ((0 : ℝ) - 1 / 2)) := by rw [show binaryWordSign 0 = -1 from rfl]
      _ = Real.exp (a j * ((1 : ℝ) - 1 / 2)) +
            (-1 : ℝ) * Real.exp (a j * ((0 : ℝ) - 1 / 2)) := by rw [one_mul]
      _ = Real.exp (a j * ((1 : ℝ) - 1 / 2)) +
            (-Real.exp (a j * ((0 : ℝ) - 1 / 2))) := by
        rw [real_minus_one_times_is_negation]
      _ = Real.exp (a j * ((1 : ℝ) - 1 / 2)) -
            Real.exp (a j * ((0 : ℝ) - 1 / 2)) :=
          (sub_eq_add_neg _ _).symm
      _ = Real.exp (a j * (1 / 2)) -
            Real.exp (a j * ((0 : ℝ) - 1 / 2)) := by
        rw [real_one_minus_half_is_half]
      _ = Real.exp (a j * (1 / 2)) -
            Real.exp (a j * (-(1 / 2))) := by rw [zero_sub]
      _ = Real.exp (a j * (1 / 2)) -
            Real.exp (-(a j * (1 / 2))) := by
        rw [real_times_negation_is_negation_of_product]
      _ = Real.exp (a j / 2) - Real.exp (-(a j / 2)) := by
        rw [real_times_half_is_quotient_by_two]
      _ = 2 * ((Real.exp (a j / 2) - Real.exp (-(a j / 2))) / 2) :=
        (real_twice_quotient_by_two_is_original _).symm
      _ = 2 * Real.sinh (a j / 2) := by rw [Real.sinh_eq]
  have hword (ε : Fin (r + 1) → Fin 2) :
      (-1 : ℝ) ^ ((r + 1) - (CheckFermi.finsetOfWord ε).card) *
          Real.exp (∑ j, a j * (((ε j : Fin 2).val : ℝ) - 1 / 2)) =
        ∏ j, v j (ε j) := by
    calc (-1 : ℝ) ^ ((r + 1) - (CheckFermi.finsetOfWord ε).card) *
            Real.exp (∑ j, a j * (((ε j : Fin 2).val : ℝ) - 1 / 2))
        = (∏ j, binaryWordSign (ε j) : ℝ) *
            Real.exp (∑ j, a j * (((ε j : Fin 2).val : ℝ) - 1 / 2)) := by
              rw [sign_product_over_binary_word_is_parity r ε]
              simp only [binaryWordWeight]
      _ = (∏ j, binaryWordSign (ε j) : ℝ) *
            (∏ j, Real.exp (a j * (((ε j : Fin 2).val : ℝ) - 1 / 2))) := by
              rw [real_exp_of_finite_sum r]
      _ = ∏ j, binaryWordSign (ε j) * Real.exp (a j * (((ε j : Fin 2).val : ℝ) - 1 / 2)) :=
            (finite_product_of_real_products r _ _).symm
      _ = ∏ j, v j (ε j) := rfl
  calc binaryWordRealSum r (fun ε =>
        (-1 : ℝ) ^ ((r + 1) - (CheckFermi.finsetOfWord ε).card) *
          Real.exp (∑ j, a j * (((ε j : Fin 2).val : ℝ) - 1 / 2)))
      = binaryWordRealSum r (fun ε => ∏ j, v j (ε j)) := by
          congr 1; funext ε; exact hword ε
    _ = ∏ j, (v j 1 + v j 0) :=
          (expansion_of_finite_product_of_two_term_sums_of_real r v).symm
    _ = ∏ j, 2 * Real.sinh (a j / 2) := by congr 1; funext j; exact hfactor j

end Ising2D

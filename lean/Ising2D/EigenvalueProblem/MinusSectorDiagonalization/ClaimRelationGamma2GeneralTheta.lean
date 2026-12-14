/-
本文 `relation_of_gamma_2_general_theta` と
`relation_of_gamma_2_nonzero_general_theta` の具体版。
-/
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimRelationGamma2TildeAllParts

namespace Ising2D

open Real

private theorem gamma2_neg_minus_general_theta (P : IsingParam) (θ : ℝ) :
    gamma2 P.const (-θ) = Complex.I * Complex.exp (-(Complex.I * (θ : ℂ))) * (P.const.s2star : ℂ) *
      ((P.const.c1 : ℂ) * (Real.cos θ : ℂ) + Complex.I * (Real.sin θ : ℂ) -
        (P.const.s1 : ℂ) * (P.const.c2 : ℂ)) :=
  calc gamma2 P.const (-θ)
      = Complex.I * Complex.exp (Complex.I * ((-θ : ℝ) : ℂ)) * (P.const.s2star : ℂ) *
          ((P.const.c1 : ℂ) * (Real.cos (-θ) : ℂ) - Complex.I * (Real.sin (-θ) : ℂ) - (P.const.s1 : ℂ) * (P.const.c2 : ℂ)) :=
        rfl                                       -- 1 行目: `def_gamma1_gamma2_of_theta` を `-θ ∈ ℝ` に適用
    _ = Complex.I * Complex.exp (-(Complex.I * (θ : ℂ))) * (P.const.s2star : ℂ) *
          ((P.const.c1 : ℂ) * (Real.cos (-θ) : ℂ) - Complex.I * (Real.sin (-θ) : ℂ) - (P.const.s1 : ℂ) * (P.const.c2 : ℂ)) := by
        rw [I_mul_real_neg_eq_neg_I_mul]          -- 2 行目: `i_times_negated_real_is_negation_of_i_times`
    _ = Complex.I * Complex.exp (-(Complex.I * (θ : ℂ))) * (P.const.s2star : ℂ) *
          ((P.const.c1 : ℂ) * (Real.cos θ : ℂ) - Complex.I * (Real.sin (-θ) : ℂ) - (P.const.s1 : ℂ) * (P.const.c2 : ℂ)) := by
        rw [real_inclusion_cos_neg]               -- 3 行目: `cos_of_negated_real`
    _ = Complex.I * Complex.exp (-(Complex.I * (θ : ℂ))) * (P.const.s2star : ℂ) *
          ((P.const.c1 : ℂ) * (Real.cos θ : ℂ) - Complex.I * (-(Real.sin θ : ℂ)) - (P.const.s1 : ℂ) * (P.const.c2 : ℂ)) := by
        rw [real_inclusion_sin_neg]               -- 4 行目: `sin_of_negated_real`
    _ = Complex.I * Complex.exp (-(Complex.I * (θ : ℂ))) * (P.const.s2star : ℂ) *
          ((P.const.c1 : ℂ) * (Real.cos θ : ℂ) - (-(Complex.I * (Real.sin θ : ℂ))) - (P.const.s1 : ℂ) * (P.const.c2 : ℂ)) := by
        rw [mul_neg]                              -- 5 行目: ℂ で `x(-y) = -(xy)`（`x → i`, `y → sin θ`）
    _ = Complex.I * Complex.exp (-(Complex.I * (θ : ℂ))) * (P.const.s2star : ℂ) *
          ((P.const.c1 : ℂ) * (Real.cos θ : ℂ) + Complex.I * (Real.sin θ : ℂ) - (P.const.s1 : ℂ) * (P.const.c2 : ℂ)) := by
        rw [sub_neg_eq_add]                       -- 6 行目: ℂ で `a - (-b) = a + b`（`a → c_1cos θ`, `b → i sin θ`）


private theorem real_inclusion_cos_add_I_mul_sin_minus_general_theta (θ : ℝ) :
    ((Real.cos θ : ℝ) : ℂ) + Complex.I * ((Real.sin θ : ℝ) : ℂ) = Complex.exp (Complex.I * (θ : ℂ)) := by
  set eP : ℂ := Complex.exp (Complex.I * (θ : ℂ)) with heP
  set eM : ℂ := Complex.exp (-(Complex.I * (θ : ℂ))) with heM
  have h2 : (2 : ℂ) ≠ 0 := complex_two_ne_zero_by_re
  calc ((Real.cos θ : ℝ) : ℂ) + Complex.I * ((Real.sin θ : ℝ) : ℂ)
      = (eP + eM) / 2 + Complex.I * ((eP - eM) / (2 * Complex.I)) := by
        rw [euler_cos_real_inclusion θ, euler_sin_real_inclusion θ]  -- 1 行目: `euler_formula_cos_sin`
    _ = (eP + eM) * (2 : ℂ)⁻¹ + Complex.I * ((eP - eM) * ((2 : ℂ) * Complex.I)⁻¹) := by
        rw [complex_div_eq_mul_inv _ 2 h2, complex_div_eq_mul_inv _ (2 * Complex.I) complex_two_mul_I_ne_zero]
                                                  -- 2 行目: `def_complex_quotient` を 2 箇所へ（`w → 2_ℂ`・`w → 2_ℂi`）
    _ = (eP + eM) * (2 : ℂ)⁻¹ + (Complex.I * (eP - eM)) * ((2 : ℂ) * Complex.I)⁻¹ := by
        rw [← mul_assoc Complex.I (eP - eM)]      -- 3 行目: `complex_numbers_form_a_field` の積の結合律を右辺から左辺へ
    _ = (eP + eM) * (2 : ℂ)⁻¹ + ((eP - eM) * Complex.I) * ((2 : ℂ) * Complex.I)⁻¹ := by
        rw [mul_comm Complex.I (eP - eM)]         -- 4 行目: `complex_numbers_form_a_field` の積の可換律
    _ = (eP + eM) * (2 : ℂ)⁻¹ + (eP - eM) * (Complex.I * ((2 : ℂ) * Complex.I)⁻¹) := by
        rw [mul_assoc (eP - eM) Complex.I]        -- 5 行目: `complex_numbers_form_a_field` の積の結合律
    _ = (eP + eM) * (2 : ℂ)⁻¹ + (eP - eM) * (2 : ℂ)⁻¹ := by
        rw [complex_I_mul_inv_two_mul_I]          -- 6 行目: `i_times_inverse_of_two_i_is_inverse_of_two_in_cc`
    _ = ((eP + eM) + (eP - eM)) * (2 : ℂ)⁻¹ := by
        rw [← add_mul]                            -- 7 行目: `complex_numbers_form_a_field` の右からの分配律を右辺から左辺へ
    _ = ((eP + eM) + (eP + -eM)) * (2 : ℂ)⁻¹ := by
        rw [sub_eq_add_neg]                       -- 8 行目: `def_complex_difference`
    _ = (eP + (eM + (eP + -eM))) * (2 : ℂ)⁻¹ := by
        rw [add_assoc eP eM]                      -- 9 行目: `complex_numbers_form_a_field` の和の結合律
    _ = (eP + ((eM + eP) + -eM)) * (2 : ℂ)⁻¹ := by
        rw [← add_assoc eM eP]                    -- 10 行目: `complex_numbers_form_a_field` の和の結合律を右辺から左辺へ
    _ = (eP + ((eP + eM) + -eM)) * (2 : ℂ)⁻¹ := by
        rw [add_comm eM eP]                       -- 11 行目: `complex_numbers_form_a_field` の和の可換律
    _ = (eP + (eP + (eM + -eM))) * (2 : ℂ)⁻¹ := by
        rw [add_assoc eP eM]                      -- 12 行目: `complex_numbers_form_a_field` の和の結合律
    _ = (eP + (eP + 0)) * (2 : ℂ)⁻¹ := by
        rw [add_neg_cancel]                       -- 13 行目: `complex_numbers_form_a_field` の加法の逆元
    _ = (eP + eP) * (2 : ℂ)⁻¹ := by
        rw [add_zero]                             -- 14 行目: `complex_numbers_form_a_field` の零元
    _ = (1 * eP + 1 * eP) * (2 : ℂ)⁻¹ := by
        rw [one_mul]                              -- 15 行目: `complex_numbers_form_a_field` の積の単位元を 2 箇所へ右辺から左辺へ
    _ = ((1 + 1) * eP) * (2 : ℂ)⁻¹ := by
        rw [add_mul (1 : ℂ) 1 eP]                 -- 16 行目: `complex_numbers_form_a_field` の右からの分配律を右辺から左辺へ
    _ = ((((1 : ℝ) : ℂ) + ((1 : ℝ) : ℂ)) * eP) * (2 : ℂ)⁻¹ := by
        rw [Complex.ofReal_one]                   -- `1_ℂ` を `(1)_ℂ` と読む（`inclusion_rr_to_cc` の略記）
    _ = ((((1 + 1 : ℝ)) : ℂ) * eP) * (2 : ℂ)⁻¹ := by
        rw [real_inclusion_add]                   -- 17 行目: `real_inclusion_preserves_sum`（`a → 1`, `b → 1`）
    _ = ((((2 : ℝ)) : ℂ) * eP) * (2 : ℂ)⁻¹ := by
        rw [← real_two_eq_one_add_one]                   -- 18 行目: `def_real_two` を右辺から左辺へ
    _ = ((2 : ℂ) * eP) * (2 : ℂ)⁻¹ := by
        rw [← complex_two_eq_ofReal_two]                 -- `(2)_ℂ` を `2_ℂ` と書く（`inclusion_rr_to_cc` の略記）
    _ = (eP * (2 : ℂ)) * (2 : ℂ)⁻¹ := by
        rw [mul_comm (2 : ℂ) eP]                  -- 19 行目: `complex_numbers_form_a_field` の積の可換律
    _ = eP * ((2 : ℂ) * (2 : ℂ)⁻¹) := by
        rw [mul_assoc eP]                         -- 20 行目: `complex_numbers_form_a_field` の積の結合律
    _ = eP * 1 := by
        rw [complex_mul_inv_cancel 2 h2]          -- 21 行目: `multiplicative_group_of_cc` の逆元（`2_ℂ ∈ ℂ^×`）
    _ = eP := by
        rw [mul_one]                              -- 22 行目: `complex_numbers_form_a_field` の積の単位元


private theorem conj_I_eq_neg_I_minus_general_theta : star Complex.I = -Complex.I :=
  calc star Complex.I
      = star (⟨0, 1⟩ : ℂ) := rfl       -- 1 行目: `def_imaginary_unit` の `i := (0,1)`
    _ = (⟨0, -1⟩ : ℂ) := complex_star_mk _ _
                                                  -- 2 行目: `def_complex_conjugate`
    _ = (⟨0, (-1) * 1⟩ : ℂ) := by rw [mul_one]    -- 3 行目: `1` は `ℝ` の乗法の単位元 `x * 1 = x`（`x → -1`）を右辺から左辺へ
    _ = (⟨0, (-1) * 1 + 0⟩ : ℂ) := by rw [add_zero]
                                                  -- 4 行目: `0` は `ℝ` の加法の単位元 `x + 0 = x`（`x → (-1) * 1`）を右辺から左辺へ
    _ = (⟨0 - 0, (-1) * 1 + 0⟩ : ℂ) := by rw [real_minus_zero_is_self 0]
                                                  -- 5 行目: `real_minus_zero_is_self`（`a → 0`）を右辺から左辺へ
    _ = (⟨(-1) * 0 - 0, (-1) * 1 + 0 * 0⟩ : ℂ) := by
        rw [real_times_zero_is_zero (-1), real_times_zero_is_zero 0]
                                                  -- 6 行目: `real_times_zero_is_zero` を 2 箇所へ（`x → -1, 0`）右辺から左辺へ
    _ = (⟨(-1) * 0 - 0 * 1, (-1) * 1 + 0 * 0⟩ : ℂ) := by rw [real_zero_times_is_zero 1]
                                                  -- 7 行目: `real_zero_times_is_zero`（`x → 1`）を右辺から左辺へ
    _ = (⟨-1, 0⟩ : ℂ) * (⟨0, 1⟩ : ℂ) := rfl      -- 8 行目: `definition_of_cc` の積
    _ = ((-1 : ℝ) : ℂ) * (⟨0, 1⟩ : ℂ) := rfl     -- 9 行目: `inclusion_rr_to_cc` の `(-1)_ℂ = (-1,0)`
    _ = (-1 : ℂ) * (⟨0, 1⟩ : ℂ) := by
        rw [Complex.ofReal_neg, Complex.ofReal_one] -- `(-1)_ℂ` を `-1_ℂ` と書く（`inclusion_rr_to_cc` の略記）
    _ = (-1 : ℂ) * Complex.I := rfl               -- 10 行目: `def_imaginary_unit` の `i := (0,1)`
    _ = -Complex.I := by
        rw [neg_one_mul]                          -- 11 行目: `multiply_by_minus_one`


private theorem conj_exp_I_mul_real_minus_general_theta (θ : ℝ) :
    star (Complex.exp (Complex.I * (θ : ℂ))) = Complex.exp (-(Complex.I * (θ : ℂ))) :=
  calc star (Complex.exp (Complex.I * (θ : ℂ)))
      = star (((Real.cos θ : ℝ) : ℂ) + Complex.I * ((Real.sin θ : ℝ) : ℂ)) := by
        rw [real_inclusion_cos_add_I_mul_sin_minus_general_theta]     -- 1 行目: 上の `exp(iθ)` の表示
    _ = star ((Real.cos θ : ℝ) : ℂ) + star (Complex.I * ((Real.sin θ : ℝ) : ℂ)) := by
        rw [complex_conjugate_of_sum_two]         -- 2 行目: `complex_conjugate_of_sum` を `m = 2` で
    _ = star ((Real.cos θ : ℝ) : ℂ)
          + star Complex.I * star ((Real.sin θ : ℝ) : ℂ) := by
        rw [complex_conjugate_of_product_eq]      -- 3 行目: `complex_conjugate_of_product`
    _ = ((Real.cos θ : ℝ) : ℂ) + star Complex.I * ((Real.sin θ : ℝ) : ℂ) := by
        rw [complex_conjugate_of_real_inclusion (Real.cos θ), complex_conjugate_of_real_inclusion (Real.sin θ)]
                                                  -- 4 行目: `complex_conjugate_of_real_inclusion` を 2 箇所へ
    _ = ((Real.cos θ : ℝ) : ℂ) + (-Complex.I) * ((Real.sin θ : ℝ) : ℂ) := by
        rw [conj_I_eq_neg_I_minus_general_theta]                      -- 5 行目: 上の `\bar i = -i`
    _ = ((Real.cos θ : ℝ) : ℂ) + -(Complex.I * ((Real.sin θ : ℝ) : ℂ)) := by
        rw [neg_mul]                              -- 6 行目: ℂ で `(-x)y = -(xy)`（`x → i`, `y → sin θ`）
    _ = ((Real.cos θ : ℝ) : ℂ) - Complex.I * ((Real.sin θ : ℝ) : ℂ) := by
        rw [← sub_eq_add_neg]                     -- 7 行目: `def_complex_difference` を右辺から左辺へ
    _ = Complex.exp (-(Complex.I * (θ : ℂ))) :=
        (exp_neg_I_mul_real_eq_cos_sub_I_mul_sin θ).symm
                                                  -- 8 行目: `exp_of_negative_i_real_as_cos_minus_i_sin`


private theorem conj_gamma2_minus_general_theta (P : IsingParam) (θ : ℝ) :
    star (gamma2 P.const θ) = -gamma2 P.const (-θ) :=
  calc star (gamma2 P.const θ)
      = star (Complex.I * Complex.exp (Complex.I * (θ : ℂ)) * (P.const.s2star : ℂ) *
          ((P.const.c1 : ℂ) * (Real.cos θ : ℂ) - Complex.I * (Real.sin θ : ℂ) - (P.const.s1 : ℂ) * (P.const.c2 : ℂ))) :=
        rfl                                       -- 1 行目: `def_gamma1_gamma2_of_theta`
    _ = star (Complex.I * Complex.exp (Complex.I * (θ : ℂ)) * (P.const.s2star : ℂ)) *
          star
            ((P.const.c1 : ℂ) * (Real.cos θ : ℂ) - Complex.I * (Real.sin θ : ℂ) - (P.const.s1 : ℂ) * (P.const.c2 : ℂ)) := by
        rw [complex_conjugate_of_product_eq]      -- 2 行目: `complex_conjugate_of_product`
    _ = star (Complex.I * Complex.exp (Complex.I * (θ : ℂ))) * star (P.const.s2star : ℂ) *
          star
            ((P.const.c1 : ℂ) * (Real.cos θ : ℂ) - Complex.I * (Real.sin θ : ℂ) - (P.const.s1 : ℂ) * (P.const.c2 : ℂ)) := by
        rw [complex_conjugate_of_product_eq (Complex.I * Complex.exp (Complex.I * (θ : ℂ)))]
                                                  -- 3 行目: `complex_conjugate_of_product`
    _ = star Complex.I * star (Complex.exp (Complex.I * (θ : ℂ))) *
          star (P.const.s2star : ℂ) *
          star
            ((P.const.c1 : ℂ) * (Real.cos θ : ℂ) - Complex.I * (Real.sin θ : ℂ) - (P.const.s1 : ℂ) * (P.const.c2 : ℂ)) := by
        rw [complex_conjugate_of_product_eq Complex.I (Complex.exp (Complex.I * (θ : ℂ)))]
                                                  -- 4 行目: `complex_conjugate_of_product`
    _ = (-Complex.I) * star (Complex.exp (Complex.I * (θ : ℂ))) *
          star (P.const.s2star : ℂ) *
          star
            ((P.const.c1 : ℂ) * (Real.cos θ : ℂ) - Complex.I * (Real.sin θ : ℂ) - (P.const.s1 : ℂ) * (P.const.c2 : ℂ)) := by
        rw [conj_I_eq_neg_I_minus_general_theta]                      -- 5 行目: 上の `\bar i = -i`
    _ = (-Complex.I) * Complex.exp (-(Complex.I * (θ : ℂ))) * star (P.const.s2star : ℂ) *
          star
            ((P.const.c1 : ℂ) * (Real.cos θ : ℂ) - Complex.I * (Real.sin θ : ℂ) - (P.const.s1 : ℂ) * (P.const.c2 : ℂ)) := by
        rw [conj_exp_I_mul_real_minus_general_theta]                  -- 6 行目: 上の `\overline{exp(iθ)} = exp(-iθ)`
    _ = (-Complex.I) * Complex.exp (-(Complex.I * (θ : ℂ))) * (P.const.s2star : ℂ) *
          star
            ((P.const.c1 : ℂ) * (Real.cos θ : ℂ) - Complex.I * (Real.sin θ : ℂ) - (P.const.s1 : ℂ) * (P.const.c2 : ℂ)) := by
        rw [complex_conjugate_of_real_inclusion P.const.s2star]         -- 7 行目: `complex_conjugate_of_real_inclusion`
    _ = (-Complex.I) * Complex.exp (-(Complex.I * (θ : ℂ))) * (P.const.s2star : ℂ) *
          (star ((P.const.c1 : ℂ) * (Real.cos θ : ℂ) - Complex.I * (Real.sin θ : ℂ))
            - star ((P.const.s1 : ℂ) * (P.const.c2 : ℂ))) := by
        rw [complex_conjugate_of_difference_eq]   -- 8 行目: `complex_conjugate_of_difference`
    _ = (-Complex.I) * Complex.exp (-(Complex.I * (θ : ℂ))) * (P.const.s2star : ℂ) *
          (star ((P.const.c1 : ℂ) * (Real.cos θ : ℂ)) - star (Complex.I * (Real.sin θ : ℂ))
            - star ((P.const.s1 : ℂ) * (P.const.c2 : ℂ))) := by
        rw [complex_conjugate_of_difference_eq ((P.const.c1 : ℂ) * (Real.cos θ : ℂ))]
                                                  -- 9 行目: `complex_conjugate_of_difference`
    _ = (-Complex.I) * Complex.exp (-(Complex.I * (θ : ℂ))) * (P.const.s2star : ℂ) *
          (star ((P.const.c1 : ℂ) * (Real.cos θ : ℂ))
            - star Complex.I * star (Real.sin θ : ℂ)
            - star ((P.const.s1 : ℂ) * (P.const.c2 : ℂ))) := by
        rw [complex_conjugate_of_product_eq Complex.I] -- 10 行目: `complex_conjugate_of_product`
    _ = (-Complex.I) * Complex.exp (-(Complex.I * (θ : ℂ))) * (P.const.s2star : ℂ) *
          ((P.const.c1 : ℂ) * (Real.cos θ : ℂ) - star Complex.I * (Real.sin θ : ℂ)
            - (P.const.s1 : ℂ) * (P.const.c2 : ℂ)) := by
        rw [conj_real_inclusion_mul P.const.c1 (Real.cos θ), complex_conjugate_of_real_inclusion (Real.sin θ),
          conj_real_inclusion_mul P.const.s1 P.const.c2]      -- 11 行目: `complex_conjugate_of_real_inclusion` を 3 箇所へ
    _ = (-Complex.I) * Complex.exp (-(Complex.I * (θ : ℂ))) * (P.const.s2star : ℂ) *
          ((P.const.c1 : ℂ) * (Real.cos θ : ℂ) - (-Complex.I) * (Real.sin θ : ℂ) - (P.const.s1 : ℂ) * (P.const.c2 : ℂ)) := by
        rw [conj_I_eq_neg_I_minus_general_theta]                      -- 12 行目: 上の `\bar i = -i`
    _ = (-Complex.I) * Complex.exp (-(Complex.I * (θ : ℂ))) * (P.const.s2star : ℂ) *
          ((P.const.c1 : ℂ) * (Real.cos θ : ℂ) - (-(Complex.I * (Real.sin θ : ℂ))) - (P.const.s1 : ℂ) * (P.const.c2 : ℂ)) := by
        rw [neg_mul Complex.I (Real.sin θ : ℂ)]   -- 13 行目: ℂ で `(-x)y = -(xy)`（`x → i`, `y → sin θ`）
    _ = (-Complex.I) * Complex.exp (-(Complex.I * (θ : ℂ))) * (P.const.s2star : ℂ) *
          ((P.const.c1 : ℂ) * (Real.cos θ : ℂ) + Complex.I * (Real.sin θ : ℂ) - (P.const.s1 : ℂ) * (P.const.c2 : ℂ)) := by
        rw [sub_neg_eq_add]                       -- 14 行目: ℂ で `a - (-b) = a + b`（`a → c_1cos θ`, `b → i sin θ`）
    _ = (-(Complex.I * Complex.exp (-(Complex.I * (θ : ℂ))))) * (P.const.s2star : ℂ) *
          ((P.const.c1 : ℂ) * (Real.cos θ : ℂ) + Complex.I * (Real.sin θ : ℂ) - (P.const.s1 : ℂ) * (P.const.c2 : ℂ)) := by
        rw [neg_mul Complex.I (Complex.exp (-(Complex.I * (θ : ℂ))))]
                                                  -- 15 行目: ℂ で `(-x)y = -(xy)`（`x → i`, `y → exp(-iθ)`）
    _ = (-(Complex.I * Complex.exp (-(Complex.I * (θ : ℂ))) * (P.const.s2star : ℂ))) *
          ((P.const.c1 : ℂ) * (Real.cos θ : ℂ) + Complex.I * (Real.sin θ : ℂ) - (P.const.s1 : ℂ) * (P.const.c2 : ℂ)) := by
        rw [neg_mul (Complex.I * Complex.exp (-(Complex.I * (θ : ℂ)))) (P.const.s2star : ℂ)]
                                                  -- 16 行目: ℂ で `(-x)y = -(xy)`（`x → i exp(-iθ)`, `y → s_2^*`）
    _ = -(Complex.I * Complex.exp (-(Complex.I * (θ : ℂ))) * (P.const.s2star : ℂ) *
          ((P.const.c1 : ℂ) * (Real.cos θ : ℂ) + Complex.I * (Real.sin θ : ℂ) - (P.const.s1 : ℂ) * (P.const.c2 : ℂ))) := by
        rw [neg_mul]                              -- 17 行目: ℂ で `(-x)y = -(xy)`（`x → i exp(-iθ) s_2^*`）
    _ = -gamma2 P.const (-θ) := by
        rw [gamma2_neg_minus_general_theta P θ]                           -- 18 行目: 上の `γ_2(-θ)` の表示（「第三に」）


/-- 本文 `relation_of_gamma_2_general_theta` の二つの等式。 -/
theorem relation_of_gamma_2_general_theta (P : IsingParam) (θ : ℝ) :
    gamma2 P.const (-θ) = -star (gamma2 P.const θ) ∧
    gamma2 P.const θ * gamma2 P.const (-θ) =
      ((-(absGamma2 P.const θ ^ 2) : ℝ) : ℂ) := by
  have hfirst : gamma2 P.const (-θ) = -star (gamma2 P.const θ) := by
    calc
      gamma2 P.const (-θ) = -(-gamma2 P.const (-θ)) := (neg_neg _).symm
      _ = -star (gamma2 P.const θ) := by
        rw [conj_gamma2_minus_general_theta P θ]
  constructor
  · exact hfirst
  · calc
      gamma2 P.const θ * gamma2 P.const (-θ)
          = gamma2 P.const θ * (-star (gamma2 P.const θ)) := by
            rw [hfirst]
      _ = gamma2 P.const θ * (((-1 : ℝ) : ℂ) * star (gamma2 P.const θ)) := by
            rw [complex_neg_eq_ofReal_neg_one_mul]
      _ = (gamma2 P.const θ * ((-1 : ℝ) : ℂ)) * star (gamma2 P.const θ) :=
            (complex_numbers_form_a_field_mul_assoc _ _ _).symm
      _ = (((-1 : ℝ) : ℂ) * gamma2 P.const θ) * star (gamma2 P.const θ) := by
            rw [complex_numbers_form_a_field_mul_comm (gamma2 P.const θ) ((-1 : ℝ) : ℂ)]
      _ = ((-1 : ℝ) : ℂ) * (gamma2 P.const θ * star (gamma2 P.const θ)) :=
            complex_numbers_form_a_field_mul_assoc _ _ _
      _ = ((-1 : ℝ) : ℂ) * (star (gamma2 P.const θ) * gamma2 P.const θ) := by
            rw [complex_numbers_form_a_field_mul_comm (gamma2 P.const θ)]
      _ = ((-1 : ℝ) : ℂ) * ((absGamma2 P.const θ ^ 2 : ℝ) : ℂ) := by
            rw [complex_conjugate_times_self (gamma2 P.const θ)]
            rfl
      _ = (((-1) * absGamma2 P.const θ ^ 2 : ℝ) : ℂ) :=
            real_inclusion_mul (-1) (absGamma2 P.const θ ^ 2)
      _ = ((-(absGamma2 P.const θ ^ 2) : ℝ) : ℂ) := by rw [neg_one_mul]

private theorem sqrt_sq_eq_self_of_nonneg_minus_general_theta (y : ℝ) (hy : 0 ≤ y) :
    Real.sqrt (y ^ 2) = y :=
  (sqrt_nonnegative_existence_uniqueness (y ^ 2) (sq_nonneg y)).unique
    ⟨(real_sqrt_nonneg_and_sq (y ^ 2) (sq_nonneg y)).1,
      (real_sqrt_nonneg_and_sq (y ^ 2) (sq_nonneg y)).2⟩ ⟨hy, rfl⟩

private theorem phiPolar_ofReal_neg_of_pos_minus_general_theta (r : ℝ) (hr : 0 < r) :
    phiPolar ((-r : ℝ) : ℂ) = polarClass r π hr.le :=
  calc phiPolar ((-r : ℝ) : ℂ)
      = phiPolar ⟨-r, 0⟩ := rfl                                   -- `inclusion_rr_to_cc`
    _ = polarClass (Real.sqrt ((-r) ^ 2 + 0 ^ 2)) (Real.arctan (0 / (-r)) + π) (Real.sqrt_nonneg _) :=
        phiPolar_mk_of_neg_of_nonneg (-r) 0 (neg_neg_of_pos hr) le_rfl
                                                                   -- `def_phi_polar` の `x = -r < 0, y = 0 ≥ 0` の場合
    _ = polarClass (Real.sqrt ((-r) * (-r) + 0 ^ 2)) (Real.arctan (0 / (-r)) + π) (Real.sqrt_nonneg _) := by
        congr 1; rw [square_of_real_number_is_product (-r)]        -- `square_of_real_number_is_product`（`r → -r`）
    _ = polarClass (Real.sqrt (r * r + 0 ^ 2)) (Real.arctan (0 / (-r)) + π) (Real.sqrt_nonneg _) := by
        congr 1; rw [neg_mul_neg]                                  -- ℝ で `(-a)(-b) = ab`（`a, b → r`）
    _ = polarClass (Real.sqrt (r ^ 2 + 0 ^ 2)) (Real.arctan (0 / (-r)) + π) (Real.sqrt_nonneg _) := by
        congr 1; rw [square_of_real_number_is_product r]           -- `square_of_real_number_is_product`（`r → r`）を右辺から左辺へ
    _ = polarClass (Real.sqrt (r ^ 2 + 0 * 0)) (Real.arctan (0 / (-r)) + π) (Real.sqrt_nonneg _) := by
        congr 1; rw [square_of_real_number_is_product 0]           -- `square_of_real_number_is_product`（`r → 0`）
    _ = polarClass (Real.sqrt (r ^ 2 + 0)) (Real.arctan (0 / (-r)) + π) (Real.sqrt_nonneg _) := by
        congr 1; rw [real_zero_times_is_zero 0]                    -- `real_zero_times_is_zero`（`x → 0`）
    _ = polarClass (Real.sqrt (r ^ 2)) (Real.arctan (0 / (-r)) + π) (Real.sqrt_nonneg _) := by
        congr 1; rw [add_zero]                                     -- `0` は ℝ の加法の単位元 `x + 0 = x`（`x → r^2`）
    _ = polarClass (Real.sqrt (r ^ 2)) (Real.arctan 0 + π) (Real.sqrt_nonneg _) := by
        congr 1; rw [real_zero_divided_is_zero (-r) (neg_ne_zero.2 hr.ne')]
                                                                   -- `real_zero_divided_is_zero`（`x → -r`、`-r ≠ 0`）
    _ = polarClass r (Real.arctan 0 + π) hr.le := by
        congr 1; exact sqrt_sq_eq_self_of_nonneg_minus_general_theta r hr.le                          -- `r ≥ 0` かつ `r^2 = r^2` なので `definition_of_sqrt_r_positive` の元は `r`
    _ = polarClass r (0 + π) hr.le := by
        congr 1; rw [arctan_zero]                                  -- `arctan_zero`
    _ = polarClass r π hr.le := by
        congr 1; rw [zero_add]                                     -- `0` は ℝ の加法の単位元 `0 + x = x`（`x → π`）


private theorem phiPolar_ofReal_of_pos_minus_general_theta (r : ℝ) (hr : 0 < r) :
    phiPolar ((r : ℝ) : ℂ) = polarClass r 0 hr.le :=
  calc phiPolar ((r : ℝ) : ℂ)
      = phiPolar ⟨r, 0⟩ := rfl                                    -- `inclusion_rr_to_cc`
    _ = polarClass (Real.sqrt (r ^ 2 + 0 ^ 2)) (Real.arctan (0 / r)) (Real.sqrt_nonneg _) :=
        phiPolar_mk_of_pos r 0 hr                                  -- `def_phi_polar` の `x = r > 0` の場合
    _ = polarClass (Real.sqrt (r ^ 2 + 0 * 0)) (Real.arctan (0 / r)) (Real.sqrt_nonneg _) := by
        congr 1; rw [square_of_real_number_is_product 0]           -- `square_of_real_number_is_product`（`r → 0`）
    _ = polarClass (Real.sqrt (r ^ 2 + 0)) (Real.arctan (0 / r)) (Real.sqrt_nonneg _) := by
        congr 1; rw [real_zero_times_is_zero 0]                    -- `real_zero_times_is_zero`（`x → 0`）
    _ = polarClass (Real.sqrt (r ^ 2)) (Real.arctan (0 / r)) (Real.sqrt_nonneg _) := by
        congr 1; rw [add_zero]                                     -- `0` は ℝ の加法の単位元 `x + 0 = x`（`x → r^2`）
    _ = polarClass (Real.sqrt (r ^ 2)) (Real.arctan 0) (Real.sqrt_nonneg _) := by
        congr 1; rw [real_zero_divided_is_zero r hr.ne']           -- `real_zero_divided_is_zero`（`x → r`、`r ≠ 0`）
    _ = polarClass r (Real.arctan 0) hr.le := by
        congr 1; exact sqrt_sq_eq_self_of_nonneg_minus_general_theta r hr.le                          -- `r ≥ 0` かつ `r^2 = r^2` なので `definition_of_sqrt_r_positive` の元は `r`
    _ = polarClass r 0 hr.le := by
        congr 1; rw [arctan_zero]                                  -- `arctan_zero`


private theorem arg_gamma2_mul_gamma2_neg_minus_general_theta (P : IsingParam) (θ : ℝ) (hr : 0 < absGamma2 P.const θ ^ 2) :
    angleSection (polarPr2 (phiPolar (gamma2 P.const θ * gamma2 P.const (-θ)))) = π := by
  calc angleSection (polarPr2 (phiPolar (gamma2 P.const θ * gamma2 P.const (-θ))))
      = angleSection (polarPr2 (phiPolar ((-(absGamma2 P.const θ ^ 2) : ℝ) : ℂ))) := by
        rw [(relation_of_gamma_2_general_theta P θ).2]               -- (2)
    _ = angleSection (polarPr2 (polarClass (absGamma2 P.const θ ^ 2) π hr.le)) := by
        rw [phiPolar_ofReal_neg_of_pos_minus_general_theta _ hr]                       -- 上の `φ_polar((-r)_ℂ)` の値
    _ = angleSection (angleClass π) := by
        rw [polarPr2_mk_of_ne_zero _ _ _ hr.ne']                   -- `first_and_second_projections` の `r ≠ 0` の場合
    _ = π - 2 * ((0 : ℤ) : ℝ) * π :=
        angleSection_mk π 0 angle_section_integer_of_pi_is_zero.1
                                                                   -- `section_of_angle_representation` の `θ → π` と整数 `n → 0`（`angle_section_integer_of_pi_is_zero`）
    _ = π - 2 * 0 * π := by rw [Int.cast_zero]
    _ = π - 0 * π := by rw [real_times_zero_is_zero 2]             -- `real_times_zero_is_zero`（`x → 2`）
    _ = π - 0 := by rw [real_zero_times_is_zero π]                 -- `real_zero_times_is_zero`（`x → π`）
    _ = π := real_minus_zero_is_self π                             -- `real_minus_zero_is_self`（`a → π`）


private theorem neg_gamma2_mul_eq_abs_sq_minus_general_theta (P : IsingParam) (θ : ℝ) :
    -(gamma2 P.const θ * gamma2 P.const (-θ)) =
      ((absGamma2 P.const θ ^ 2 : ℝ) : ℂ) := by
  calc
    -(gamma2 P.const θ * gamma2 P.const (-θ))
        = (((-1 : ℝ) : ℂ) * (gamma2 P.const θ * gamma2 P.const (-θ))) := by
          rw [complex_neg_eq_ofReal_neg_one_mul]
    _ = (((-1 : ℝ) : ℂ) * ((-(absGamma2 P.const θ ^ 2) : ℝ) : ℂ)) := by
          rw [(relation_of_gamma_2_general_theta P θ).2]
    _ = (((-1) * (-(absGamma2 P.const θ ^ 2)) : ℝ) : ℂ) :=
          real_inclusion_mul (-1) (-(absGamma2 P.const θ ^ 2))
    _ = ((1 * absGamma2 P.const θ ^ 2 : ℝ) : ℂ) := by
          rw [neg_mul_neg]
    _ = ((absGamma2 P.const θ ^ 2 : ℝ) : ℂ) := by rw [one_mul]

private theorem sqrtCC_neg_gamma2_mul_gamma2_neg_minus_general_theta (P : IsingParam) (θ : ℝ) (hr : 0 < absGamma2 P.const θ ^ 2) :
    sqrtCC (-(gamma2 P.const θ * gamma2 P.const (-θ))) = ((absGamma2 P.const θ : ℝ) : ℂ) := by
  calc sqrtCC (-(gamma2 P.const θ * gamma2 P.const (-θ)))
      = sqrtCC ((absGamma2 P.const θ ^ 2 : ℝ) : ℂ) := by
        rw [neg_gamma2_mul_eq_abs_sq_minus_general_theta P θ]
    _ = phiCartesian (polarClass (Real.sqrt (absGamma2 P.const θ ^ 2)) (0 / 2 - ((0 : ℤ) : ℝ) * π)
          (Real.sqrt_nonneg _)) :=
        sqrt_expansion_via_polar _ _ 0 hr.le (phiPolar_ofReal_of_pos_minus_general_theta _ hr) 0
          angle_section_integer_of_zero_is_zero.1
                                                                   -- `sqrt_expansion_via_polar` を代表元 `(r,0)` と整数 `0` で（`angle_section_integer_of_zero_is_zero`）
    _ = phiCartesian (polarClass (absGamma2 P.const θ) (0 / 2 - ((0 : ℤ) : ℝ) * π) (absGamma2_nonneg P.const θ)) := by
        congr 2; exact sqrt_sq_eq_self_of_nonneg_minus_general_theta _ (absGamma2_nonneg P.const θ)         -- `|γ_2(θ)| ≥ 0` かつ `|γ_2(θ)|^2 = r` なので `definition_of_sqrt_r_positive`
    _ = phiCartesian (polarClass (absGamma2 P.const θ) (0 - ((0 : ℤ) : ℝ) * π) (absGamma2_nonneg P.const θ)) := by
        rw [real_zero_divided_is_zero 2 real_two_is_nonzero]       -- `real_zero_divided_is_zero`（`x → 2`。`2 ≠ 0` は `real_two_is_nonzero`）
    _ = phiCartesian (polarClass (absGamma2 P.const θ) (0 - 0) (absGamma2_nonneg P.const θ)) := by
        rw [Int.cast_zero, real_zero_times_is_zero π]              -- `real_zero_times_is_zero`（`x → π`）
    _ = phiCartesian (polarClass (absGamma2 P.const θ) 0 (absGamma2_nonneg P.const θ)) := by
        rw [real_minus_zero_is_self 0]                             -- `real_minus_zero_is_self`（`a → 0`）
    _ = ⟨absGamma2 P.const θ * Real.cos 0, absGamma2 P.const θ * Real.sin 0⟩ :=
        phiCartesian_mk _ _ _                                      -- `def_phi_cartesian`
    _ = ⟨absGamma2 P.const θ * 1, absGamma2 P.const θ * Real.sin 0⟩ := by
        rw [cosine_zero]                                           -- `cosine_zero`
    _ = ⟨absGamma2 P.const θ * 1, absGamma2 P.const θ * 0⟩ := by
        rw [sine_zero]                                             -- `sine_zero`
    _ = ⟨absGamma2 P.const θ, absGamma2 P.const θ * 0⟩ := by
        rw [mul_one]                                               -- `1` は ℝ の乗法の単位元 `x·1 = x`（`x → |γ_2(θ)|`）
    _ = ⟨absGamma2 P.const θ, 0⟩ := by
        rw [real_times_zero_is_zero]                               -- `real_times_zero_is_zero`（`x → |γ_2(θ)|`）
    _ = ((absGamma2 P.const θ : ℝ) : ℂ) := rfl                           -- `inclusion_rr_to_cc`


private theorem sqrtCC_gamma2_mul_gamma2_neg_minus_general_theta (P : IsingParam) (θ : ℝ) (hr : 0 < absGamma2 P.const θ ^ 2) :
    sqrtCC (gamma2 P.const θ * gamma2 P.const (-θ)) = Complex.I * ((absGamma2 P.const θ : ℝ) : ℂ) := by
  calc sqrtCC (gamma2 P.const θ * gamma2 P.const (-θ))
      = sqrtCC ((-(absGamma2 P.const θ ^ 2) : ℝ) : ℂ) := by
        rw [(relation_of_gamma_2_general_theta P θ).2]               -- (2)
    _ = phiCartesian (polarClass (Real.sqrt (absGamma2 P.const θ ^ 2)) (π / 2 - ((0 : ℤ) : ℝ) * π)
          (Real.sqrt_nonneg _)) :=
        sqrt_expansion_via_polar _ _ π hr.le (phiPolar_ofReal_neg_of_pos_minus_general_theta _ hr) 0
          angle_section_integer_of_pi_is_zero.1
                                                                   -- `sqrt_expansion_via_polar` を代表元 `(r,π)` と整数 `0` で（`angle_section_integer_of_pi_is_zero`）
    _ = phiCartesian (polarClass (absGamma2 P.const θ) (π / 2 - ((0 : ℤ) : ℝ) * π) (absGamma2_nonneg P.const θ)) := by
        congr 2; exact sqrt_sq_eq_self_of_nonneg_minus_general_theta _ (absGamma2_nonneg P.const θ)         -- `|γ_2(θ)| ≥ 0` かつ `|γ_2(θ)|^2 = r` なので `definition_of_sqrt_r_positive`
    _ = phiCartesian (polarClass (absGamma2 P.const θ) (π / 2 - 0) (absGamma2_nonneg P.const θ)) := by
        rw [Int.cast_zero, real_zero_times_is_zero π]              -- `real_zero_times_is_zero`（`x → π`）
    _ = phiCartesian (polarClass (absGamma2 P.const θ) (π / 2) (absGamma2_nonneg P.const θ)) := by
        rw [real_minus_zero_is_self]                               -- `real_minus_zero_is_self`（`a → π/2`）
    _ = ⟨absGamma2 P.const θ * Real.cos (π / 2), absGamma2 P.const θ * Real.sin (π / 2)⟩ :=
        phiCartesian_mk _ _ _                                      -- `def_phi_cartesian`
    _ = ⟨absGamma2 P.const θ * 0, absGamma2 P.const θ * Real.sin (π / 2)⟩ := by
        rw [cosine_of_half_pi_is_zero]                             -- `cosine_of_half_pi_is_zero`
    _ = ⟨absGamma2 P.const θ * 0, absGamma2 P.const θ * 1⟩ := by
        rw [sine_of_half_pi_is_one]                                -- `sine_of_half_pi_is_one`
    _ = ⟨0 * absGamma2 P.const θ, 1 * absGamma2 P.const θ⟩ := by
        rw [mul_comm (absGamma2 P.const θ) 0, mul_comm (absGamma2 P.const θ) 1]
                                                                   -- ℝ で `xy = yx` を 2 成分へ
    _ = ⟨0 * absGamma2 P.const θ - 0, 1 * absGamma2 P.const θ⟩ := by
        rw [real_minus_zero_is_self]                               -- `real_minus_zero_is_self` を右辺から左辺へ
    _ = ⟨0 * absGamma2 P.const θ - 1 * 0, 1 * absGamma2 P.const θ⟩ := by
        rw [real_times_zero_is_zero 1]                             -- `real_times_zero_is_zero`（`x → 1`）を右辺から左辺へ
    _ = ⟨0 * absGamma2 P.const θ - 1 * 0, 0 + 1 * absGamma2 P.const θ⟩ := by
        rw [zero_add]                                              -- `0 + x = x` を右辺から左辺へ
    _ = ⟨0 * absGamma2 P.const θ - 1 * 0, 0 * 0 + 1 * absGamma2 P.const θ⟩ := by
        rw [real_zero_times_is_zero 0]                             -- `real_zero_times_is_zero`（`x → 0`）を右辺から左辺へ
    _ = (⟨0, 1⟩ : ℂ) * ⟨absGamma2 P.const θ, 0⟩ := rfl                  -- `definition_of_cc` の積を右辺から左辺へ
    _ = Complex.I * ⟨absGamma2 P.const θ, 0⟩ := rfl                      -- `def_imaginary_unit`
    _ = Complex.I * ((absGamma2 P.const θ : ℝ) : ℂ) := rfl               -- `inclusion_rr_to_cc`


/-- 本文 `relation_of_gamma_2_nonzero_general_theta` の偏角、平方根と非零性。 -/
theorem relation_of_gamma_2_nonzero_general_theta (P : IsingParam) (θ : ℝ)
    (hγ : gamma2 P.const θ ≠ 0) :
    -(absGamma2 P.const θ ^ 2) < 0 ∧
    angleSection (polarPr2 (phiPolar
      (gamma2 P.const θ * gamma2 P.const (-θ)))) = Real.pi ∧
    sqrtCC (-(gamma2 P.const θ * gamma2 P.const (-θ))) =
      ((absGamma2 P.const θ : ℝ) : ℂ) ∧
    0 < absGamma2 P.const θ ∧
    sqrtCC (gamma2 P.const θ * gamma2 P.const (-θ)) =
      Complex.I * ((absGamma2 P.const θ : ℝ) : ℂ) ∧
    gamma2 P.const (-θ) ≠ 0 := by
  have hnonneg : 0 ≤ absGamma2 P.const θ := absGamma2_nonneg P.const θ
  have hne : absGamma2 P.const θ ≠ 0 := by
    intro h
    apply hγ
    have hn : ‖gamma2 P.const θ‖ = 0 := by
      rw [Complex.norm_def]
      exact h
    exact (abs_basic_properties_eq_zero_iff (gamma2 P.const θ)).1 hn
  have hr : 0 < absGamma2 P.const θ := lt_of_le_of_ne hnonneg (Ne.symm hne)
  have hr2 : 0 < absGamma2 P.const θ ^ 2 := by
    calc (0 : ℝ)
        = 0 * absGamma2 P.const θ :=
          (real_zero_times_is_zero (absGamma2 P.const θ)).symm
      _ < absGamma2 P.const θ * absGamma2 P.const θ :=
          mul_lt_mul_of_pos_right hr hr
      _ = absGamma2 P.const θ ^ 2 :=
          (square_of_real_number_is_product _).symm
  have hnegative : -(absGamma2 P.const θ ^ 2) < 0 := by
    calc -(absGamma2 P.const θ ^ 2)
        < -0 := neg_lt_neg hr2
      _ = 0 := real_negation_of_zero_is_zero
  have hminus : gamma2 P.const (-θ) ≠ 0 := by
    intro hzero
    apply hγ
    let x : ℝ := (gamma2 P.const θ).re
    let y : ℝ := (gamma2 P.const θ).im
    have hxy : gamma2 P.const θ = (⟨x, y⟩ : ℂ) := by
      apply Complex.ext <;> rfl
    calc gamma2 P.const θ
        = (⟨x, y⟩ : ℂ) := hxy
      _ = (⟨x, -(-y)⟩ : ℂ) := by rw [neg_neg]
      _ = star (⟨x, -y⟩ : ℂ) := by rw [complex_star_mk]
      _ = star (star (⟨x, y⟩ : ℂ)) := by rw [complex_star_mk]; simp
      _ = star (star (gamma2 P.const θ)) := by rw [hxy]
      _ = star (-gamma2 P.const (-θ)) := by
          have hstar : -gamma2 P.const (-θ) = star (gamma2 P.const θ) := by
            calc
              -gamma2 P.const (-θ) = -(-star (gamma2 P.const θ)) :=
                congrArg Neg.neg (relation_of_gamma_2_general_theta P θ).1
              _ = star (gamma2 P.const θ) := neg_neg _
          rw [hstar]
      _ = star (-(0 : ℂ)) := by rw [hzero]
      _ = star ((-1 : ℂ) * 0) := by rw [neg_one_mul]
      _ = star (0 : ℂ) := by rw [mul_zero]
      _ = 0 := complex_conjugate_of_real_inclusion 0
  exact ⟨hnegative,
    arg_gamma2_mul_gamma2_neg_minus_general_theta P θ hr2,
    sqrtCC_neg_gamma2_mul_gamma2_neg_minus_general_theta P θ hr2,
    hr,
    sqrtCC_gamma2_mul_gamma2_neg_minus_general_theta P θ hr2,
    hminus⟩

end Ising2D

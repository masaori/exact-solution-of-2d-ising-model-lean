/-
# Euler の二式から複素指数の表示を逆算する証明（参照用）

実数の余弦・正弦について、本文が Euler の公式を前提として用いるため、
この逆算の鎖は最終定理の本文の証明に含まれない。
-/
import Ising2D.EigenvalueProblem.ReductionToATheta.DefinitionThetaGamma

namespace Ising2D

/-- 人手 `relation_of_gamma_2_theta_tilde` の「第一に」の最後の鎖: `cos θ + i sin θ = exp(iθ)`（人手の 22 行）。
人手 `periodicity_of_check_fermi` の準備の第一の鎖（`θ` を `x` と書いた同じ 22 行）もこの補題で受ける。
分母の `2`・`2i` は `2_ℂ`・`2_ℂi`（Lean の `(2 : ℂ)`・`(2 : ℂ) * Complex.I`）、`1_ℂ` は `inclusion_rr_to_cc` の像 `(1)_ℂ` の略記で、
行き来は略記の読み替えの段で行う。人手 `def_complex_quotient`（`z/w := zw^{-1}`）は具体版 `complex_div_eq_mul_inv`（分母が 0 でない根拠を渡す）、
`multiplicative_group_of_cc` の逆元（`ww^{-1} = 1_ℂ`）は `def_complex_inverse` の具体版 `complex_mul_inv_cancel` で受け、
`euler_formula_cos_sin` の主張の `2_ℂ ∈ ℂ^×`（成分の比較）は `complex_two_ne_zero_by_re` である。
6 行目の人手 `i_times_inverse_of_two_i_is_inverse_of_two_in_cc`（`i(2_ℂi)^{-1} = 2_ℂ^{-1}`）は `complex_I_mul_inv_two_mul_I`
（`MathematicalTools/SetNotationAndComplexCartesianArithmetic/ClaimITimesInverseOfTwoIIsInverseOfTwoInCC.lean`）である。 -/
theorem real_inclusion_cos_add_I_mul_sin (θ : ℝ) :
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

end Ising2D

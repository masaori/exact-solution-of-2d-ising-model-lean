/-
# 余弦・正弦の Euler 表示と `(-i)z = -(iz)`（具体版）

`euler_formula_cos_sin` は本文の二つの鎖（8 段と 9 段）に対応する。
Euler の公式は本文が持ち込む `real_cos_sin_and_pi_used_without_proof` の具体版を、
負の虚数角の指数は本文 `exp_of_negative_i_real_as_cos_minus_i_sin` の具体版を引く。
逆元の段は `multiplicative_group_of_cc` の逆元存在から得る。

`neg_I_mul_eq_neg_of_I_mul` は本文 `negative_i_times_complex_is_negation_of_i_times` の三段に対応する。
-/
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimExpOfNegativeIRealAsCosMinusISin
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.TheoremRealCosSinAndPiUsedWithoutProof
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimMultiplicativeGroupOfCC
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimITimesNegatedRealIsNegationOfITimes
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimSumPlusAndMinusDifferenceInCC
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimITimesInverseOfTwoIIsInverseOfTwoInCC
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexInverse
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexQuotient
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexNegationAndDifference
import Mathlib.Analysis.SpecialFunctions.Trigonometric.Basic

namespace Ising2D

/-- **人手 `euler_formula_cos_sin`**: `θ ∈ ℝ` について `(cos θ)_ℂ = (exp(iθ) + exp(-(iθ)))/2_ℂ` と
`(sin θ)_ℂ = (exp(iθ) - exp(-(iθ)))/(2_ℂ i)`。 -/
theorem euler_formula_cos_sin (θ : ℝ) :
    ((Real.cos θ : ℝ) : ℂ)
        = (Complex.exp (Complex.I * (θ : ℂ)) + Complex.exp (-(Complex.I * (θ : ℂ)))) / 2 ∧
      ((Real.sin θ : ℝ) : ℂ)
        = (Complex.exp (Complex.I * (θ : ℂ)) - Complex.exp (-(Complex.I * (θ : ℂ)))) / (2 * Complex.I) := by
  set c : ℂ := ((Real.cos θ : ℝ) : ℂ) with hc
  set s : ℂ := ((Real.sin θ : ℝ) : ℂ) with hs
  have hgroupInv (z : ℂ) (hz : z ≠ 0) : z⁻¹ * z = 1 := by
    obtain ⟨w, hw, _⟩ := multiplicative_group_of_cc.2.2.2.1 z hz
    rw [inv_eq_of_mul_eq_one_left hw.2.2]
    exact hw.2.2
  have h2 : (2 : ℂ) ≠ 0 := complex_two_ne_zero_by_re
  have h2I : (2 : ℂ) * Complex.I ≠ 0 := complex_two_mul_I_ne_zero
  constructor
  · -- 第 1 の等式
    calc c
        = 1 * c := (complex_numbers_form_a_field_one_mul c).symm
                                                  -- `complex_numbers_form_a_field` の積の単位元を右辺から左辺へ
      _ = ((2 : ℂ)⁻¹ * 2) * c := by rw [hgroupInv 2 h2]
                                                  -- `multiplicative_group_of_cc` の逆元（`2_ℂ ∈ ℂ^×`）を右辺から左辺へ
      _ = (2 : ℂ)⁻¹ * (2 * c) := complex_numbers_form_a_field_mul_assoc _ _ _
                                                  -- `complex_numbers_form_a_field` の積の結合律
      _ = (2 * c) * (2 : ℂ)⁻¹ := complex_numbers_form_a_field_mul_comm _ _
                                                  -- `complex_numbers_form_a_field` の積の可換律
      _ = (2 * c) / 2 := (complex_div_eq_mul_inv _ _ h2).symm
                                                  -- `def_complex_quotient`（`z → 2_ℂ cos θ, w → 2_ℂ`）を右辺から左辺へ
      _ = ((c + Complex.I * s) + (c - Complex.I * s)) / 2 := by
          rw [complex_sum_add_difference c (Complex.I * s)]
                                                  -- `sum_plus_difference_is_twice_first_in_cc`（`a → cos θ, b → i sin θ`）を右辺から左辺へ
      _ = (Complex.exp (Complex.I * (θ : ℂ)) + (c - Complex.I * s)) / 2 := by
          rw [imported_real_euler θ]              -- `real_cos_sin_and_pi_used_without_proof` の Euler の公式
      _ = (Complex.exp (Complex.I * (θ : ℂ)) + Complex.exp (-(Complex.I * (θ : ℂ)))) / 2 := by
          rw [exp_neg_I_mul_real_eq_cos_sub_I_mul_sin θ]  -- `exp_of_negative_i_real_as_cos_minus_i_sin`
  · -- 第 2 の等式
    calc s
        = 1 * s := (complex_numbers_form_a_field_one_mul s).symm
                                                  -- `complex_numbers_form_a_field` の積の単位元を右辺から左辺へ
      _ = (((2 : ℂ) * Complex.I)⁻¹ * (2 * Complex.I)) * s := by rw [hgroupInv _ h2I]
                                                  -- `multiplicative_group_of_cc` の逆元（`2_ℂ i ∈ ℂ^×`）を右辺から左辺へ
      _ = ((2 : ℂ) * Complex.I)⁻¹ * ((2 * Complex.I) * s) := complex_numbers_form_a_field_mul_assoc _ _ _
                                                  -- `complex_numbers_form_a_field` の積の結合律
      _ = ((2 * Complex.I) * s) * ((2 : ℂ) * Complex.I)⁻¹ := complex_numbers_form_a_field_mul_comm _ _
                                                  -- `complex_numbers_form_a_field` の積の可換律
      _ = ((2 * Complex.I) * s) / (2 * Complex.I) := (complex_div_eq_mul_inv _ _ h2I).symm
                                                  -- `def_complex_quotient`（`z → (2_ℂ i) sin θ, w → 2_ℂ i`）を右辺から左辺へ
      _ = (2 * (Complex.I * s)) / (2 * Complex.I) := by
          rw [complex_numbers_form_a_field_mul_assoc]
                                                  -- `complex_numbers_form_a_field` の積の結合律
      _ = ((c + Complex.I * s) - (c - Complex.I * s)) / (2 * Complex.I) := by
          rw [complex_sum_sub_difference c (Complex.I * s)]
                                                  -- `sum_minus_difference_is_twice_second_in_cc`（`a → cos θ, b → i sin θ`）を右辺から左辺へ
      _ = (Complex.exp (Complex.I * (θ : ℂ)) - (c - Complex.I * s)) / (2 * Complex.I) := by
          rw [imported_real_euler θ]              -- `real_cos_sin_and_pi_used_without_proof` の Euler の公式
      _ = (Complex.exp (Complex.I * (θ : ℂ)) - Complex.exp (-(Complex.I * (θ : ℂ)))) / (2 * Complex.I) := by
          rw [exp_neg_I_mul_real_eq_cos_sub_I_mul_sin θ]  -- `exp_of_negative_i_real_as_cos_minus_i_sin`

/-- 人手 `euler_formula_cos_sin` の第 1 の等式（`cos x = (exp(ix) + exp(-ix))/2`、`-ix` は `-(ix)`、`2` は `2_ℂ`）を
主の宣言 `euler_formula_cos_sin` から取り出したもの。 -/
theorem euler_cos_real_inclusion (x : ℝ) :
    ((Real.cos x : ℝ) : ℂ)
      = (Complex.exp (Complex.I * (x : ℂ)) + Complex.exp (-(Complex.I * (x : ℂ)))) / 2 :=
  (euler_formula_cos_sin x).1

/-- 人手 `euler_formula_cos_sin` の第 2 の等式（`sin x = (exp(ix) - exp(-ix))/(2i)`）を主の宣言 `euler_formula_cos_sin` から取り出したもの。 -/
theorem euler_sin_real_inclusion (x : ℝ) :
    ((Real.sin x : ℝ) : ℂ)
      = (Complex.exp (Complex.I * (x : ℂ)) - Complex.exp (-(Complex.I * (x : ℂ)))) / (2 * Complex.I) :=
  (euler_formula_cos_sin x).2

/-- 人手 `negative_i_times_complex_is_negation_of_i_times`: `z ∈ ℂ` で `(-i)z = -(iz)`（人手の 3 行）。 -/
theorem neg_I_mul_eq_neg_of_I_mul (z : ℂ) : (-Complex.I) * z = -(Complex.I * z) :=
  calc (-Complex.I) * z
      = ((-1 : ℂ) * Complex.I) * z := by
        rw [neg_one_mul]                          -- 1 行目: `multiply_by_minus_one`（`z → i`）
    _ = (-1 : ℂ) * (Complex.I * z) := by
        rw [complex_numbers_form_a_field_mul_assoc]                            -- 2 行目: `complex_numbers_form_a_field` の積の結合律
    _ = -(Complex.I * z) := by
        rw [neg_one_mul]                          -- 3 行目: `multiply_by_minus_one`（`z → iz`）を右辺から左辺へ

end Ising2D

/-
# `cos`・`sin` の Euler 表示（具体版）と `(-i)z = -(iz)`

対応する人手証明（正本は `structured-latex/content/000_calculation_formulae_30_44.ts`）:
- `calculation_formulae_045_theorem_euler_formula_cos_sin`（ラベル **`euler_formula_cos_sin`**）
- `calculation_formulae_claim_negative_i_times_complex_is_negation_of_i_times`
  （ラベル `negative_i_times_complex_is_negation_of_i_times`）

人手 `euler_formula_cos_sin` は主張の読みを次のとおり定める: 実数 `θ, cos θ, sin θ` は `inclusion_rr_to_cc` の像、
`-iθ` は `multiply_by_minus_one` の `-(iθ)`（Lean の `-(Complex.I * (θ : ℂ))`）、分母の `2` は `2_ℂ`（Lean の `(2 : ℂ)`）、
`2i` は `2_ℂ i`（Lean の `2 * Complex.I`）。二つの分数は `def_complex_quotient`（`z/w := zw^{-1}`）の商で、Lean の `/` である。

主の宣言 `euler_formula_cos_sin` は人手の二つの等式を束ね、人手の証明（第 1・第 2 の等式の 8 行・9 行）を `calc` で 1 行ずつ写す。
使う側は二つの等式を取り出した `euler_cos_real_inclusion`・`euler_sin_real_inclusion` を引く。
- 人手の `cos`・`sin` は Lean の `Real.cos`・`Real.sin` である。本文が証明せずに持ち込む Euler の公式は
  `Complex.exp_mul_I`・`Complex.ofReal_cos`・`Complex.ofReal_sin`（局所の補題 `heuler`）で受ける。
- 人手 `exp_of_negative_i_real_as_cos_minus_i_sin` は具体版 `exp_neg_I_mul_real_eq_cos_sub_I_mul_sin` を、
  `sum_plus_difference_is_twice_first_in_cc`・`sum_minus_difference_is_twice_second_in_cc` は `complex_sum_add_difference`・`complex_sum_sub_difference` を、
  `multiplicative_group_of_cc` の逆元は `complex_inv_mul_cancel` に `2_ℂ ∈ ℂ^×`（`complex_two_ne_zero_by_re`）・`2_ℂ i ∈ ℂ^×`（`complex_two_mul_I_ne_zero`）を渡して、
  `def_complex_quotient` は `complex_div_eq_mul_inv` を、`def_complex_difference` は `complex_sub_eq_add_neg` を、
  `complex_numbers_form_a_field` の単位元・結合律・可換律は `complex_numbers_form_a_field_one_mul`・`_mul_assoc`・`_mul_comm` を引く。

`(-i)θ` の形で引く側（`factorization_of_A_theta_general` の `e_- := exp((-i)(θ)_ℂ)`）は、
`neg_I_mul_eq_neg_of_I_mul`（人手 `negative_i_times_complex_is_negation_of_i_times` の 3 行と 1 対 1）で `-(iθ)` へ書き換えてから引く。
人手 `multiply_by_minus_one`（`-z := (-1_ℂ)z`）は具体版が Lean に無く、mathlib の `neg_one_mul` で受ける。

必要十分版は置かない。`neg_I_mul_eq_neg_of_I_mul` は `multiply_by_minus_one`（`-x = (-1)x`）と積の結合律を 1 回ずつ当てるだけで、
任意の環で同じ 3 段が通る（`i` であることも ℂ であることも効かない）。取り払える構造をこの説明以上に示す計算が無いので、別のファイルを立てない。
`euler_formula_cos_sin` は、本文が証明せずに持ち込む Euler の公式と具体版 `exp_neg_I_mul_real_eq_cos_sub_I_mul_sin` を引き、残りは体の演算の当てはめなので、必要十分版の対象にならない。
-/
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimMultiplicativeGroupOfCC
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimExpOfNegativeIRealAsCosMinusISin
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
  -- 本文が名前だけで引く「Eulerの公式」`exp(iφ) = cos φ + i sin φ`（`φ ∈ ℝ`）
  have heuler : ∀ φ : ℝ, Complex.exp (Complex.I * (φ : ℂ))
      = ((Real.cos φ : ℝ) : ℂ) + Complex.I * ((Real.sin φ : ℝ) : ℂ) := by
    intro φ
    rw [mul_comm Complex.I, Complex.exp_mul_I, ← Complex.ofReal_cos, ← Complex.ofReal_sin, mul_comm _ Complex.I]
  set c : ℂ := ((Real.cos θ : ℝ) : ℂ) with hc
  set s : ℂ := ((Real.sin θ : ℝ) : ℂ) with hs
  -- `exp_of_negative_i_real_as_cos_minus_i_sin`
  have hprep : Complex.exp (-(Complex.I * (θ : ℂ))) = c - Complex.I * s :=
    exp_neg_I_mul_real_eq_cos_sub_I_mul_sin θ
  have h2 : (2 : ℂ) ≠ 0 := complex_two_ne_zero_by_re
  have h2I : (2 : ℂ) * Complex.I ≠ 0 :=
    multiplicative_group_of_cc.1 2 Complex.I h2 complex_I_ne_zero_by_im
  have hgroupInv (z : ℂ) (hz : z ≠ 0) : z⁻¹ * z = 1 := by
    have hzmk : (⟨z.re, z.im⟩ : ℂ) ≠ 0 := by
      simpa only [Complex.eta] using hz
    have hprod := (multiplicative_group_of_cc_chain_inverse z.re z.im hzmk).2.1
    rw [← multiplicative_group_of_cc_chain_inv_eq z.re z.im hzmk] at hprod
    simpa only [Complex.eta] using hprod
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
          rw [heuler θ]                           -- Eulerの公式
      _ = (Complex.exp (Complex.I * (θ : ℂ)) + Complex.exp (-(Complex.I * (θ : ℂ)))) / 2 := by
          rw [hprep]                              -- 上の準備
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
          rw [heuler θ]                           -- Eulerの公式
      _ = (Complex.exp (Complex.I * (θ : ℂ)) - Complex.exp (-(Complex.I * (θ : ℂ)))) / (2 * Complex.I) := by
          rw [hprep]                              -- 上の準備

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

/-
# `i(-θ)_ℂ = -(iθ_ℂ)`（具体版）

正本: `structured-latex/content/000_calculation_formulae_30_44.ts`
（`calculation_formulae_claim_i_times_negated_real_is_negation_of_i_times`、ラベル `i_times_negated_real_is_negation_of_i_times`）

人手の 6 行の鎖と 1 行ずつの `calc` である（`ClaimCosSinAndITimesAtNegatedReal.lean` から移した。`euler_formula_cos_sin` の具体版
（`ClaimEulerFormulaCosSin.lean`）が引き、そのファイルを `ClaimCosSinAndITimesAtNegatedReal.lean` が import するので、循環しない置き場へ分けた）。
- 人手の `-(iθ_ℂ)` は `multiply_by_minus_one` の符号反転で、Lean の `-(Complex.I * (θ : ℂ))` である。
- 人手の `-1_ℂ` は `inclusion_rr_to_cc` の像 `(-1)_ℂ` で、行き来は略記の読み替えの段（`Complex.ofReal_neg`・`Complex.ofReal_one`）で行う。
- 人手 `multiply_by_minus_one`（`-z = (-1)z`）は mathlib の `neg_one_mul` で 1 段ずつ受ける。

必要十分版は置かない。積の結合律・可換律と `-x = (-1)x` を 1 回ずつ当てるだけで、可換環で同じ段が通る
（取り払える構造をこの説明以上に示す計算が無い）。
-/
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesProduct
import Mathlib.Analysis.SpecialFunctions.Trigonometric.Basic

namespace Ising2D

/-- 人手 `i_times_negated_real_is_negation_of_i_times`: `i(-θ)_ℂ = -(iθ_ℂ)`（人手の 6 行と、略記の読み替えの 1 段）。 -/
theorem I_mul_real_neg_eq_neg_I_mul (θ : ℝ) :
    Complex.I * ((-θ : ℝ) : ℂ) = -(Complex.I * (θ : ℂ)) :=
  calc Complex.I * ((-θ : ℝ) : ℂ)
      = Complex.I * (((-1) * θ : ℝ) : ℂ) := by
        rw [real_minus_one_times_is_negation]                          -- 1 行目: ℝ で `-a = (-1)a`（ℝ は体 `set_and_algebra_notation`、`a → θ`）
    _ = Complex.I * (((-1 : ℝ) : ℂ) * (θ : ℂ)) := by
        rw [real_inclusion_mul]                   -- 2 行目: `real_inclusion_preserves_product`（`a → -1`, `b → θ`）を右辺から左辺へ
    _ = Complex.I * ((-1 : ℂ) * (θ : ℂ)) := by
        rw [Complex.ofReal_neg, Complex.ofReal_one] -- `(-1)_ℂ` を `-1_ℂ` と書く（`inclusion_rr_to_cc` の略記）
    _ = (Complex.I * (-1 : ℂ)) * (θ : ℂ) := by
        rw [complex_numbers_form_a_field_mul_assoc]                            -- 3 行目: `complex_numbers_form_a_field` の積の結合律
    _ = ((-1 : ℂ) * Complex.I) * (θ : ℂ) := by
        rw [complex_numbers_form_a_field_mul_comm Complex.I (-1 : ℂ)]          -- 4 行目: `complex_numbers_form_a_field` の積の可換律
    _ = (-1 : ℂ) * (Complex.I * (θ : ℂ)) := by
        rw [complex_numbers_form_a_field_mul_assoc]                            -- 5 行目: `complex_numbers_form_a_field` の積の結合律
    _ = -(Complex.I * (θ : ℂ)) := by
        rw [neg_one_mul]                          -- 6 行目: `multiply_by_minus_one`（`z → iθ`）を右辺から左辺へ

end Ising2D

/-
# `exp(-iθ_ℂ) = (cos θ)_ℂ - i(sin θ)_ℂ`（具体版）

正本: `structured-latex/content/000_calculation_formulae_30_44.ts` の
`calculation_formulae_claim_exp_of_negative_i_real_as_cos_minus_i_sin`。

本文の六段の鎖を一段ずつ写す。本文が `real_cos_sin_and_pi_used_without_proof` で
持ち込む全実数の Euler の公式と余弦・正弦の偶奇性は、mathlib の
`imported_real_euler`・`imported_real_cos_neg`・`imported_real_sin_neg` で受ける。
それ以外は本文の `i_times_negated_real_is_negation_of_i_times` と
`def_complex_difference` を引く。
-/
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimITimesNegatedRealIsNegationOfITimes
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexNegationAndDifference
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.TheoremRealCosSinAndPiUsedWithoutProof
import Mathlib.Analysis.SpecialFunctions.Trigonometric.Basic

namespace Ising2D

/-- 人手 `exp_of_negative_i_real_as_cos_minus_i_sin` の六段の鎖。 -/
theorem exp_neg_I_mul_real_eq_cos_sub_I_mul_sin (θ : ℝ) :
    Complex.exp (-(Complex.I * (θ : ℂ))) = ((Real.cos θ : ℝ) : ℂ) - Complex.I * ((Real.sin θ : ℝ) : ℂ) := by
  calc Complex.exp (-(Complex.I * (θ : ℂ)))
      = Complex.exp (Complex.I * ((-θ : ℝ) : ℂ)) := by
          rw [I_mul_real_neg_eq_neg_I_mul θ]
    _ = ((Real.cos (-θ) : ℝ) : ℂ) + Complex.I * ((Real.sin (-θ) : ℝ) : ℂ) := by
          exact imported_real_euler (-θ)
    _ = ((Real.cos θ : ℝ) : ℂ) + Complex.I * ((Real.sin (-θ) : ℝ) : ℂ) := by
          rw [imported_real_cos_neg]
    _ = ((Real.cos θ : ℝ) : ℂ) + Complex.I * (((-Real.sin θ) : ℝ) : ℂ) := by
          rw [imported_real_sin_neg]
    _ = ((Real.cos θ : ℝ) : ℂ) + (-(Complex.I * ((Real.sin θ : ℝ) : ℂ))) := by
          rw [I_mul_real_neg_eq_neg_I_mul (Real.sin θ)]
    _ = ((Real.cos θ : ℝ) : ℂ) - Complex.I * ((Real.sin θ : ℝ) : ℂ) :=
          (complex_sub_eq_add_neg _ _).symm

end Ising2D

/-
本文 `exp_of_negative_i_real_as_cos_minus_i_sin` の具体版。
Euler の公式と余弦・正弦の偶奇性は、本文
`real_cos_sin_and_pi_used_without_proof` で持ち込む性質を使う。
-/
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimITimesNegatedRealIsNegationOfITimes
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexNegationAndDifference
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.TheoremRealCosSinAndPiUsedWithoutProof

namespace Ising2D

/-- 本文の六段: `exp(-iθ) = cos θ - i sin θ`。 -/
theorem exp_neg_I_mul_real_eq_cos_sub_I_mul_sin (θ : ℝ) :
    Complex.exp (-(Complex.I * (θ : ℂ))) =
      ((Real.cos θ : ℝ) : ℂ) - Complex.I * ((Real.sin θ : ℝ) : ℂ) := by
  calc
    Complex.exp (-(Complex.I * (θ : ℂ)))
        = Complex.exp (Complex.I * ((-θ : ℝ) : ℂ)) := by
          rw [I_mul_real_neg_eq_neg_I_mul θ]
    _ = ((Real.cos (-θ) : ℝ) : ℂ) + Complex.I * ((Real.sin (-θ) : ℝ) : ℂ) :=
          imported_real_euler (-θ)
    _ = ((Real.cos θ : ℝ) : ℂ) + Complex.I * ((Real.sin (-θ) : ℝ) : ℂ) := by
          rw [imported_real_cos_neg]
    _ = ((Real.cos θ : ℝ) : ℂ) + Complex.I * ((-Real.sin θ : ℝ) : ℂ) := by
          rw [imported_real_sin_neg]
    _ = ((Real.cos θ : ℝ) : ℂ) + -(Complex.I * ((Real.sin θ : ℝ) : ℂ)) := by
          rw [I_mul_real_neg_eq_neg_I_mul (Real.sin θ)]
    _ = ((Real.cos θ : ℝ) : ℂ) - Complex.I * ((Real.sin θ : ℝ) : ℂ) :=
          (complex_sub_eq_add_neg _ _).symm

end Ising2D

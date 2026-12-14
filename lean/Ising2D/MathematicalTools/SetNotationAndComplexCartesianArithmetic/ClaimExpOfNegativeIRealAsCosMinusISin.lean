/-
# `exp(-iθ_ℂ) = (cos θ)_ℂ - i(sin θ)_ℂ`（具体版）

人手 `exp_of_negative_i_real_as_cos_minus_i_sin` の六段の鎖に対応する。
本文が証明なしに持ち込む Euler の公式と余弦・正弦の偶奇性は
`real_cos_sin_and_pi_used_without_proof` の具体版を引く。
-/
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimITimesNegatedRealIsNegationOfITimes
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexNegationAndDifference
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.TheoremRealCosSinAndPiUsedWithoutProof

namespace Ising2D

/-- **人手 `exp_of_negative_i_real_as_cos_minus_i_sin`**: `θ ∈ ℝ` について `exp(-iθ_ℂ) = (cos θ)_ℂ - i(sin θ)_ℂ`。 -/
theorem exp_neg_I_mul_real_eq_cos_sub_I_mul_sin (θ : ℝ) :
    Complex.exp (-(Complex.I * (θ : ℂ))) = ((Real.cos θ : ℝ) : ℂ) - Complex.I * ((Real.sin θ : ℝ) : ℂ) := by
  calc
    Complex.exp (-(Complex.I * (θ : ℂ)))
        = Complex.exp (Complex.I * ((-θ : ℝ) : ℂ)) := by
            rw [I_mul_real_neg_eq_neg_I_mul θ]
            -- `i_times_negated_real_is_negation_of_i_times` を右辺から左辺へ
    _ = ((Real.cos (-θ) : ℝ) : ℂ) + Complex.I * ((Real.sin (-θ) : ℝ) : ℂ) :=
        imported_real_euler (-θ)
            -- `real_cos_sin_and_pi_used_without_proof` の Euler の公式
    _ = ((Real.cos θ : ℝ) : ℂ) + Complex.I * ((Real.sin (-θ) : ℝ) : ℂ) := by
            rw [imported_real_cos_neg θ]
            -- `real_cos_sin_and_pi_used_without_proof` の余弦の偶性
    _ = ((Real.cos θ : ℝ) : ℂ) + Complex.I * ((-Real.sin θ : ℝ) : ℂ) := by
            rw [imported_real_sin_neg θ]
            -- `real_cos_sin_and_pi_used_without_proof` の正弦の奇性
    _ = ((Real.cos θ : ℝ) : ℂ) + (-(Complex.I * ((Real.sin θ : ℝ) : ℂ))) := by
            rw [I_mul_real_neg_eq_neg_I_mul (Real.sin θ)]
            -- `i_times_negated_real_is_negation_of_i_times`（`θ → sin θ`）
    _ = ((Real.cos θ : ℝ) : ℂ) - Complex.I * ((Real.sin θ : ℝ) : ℂ) := by
            rw [complex_sub_eq_add_neg]
            -- `def_complex_difference` を右辺から左辺へ

end Ising2D

/- 本文の `gamma1_gt_1_general_theta`、`gamma_positive_general_theta`、
   `lambda_eq_exp_gamma_general_theta` の具体計算。 -/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimDetAGeneralTheta
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimEigenvectorAGeneralTheta
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.DefinitionGammaTildeMu
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimPositiveRealSquareInjective

namespace Ising2D

private theorem absGamma2_sq_pos_general_theta (P : IsingParam) (θ : ℝ)
    (hγ : gamma2 P.const θ ≠ 0) : 0 < absGamma2 P.const θ ^ 2 := by
  have hr0 : 0 ≤ absGamma2 P.const θ := absGamma2_nonneg P.const θ
  have hrne : absGamma2 P.const θ ≠ 0 := by
    intro h
    apply hγ
    have hn : ‖gamma2 P.const θ‖ = 0 := by rw [Complex.norm_def]; exact h
    exact (abs_basic_properties_eq_zero_iff (gamma2 P.const θ)).1 hn
  have hr : 0 < absGamma2 P.const θ := lt_of_le_of_ne hr0 (Ne.symm hrne)
  have hmul : 0 * absGamma2 P.const θ <
      absGamma2 P.const θ * absGamma2 P.const θ := mul_lt_mul_of_pos_right hr hr
  have hprod : 0 < absGamma2 P.const θ * absGamma2 P.const θ := by
    rw [zero_mul] at hmul
    exact hmul
  rw [square_of_real_number_is_product]
  exact hprod

private theorem gamma1R_sq_lt_of_le_one_general_theta (P : IsingParam) (θ : ℝ)
    (hg0 : 0 < gamma1R P.const θ) (hle : gamma1R P.const θ ≤ 1) :
    gamma1R P.const θ ^ 2 ≤ 1 :=
  calc gamma1R P.const θ ^ 2
      = gamma1R P.const θ * gamma1R P.const θ := square_of_real_number_is_product _
    _ ≤ 1 * gamma1R P.const θ := mul_le_mul_of_nonneg_right hle hg0.le
    _ ≤ 1 * 1 := mul_le_mul_of_nonneg_left hle zero_le_one
    _ = 1 := mul_one 1

/-- 本文 `gamma1_gt_1_general_theta`。 -/
theorem gamma1_gt_1_general_theta (P : IsingParam) (θ : ℝ)
    (hγ : gamma2 P.const θ ≠ 0) :
    1 ≤ gamma1R P.const θ ∧ 1 < gamma1R P.const θ := by
  have hcosh_le : Real.cosh (2 * P.K1 - 2 * P.K2star) ≤ gamma1R P.const θ :=
    (gamma1_lower_bound_all_theta P θ).1
  have hcosh_ge : 1 ≤ Real.cosh (2 * P.K1 - 2 * P.K2star) :=
    cosh_at_least_one _
  have hge : 1 ≤ gamma1R P.const θ := le_trans hcosh_ge hcosh_le
  have hg0 : 0 < gamma1R P.const θ := lt_of_lt_of_le one_pos hge
  have hr2 : 0 < absGamma2 P.const θ ^ 2 := absGamma2_sq_pos_general_theta P θ hγ
  have hg2 : 1 < gamma1R P.const θ ^ 2 := by
    calc gamma1R P.const θ ^ 2
        = 1 + absGamma2 P.const θ ^ 2 := (det_A_general_theta P θ).2
      _ > 1 + 0 := (add_lt_add_iff_left 1).2 hr2
      _ = 1 := add_zero 1
  have hgt : 1 < gamma1R P.const θ := by
    apply lt_of_not_ge
    intro hle
    have hsqle := gamma1R_sq_lt_of_le_one_general_theta P θ hg0 hle
    exact (lt_irrefl (1 : ℝ)) (lt_of_lt_of_le hg2 hsqle)
  exact ⟨hge, hgt⟩

/-- 本文 `gamma_positive_general_theta`。 -/
theorem gamma_positive_general_theta (P : IsingParam) (θ : ℝ)
    (hγ : gamma2 P.const θ ≠ 0) : 0 < gammaFn P θ := by
  have hg : 1 < gamma1R P.const θ := (gamma1_gt_1_general_theta P θ hγ).2
  have hgamma : gammaFn P θ = Real.arcosh (gamma1R P.const θ) := rfl
  have ht0 : 0 ≤ gammaFn P θ := by
    rw [hgamma]
    exact arccosh_properties_1 hg.le
  have hcosh : Real.cosh (gammaFn P θ) = gamma1R P.const θ := by
    rw [hgamma]
    exact arccosh_properties_2 hg.le
  have hne : gammaFn P θ ≠ 0 := by
    intro hzero
    have hchain : gamma1R P.const θ = 1 :=
      calc gamma1R P.const θ
          = Real.cosh (gammaFn P θ) := hcosh.symm
        _ = Real.cosh 0 := by rw [hzero]
        _ = (Real.exp 0 + Real.exp (-0)) / 2 := Real.cosh_eq 0
        _ = (Real.exp 0 + Real.exp 0) / 2 := by rw [real_negation_of_zero_is_zero]
        _ = (1 + 1) / 2 := by rw [real_scalar_exp_zero]
        _ = 1 := by norm_num
    have h11 : (1 : ℝ) < 1 := by rw [hchain] at hg; exact hg
    exact lt_irrefl (1 : ℝ) h11
  exact lt_of_le_of_ne ht0 (Ne.symm hne)

private theorem sinh_gamma_general_theta (P : IsingParam) (θ : ℝ)
    (hγ : gamma2 P.const θ ≠ 0) :
    Real.sinh (gammaFn P θ) = absGamma2 P.const θ := by
  have hg : 1 < gamma1R P.const θ := (gamma1_gt_1_general_theta P θ hγ).2
  have hcosh : Real.cosh (gammaFn P θ) = gamma1R P.const θ := by
    change Real.cosh (Real.arcosh (gamma1R P.const θ)) = _
    exact arccosh_properties_2 hg.le
  have htpos : 0 < gammaFn P θ := gamma_positive_general_theta P θ hγ
  have hr0 : 0 ≤ absGamma2 P.const θ := absGamma2_nonneg P.const θ
  have hrne : absGamma2 P.const θ ≠ 0 := by
    intro h
    apply hγ
    have hn : ‖gamma2 P.const θ‖ = 0 := by rw [Complex.norm_def]; exact h
    exact (abs_basic_properties_eq_zero_iff (gamma2 P.const θ)).1 hn
  have hrpos : 0 < absGamma2 P.const θ := lt_of_le_of_ne hr0 (Ne.symm hrne)
  have hd : gamma1R P.const θ ^ 2 = 1 + absGamma2 P.const θ ^ 2 :=
    (det_A_general_theta P θ).2
  have hsq : Real.sinh (gammaFn P θ) ^ 2 = absGamma2 P.const θ ^ 2 :=
    calc Real.sinh (gammaFn P θ) ^ 2
        = Real.cosh (gammaFn P θ) ^ 2 - 1 := by
          rw [← cosh_sinh_basic_properties_2 (gammaFn P θ), sub_sub_self]
      _ = gamma1R P.const θ ^ 2 - 1 := by rw [hcosh]
      _ = (1 + absGamma2 P.const θ ^ 2) - 1 := by rw [hd]
      _ = absGamma2 P.const θ ^ 2 := add_sub_cancel_left _ _
  have hsinh_lt_and_pos : Real.sinh (gammaFn P θ) < Real.cosh (gammaFn P θ) ∧
      0 < Real.sinh (gammaFn P θ) := cosh_sinh_basic_properties_3 htpos
  have hsinhpos : 0 < Real.sinh (gammaFn P θ) := hsinh_lt_and_pos.2
  exact (positive_real_square_injective hsinhpos hrpos).mp hsq

/-- 本文 `lambda_eq_exp_gamma_general_theta` の二つの等式。 -/
theorem lambda_eq_exp_gamma_general_theta (P : IsingParam) (θ : ℝ)
    (hγ : gamma2 P.const θ ≠ 0) :
    IsEigenvector (AMat P.const θ) ((lambdaPlusR P.const θ : ℝ) : ℂ)
      ((1 : ℂ) • ![-((absGamma2 P.const θ : ℝ) : ℂ), gamma2 P.const (-θ)]) ∧
    IsEigenvector (AMat P.const θ) ((lambdaMinusR P.const θ : ℝ) : ℂ)
      ((1 : ℂ) • ![((absGamma2 P.const θ : ℝ) : ℂ), gamma2 P.const (-θ)]) ∧
    lambdaPlusR P.const θ = Real.exp (gammaFn P θ) ∧
    lambdaMinusR P.const θ = Real.exp (-gammaFn P θ) := by
  have hcosh : Real.cosh (gammaFn P θ) = gamma1R P.const θ :=
    cosh_gammaFn P θ
  have hsinh : Real.sinh (gammaFn P θ) = absGamma2 P.const θ :=
    sinh_gamma_general_theta P θ hγ
  have heig := eigenvector_of_A_general_theta P θ hγ (c := 1)
    (by norm_num : (1 : ℂ) ≠ 0)
  refine ⟨heig.1, heig.2, ?_, ?_⟩
  · calc lambdaPlusR P.const θ
        = gamma1R P.const θ + absGamma2 P.const θ := rfl
      _ = Real.cosh (gammaFn P θ) + absGamma2 P.const θ := by rw [hcosh]
      _ = Real.cosh (gammaFn P θ) + Real.sinh (gammaFn P θ) := by rw [hsinh]
      _ = Real.exp (gammaFn P θ) := cosh_add_sinh_eq_exp (gammaFn P θ)
  · calc lambdaMinusR P.const θ
        = gamma1R P.const θ - absGamma2 P.const θ := rfl
      _ = Real.cosh (gammaFn P θ) - absGamma2 P.const θ := by rw [hcosh]
      _ = Real.cosh (gammaFn P θ) - Real.sinh (gammaFn P θ) := by rw [hsinh]
      _ = Real.exp (-gammaFn P θ) := cosh_sub_sinh_eq_exp_neg (gammaFn P θ)

end Ising2D

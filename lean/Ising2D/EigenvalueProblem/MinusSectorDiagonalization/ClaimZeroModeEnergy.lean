/-
本文 `def_zero_mode_energy` と `gamma_at_zero_is_abs_zero_mode_energy` の具体版。
-/
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimGamma1LowerBound
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimCoshAdditionAndHalfAngle
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimCoshIsEven
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionRealAbsoluteValue
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.TheoremRealCosSinAndPiUsedWithoutProof

namespace Ising2D

/-- 本文 `def_zero_mode_energy`: 零モードの符号つきエネルギー。 -/
noncomputable def zeroModeEnergy (P : IsingParam) : ℝ :=
  2 * (P.K2star - P.K1)

/-- 本文 `gamma_at_zero_is_abs_zero_mode_energy` の第一の等式。 -/
theorem gamma1R_zero_eq_cosh_zeroModeEnergy (P : IsingParam) :
    gamma1R P.const 0 = Real.cosh (zeroModeEnergy P) := by
  calc
    gamma1R P.const 0
        = P.const.c1 * P.const.c2star - P.const.s1 * P.const.s2star * Real.cos 0 := rfl
    _ = P.const.c1 * P.const.c2star - P.const.s1 * P.const.s2star * 1 := by
      rw [imported_real_cos_zero]
    _ = P.const.c1 * P.const.c2star - P.const.s1 * P.const.s2star := by
      rw [mul_one]
    _ = Real.cosh (2 * P.K1) * Real.cosh (2 * P.K2star) -
          Real.sinh (2 * P.K1) * Real.sinh (2 * P.K2star) := rfl
    _ = Real.cosh (2 * P.K1 - 2 * P.K2star) :=
      (cosh_sub_formula (2 * P.K1) (2 * P.K2star)).symm
    _ = Real.cosh (-(2 * P.K1 - 2 * P.K2star)) :=
      (cosh_is_even (2 * P.K1 - 2 * P.K2star)).symm
    _ = Real.cosh (2 * P.K2star - 2 * P.K1) := by congr 1; ring
    _ = Real.cosh (2 * (P.K2star - P.K1)) := by congr 1; ring
    _ = Real.cosh (zeroModeEnergy P) := rfl

/-- 本文 `gamma_at_zero_is_abs_zero_mode_energy` の第二の等式。 -/
theorem gammaFn_zero_eq_abs_zeroModeEnergy (P : IsingParam) :
    gammaFn P 0 = |zeroModeEnergy P| := by
  let e : ℝ := zeroModeEnergy P
  let t : ℝ := |e|
  have ht : 0 ≤ t := abs_nonneg e
  have hcosh : Real.cosh t = Real.cosh e := by
    rcases le_or_gt 0 e with he | he
    · rw [show t = e from (real_abs_of_nonneg_and_of_neg _).1 he]
    · calc
        Real.cosh t = Real.cosh (-e) := by rw [show t = -e from (real_abs_of_nonneg_and_of_neg _).2.1 he]
        _ = Real.cosh e := cosh_is_even e
  have hγ : Real.cosh t = gamma1R P.const 0 :=
    hcosh.trans (gamma1R_zero_eq_cosh_zeroModeEnergy P).symm
  have hunique : t = Real.arcosh (gamma1R P.const 0) :=
    arccosh_properties_3 (one_le_gamma1R P 0) ht hγ
  calc
    gammaFn P 0 = Real.arcosh (gamma1R P.const 0) := rfl
    _ = t := hunique.symm
    _ = |zeroModeEnergy P| := rfl

end Ising2D

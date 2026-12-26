/- 本文 `eigenvalues_of_V_minus` の、定数を決めた後の左右の固有値の鎖。 -/
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionFiniteSumOverIndexSet
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimEigenvaluesHatVprime
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.DefinitionV1MinusSquareRoot
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesProduct
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleIsAssociative

namespace Ising2D
open Matrix
namespace HatFermiSetup
variable {M : ℕ} (F : HatFermiSetup M)

/-- **人手定義 `def_hat_Lambda_epsilon`** の実数値。 -/
noncomputable def minusLambda (K2 : ℝ) (T : Finset (HatIdx M)) : ℝ :=
  (2 * Real.sinh (2 * K2)) ^ ((M : ℝ) / 2) *
    Real.exp (∑ j : Fin M,
      hatEpsilon F.P M (hatIdxOfFin j).1 *
        ((if hatIdxOfFin j ∈ T then (1 : ℝ) else 0) - 1 / 2))

private theorem minusLambda_eq_gval_for_prefactor (K2 : ℝ) (T : Finset (HatIdx M)) :
    F.minusLambda K2 T = (2 * Real.sinh (2 * K2)) ^ ((M : ℝ) / 2) * Real.exp (F.gval T) := by
  rw [minusLambda, gval]
  congr 2
  exact (finset_sum_real_eq_finite_sum_over_numbering hatIdxOfFin
    ⟨hatIdxOfFin_injective, hatIdxOfFin_surjective⟩
    (fun i => hatEpsilon F.P M i.1 * ((if i ∈ T then (1 : ℝ) else 0) - 1 / 2))).symm

/-- **人手定義 `def_hat_Lambda_epsilon`** を `μ=1,…,M_col` の添字で書いた等式。 -/
theorem minusLambda_eq_explicit_sum (K2 : ℝ) (T : Finset (HatIdx M)) :
    F.minusLambda K2 T = (2 * Real.sinh (2 * K2)) ^ ((M : ℝ) / 2) *
      Real.exp (∑ j : Fin M,
        hatEpsilon F.P M (hatIdxOfFin j).1 *
          ((if hatIdxOfFin j ∈ T then (1 : ℝ) else 0) - 1 / 2)) := by
  rfl

private theorem mul_Qproj_of_prefactor (K1 K2 : ℝ)
    (hV : VMinusOfTransfer M K1 K2 =
      ((((2 * Real.sinh (2 * K2)) ^ ((M : ℝ) / 2) : ℝ) : ℂ)) • F.Vprime)
    (T : Finset (HatIdx M)) :
    VMinusOfTransfer M K1 K2 * F.Qproj T = ((F.minusLambda K2 T : ℝ) : ℂ) • F.Qproj T :=
  calc VMinusOfTransfer M K1 K2 * F.Qproj T
      = ((((2 * Real.sinh (2 * K2)) ^ ((M : ℝ) / 2) : ℝ) : ℂ) • F.Vprime) * F.Qproj T := by rw [hV]
    _ = (((2 * Real.sinh (2 * K2)) ^ ((M : ℝ) / 2) : ℝ) : ℂ) •
        (F.Vprime * F.Qproj T) := smul_mul_matrix_tensorPow _ _ _
    _ = (((2 * Real.sinh (2 * K2)) ^ ((M : ℝ) / 2) : ℝ) : ℂ) •
        (((Real.exp (F.gval T) : ℝ) : ℂ) • F.Qproj T) := by rw [(F.eigenvalues_of_hat_Vprime T).1]
    _ = ((((2 * Real.sinh (2 * K2)) ^ ((M : ℝ) / 2) : ℝ) : ℂ) *
        ((Real.exp (F.gval T) : ℝ) : ℂ)) • F.Qproj T :=
          scalar_multiple_is_associative_tensorPow _ _ _
    _ = ((((2 * Real.sinh (2 * K2)) ^ ((M : ℝ) / 2) : ℝ) *
        Real.exp (F.gval T) : ℝ) : ℂ) • F.Qproj T := by rw [real_inclusion_mul]
    _ = ((F.minusLambda K2 T : ℝ) : ℂ) • F.Qproj T := by
      rw [F.minusLambda_eq_gval_for_prefactor]

private theorem Qproj_mul_of_prefactor (K1 K2 : ℝ)
    (hV : VMinusOfTransfer M K1 K2 =
      ((((2 * Real.sinh (2 * K2)) ^ ((M : ℝ) / 2) : ℝ) : ℂ)) • F.Vprime)
    (T : Finset (HatIdx M)) :
    F.Qproj T * VMinusOfTransfer M K1 K2 = ((F.minusLambda K2 T : ℝ) : ℂ) • F.Qproj T :=
  calc F.Qproj T * VMinusOfTransfer M K1 K2
      = F.Qproj T * ((((2 * Real.sinh (2 * K2)) ^ ((M : ℝ) / 2) : ℝ) : ℂ) • F.Vprime) := by rw [hV]
    _ = (((2 * Real.sinh (2 * K2)) ^ ((M : ℝ) / 2) : ℝ) : ℂ) •
        (F.Qproj T * F.Vprime) := mul_smul_matrix_tensorPow _ _ _
    _ = (((2 * Real.sinh (2 * K2)) ^ ((M : ℝ) / 2) : ℝ) : ℂ) •
        (((Real.exp (F.gval T) : ℝ) : ℂ) • F.Qproj T) := by rw [(F.eigenvalues_of_hat_Vprime T).2.1]
    _ = ((((2 * Real.sinh (2 * K2)) ^ ((M : ℝ) / 2) : ℝ) : ℂ) *
        ((Real.exp (F.gval T) : ℝ) : ℂ)) • F.Qproj T :=
          scalar_multiple_is_associative_tensorPow _ _ _
    _ = ((((2 * Real.sinh (2 * K2)) ^ ((M : ℝ) / 2) : ℝ) *
        Real.exp (F.gval T) : ℝ) : ℂ) • F.Qproj T := by rw [real_inclusion_mul]
    _ = ((F.minusLambda K2 T : ℝ) : ℂ) • F.Qproj T := by
      rw [F.minusLambda_eq_gval_for_prefactor]

/-- 本文 `eigenvalues_of_V_minus` の射影への左右の作用（係数の決定後）。 -/
theorem eigenvalues_VMinus_of_prefactor (K1 K2 : ℝ)
    (hV : VMinusOfTransfer M K1 K2 =
      ((((2 * Real.sinh (2 * K2)) ^ ((M : ℝ) / 2) : ℝ) : ℂ)) • F.Vprime)
    (T : Finset (HatIdx M)) :
    VMinusOfTransfer M K1 K2 * F.Qproj T = ((F.minusLambda K2 T : ℝ) : ℂ) • F.Qproj T ∧
    F.Qproj T * VMinusOfTransfer M K1 K2 = ((F.minusLambda K2 T : ℝ) : ℂ) • F.Qproj T :=
  ⟨F.mul_Qproj_of_prefactor K1 K2 hV T, F.Qproj_mul_of_prefactor K1 K2 hV T⟩

end HatFermiSetup
end Ising2D

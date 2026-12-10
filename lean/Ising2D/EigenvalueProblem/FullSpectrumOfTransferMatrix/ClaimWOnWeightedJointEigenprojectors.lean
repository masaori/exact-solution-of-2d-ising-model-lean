import Ising2D.EigenvalueProblem.FullSpectrumOfTransferMatrix.ClaimWeightedProjectorSums
import Ising2D.EigenvalueProblem.EigenvaluesOfVPlus.ClaimVPlusDataFromEigenvaluesOfVPlus
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimEigenvaluesVMinusOfSetup
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimSymmetrizedTransferMatrixOnMinusSector
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimMinusProjectorCommutesWithVMinus
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimMinusProjectorCommutes
import Ising2D.ThermodynamicLimit.ColumnLimitAndClosedForm.ClaimEpsilonCommutesWithW
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.PhysicalSymTransferBridge

set_option maxHeartbeats 1000000

namespace Ising2D

/-- **本文 `W_on_weighted_check_Q`**。 -/
theorem W_on_weighted_check_Q (P : IsingParam) (r : ℕ)
    (T : Finset (Fin (r + 2))) :
    let M := r + 2
    let F := checkFermiOf P (by omega : M ≠ 0)
    let D := vPlusDataOf P (by omega : M ≠ 0)
    let W := physicalSymTransferC M P.K1 P.K2
    let χ := plusSectorWeight F T
    let lam := ((checkLambda D.C D.gam T : ℝ) : ℂ)
    W * (χ • F.Qproj T) = (χ * lam) • F.Qproj T ∧
      (χ • F.Qproj T) * W = (χ * lam) • F.Qproj T ∧
      (χ = 1 → W * F.Qproj T = lam • F.Qproj T ∧ F.Qproj T * W = lam • F.Qproj T) := by
  dsimp only
  let M := r + 2
  let F := checkFermiOf P (by omega : M ≠ 0)
  let D := vPlusDataOf P (by omega : M ≠ 0)
  let W := physicalSymTransferC M P.K1 P.K2
  let χ := plusSectorWeight F T
  let lam := ((checkLambda D.C D.gam T : ℝ) : ℂ)
  have hV : D.V = VPlusOfTransfer M (P.K1 : ℂ) P.K2 := by
    change VPlus M (Real.sinh (2 * P.K2)) (P.K1 : ℂ) (P.K2star : ℂ) = _
    rw [IsingParam.K2star, ← VPlusOfTransfer_eq_VPlus P.K2_pos]
  have hrightEigen : F.Qproj T * D.V = lam • F.Qproj T := by
    let U := T.map (finCheckIdxEquiv M).toEmbedding
    calc
      F.Qproj T * D.V = D.Fs.Qproj U *
          VPlus M (Real.sinh (2 * D.P.K2)) (D.P.K1 : ℂ) (D.P.K2star : ℂ) := by
            rw [D.hQ T, D.hVdef]
      _ = ((checkBigLambda D.Fs (fun i => gammaTilde D.P M i.1)
          (Real.sinh (2 * D.P.K2)) U : ℝ) : ℂ) • D.Fs.Qproj U :=
            Qproj_mul_VPlus D.Fs (fun i => gammaTilde D.P M i.1)
              (star_ofReal_self D.P.K1) (star_ofReal_self D.P.K2star) D.s2_pos D.hVc U
      _ = lam • F.Qproj T := by rw [D.checkBigLambda_eq_checkLambda T, ← D.hQ T]
  have hWP : W * epsProjPlus M = VPlusOfTransfer M (P.K1 : ℂ) P.K2 * epsProjPlus M :=
    symmetrized_transfer_matrix_on_sectors P.K1 (by omega) P.K2_pos
  have hPW : epsProjPlus M * W = W * epsProjPlus M :=
    (commute_epsProjPlus_of_commute_epsilon
      (epsilon_commute_physicalSymTransferC P.K1 P.K2_pos).symm).symm.eq
  have hPV : epsProjPlus M * VPlusOfTransfer M (P.K1 : ℂ) P.K2 =
      VPlusOfTransfer M (P.K1 : ℂ) P.K2 * epsProjPlus M :=
    (epsProjPlus_commute_VPlusOfTransfer (P.K1 : ℂ) P.K2_pos).eq
  have hweighted := plus_projector_on_check_Q F T
  have hleft : W * (χ • F.Qproj T) = (χ * lam) • F.Qproj T := by
    calc
      W * (χ • F.Qproj T) = W * (epsProjPlus M * F.Qproj T) := by rw [hweighted.1]
      _ = (W * epsProjPlus M) * F.Qproj T := (mat_mult_associative_tensorPow _ _ _).symm
      _ = (VPlusOfTransfer M (P.K1 : ℂ) P.K2 * epsProjPlus M) * F.Qproj T := by rw [hWP]
      _ = VPlusOfTransfer M (P.K1 : ℂ) P.K2 * (epsProjPlus M * F.Qproj T) := mat_mult_associative_tensorPow _ _ _
      _ = VPlusOfTransfer M (P.K1 : ℂ) P.K2 * (χ • F.Qproj T) := by rw [hweighted.1]
      _ = χ • (VPlusOfTransfer M (P.K1 : ℂ) P.K2 * F.Qproj T) := mul_smul_matrix_tensorPow _ _ _
      _ = χ • (lam • F.Qproj T) := by rw [← hV, D.V_mul_Qproj T]
      _ = (χ * lam) • F.Qproj T := scalar_multiple_is_associative_tensorPow _ _ _
  have hright : (χ • F.Qproj T) * W = (χ * lam) • F.Qproj T := by
    calc
      (χ • F.Qproj T) * W = (F.Qproj T * epsProjPlus M) * W := by rw [hweighted.2]
      _ = F.Qproj T * (epsProjPlus M * W) := mat_mult_associative_tensorPow _ _ _
      _ = F.Qproj T * (W * epsProjPlus M) := by rw [hPW]
      _ = F.Qproj T * (VPlusOfTransfer M (P.K1 : ℂ) P.K2 * epsProjPlus M) := by rw [hWP]
      _ = F.Qproj T * (epsProjPlus M * VPlusOfTransfer M (P.K1 : ℂ) P.K2) := by rw [hPV]
      _ = (F.Qproj T * epsProjPlus M) * VPlusOfTransfer M (P.K1 : ℂ) P.K2 := (mat_mult_associative_tensorPow _ _ _).symm
      _ = (χ • F.Qproj T) * VPlusOfTransfer M (P.K1 : ℂ) P.K2 := by rw [hweighted.2]
      _ = χ • (F.Qproj T * VPlusOfTransfer M (P.K1 : ℂ) P.K2) := smul_mul_matrix_tensorPow _ _ _
      _ = χ • (lam • F.Qproj T) := by rw [← hV, hrightEigen]
      _ = (χ * lam) • F.Qproj T := scalar_multiple_is_associative_tensorPow _ _ _
  refine ⟨hleft, hright, ?_⟩
  intro hχ
  change χ = 1 at hχ
  change W * F.Qproj T = lam • F.Qproj T ∧ F.Qproj T * W = lam • F.Qproj T
  simp only [hχ, one_smul, one_mul] at hleft hright
  exact ⟨hleft, hright⟩

/-- **本文 `W_on_weighted_hat_Q`**。 -/
theorem W_on_weighted_hat_Q (r : ℕ) (F : HatFermiSetup (r + 2))
    (T : Finset (HatIdx (r + 2))) :
    let M := r + 2
    let W := physicalSymTransferC M F.P.K1 F.P.K2
    let χ := minusSectorWeight F T
    let lam := ((F.minusLambda F.P.K2 T : ℝ) : ℂ)
    W * (χ • F.Qproj T) = (χ * lam) • F.Qproj T ∧
      (χ • F.Qproj T) * W = (χ * lam) • F.Qproj T ∧
      (χ = 1 → W * F.Qproj T = lam • F.Qproj T ∧ F.Qproj T * W = lam • F.Qproj T) := by
  dsimp only
  let M := r + 2
  let W := physicalSymTransferC M F.P.K1 F.P.K2
  let χ := minusSectorWeight F T
  let lam := ((F.minusLambda F.P.K2 T : ℝ) : ℂ)
  have hWP : W * epsProjMinus M = VMinusOfTransfer M F.P.K1 F.P.K2 * epsProjMinus M :=
    symmetrized_transfer_matrix_on_minus_sector r F.P.K1 F.P.K2_pos
  have hPW : epsProjMinus M * W = W * epsProjMinus M :=
    (commute_epsProjMinus_of_commute_epsilon
      (epsilon_commute_physicalSymTransferC F.P.K1 F.P.K2_pos)).eq
  have hPV : epsProjMinus M * VMinusOfTransfer M F.P.K1 F.P.K2 =
      VMinusOfTransfer M F.P.K1 F.P.K2 * epsProjMinus M :=
    (epsProjMinus_commute_VMinusOfTransfer r F.P.K1 F.P.K2_pos).eq
  have hweighted := minus_projector_on_hat_Q F T
  have heigen := F.eigenvalues_VMinus_of_setup T
  have hleft : W * (χ • F.Qproj T) = (χ * lam) • F.Qproj T := by
    calc
      W * (χ • F.Qproj T) = W * (epsProjMinus M * F.Qproj T) := by rw [hweighted.1]
      _ = (W * epsProjMinus M) * F.Qproj T := (mat_mult_associative_tensorPow _ _ _).symm
      _ = (VMinusOfTransfer M F.P.K1 F.P.K2 * epsProjMinus M) * F.Qproj T := by rw [hWP]
      _ = VMinusOfTransfer M F.P.K1 F.P.K2 * (epsProjMinus M * F.Qproj T) := mat_mult_associative_tensorPow _ _ _
      _ = VMinusOfTransfer M F.P.K1 F.P.K2 * (χ • F.Qproj T) := by rw [hweighted.1]
      _ = χ • (VMinusOfTransfer M F.P.K1 F.P.K2 * F.Qproj T) := mul_smul_matrix_tensorPow _ _ _
      _ = χ • (lam • F.Qproj T) := by rw [heigen.1]
      _ = (χ * lam) • F.Qproj T := scalar_multiple_is_associative_tensorPow _ _ _
  have hright : (χ • F.Qproj T) * W = (χ * lam) • F.Qproj T := by
    calc
      (χ • F.Qproj T) * W = (F.Qproj T * epsProjMinus M) * W := by rw [hweighted.2]
      _ = F.Qproj T * (epsProjMinus M * W) := mat_mult_associative_tensorPow _ _ _
      _ = F.Qproj T * (W * epsProjMinus M) := by rw [hPW]
      _ = F.Qproj T * (VMinusOfTransfer M F.P.K1 F.P.K2 * epsProjMinus M) := by rw [hWP]
      _ = F.Qproj T * (epsProjMinus M * VMinusOfTransfer M F.P.K1 F.P.K2) := by rw [hPV]
      _ = (F.Qproj T * epsProjMinus M) * VMinusOfTransfer M F.P.K1 F.P.K2 := (mat_mult_associative_tensorPow _ _ _).symm
      _ = (χ • F.Qproj T) * VMinusOfTransfer M F.P.K1 F.P.K2 := by rw [hweighted.2]
      _ = χ • (F.Qproj T * VMinusOfTransfer M F.P.K1 F.P.K2) := smul_mul_matrix_tensorPow _ _ _
      _ = χ • (lam • F.Qproj T) := by rw [heigen.2]
      _ = (χ * lam) • F.Qproj T := scalar_multiple_is_associative_tensorPow _ _ _
  refine ⟨hleft, hright, ?_⟩
  intro hχ
  change χ = 1 at hχ
  change W * F.Qproj T = lam • F.Qproj T ∧ F.Qproj T * W = lam • F.Qproj T
  simp only [hχ, one_smul, one_mul] at hleft hright
  exact ⟨hleft, hright⟩

/-- **本文 `W_as_weighted_sum_of_joint_eigenprojectors`**。 -/
theorem W_as_weighted_sum_of_joint_eigenprojectors (r : ℕ)
    (Fminus : HatFermiSetup (r + 2)) :
    let M := r + 2
    let Fplus := checkFermiOf Fminus.P (by omega : M ≠ 0)
    let D := vPlusDataOf Fminus.P (by omega : M ≠ 0)
    let W := physicalSymTransferC M Fminus.P.K1 Fminus.P.K2
    W = binaryWordMatrixSum_tensorPow (r + 1) (fun ε =>
          (plusSectorWeight Fplus (CheckFermi.finsetOfWord ε) *
            ((checkLambda D.C D.gam (CheckFermi.finsetOfWord ε) : ℝ) : ℂ)) •
            Fplus.Qproj (CheckFermi.finsetOfWord ε)) +
        binaryWordMatrixSum_tensorPow (r + 1) (fun ε =>
          (minusSectorWeight Fminus (HatFermiSetup.finsetOfBinWord ε) *
            ((Fminus.minusLambda Fminus.P.K2 (HatFermiSetup.finsetOfBinWord ε) : ℝ) : ℂ)) •
            Fminus.Qproj (HatFermiSetup.finsetOfBinWord ε)) := by
  dsimp only
  let M := r + 2
  let Fplus := checkFermiOf Fminus.P (by omega : M ≠ 0)
  let D := vPlusDataOf Fminus.P (by omega : M ≠ 0)
  let W := physicalSymTransferC M Fminus.P.K1 Fminus.P.K2
  have hplus : binaryWordMatrixSum_tensorPow (r + 1) (fun ε =>
      W * (plusSectorWeight Fplus (CheckFermi.finsetOfWord ε) •
        Fplus.Qproj (CheckFermi.finsetOfWord ε))) =
      binaryWordMatrixSum_tensorPow (r + 1) (fun ε =>
        (plusSectorWeight Fplus (CheckFermi.finsetOfWord ε) *
          ((checkLambda D.C D.gam (CheckFermi.finsetOfWord ε) : ℝ) : ℂ)) •
          Fplus.Qproj (CheckFermi.finsetOfWord ε)) := by
    rw [binaryWordMatrixSum_tensorPow_eq_sum, binaryWordMatrixSum_tensorPow_eq_sum]
    apply Finset.sum_congr rfl
    intro ε _
    exact (W_on_weighted_check_Q Fminus.P r (CheckFermi.finsetOfWord ε)).1
  have hminus : binaryWordMatrixSum_tensorPow (r + 1) (fun ε =>
      W * (minusSectorWeight Fminus (HatFermiSetup.finsetOfBinWord ε) •
        Fminus.Qproj (HatFermiSetup.finsetOfBinWord ε))) =
      binaryWordMatrixSum_tensorPow (r + 1) (fun ε =>
        (minusSectorWeight Fminus (HatFermiSetup.finsetOfBinWord ε) *
          ((Fminus.minusLambda Fminus.P.K2 (HatFermiSetup.finsetOfBinWord ε) : ℝ) : ℂ)) •
          Fminus.Qproj (HatFermiSetup.finsetOfBinWord ε)) := by
    rw [binaryWordMatrixSum_tensorPow_eq_sum, binaryWordMatrixSum_tensorPow_eq_sum]
    apply Finset.sum_congr rfl
    intro ε _
    exact (W_on_weighted_hat_Q r Fminus (HatFermiSetup.finsetOfBinWord ε)).1
  calc
    W = W * (1 : TensorPow M) := (mul_identity_matrix_tensorPow _).symm
    _ = W * (binaryWordMatrixSum_tensorPow (r + 1) (fun ε =>
          plusSectorWeight Fplus (CheckFermi.finsetOfWord ε) •
            Fplus.Qproj (CheckFermi.finsetOfWord ε)) +
        binaryWordMatrixSum_tensorPow (r + 1) (fun ε =>
          minusSectorWeight Fminus (HatFermiSetup.finsetOfBinWord ε) •
            Fminus.Qproj (HatFermiSetup.finsetOfBinWord ε))) := by
          rw [identity_as_weighted_sum_of_joint_eigenprojectors Fplus Fminus]
    _ = W * binaryWordMatrixSum_tensorPow (r + 1) (fun ε =>
          plusSectorWeight Fplus (CheckFermi.finsetOfWord ε) •
            Fplus.Qproj (CheckFermi.finsetOfWord ε)) +
        W * binaryWordMatrixSum_tensorPow (r + 1) (fun ε =>
          minusSectorWeight Fminus (HatFermiSetup.finsetOfBinWord ε) •
            Fminus.Qproj (HatFermiSetup.finsetOfBinWord ε)) := mul_add_matrix_tensorPow _ _ _
    _ = binaryWordMatrixSum_tensorPow (r + 1) (fun ε =>
          W * (plusSectorWeight Fplus (CheckFermi.finsetOfWord ε) •
            Fplus.Qproj (CheckFermi.finsetOfWord ε))) +
        binaryWordMatrixSum_tensorPow (r + 1) (fun ε =>
          W * (minusSectorWeight Fminus (HatFermiSetup.finsetOfBinWord ε) •
            Fminus.Qproj (HatFermiSetup.finsetOfBinWord ε))) := by
          rw [mul_binaryWordMatrixSum_tensorPow, mul_binaryWordMatrixSum_tensorPow]
    _ = binaryWordMatrixSum_tensorPow (r + 1) (fun ε =>
          (plusSectorWeight Fplus (CheckFermi.finsetOfWord ε) *
            ((checkLambda D.C D.gam (CheckFermi.finsetOfWord ε) : ℝ) : ℂ)) •
            Fplus.Qproj (CheckFermi.finsetOfWord ε)) +
        binaryWordMatrixSum_tensorPow (r + 1) (fun ε =>
          W * (minusSectorWeight Fminus (HatFermiSetup.finsetOfBinWord ε) •
            Fminus.Qproj (HatFermiSetup.finsetOfBinWord ε))) := by rw [hplus]
    _ = binaryWordMatrixSum_tensorPow (r + 1) (fun ε =>
          (plusSectorWeight Fplus (CheckFermi.finsetOfWord ε) *
            ((checkLambda D.C D.gam (CheckFermi.finsetOfWord ε) : ℝ) : ℂ)) •
            Fplus.Qproj (CheckFermi.finsetOfWord ε)) +
        binaryWordMatrixSum_tensorPow (r + 1) (fun ε =>
          (minusSectorWeight Fminus (HatFermiSetup.finsetOfBinWord ε) *
            ((Fminus.minusLambda Fminus.P.K2 (HatFermiSetup.finsetOfBinWord ε) : ℝ) : ℂ)) •
            Fminus.Qproj (HatFermiSetup.finsetOfBinWord ε)) := by rw [hminus]

end Ising2D

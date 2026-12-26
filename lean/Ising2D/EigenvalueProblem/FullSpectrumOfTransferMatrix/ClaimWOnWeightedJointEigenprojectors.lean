import Ising2D.EigenvalueProblem.FullSpectrumOfTransferMatrix.ClaimWeightedProjectorSums
import Ising2D.EigenvalueProblem.EigenvaluesOfVPlus.ClaimVPlusDataFromEigenvaluesOfVPlus
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimEigenvaluesVMinusOfSetup
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimSymmetrizedTransferMatrixOnMinusSector
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimMinusProjectorCommutesWithVMinus
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimMinusProjectorCommutes
import Ising2D.ThermodynamicLimit.ColumnLimitAndClosedForm.ClaimEpsilonCommutesWithW
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.PhysicalSymTransferBridge
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleByOne

set_option maxHeartbeats 1000000

namespace Ising2D

/-- **本文 `W_on_weighted_check_Q`**。 -/
theorem W_on_weighted_check_Q (P : IsingParam) (r : ℕ)
    (T : Finset (Fin (r + 2))) :
    let M := r + 2
    let F := checkFermiOf P (by omega : M ≠ 0)
    let C : ℝ := (2 * Real.sinh (2 * P.K2)) ^ ((M : ℝ) / 2)
    let gam := checkGam P M
    let W := physicalSymTransferC M P.K1 P.K2
    let χ := plusSectorWeight F T
    let lam := ((checkLambda C gam T : ℝ) : ℂ)
    W * (χ • F.Qproj T) = (χ * lam) • F.Qproj T ∧
      (χ • F.Qproj T) * W = (χ * lam) • F.Qproj T ∧
      (χ = 1 → W * F.Qproj T = lam • F.Qproj T ∧ F.Qproj T * W = lam • F.Qproj T) := by
  dsimp only
  let M := r + 2
  let F := checkFermiOf P (by omega : M ≠ 0)
  let C : ℝ := (2 * Real.sinh (2 * P.K2)) ^ ((M : ℝ) / 2)
  let gam := checkGam P M
  let Fs := checkFermiSetupOf P (by omega : M ≠ 0)
  let W := physicalSymTransferC M P.K1 P.K2
  let χ := plusSectorWeight F T
  let lam := ((checkLambda C gam T : ℝ) : ℂ)
  have hV : VPlus M (Real.sinh (2 * P.K2)) (P.K1 : ℂ) (P.K2star : ℂ) = VPlusOfTransfer M (P.K1 : ℂ) P.K2 := by
    rw [IsingParam.K2star, ← VPlusOfTransfer_eq_VPlus P.K2_pos]
  have hQ : F.Qproj T = Fs.Qproj (T.map (finCheckIdxEquiv M).toEmbedding) := by
    change finiteMatrixProduct (r + 1) (F.coefFactor T) =
      finiteMatrixProduct (r + 1) (fun j =>
        Fs.coefFactor (T.map (finCheckIdxEquiv M).toEmbedding)
          (CheckFermiSetup.checkIdxOfFin j))
    congr 1
    funext j
    have hn : Fs.nOp (CheckFermiSetup.checkIdxOfFin j) = F.nOp j := rfl
    have hm : j ∈ T ↔ CheckFermiSetup.checkIdxOfFin j ∈
        T.map (finCheckIdxEquiv M).toEmbedding := by
      change j ∈ T ↔ finCheckIdxEquiv M j ∈ T.map (finCheckIdxEquiv M).toEmbedding
      simp
    simp only [CheckFermi.coefFactor, CheckFermiSetup.coefFactor, CheckFermi.epsC,
      CheckFermiSetup.epsC, hn]
    by_cases hT : j ∈ T
    · rw [if_pos hT, if_pos (hm.1 hT)]
    · rw [if_neg hT, if_neg (fun h => hT (hm.2 h))]
  have hLam : checkBigLambda Fs (fun i => gammaTilde P M i.1)
      (Real.sinh (2 * P.K2)) (T.map (finCheckIdxEquiv M).toEmbedding) =
      checkLambda C gam T := by
    change checkBigLambda Fs (fun i => gammaTilde P M i.1)
      (Real.sinh (2 * P.K2)) (T.map (finCheckIdxEquiv M).toEmbedding) =
      checkLambda ((2 * Real.sinh (2 * P.K2)) ^ ((M : ℝ) / 2))
        (checkGam P M) T
    unfold checkBigLambda checkLambda
    rw [gval_eq_sum_fin_real]
    congr 2
    refine Finset.sum_congr rfl fun j _ => ?_
    have hj : CheckFermiSetup.checkIdxOfFin j = finCheckIdxEquiv M j := rfl
    rw [hj]
    congr 1
    by_cases hT : j ∈ T
    · rw [binOfMem_of_mem (Finset.mem_map_equiv.2 (by simpa using hT)),
        halfSign_one, if_pos hT]
      norm_num
    · rw [binOfMem_of_not_mem (fun h => hT (by simpa using Finset.mem_map_equiv.1 h)),
        halfSign_zero, if_neg hT]
      norm_num
  have hleftEigen : VPlus M (Real.sinh (2 * P.K2)) (P.K1 : ℂ) (P.K2star : ℂ) *
      F.Qproj T = lam • F.Qproj T := by
    let U := T.map (finCheckIdxEquiv M).toEmbedding
    calc
      VPlus M (Real.sinh (2 * P.K2)) (P.K1 : ℂ) (P.K2star : ℂ) *
          F.Qproj T =
          VPlus M (Real.sinh (2 * P.K2)) (P.K1 : ℂ) (P.K2star : ℂ) *
            Fs.Qproj U := by rw [hQ]
      _ = ((checkBigLambda Fs (fun i => gammaTilde P M i.1)
          (Real.sinh (2 * P.K2)) U : ℝ) : ℂ) • Fs.Qproj U := by
            exact (VPlus_mul_Qproj_checkFermiSetupOf_checkBigLambda P (by omega) (by omega) U).1
      _ = lam • F.Qproj T := by rw [hLam, ← hQ]
  have hrightEigen : F.Qproj T *
      VPlus M (Real.sinh (2 * P.K2)) (P.K1 : ℂ) (P.K2star : ℂ) =
      lam • F.Qproj T := by
    let U := T.map (finCheckIdxEquiv M).toEmbedding
    calc
      F.Qproj T * VPlus M (Real.sinh (2 * P.K2)) (P.K1 : ℂ) (P.K2star : ℂ) =
          Fs.Qproj U *
          VPlus M (Real.sinh (2 * P.K2)) (P.K1 : ℂ) (P.K2star : ℂ) := by rw [hQ]
      _ = ((checkBigLambda Fs (fun i => gammaTilde P M i.1)
          (Real.sinh (2 * P.K2)) U : ℝ) : ℂ) • Fs.Qproj U := by
            exact (VPlus_mul_Qproj_checkFermiSetupOf_checkBigLambda P (by omega) (by omega) U).2
      _ = lam • F.Qproj T := by rw [hLam, ← hQ]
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
      _ = χ • (lam • F.Qproj T) := by rw [← hV, hleftEigen]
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
  simp only [hχ, one_smul_tensorPow, complex_numbers_form_a_field_one_mul] at hleft hright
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
      _ = χ • (lam • F.Qproj T) := by rw [heigen.1.1]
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
      _ = χ • (lam • F.Qproj T) := by rw [heigen.1.2]
      _ = (χ * lam) • F.Qproj T := scalar_multiple_is_associative_tensorPow _ _ _
  refine ⟨hleft, hright, ?_⟩
  intro hχ
  change χ = 1 at hχ
  change W * F.Qproj T = lam • F.Qproj T ∧ F.Qproj T * W = lam • F.Qproj T
  simp only [hχ, one_smul_tensorPow, complex_numbers_form_a_field_one_mul] at hleft hright
  exact ⟨hleft, hright⟩


end Ising2D

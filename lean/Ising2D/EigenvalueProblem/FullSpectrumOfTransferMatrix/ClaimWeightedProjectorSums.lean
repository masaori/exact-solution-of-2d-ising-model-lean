import Ising2D.EigenvalueProblem.FullSpectrumOfTransferMatrix.ClaimEpsilonProjectorsOnEigenmatrix
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimHatJointEigenspace
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowExpansionOfFiniteProductOfTwoTermSums

namespace Ising2D

/-- **本文 `plus_projector_as_weighted_sum_of_check_Q` (1)**。 -/
theorem plus_projector_on_check_Q {M : ℕ} (F : CheckFermi M) (T : Finset (Fin M)) :
    epsProjPlus M * F.Qproj T = plusSectorWeight F T • F.Qproj T ∧
      F.Qproj T * epsProjPlus M = plusSectorWeight F T • F.Qproj T := by
  have heps := F.epsilon_mul_Qproj T
  have hcomm := (F.commute_epsilon_Qproj T).eq
  have hright : F.Qproj T * epsilon M = F.eta T • F.Qproj T := by
    rw [← hcomm]
    exact heps
  simpa only [plusSectorWeight] using
    epsilon_projectors_on_epsilon_eigen_matrix M (F.Qproj T) (F.eta T) heps hright

/-- **本文 `minus_projector_as_weighted_sum_of_hat_Q` (1)**。 -/
theorem minus_projector_on_hat_Q {M : ℕ} (F : HatFermiSetup M)
    (T : Finset (HatIdx M)) :
    epsProjMinus M * F.Qproj T = minusSectorWeight F T • F.Qproj T ∧
      F.Qproj T * epsProjMinus M = minusSectorWeight F T • F.Qproj T := by
  have heps := F.epsilon_mul_Qproj T
  have hcomm := F.commute_epsilon_Qproj T
  have hright : F.Qproj T * epsilon M = F.eta T • F.Qproj T := by
    rw [← hcomm]
    exact heps
  simpa only [minusSectorWeight] using
    epsilon_minus_projector_on_epsilon_eigen_matrix M (F.Qproj T) (F.eta T) heps hright

/-- **本文 `plus_projector_as_weighted_sum_of_check_Q` (2)**。 -/
theorem plus_projector_as_weighted_sum_of_check_Q {r : ℕ} (F : CheckFermi (r + 1)) :
    epsProjPlus (r + 1) = binaryWordMatrixSum_tensorPow r
      (fun ε => plusSectorWeight F (CheckFermi.finsetOfWord ε) •
        F.Qproj (CheckFermi.finsetOfWord ε)) := by
  calc
    epsProjPlus (r + 1) = epsProjPlus (r + 1) * 1 :=
      (mul_identity_matrix_tensorPow _).symm
    _ = epsProjPlus (r + 1) * binaryWordMatrixSum_tensorPow r
      (fun ε => F.Qproj (CheckFermi.finsetOfWord ε)) := by
        rw [show binaryWordMatrixSum_tensorPow r
          (fun ε => F.Qproj (CheckFermi.finsetOfWord ε)) = 1 from by
            simpa only [CheckFermi.finsetOfWord, CheckFermi.wordFinset] using F.sum_Qproj_step2]
    _ = binaryWordMatrixSum_tensorPow r
      (fun ε => epsProjPlus (r + 1) * F.Qproj (CheckFermi.finsetOfWord ε)) :=
        mul_binaryWordMatrixSum_tensorPow r _ _
    _ = binaryWordMatrixSum_tensorPow r
      (fun ε => plusSectorWeight F (CheckFermi.finsetOfWord ε) •
        F.Qproj (CheckFermi.finsetOfWord ε)) := by
          rw [binaryWordMatrixSum_tensorPow_eq_sum]
          rw [binaryWordMatrixSum_tensorPow_eq_sum]
          apply Finset.sum_congr rfl
          intro ε _
          exact (plus_projector_on_check_Q F _).1

/-- **本文 `minus_projector_as_weighted_sum_of_hat_Q` (2)**。 -/
theorem minus_projector_as_weighted_sum_of_hat_Q {r : ℕ} (F : HatFermiSetup (r + 1)) :
    epsProjMinus (r + 1) = binaryWordMatrixSum_tensorPow r
      (fun ε => minusSectorWeight F (HatFermiSetup.finsetOfBinWord ε) •
        F.Qproj (HatFermiSetup.finsetOfBinWord ε)) := by
  calc
    epsProjMinus (r + 1) = epsProjMinus (r + 1) * 1 :=
      (mul_identity_matrix_tensorPow _).symm
    _ = epsProjMinus (r + 1) * binaryWordMatrixSum_tensorPow r
      (fun ε => F.Qproj (HatFermiSetup.finsetOfBinWord ε)) := by
        rw [← F.sum_Qproj_eq_binWordSum, F.sum_Qproj]
    _ = binaryWordMatrixSum_tensorPow r
      (fun ε => epsProjMinus (r + 1) * F.Qproj (HatFermiSetup.finsetOfBinWord ε)) :=
        mul_binaryWordMatrixSum_tensorPow r _ _
    _ = binaryWordMatrixSum_tensorPow r
      (fun ε => minusSectorWeight F (HatFermiSetup.finsetOfBinWord ε) •
        F.Qproj (HatFermiSetup.finsetOfBinWord ε)) := by
          rw [binaryWordMatrixSum_tensorPow_eq_sum]
          rw [binaryWordMatrixSum_tensorPow_eq_sum]
          apply Finset.sum_congr rfl
          intro ε _
          exact (minus_projector_on_hat_Q F _).1

/-- **本文 `identity_as_weighted_sum_of_joint_eigenprojectors`**。 -/
theorem identity_as_weighted_sum_of_joint_eigenprojectors {r : ℕ}
    (Fplus : CheckFermi (r + 1)) (Fminus : HatFermiSetup (r + 1)) :
    (1 : TensorPow (r + 1)) =
      binaryWordMatrixSum_tensorPow r (fun ε =>
        plusSectorWeight Fplus (CheckFermi.finsetOfWord ε) •
          Fplus.Qproj (CheckFermi.finsetOfWord ε)) +
      binaryWordMatrixSum_tensorPow r (fun ε =>
        minusSectorWeight Fminus (HatFermiSetup.finsetOfBinWord ε) •
          Fminus.Qproj (HatFermiSetup.finsetOfBinWord ε)) := by
  calc
    (1 : TensorPow (r + 1)) = epsProjPlus (r + 1) + epsProjMinus (r + 1) :=
      (epsilon_projectors_sum_to_identity _).symm
    _ = binaryWordMatrixSum_tensorPow r (fun ε =>
        plusSectorWeight Fplus (CheckFermi.finsetOfWord ε) •
          Fplus.Qproj (CheckFermi.finsetOfWord ε)) + epsProjMinus (r + 1) := by
            rw [plus_projector_as_weighted_sum_of_check_Q Fplus]
    _ = binaryWordMatrixSum_tensorPow r (fun ε =>
        plusSectorWeight Fplus (CheckFermi.finsetOfWord ε) •
          Fplus.Qproj (CheckFermi.finsetOfWord ε)) +
        binaryWordMatrixSum_tensorPow r (fun ε =>
          minusSectorWeight Fminus (HatFermiSetup.finsetOfBinWord ε) •
            Fminus.Qproj (HatFermiSetup.finsetOfBinWord ε)) := by
              rw [minus_projector_as_weighted_sum_of_hat_Q Fminus]

end Ising2D

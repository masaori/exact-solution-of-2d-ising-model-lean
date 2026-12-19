import Ising2D.EigenvalueProblem.FullSpectrumOfTransferMatrix.ClaimWOnWeightedJointEigenprojectors

namespace Ising2D

/-- **参照用ノート `W_as_weighted_sum_of_joint_eigenprojectors`**。 -/
theorem W_as_weighted_sum_of_joint_eigenprojectors (r : ℕ)
    (Fminus : HatFermiSetup (r + 2)) :
    let M := r + 2
    let Fplus := checkFermiOf Fminus.P (by omega : M ≠ 0)
    let D := vPlusDataOf Fminus.P (by omega : M ≠ 0) (by omega)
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
  let D := vPlusDataOf Fminus.P (by omega : M ≠ 0) (by omega)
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

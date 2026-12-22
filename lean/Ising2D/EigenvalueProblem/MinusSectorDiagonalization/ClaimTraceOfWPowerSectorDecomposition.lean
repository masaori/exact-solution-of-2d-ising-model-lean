/-
本文 `trace_of_W_power_sector_decomposition` の具体版。
二つの射影で冪を置き換えてから、単位行列の分解とトレースの線型性を順に使う。
-/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimSymmetrizedTransferMatrixOnMinusSector
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimEpsilonProjectorsSumToIdentity
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimMatrixPowerAgreesOnImage
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleByOne
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.TensorPowReadAsNumberedMatrix
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.ClaimTensorPowTraceIsLinear
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField

namespace Ising2D

open Matrix

/-- 本文の有限行列の冪補題を `Mat(2^M, ℂ)` の番号表示へ移した形。 -/
theorem matrix_power_agrees_on_image_tensorPow {M : ℕ}
    (X Y P : TensorPow M) (hPP : P * P = P) (hPY : P * Y = Y * P)
    (hXP : X * P = Y * P) (k : ℕ) : X ^ k * P = Y ^ k * P := by
  obtain ⟨d, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  have hd : 0 < d := by
    obtain ⟨k, _⟩ := hord (fun _ => 0)
    exact lt_of_le_of_lt (Nat.zero_le k.val) k.isLt
  have hpow (A : TensorPow M) (j : ℕ) :
      numberedMatrix σ (A ^ j) = (numberedMatrix σ A) ^ j := by
    induction j with
    | zero => rw [pow_zero, pow_zero, numberedMatrix_one hσ]
    | succ j ih => rw [pow_succ, pow_succ, numberedMatrix_mul hord hσ, ih]
  have hPP' : numberedMatrix σ P * numberedMatrix σ P = numberedMatrix σ P := by
    rw [← numberedMatrix_mul hord hσ, hPP]
  have hPY' : numberedMatrix σ P * numberedMatrix σ Y =
      numberedMatrix σ Y * numberedMatrix σ P := by
    rw [← numberedMatrix_mul hord hσ, ← numberedMatrix_mul hord hσ, hPY]
  have hXP' : numberedMatrix σ X * numberedMatrix σ P =
      numberedMatrix σ Y * numberedMatrix σ P := by
    rw [← numberedMatrix_mul hord hσ, ← numberedMatrix_mul hord hσ, hXP]
  apply numberedMatrix_injective hord hσ
  rw [numberedMatrix_mul hord hσ, numberedMatrix_mul hord hσ, hpow X k, hpow Y k]
  exact matrix_power_agrees_on_image_of_commuting_idempotent
    hd (numberedMatrix σ X) (numberedMatrix σ Y) (numberedMatrix σ P)
    hPP' hPY' hXP' k

/-- 本文 `trace_of_W_power_sector_decomposition`。 -/
theorem trace_of_W_power_sector_decomposition (r : ℕ) (K1 : ℝ)
    {K2 : ℝ} (hK2 : 0 < K2) (k : ℕ) :
    (physicalSymTransferC (r + 2) K1 K2 ^ k).trace =
      (VPlusOfTransfer (r + 2) (K1 : ℂ) K2 ^ k * epsProjPlus (r + 2)).trace +
      (VMinusOfTransfer (r + 2) K1 K2 ^ k * epsProjMinus (r + 2)).trace := by
  let W : TensorPow (r + 2) := physicalSymTransferC (r + 2) K1 K2
  let U : TensorPow (r + 2) := VPlusOfTransfer (r + 2) (K1 : ℂ) K2
  let V : TensorPow (r + 2) := VMinusOfTransfer (r + 2) K1 K2
  let Pplus : TensorPow (r + 2) := epsProjPlus (r + 2)
  let Pminus : TensorPow (r + 2) := epsProjMinus (r + 2)
  have hplus : W ^ k * Pplus = U ^ k * Pplus :=
    matrix_power_agrees_on_image_tensorPow W U Pplus
      epsProjPlus_sq (epsProjPlus_commute_VPlusOfTransfer (K1 : ℂ) hK2).eq
      (symmetrized_transfer_matrix_on_sectors K1 (by omega) hK2) k
  have hminus : W ^ k * Pminus = V ^ k * Pminus :=
    matrix_power_agrees_on_image_tensorPow W V Pminus
      epsProjMinus_sq (epsProjMinus_commute_VMinusOfTransfer r K1 hK2).eq
      (symmetrized_transfer_matrix_on_minus_sector r K1 hK2) k
  change (W ^ k).trace = (U ^ k * Pplus).trace + (V ^ k * Pminus).trace
  calc
    (W ^ k).trace = (W ^ k * (1 : TensorPow (r + 2))).trace := by
      rw [mul_identity_matrix_tensorPow]
    _ = (W ^ k * (Pplus + Pminus)).trace := by
      rw [epsilon_projectors_sum_to_identity]
    _ = (W ^ k * Pplus + W ^ k * Pminus).trace := by
      rw [mul_add_matrix_tensorPow]
    _ = ((1 : ℂ) • (W ^ k * Pplus) + (1 : ℂ) • (W ^ k * Pminus)).trace := by
      rw [one_smul_tensorPow, one_smul_tensorPow]
    _ = 1 * (W ^ k * Pplus).trace + 1 * (W ^ k * Pminus).trace :=
      tensorPow_trace_linear (card_conf_is_at_least_one (r + 2)) _ _ _ _
    _ = (W ^ k * Pplus).trace + (W ^ k * Pminus).trace := by
      rw [complex_numbers_form_a_field_one_mul, complex_numbers_form_a_field_one_mul]
    _ = (U ^ k * Pplus).trace + (W ^ k * Pminus).trace := by rw [hplus]
    _ = (U ^ k * Pplus).trace + (V ^ k * Pminus).trace := by rw [hminus]

end Ising2D

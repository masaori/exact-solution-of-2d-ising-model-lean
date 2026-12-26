import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimTraceOfWPowerSectorDecomposition
import Ising2D.EigenvalueProblem.FullSpectrumOfTransferMatrix.ClaimBinaryWordFiniteSums
import Ising2D.EigenvalueProblem.FullSpectrumOfTransferMatrix.ClaimWeightedProjectorSums
import Ising2D.EigenvalueProblem.EigenvaluesOfVPlus.ClaimVPlusDataFromEigenvaluesOfVPlus
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimEigenvaluesVMinusOfSetup
import Ising2D.EigenvalueProblem.EigenvectorOfMaxEigenvalue.TheoremMaxEigenvectorInEvenSector
import Ising2D.EigenvalueProblem.MinusSectorSelectionRule.TheoremSelectionRuleOfVMinusOffCriticalPoint
import Ising2D.EigenvalueProblem.MinusSectorSelectionRule.ClaimSelectionRuleOfVMinusAtCriticalPoint
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimFiniteProductOfConstantRealIsPower
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimProductOfRealPowersIsPowerOfProduct
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimFiniteProductsOfComplexOnesAndWithZeroFactor
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.DefinitionRealMatrixOfRealEntryMatrix
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesPower
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesProduct
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesFiniteProduct
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexOneIsMultiplicativeIdentity
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexTimesZeroIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexZeroPlusIsOriginal
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexZeroTimesIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealTimesNegationIsNegationOfProduct
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityAndScalarMultipleInTensorPowProduct
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultAssociative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleByOne
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.ClaimTraceOfSumOverBinaryWords
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimRealInclusionPreservesSumOverBinaryWords
import Ising2D.ThermodynamicLimit.RowLimitAndMaxEigenvalue.PhysicalPartitionFunctionSandwich
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimNegationInProductAndNegationPlusSelfInCC
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimInclusionOfIntegersIntoRealNumbers
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ComplexScalarVectorMatrixCalculationsByComponents

namespace Ising2D

open Matrix

/-- `inclusion_rr_to_cc` の略記 `-1_ℂ = (-1)_ℂ`。 -/
private theorem trace_neg_one_eq_ofReal_neg_one : (-1 : ℂ) = ((-1 : ℝ) : ℂ) :=
  (complex_neg_eq_ofReal_neg_one_mul 1).trans (complex_numbers_form_a_field_mul_one _)

/-- 本文 `trace_of_W_power_via_full_spectrum` の Step 1。 -/
theorem power_mul_eigenprojector {M : ℕ} (V Q : TensorPow M) (lam : ℝ)
    (hVQ : V * Q = (lam : ℂ) • Q) (n : ℕ) :
    V ^ n * Q = ((lam ^ n : ℝ) : ℂ) • Q := by
  induction n with
  | zero =>
    calc
      V ^ 0 * Q = (1 : TensorPow M) * Q := by rw [pow_zero]
      _ = Q := identity_matrix_mul_tensorPow Q
      _ = (1 : ℂ) • Q := (one_smul_tensorPow Q).symm
      _ = (((1 : ℝ) : ℂ)) • Q := rfl
      _ = (((lam ^ 0 : ℝ) : ℂ)) • Q := by rw [pow_zero]
  | succ n ih =>
    calc
      V ^ (n + 1) * Q = (V ^ n * V) * Q := by rw [pow_succ]
      _ = V ^ n * (V * Q) := mat_mult_associative_tensorPow _ _ _
      _ = V ^ n * ((lam : ℂ) • Q) := by rw [hVQ]
      _ = (lam : ℂ) • (V ^ n * Q) := mul_smul_matrix_tensorPow _ _ _
      _ = (lam : ℂ) • (((lam ^ n : ℝ) : ℂ) • Q) := by rw [ih]
      _ = ((lam : ℂ) * ((lam ^ n : ℝ) : ℂ)) • Q := by
            rw [scalar_multiple_is_associative_tensorPow]
      _ = ((lam * lam ^ n : ℝ) : ℂ) • Q := by rw [real_inclusion_mul]
      _ = ((lam ^ n * lam : ℝ) : ℂ) • Q := by rw [mul_comm lam]
      _ = (((lam ^ (n + 1) : ℝ) : ℂ)) • Q := by rw [pow_succ]

/-- 本文 `trace_of_W_power_via_full_spectrum` の Step 2。 -/
theorem trace_power_weighted_eigenprojectors {M : ℕ} (r : ℕ)
    (V P : TensorPow M) (Q : (Fin (r + 1) → Fin 2) → TensorPow M)
    (chi : (Fin (r + 1) → Fin 2) → ℂ)
    (lam : (Fin (r + 1) → Fin 2) → ℝ)
    (hP : P = binaryWordMatrixSum_tensorPow r (fun e => chi e • Q e))
    (hVQ : ∀ e, V * Q e = (lam e : ℂ) • Q e)
    (htrace : ∀ e, (Q e).trace = 1) (n : ℕ) :
    (V ^ n * P).trace = binaryWordComplexSum r (fun e => chi e * ((lam e ^ n : ℝ) : ℂ)) := by
  calc
    (V ^ n * P).trace
        = (V ^ n * binaryWordMatrixSum_tensorPow r (fun e => chi e • Q e)).trace := by rw [hP]
    _ = (binaryWordMatrixSum_tensorPow r (fun e => V ^ n * (chi e • Q e))).trace := by
          rw [mul_binaryWordMatrixSum_tensorPow]
    _ = binaryWordComplexSum r (fun e => (V ^ n * (chi e • Q e)).trace) :=
          trace_binaryWordMatrixSum_tensorPow (card_conf_is_at_least_one M) r _
    _ = binaryWordComplexSum r (fun e => (chi e • (V ^ n * Q e)).trace) := by
          congr 1; funext e; rw [mul_smul_matrix_tensorPow]
    _ = binaryWordComplexSum r (fun e => (chi e • (((lam e ^ n : ℝ) : ℂ) • Q e)).trace) := by
          congr 1; funext e; rw [power_mul_eigenprojector V (Q e) (lam e) (hVQ e) n]
    _ = binaryWordComplexSum r (fun e => ((chi e * ((lam e ^ n : ℝ) : ℂ)) • Q e).trace) := by
          congr 1; funext e; rw [scalar_multiple_is_associative_tensorPow]
    _ = binaryWordComplexSum r (fun e => (chi e * ((lam e ^ n : ℝ) : ℂ)) * (Q e).trace) := by
          congr 1; funext e; exact trace_smul_tensorPow (card_conf_is_at_least_one M) _ _
    _ = binaryWordComplexSum r (fun e => chi e * ((lam e ^ n : ℝ) : ℂ)) := by
          congr 1; funext e; rw [htrace e, complex_numbers_form_a_field_mul_one]

/-- 本文 `trace_of_W_power_via_full_spectrum` の Step 3 と Step 4。
二つの射影の重み付き分解をそれぞれ代入する。 -/
theorem trace_of_W_power_via_weighted_projectors (r : ℕ) (K1 : ℝ)
    {K2 : ℝ} (hK2 : 0 < K2) (n : ℕ)
    (Qplus Qminus : (Fin (r + 2) → Fin 2) → TensorPow (r + 2))
    (chiPlus chiMinus : (Fin (r + 2) → Fin 2) → ℂ)
    (lamPlus lamMinus : (Fin (r + 2) → Fin 2) → ℝ)
    (hPplus : epsProjPlus (r + 2) =
      binaryWordMatrixSum_tensorPow (r + 1) (fun e => chiPlus e • Qplus e))
    (hPminus : epsProjMinus (r + 2) =
      binaryWordMatrixSum_tensorPow (r + 1) (fun e => chiMinus e • Qminus e))
    (hVplus : ∀ e, VPlusOfTransfer (r + 2) (K1 : ℂ) K2 * Qplus e =
      (lamPlus e : ℂ) • Qplus e)
    (hVminus : ∀ e, VMinusOfTransfer (r + 2) K1 K2 * Qminus e =
      (lamMinus e : ℂ) • Qminus e)
    (htracePlus : ∀ e, (Qplus e).trace = 1)
    (htraceMinus : ∀ e, (Qminus e).trace = 1) :
    (physicalSymTransferC (r + 2) K1 K2 ^ n).trace =
      binaryWordComplexSum (r + 1)
        (fun e => chiPlus e * ((lamPlus e ^ n : ℝ) : ℂ)) +
      binaryWordComplexSum (r + 1)
        (fun e => chiMinus e * ((lamMinus e ^ n : ℝ) : ℂ)) := by
  calc
    (physicalSymTransferC (r + 2) K1 K2 ^ n).trace =
        (VPlusOfTransfer (r + 2) (K1 : ℂ) K2 ^ n * epsProjPlus (r + 2)).trace +
        (VMinusOfTransfer (r + 2) K1 K2 ^ n * epsProjMinus (r + 2)).trace :=
          trace_of_W_power_sector_decomposition r K1 hK2 n
    _ = binaryWordComplexSum (r + 1)
          (fun e => chiPlus e * ((lamPlus e ^ n : ℝ) : ℂ)) +
        (VMinusOfTransfer (r + 2) K1 K2 ^ n * epsProjMinus (r + 2)).trace := by
          rw [trace_power_weighted_eigenprojectors (r + 1)
            _ _ Qplus chiPlus lamPlus hPplus hVplus htracePlus n]
    _ = binaryWordComplexSum (r + 1)
          (fun e => chiPlus e * ((lamPlus e ^ n : ℝ) : ℂ)) +
        binaryWordComplexSum (r + 1)
          (fun e => chiMinus e * ((lamMinus e ^ n : ℝ) : ℂ)) := by
          rw [trace_power_weighted_eigenprojectors (r + 1)
            _ _ Qminus chiMinus lamMinus hPminus hVminus htraceMinus n]

/-- 本文 `trace_of_W_power_via_full_spectrum`。
`V^{(+)}` と `V^{(-)}` の固有射影を、本文の重み付き和へ代入する。 -/
theorem trace_of_W_power_via_full_spectrum (r : ℕ) (P : IsingParam) (n : ℕ) :
    (physicalSymTransferC (r + 2) P.K1 P.K2 ^ n).trace =
      binaryWordComplexSum (r + 1) (fun e =>
        plusSectorWeight (checkFermiOf P (by omega : r + 2 ≠ 0))
          (CheckFermi.finsetOfWord e) *
        ((checkLambda (vPlusDataOf P (by omega : r + 2 ≠ 0) (by omega)).C
            (vPlusDataOf P (by omega : r + 2 ≠ 0) (by omega)).gam
            (CheckFermi.finsetOfWord e) ^ n : ℝ) : ℂ)) +
      binaryWordComplexSum (r + 1) (fun e =>
        minusSectorWeight (⟨P, by omega⟩ : HatFermiSetup (r + 2))
          (HatFermiSetup.finsetOfBinWord e) *
        ((((⟨P, by omega⟩ : HatFermiSetup (r + 2)).minusLambda P.K2
            (HatFermiSetup.finsetOfBinWord e)) ^ n : ℝ) : ℂ)) := by
  let Fp : CheckFermi (r + 2) := checkFermiOf P (by omega)
  let Fm : HatFermiSetup (r + 2) := ⟨P, by omega⟩
  let D : VPlusData (r + 2) Fp := vPlusDataOf P (by omega) (by omega)
  change (physicalSymTransferC (r + 2) P.K1 P.K2 ^ n).trace =
      binaryWordComplexSum (r + 1) (fun e =>
        plusSectorWeight Fp (CheckFermi.finsetOfWord e) *
        ((checkLambda D.C D.gam (CheckFermi.finsetOfWord e) ^ n : ℝ) : ℂ)) +
      binaryWordComplexSum (r + 1) (fun e =>
        minusSectorWeight Fm (HatFermiSetup.finsetOfBinWord e) *
        ((Fm.minusLambda P.K2 (HatFermiSetup.finsetOfBinWord e) ^ n : ℝ) : ℂ))
  apply trace_of_W_power_via_weighted_projectors r P.K1 P.K2_pos n
    (fun e => Fp.Qproj (CheckFermi.finsetOfWord e))
    (fun e => Fm.Qproj (HatFermiSetup.finsetOfBinWord e))
    (fun e => plusSectorWeight Fp (CheckFermi.finsetOfWord e))
    (fun e => minusSectorWeight Fm (HatFermiSetup.finsetOfBinWord e))
    (fun e => checkLambda D.C D.gam (CheckFermi.finsetOfWord e))
    (fun e => Fm.minusLambda P.K2 (HatFermiSetup.finsetOfBinWord e))
  · exact plus_projector_as_weighted_sum_of_check_Q Fp
  · exact minus_projector_as_weighted_sum_of_hat_Q Fm
  · intro e
    rw [VPlusOfTransfer_eq_VPlus P.K2_pos]
    exact D.V_mul_Qproj (CheckFermi.finsetOfWord e)
  · intro e
    exact (Fm.eigenvalues_VMinus_of_setup (HatFermiSetup.finsetOfBinWord e)).1.1
  · intro e
    exact CheckFermi.trace_Qproj Fp (CheckFermi.finsetOfWord e)
  · intro e
    exact Fm.trace_Qproj (HatFermiSetup.finsetOfBinWord e)

/-- 本文 `trace_of_W_power_four_term_formula` の臨界点の場合。
零モードだけが異なる二つの語では固有値が同じで、符号が逆になる。 -/
theorem signed_eigenvalue_sum_vanishes_at_zero_mode (r n : ℕ)
    (eta : (Fin (r + 2) → Fin 2) → ℂ)
    (lam : (Fin (r + 2) → Fin 2) → ℝ)
    (hEta : ∀ e : Fin (r + 1) → Fin 2,
      eta (Fin.snoc e 1) = -eta (Fin.snoc e 0))
    (hLam : ∀ e : Fin (r + 1) → Fin 2,
      lam (Fin.snoc e 1) = lam (Fin.snoc e 0)) :
    binaryWordComplexSum (r + 1)
      (fun e => eta e * ((lam e ^ n : ℝ) : ℂ)) = 0 := by
  let h : (Fin (r + 1) → Fin 2) → ℂ :=
    fun e => eta (Fin.snoc e 0) * ((lam (Fin.snoc e 0) ^ n : ℝ) : ℂ)
  calc
    binaryWordComplexSum (r + 1) (fun e => eta e * ((lam e ^ n : ℝ) : ℂ)) =
        binaryWordComplexSum r (fun e =>
          eta (Fin.snoc e 1) * ((lam (Fin.snoc e 1) ^ n : ℝ) : ℂ) +
          eta (Fin.snoc e 0) * ((lam (Fin.snoc e 0) ^ n : ℝ) : ℂ)) := by
            rw [binaryWordComplexSum_succ]
    _ = binaryWordComplexSum r (fun e =>
          (-eta (Fin.snoc e 0)) * ((lam (Fin.snoc e 1) ^ n : ℝ) : ℂ) +
          eta (Fin.snoc e 0) * ((lam (Fin.snoc e 0) ^ n : ℝ) : ℂ)) := by
            congr 1; funext e; rw [hEta e]
    _ = binaryWordComplexSum r (fun e =>
          (-eta (Fin.snoc e 0)) * ((lam (Fin.snoc e 1) ^ n : ℝ) : ℂ) + h e) := rfl
    _ = binaryWordComplexSum r (fun e =>
          (-eta (Fin.snoc e 0)) * ((lam (Fin.snoc e 0) ^ n : ℝ) : ℂ) + h e) := by
            congr 1; funext e; rw [hLam e]
    _ = binaryWordComplexSum r (fun e =>
          -(eta (Fin.snoc e 0) * ((lam (Fin.snoc e 0) ^ n : ℝ) : ℂ)) + h e) := by
            congr 1; funext e; rw [neg_mul_eq_neg_mul_complex]
    _ = binaryWordComplexSum r (fun e => -h e + h e) := rfl
    _ = binaryWordComplexSum r (fun _ => (0 : ℂ)) := by
          congr 1; funext e; exact neg_add_self_complex (h e)
    _ = binaryWordComplexSum r (fun _ => (0 : ℂ) + 0) := by
          congr 1; funext _; exact (complex_zero_plus_is_original 0).symm
    _ = binaryWordComplexSum r (fun _ => (0 : ℂ) * 0 + 0 * 0) := by
          congr 1; funext _; rw [complex_zero_times_is_zero]
    _ = (0 : ℂ) * binaryWordComplexSum r (fun _ => (0 : ℂ)) +
          (0 : ℂ) * binaryWordComplexSum r (fun _ => (0 : ℂ)) := by
            exact linearity_of_sum_over_binary_words_of_complex_numbers r 0 0 _ _
    _ = (0 : ℂ) + 0 := by rw [complex_zero_times_is_zero]
    _ = 0 := complex_zero_plus_is_original 0

/-- `-1_ℂ / 2_ℂ = (-1/2)_ℂ`（`2_ℂ` の逆数を実数の包含に直し、対の成分で計算する）。 -/
private theorem complex_neg_half_eq_inclusion : (-1 / 2 : ℂ) = ((-1 / 2 : ℝ) : ℂ) := by
  rw [complex_div_two_by_components]
  complex_by_components

/-- 本文 `trace_of_W_power_four_term_formula` の Step 7。
`sigma = 1` が正の側、`sigma = -1` が負の側の射影重みである。 -/
theorem weighted_eigenvalue_sum_from_unsigned_and_signed (r n : ℕ)
    (chi : (Fin (r + 1) → Fin 2) → ℂ)
    (eta : (Fin (r + 1) → Fin 2) → ℂ)
    (sign lam : (Fin (r + 1) → Fin 2) → ℝ)
    (sigma : ℂ) (C S : ℝ)
    (hChi : ∀ e, chi e = (1 / 2 : ℂ) * (1 + sigma * eta e))
    (hEta : ∀ e, eta e = (sign e : ℂ))
    (hUnsigned : binaryWordRealSum r (fun e => lam e ^ n) = C)
    (hSigned : binaryWordRealSum r (fun e => sign e * lam e ^ n) = S) :
    binaryWordComplexSum r
      (fun e => chi e * ((lam e ^ n : ℝ) : ℂ)) =
      (1 / 2 : ℂ) * ((C : ℂ) + sigma * (S : ℂ)) := by
  have hpoint (e : Fin (r + 1) → Fin 2) :
      chi e * ((lam e ^ n : ℝ) : ℂ) =
      (1 / 2 : ℂ) * ((lam e ^ n : ℝ) : ℂ) +
      ((1 / 2 : ℂ) * sigma) * ((sign e * lam e ^ n : ℝ) : ℂ) := by
    let z : ℂ := ((lam e ^ n : ℝ) : ℂ)
    calc
      chi e * z = ((1 / 2 : ℂ) * (1 + sigma * eta e)) * z := by rw [hChi e]
      _ = (((1 / 2 : ℂ) * 1) + (1 / 2 : ℂ) * (sigma * eta e)) * z := by
            rw [complex_numbers_form_a_field_mul_add]
      _ = ((1 / 2 : ℂ) * 1) * z + ((1 / 2 : ℂ) * (sigma * eta e)) * z := by
            rw [complex_numbers_form_a_field_add_mul]
      _ = (1 / 2 : ℂ) * (1 * z) + ((1 / 2 : ℂ) * sigma) * (eta e * z) := by
            simp only [complex_multiplication_is_associative]
      _ = (1 / 2 : ℂ) * z + ((1 / 2 : ℂ) * sigma) * (eta e * z) := by
            rw [complex_one_is_multiplicative_identity_left]
      _ = (1 / 2 : ℂ) * z + ((1 / 2 : ℂ) * sigma) *
          (((sign e * lam e ^ n : ℝ) : ℂ)) := by
            rw [hEta e]
            simp only [z, real_inclusion_mul]
  calc
    binaryWordComplexSum r (fun e => chi e * ((lam e ^ n : ℝ) : ℂ))
        = binaryWordComplexSum r (fun e =>
            (1 / 2 : ℂ) * ((lam e ^ n : ℝ) : ℂ) +
            ((1 / 2 : ℂ) * sigma) * ((sign e * lam e ^ n : ℝ) : ℂ)) := by
              congr 1; funext e; exact hpoint e
    _ = (1 / 2 : ℂ) * binaryWordComplexSum r (fun e => ((lam e ^ n : ℝ) : ℂ)) +
          ((1 / 2 : ℂ) * sigma) * binaryWordComplexSum r
            (fun e => ((sign e * lam e ^ n : ℝ) : ℂ)) :=
          linearity_of_sum_over_binary_words_of_complex_numbers r _ _ _ _
    _ = (1 / 2 : ℂ) * ((binaryWordRealSum r (fun e => lam e ^ n) : ℝ) : ℂ) +
          ((1 / 2 : ℂ) * sigma) *
            ((binaryWordRealSum r (fun e => sign e * lam e ^ n) : ℝ) : ℂ) := by
          rw [binaryWordComplexSum_ofReal r, binaryWordComplexSum_ofReal r]
    _ = (1 / 2 : ℂ) * (C : ℂ) + ((1 / 2 : ℂ) * sigma) *
          ((binaryWordRealSum r (fun e => sign e * lam e ^ n) : ℝ) : ℂ) := by
          rw [hUnsigned]
    _ = (1 / 2 : ℂ) * (C : ℂ) + ((1 / 2 : ℂ) * sigma) * (S : ℂ) := by
          rw [hSigned]
    _ = (1 / 2 : ℂ) * ((C : ℂ) + sigma * (S : ℂ)) := by complex_by_components

/-- 本文の臨界点での Step 7。
零モードの対消滅により、負セクターの符号つきの和は零になる。 -/
theorem weighted_eigenvalue_sum_at_zero_mode (r n : ℕ)
    (chi eta : (Fin (r + 1) → Fin 2) → ℂ)
    (lam : (Fin (r + 1) → Fin 2) → ℝ) (C : ℝ)
    (hChi : ∀ e, chi e = (1 / 2 : ℂ) * (1 - eta e))
    (hUnsigned : binaryWordRealSum r (fun e => lam e ^ n) = C)
    (hEtaSum : binaryWordComplexSum r
      (fun e => eta e * ((lam e ^ n : ℝ) : ℂ)) = 0) :
    binaryWordComplexSum r
      (fun e => chi e * ((lam e ^ n : ℝ) : ℂ)) =
      (1 / 2 : ℂ) * (C : ℂ) := by
  have hpoint (e : Fin (r + 1) → Fin 2) :
      chi e * ((lam e ^ n : ℝ) : ℂ) =
      (1 / 2 : ℂ) * ((lam e ^ n : ℝ) : ℂ) +
      (-1 / 2 : ℂ) * (eta e * ((lam e ^ n : ℝ) : ℂ)) := by
    let z : ℂ := ((lam e ^ n : ℝ) : ℂ)
    calc
      chi e * z = ((1 / 2 : ℂ) * (1 - eta e)) * z := by rw [hChi e]
      _ = ((1 / 2 : ℂ) * (1 + (-eta e))) * z := by rw [sub_eq_add_neg]
      _ = (((1 / 2 : ℂ) * 1) + (1 / 2 : ℂ) * (-eta e)) * z := by rw [complex_numbers_form_a_field_mul_add]
      _ = ((1 / 2 : ℂ) * 1) * z + ((1 / 2 : ℂ) * (-eta e)) * z := by rw [complex_numbers_form_a_field_add_mul]
      _ = (1 / 2 : ℂ) * (1 * z) + ((1 / 2 : ℂ) * (-eta e)) * z := by
            rw [complex_multiplication_is_associative]
      _ = (1 / 2 : ℂ) * z + ((1 / 2 : ℂ) * (-eta e)) * z := by rw [complex_one_is_multiplicative_identity_left]
      _ = (1 / 2 : ℂ) * z + ((-1 / 2 : ℂ) * eta e) * z := by
            rw [complex_neg_half_eq_inclusion, ← real_inclusion_half_by_components]; complex_by_components
      _ = (1 / 2 : ℂ) * z + (-1 / 2 : ℂ) * (eta e * z) := by rw [complex_multiplication_is_associative]
  calc
    binaryWordComplexSum r (fun e => chi e * ((lam e ^ n : ℝ) : ℂ))
        = binaryWordComplexSum r (fun e =>
            (1 / 2 : ℂ) * ((lam e ^ n : ℝ) : ℂ) +
            (-1 / 2 : ℂ) * (eta e * ((lam e ^ n : ℝ) : ℂ))) := by
              congr 1; funext e; exact hpoint e
    _ = (1 / 2 : ℂ) * binaryWordComplexSum r (fun e => ((lam e ^ n : ℝ) : ℂ)) +
          (-1 / 2 : ℂ) * binaryWordComplexSum r
            (fun e => eta e * ((lam e ^ n : ℝ) : ℂ)) :=
          linearity_of_sum_over_binary_words_of_complex_numbers r _ _ _ _
    _ = (1 / 2 : ℂ) * ((binaryWordRealSum r (fun e => lam e ^ n) : ℝ) : ℂ) +
          (-1 / 2 : ℂ) * binaryWordComplexSum r
            (fun e => eta e * ((lam e ^ n : ℝ) : ℂ)) := by
          rw [binaryWordComplexSum_ofReal r]
    _ = (1 / 2 : ℂ) * (C : ℂ) + (-1 / 2 : ℂ) * binaryWordComplexSum r
          (fun e => eta e * ((lam e ^ n : ℝ) : ℂ)) := by rw [hUnsigned]
    _ = (1 / 2 : ℂ) * (C : ℂ) + (-1 / 2 : ℂ) * 0 := by rw [hEtaSum]
    _ = (1 / 2 : ℂ) * (C : ℂ) + 0 := by rw [complex_times_zero_is_zero]
    _ = (1 / 2 : ℂ) * (C : ℂ) := complex_numbers_form_a_field_add_zero _

/-- 本文の臨界点での Step 6。符号つき零モードが零なら、sinh の積の `ℂ` での像も零になる。 -/
theorem sinh_product_vanishes_at_zero_mode (r n : ℕ)
    (b : Fin (r + 2) → ℝ) (hZero : b (Fin.last (r + 1)) = 0) :
    (((∏ i : Fin (r + 2), 2 * Real.sinh ((n : ℝ) * b i / 2)) : ℝ) : ℂ) = 0 := by
  have hfactor : 2 * Real.sinh ((n : ℝ) * b (Fin.last (r + 1)) / 2) = 0 := by
    calc
      2 * Real.sinh ((n : ℝ) * b (Fin.last (r + 1)) / 2)
          = 2 * Real.sinh ((n : ℝ) * 0 / 2) := by rw [hZero]
      _ = 2 * Real.sinh (0 / 2) := by rw [real_times_zero_is_zero]
      _ = 2 * Real.sinh 0 := by rw [zero_div]
      _ = 2 * ((Real.exp 0 - Real.exp (-0)) / 2) := by rw [Real.sinh_eq]
      _ = 2 * ((Real.exp 0 - Real.exp 0) / 2) := by rw [real_negation_of_zero_is_zero]
      _ = 2 * (0 / 2) := by rw [sub_self]
      _ = 2 * 0 := by rw [zero_div]
      _ = 0 := real_times_zero_is_zero 2
  calc
    (((∏ i : Fin (r + 2), 2 * Real.sinh ((n : ℝ) * b i / 2)) : ℝ) : ℂ) =
        ∏ i : Fin (r + 2), ((2 * Real.sinh ((n : ℝ) * b i / 2) : ℝ) : ℂ) :=
          (real_inclusion_preserves_finite_product (r + 1) _).symm
    _ = 0 := finite_product_with_zero_factor_is_zero (r + 2) (by omega)
          (fun i => ((2 * Real.sinh ((n : ℝ) * b i / 2) : ℝ) : ℂ))
          (Fin.last (r + 1)) (by rw [hfactor]; rfl)

/-- 本文 `trace_of_W_power_four_term_formula` の Step 1。
固有値の指数表示を `n` 乗したときの指数の中の係数を移す。 -/
theorem eigenvalue_power_from_exponential (r n : ℕ) (hn : 1 ≤ n) (c : ℝ)
    (a : Fin (r + 1) → ℝ) (e : Fin (r + 1) → Fin 2) :
    (c * Real.exp (∑ j, a j * (((e j).val : ℝ) - 1 / 2))) ^ n =
      c ^ n * Real.exp
        (∑ j, ((n : ℝ) * a j) * (((e j).val : ℝ) - 1 / 2)) := by
  let g : ℝ := ∑ j, a j * (((e j).val : ℝ) - 1 / 2)
  obtain ⟨k, hk⟩ : ∃ k, n = k + 1 := ⟨n - 1, by omega⟩
  calc
    (c * Real.exp (∑ j, a j * (((e j).val : ℝ) - 1 / 2))) ^ n =
        c ^ n * (Real.exp g) ^ n :=
          (product_of_real_powers_is_power_of_product n c (Real.exp g)).symm
    _ = c ^ n * (∏ _j : Fin n, Real.exp g) := by
          subst hk; rw [finite_product_of_constant_real_is_power k (Real.exp g)]
    _ = c ^ n * Real.exp (∑ _j : Fin n, g) := by
          subst hk; rw [real_exp_of_finite_sum k (fun _ => g)]
    _ = c ^ n * Real.exp ((n : ℝ) * g) := by
          subst hk
          rw [finite_sum_of_constant_real_number (k + 1) g (Nat.succ_pos k),
            inclusion_zz_to_rr_of_natCast]
    _ = c ^ n * Real.exp ((n : ℝ) * ∑ j, a j * (((e j).val : ℝ) - 1 / 2)) := rfl
    _ = c ^ n * Real.exp
          (∑ j, (n : ℝ) * (a j * (((e j).val : ℝ) - 1 / 2))) := by
          rw [finite_sum_of_real_scalar_multiples]
    _ = c ^ n * Real.exp
          (∑ j, ((n : ℝ) * a j) * (((e j).val : ℝ) - 1 / 2)) := by
          congr 1
          congr 1
          apply Finset.sum_congr rfl
          intro j _
          rw [mul_assoc]

/-- 本文 `trace_of_W_power_four_term_formula` の Steps 2–4 の符号なしの和。 -/
theorem eigenvalue_power_sum_eq_cosh_product (r n : ℕ) (hn : 1 ≤ n) (c : ℝ)
    (a : Fin (r + 1) → ℝ) :
    binaryWordRealSum r (fun e =>
      (c * Real.exp (∑ j, a j * (((e j).val : ℝ) - 1 / 2))) ^ n) =
      c ^ n * ∏ j, 2 * Real.cosh (((n : ℝ) * a j) / 2) := by
  calc
    binaryWordRealSum r (fun e =>
        (c * Real.exp (∑ j, a j * (((e j).val : ℝ) - 1 / 2))) ^ n) =
      binaryWordRealSum r (fun e => c ^ n * Real.exp
        (∑ j, ((n : ℝ) * a j) * (((e j).val : ℝ) - 1 / 2))) := by
          congr 1; funext e; exact eigenvalue_power_from_exponential r n hn c a e
    _ = binaryWordRealSum r (fun e => Real.exp
          (∑ j, ((n : ℝ) * a j) * (((e j).val : ℝ) - 1 / 2)) * c ^ n) := by
          congr 1; funext e; ring
    _ = binaryWordRealSum r (fun e => Real.exp
          (∑ j, ((n : ℝ) * a j) * (((e j).val : ℝ) - 1 / 2))) * c ^ n := by
          rw [binaryWordRealSum_mul]
    _ = (∏ j, 2 * Real.cosh (((n : ℝ) * a j) / 2)) * c ^ n := by
          rw [sum_over_binary_words_of_exponentials_is_product_of_cosh]
    _ = c ^ n * ∏ j, 2 * Real.cosh (((n : ℝ) * a j) / 2) := by ring

/-- 本文 `trace_of_W_power_four_term_formula` の Steps 2–4 の符号つきの和。 -/
theorem signed_eigenvalue_power_sum_eq_sinh_product (r n : ℕ) (hn : 1 ≤ n) (c : ℝ)
    (a : Fin (r + 1) → ℝ) :
    binaryWordRealSum r (fun e =>
      (-1 : ℝ) ^ ((r + 1) - (CheckFermi.finsetOfWord e).card) *
        (c * Real.exp (∑ j, a j * (((e j).val : ℝ) - 1 / 2))) ^ n) =
      c ^ n * ∏ j, 2 * Real.sinh (((n : ℝ) * a j) / 2) := by
  calc
    binaryWordRealSum r (fun e =>
        (-1 : ℝ) ^ ((r + 1) - (CheckFermi.finsetOfWord e).card) *
          (c * Real.exp (∑ j, a j * (((e j).val : ℝ) - 1 / 2))) ^ n) =
      binaryWordRealSum r (fun e =>
        (-1 : ℝ) ^ ((r + 1) - (CheckFermi.finsetOfWord e).card) *
          (c ^ n * Real.exp
            (∑ j, ((n : ℝ) * a j) * (((e j).val : ℝ) - 1 / 2)))) := by
          congr 1; funext e; rw [eigenvalue_power_from_exponential r n hn c a e]
    _ = binaryWordRealSum r (fun e =>
        ((-1 : ℝ) ^ ((r + 1) - (CheckFermi.finsetOfWord e).card) *
          Real.exp (∑ j, ((n : ℝ) * a j) * (((e j).val : ℝ) - 1 / 2))) * c ^ n) := by
          congr 1; funext e; ring
    _ = binaryWordRealSum r (fun e =>
        (-1 : ℝ) ^ ((r + 1) - (CheckFermi.finsetOfWord e).card) *
          Real.exp (∑ j, ((n : ℝ) * a j) * (((e j).val : ℝ) - 1 / 2))) * c ^ n := by
          rw [binaryWordRealSum_mul]
    _ = (∏ j, 2 * Real.sinh (((n : ℝ) * a j) / 2)) * c ^ n := by
          rw [signed_sum_over_binary_words_of_exponentials_is_product_of_sinh]
    _ = c ^ n * ∏ j, 2 * Real.sinh (((n : ℝ) * a j) / 2) := by ring

/-- 本文 `partition_function_four_term_formula` の最後の二行。
`R` には `trace_of_W_power_four_term_formula` の実数の右辺を代入する。 -/
theorem partition_function_eq_real_of_trace_formula (M Nrow : ℕ)
    (K1 K2 R : ℝ) (hK1 : 0 < K1) (hK2 : 0 < K2) (hN : 1 ≤ Nrow)
    (htrace : (physicalSymTransferC M K1 K2 ^ Nrow).trace = (R : ℂ)) :
    partitionFunction Nrow M K1 K2 = R := by
  apply inclusion_rr_to_cc_is_injective
  calc
    ((partitionFunction Nrow M K1 K2 : ℝ) : ℂ) =
        (physicalSymTransferC M K1 K2 ^ Nrow).trace :=
          partition_function_eq_trace_physicalSymTransferC hK1 hK2 hN
    _ = (R : ℂ) := htrace

/-- 本文の有限格子の四項式の右辺。`a` は半整数運動量、`b` は整数運動量のエネルギー。 -/
noncomputable def fourTermValue (M Nrow : ℕ) (c : ℝ)
    (a b : Fin M → ℝ) : ℝ :=
  (1 / 2 : ℝ) * c ^ Nrow *
    ((∏ i : Fin M, 2 * Real.cosh ((Nrow : ℝ) * a i / 2)) +
     (∏ i : Fin M, 2 * Real.sinh ((Nrow : ℝ) * a i / 2)) +
     (∏ i : Fin M, 2 * Real.cosh ((Nrow : ℝ) * b i / 2)) -
     (∏ i : Fin M, 2 * Real.sinh ((Nrow : ℝ) * b i / 2)))

/-- 本文 `trace_of_W_power_four_term_formula` の Step 8。
二つのセクターから出た cosh と sinh の四項をまとめる。 -/
theorem trace_four_term_of_sector_sums (M n : ℕ) (K1 K2 c : ℝ)
    (a b : Fin M → ℝ) (Cp Sp Cm Sm : ℝ)
    (htrace : (physicalSymTransferC M K1 K2 ^ n).trace =
      (1 / 2 : ℂ) * ((Cp : ℂ) + (Sp : ℂ)) +
      (1 / 2 : ℂ) * ((Cm : ℂ) - (Sm : ℂ)))
    (hCp : Cp = c ^ n * (∏ i : Fin M, 2 * Real.cosh ((n : ℝ) * a i / 2)))
    (hSp : Sp = c ^ n * (∏ i : Fin M, 2 * Real.sinh ((n : ℝ) * a i / 2)))
    (hCm : Cm = c ^ n * (∏ i : Fin M, 2 * Real.cosh ((n : ℝ) * b i / 2)))
    (hSm : Sm = c ^ n * (∏ i : Fin M, 2 * Real.sinh ((n : ℝ) * b i / 2))) :
    (physicalSymTransferC M K1 K2 ^ n).trace =
      (fourTermValue M n c a b : ℂ) := by
  let A : ℝ := ∏ i : Fin M, 2 * Real.cosh ((n : ℝ) * a i / 2)
  let B : ℝ := ∏ i : Fin M, 2 * Real.sinh ((n : ℝ) * a i / 2)
  let C : ℝ := ∏ i : Fin M, 2 * Real.cosh ((n : ℝ) * b i / 2)
  let D : ℝ := ∏ i : Fin M, 2 * Real.sinh ((n : ℝ) * b i / 2)
  change Cp = c ^ n * A at hCp
  change Sp = c ^ n * B at hSp
  change Cm = c ^ n * C at hCm
  change Sm = c ^ n * D at hSm
  calc
    (physicalSymTransferC M K1 K2 ^ n).trace =
        (1 / 2 : ℂ) * ((Cp : ℂ) + (Sp : ℂ)) +
        (1 / 2 : ℂ) * ((Cm : ℂ) - (Sm : ℂ)) := htrace
    _ = (1 / 2 : ℂ) * ((Cp : ℂ) + (Sp : ℂ)) +
        (1 / 2 : ℂ) * ((Cm : ℂ) + (-(Sm : ℂ))) := by rw [sub_eq_add_neg]
    _ = ((1 / 2 : ℂ) * (Cp : ℂ) + (1 / 2 : ℂ) * (Sp : ℂ)) +
        ((1 / 2 : ℂ) * (Cm : ℂ) + (1 / 2 : ℂ) * (-(Sm : ℂ))) := by
          rw [complex_numbers_form_a_field_mul_add, complex_numbers_form_a_field_mul_add]
    _ = ((1 / 2 : ℂ) * (Cp : ℂ) + (1 / 2 : ℂ) * (Sp : ℂ)) +
        ((1 / 2 : ℂ) * (Cm : ℂ) + (-1 / 2 : ℂ) * (Sm : ℂ)) := by
          rw [complex_neg_half_eq_inclusion, ← real_inclusion_half_by_components]; complex_by_components
    _ = ((((1 / 2 : ℝ) * Cp + (1 / 2 : ℝ) * Sp) +
        ((1 / 2 : ℝ) * Cm + (-1 / 2 : ℝ) * Sm) : ℝ) : ℂ) := by
          have hhalf : (1 / 2 : ℂ) = (((1 / 2 : ℝ) : ℂ)) := real_inclusion_half_by_components.symm
          have hminusHalf : (-1 / 2 : ℂ) = (((-1 / 2 : ℝ) : ℂ)) := complex_neg_half_eq_inclusion
          simp only [hhalf, hminusHalf, real_inclusion_mul, real_inclusion_add]
    _ = ((((1 / 2 : ℝ) * Cp + (1 / 2 : ℝ) * Sp +
        (1 / 2 : ℝ) * Cm) + (-1 / 2 : ℝ) * Sm : ℝ) : ℂ) := by
          congr 1; ring
    _ = ((((1 / 2 : ℝ) * (Cp + Sp) +
        (1 / 2 : ℝ) * Cm) + (-1 / 2 : ℝ) * Sm : ℝ) : ℂ) := by
          congr 1; ring
    _ = (((1 / 2 : ℝ) * (Cp + Sp + Cm) + (-1 / 2 : ℝ) * Sm : ℝ) : ℂ) := by
          congr 1; ring
    _ = (((1 / 2 : ℝ) * (Cp + Sp + Cm) + (1 / 2 : ℝ) * (-Sm) : ℝ) : ℂ) := by
          congr 1; ring
    _ = (((1 / 2 : ℝ) * (Cp + Sp + Cm + (-Sm)) : ℝ) : ℂ) := by
          congr 1; ring
    _ = (((1 / 2 : ℝ) * (Cp + Sp + Cm - Sm) : ℝ) : ℂ) := by
          rw [sub_eq_add_neg]
    _ = (((1 / 2 : ℝ) * (c ^ n * A + c ^ n * B + c ^ n * C - c ^ n * D) : ℝ) : ℂ) := by
          rw [hCp, hSp, hCm, hSm]
    _ = (((1 / 2 : ℝ) * (c ^ n * A + c ^ n * B + c ^ n * C + -(c ^ n * D)) : ℝ) : ℂ) := by
          rw [sub_eq_add_neg]
    _ = (((1 / 2 : ℝ) * (c ^ n * A + c ^ n * B + c ^ n * C + c ^ n * (-D)) : ℝ) : ℂ) := by
          congr 1; rw [real_times_negation_is_negation_of_product]
    _ = (((1 / 2 : ℝ) * c ^ n * (A + B + C + (-D)) : ℝ) : ℂ) := by
          congr 1; ring
    _ = (((1 / 2 : ℝ) * c ^ n * (A + B + C - D) : ℝ) : ℂ) := by
          rw [sub_eq_add_neg]
    _ = (fourTermValue M n c a b : ℂ) := rfl

/-- 本文 `trace_of_W_power_four_term_formula` の非臨界点での組み立て。
二つのセクターの具体的な固有射影と選択則を当てはめるための形。 -/
theorem trace_four_term_of_eigenvalue_data_offcritical (r n : ℕ) (hn : 1 ≤ n)
    (K1 K2 c : ℝ) (a b : Fin (r + 2) → ℝ)
    (chiPlus chiMinus etaPlus etaMinus : (Fin (r + 2) → Fin 2) → ℂ)
    (lamPlus lamMinus : (Fin (r + 2) → Fin 2) → ℝ)
    (htrace : (physicalSymTransferC (r + 2) K1 K2 ^ n).trace =
      binaryWordComplexSum (r + 1)
        (fun e => chiPlus e * ((lamPlus e ^ n : ℝ) : ℂ)) +
      binaryWordComplexSum (r + 1)
        (fun e => chiMinus e * ((lamMinus e ^ n : ℝ) : ℂ)))
    (hPlusExp : ∀ e, lamPlus e =
      c * Real.exp (∑ j, a j * (((e j).val : ℝ) - 1 / 2)))
    (hMinusExp : ∀ e, lamMinus e =
      c * Real.exp (∑ j, b j * (((e j).val : ℝ) - 1 / 2)))
    (hChiPlus : ∀ e, chiPlus e = (1 / 2 : ℂ) * (1 + etaPlus e))
    (hChiMinus : ∀ e, chiMinus e = (1 / 2 : ℂ) * (1 - etaMinus e))
    (hEtaPlus : ∀ e, etaPlus e =
      (((-1 : ℝ) ^ ((r + 2) - (CheckFermi.finsetOfWord e).card)) : ℂ))
    (hEtaMinus : ∀ e, etaMinus e =
      (((-1 : ℝ) ^ ((r + 2) - (CheckFermi.finsetOfWord e).card)) : ℂ)) :
    (physicalSymTransferC (r + 2) K1 K2 ^ n).trace =
      (fourTermValue (r + 2) n c a b : ℂ) := by
  let s : (Fin (r + 2) → Fin 2) → ℝ :=
    fun e => (-1 : ℝ) ^ ((r + 2) - (CheckFermi.finsetOfWord e).card)
  let Cp := c ^ n * (∏ j : Fin (r + 2), 2 * Real.cosh ((n : ℝ) * a j / 2))
  let Sp := c ^ n * (∏ j : Fin (r + 2), 2 * Real.sinh ((n : ℝ) * a j / 2))
  let Cm := c ^ n * (∏ j : Fin (r + 2), 2 * Real.cosh ((n : ℝ) * b j / 2))
  let Sm := c ^ n * (∏ j : Fin (r + 2), 2 * Real.sinh ((n : ℝ) * b j / 2))
  have hCp : binaryWordRealSum (r + 1) (fun e => lamPlus e ^ n) = Cp := by
    simp_rw [hPlusExp]
    exact eigenvalue_power_sum_eq_cosh_product (r + 1) n hn c a
  have hSp : binaryWordRealSum (r + 1) (fun e => s e * lamPlus e ^ n) = Sp := by
    simp_rw [hPlusExp]
    exact signed_eigenvalue_power_sum_eq_sinh_product (r + 1) n hn c a
  have hCm : binaryWordRealSum (r + 1) (fun e => lamMinus e ^ n) = Cm := by
    simp_rw [hMinusExp]
    exact eigenvalue_power_sum_eq_cosh_product (r + 1) n hn c b
  have hSm : binaryWordRealSum (r + 1) (fun e => s e * lamMinus e ^ n) = Sm := by
    simp_rw [hMinusExp]
    exact signed_eigenvalue_power_sum_eq_sinh_product (r + 1) n hn c b
  have hWeightedPlus : binaryWordComplexSum (r + 1)
      (fun e => chiPlus e * ((lamPlus e ^ n : ℝ) : ℂ)) =
      (1 / 2 : ℂ) * ((Cp : ℂ) + (Sp : ℂ)) := by
    have h := weighted_eigenvalue_sum_from_unsigned_and_signed
      (r + 1) n chiPlus etaPlus s lamPlus 1 Cp Sp
      (by intro e; rw [complex_one_is_multiplicative_identity_left]; exact hChiPlus e)
      (fun e => (hEtaPlus e).trans (real_inclusion_of_power (-1) _).symm) hCp hSp
    rwa [complex_one_is_multiplicative_identity_left] at h
  have hWeightedMinus : binaryWordComplexSum (r + 1)
      (fun e => chiMinus e * ((lamMinus e ^ n : ℝ) : ℂ)) =
      (1 / 2 : ℂ) * ((Cm : ℂ) - (Sm : ℂ)) := by
    convert weighted_eigenvalue_sum_from_unsigned_and_signed
      (r + 1) n chiMinus etaMinus s lamMinus (-1) Cm Sm
      (by intro e; rw [hChiMinus e]; complex_by_components)
      (fun e => (hEtaMinus e).trans (real_inclusion_of_power (-1) _).symm) hCm hSm using 1
    complex_by_components
  have hSectorTrace : (physicalSymTransferC (r + 2) K1 K2 ^ n).trace =
      (1 / 2 : ℂ) * ((Cp : ℂ) + (Sp : ℂ)) +
      (1 / 2 : ℂ) * ((Cm : ℂ) - (Sm : ℂ)) := by
    calc
      (physicalSymTransferC (r + 2) K1 K2 ^ n).trace =
          binaryWordComplexSum (r + 1)
            (fun e => chiPlus e * ((lamPlus e ^ n : ℝ) : ℂ)) +
          binaryWordComplexSum (r + 1)
            (fun e => chiMinus e * ((lamMinus e ^ n : ℝ) : ℂ)) := htrace
      _ = (1 / 2 : ℂ) * ((Cp : ℂ) + (Sp : ℂ)) +
          binaryWordComplexSum (r + 1)
            (fun e => chiMinus e * ((lamMinus e ^ n : ℝ) : ℂ)) := by rw [hWeightedPlus]
      _ = (1 / 2 : ℂ) * ((Cp : ℂ) + (Sp : ℂ)) +
          (1 / 2 : ℂ) * ((Cm : ℂ) - (Sm : ℂ)) := by rw [hWeightedMinus]
  apply trace_four_term_of_sector_sums (r + 2) n K1 K2 c a b Cp Sp Cm Sm
  · exact hSectorTrace
  · rfl
  · rfl
  · rfl
  · rfl

/-- 本文 `trace_of_W_power_four_term_formula` の臨界点での組み立て。
零モードの符号を特定せず、対になる語の相殺から求める。 -/
theorem trace_four_term_of_eigenvalue_data_at_critical_point (r n : ℕ) (hn : 1 ≤ n)
    (K1 K2 c : ℝ) (a b : Fin (r + 2) → ℝ)
    (chiPlus chiMinus etaMinus : (Fin (r + 2) → Fin 2) → ℂ)
    (lamPlus lamMinus : (Fin (r + 2) → Fin 2) → ℝ)
    (htrace : (physicalSymTransferC (r + 2) K1 K2 ^ n).trace =
      binaryWordComplexSum (r + 1)
        (fun e => chiPlus e * ((lamPlus e ^ n : ℝ) : ℂ)) +
      binaryWordComplexSum (r + 1)
        (fun e => chiMinus e * ((lamMinus e ^ n : ℝ) : ℂ)))
    (hPlusSum : binaryWordComplexSum (r + 1)
      (fun e => chiPlus e * ((lamPlus e ^ n : ℝ) : ℂ)) =
      (1 / 2 : ℂ) *
        (((c ^ n * ∏ j : Fin (r + 2), 2 * Real.cosh ((n : ℝ) * a j / 2)) : ℝ) +
         ((c ^ n * ∏ j : Fin (r + 2), 2 * Real.sinh ((n : ℝ) * a j / 2)) : ℝ)))
    (hMinusExp : ∀ e, lamMinus e =
      c * Real.exp (∑ j, b j * (((e j).val : ℝ) - 1 / 2)))
    (hChiMinus : ∀ e, chiMinus e = (1 / 2 : ℂ) * (1 - etaMinus e))
    (hEtaPair : ∀ e : Fin (r + 1) → Fin 2,
      etaMinus (Fin.snoc e 1) = -etaMinus (Fin.snoc e 0))
    (hLamPair : ∀ e : Fin (r + 1) → Fin 2,
      lamMinus (Fin.snoc e 1) = lamMinus (Fin.snoc e 0))
    (hZero : b (Fin.last (r + 1)) = 0) :
    (physicalSymTransferC (r + 2) K1 K2 ^ n).trace =
      (fourTermValue (r + 2) n c a b : ℂ) := by
  let Cp := c ^ n * (∏ j : Fin (r + 2), 2 * Real.cosh ((n : ℝ) * a j / 2))
  let Sp := c ^ n * (∏ j : Fin (r + 2), 2 * Real.sinh ((n : ℝ) * a j / 2))
  let Cm := c ^ n * (∏ j : Fin (r + 2), 2 * Real.cosh ((n : ℝ) * b j / 2))
  let Sm := c ^ n * (∏ j : Fin (r + 2), 2 * Real.sinh ((n : ℝ) * b j / 2))
  change binaryWordComplexSum (r + 1)
    (fun e => chiPlus e * ((lamPlus e ^ n : ℝ) : ℂ)) =
      (1 / 2 : ℂ) * ((Cp : ℂ) + (Sp : ℂ)) at hPlusSum
  have hCm : binaryWordRealSum (r + 1) (fun e => lamMinus e ^ n) = Cm := by
    simp_rw [hMinusExp]
    exact eigenvalue_power_sum_eq_cosh_product (r + 1) n hn c b
  have hEtaSum : binaryWordComplexSum (r + 1)
      (fun e => etaMinus e * ((lamMinus e ^ n : ℝ) : ℂ)) = 0 :=
    signed_eigenvalue_sum_vanishes_at_zero_mode r n etaMinus lamMinus hEtaPair hLamPair
  have hWeightedMinus : binaryWordComplexSum (r + 1)
      (fun e => chiMinus e * ((lamMinus e ^ n : ℝ) : ℂ)) =
      (1 / 2 : ℂ) * (Cm : ℂ) :=
    weighted_eigenvalue_sum_at_zero_mode (r + 1) n chiMinus etaMinus lamMinus Cm
      hChiMinus hCm hEtaSum
  have hSmComplex : (Sm : ℂ) = 0 := by
    calc
      (Sm : ℂ) = ((c ^ n : ℝ) : ℂ) *
          (((∏ j : Fin (r + 2), 2 * Real.sinh ((n : ℝ) * b j / 2)) : ℝ) : ℂ) := by
            exact (real_inclusion_mul _ _).symm
      _ = ((c ^ n : ℝ) : ℂ) * 0 := by
            rw [sinh_product_vanishes_at_zero_mode r n b hZero]
      _ = 0 := by rw [complex_times_zero_is_zero]
  have hSectorTrace : (physicalSymTransferC (r + 2) K1 K2 ^ n).trace =
      (1 / 2 : ℂ) * ((Cp : ℂ) + (Sp : ℂ)) +
      (1 / 2 : ℂ) * ((Cm : ℂ) - (Sm : ℂ)) := by
    calc
      (physicalSymTransferC (r + 2) K1 K2 ^ n).trace =
          binaryWordComplexSum (r + 1)
            (fun e => chiPlus e * ((lamPlus e ^ n : ℝ) : ℂ)) +
          binaryWordComplexSum (r + 1)
            (fun e => chiMinus e * ((lamMinus e ^ n : ℝ) : ℂ)) := htrace
      _ = (1 / 2 : ℂ) * ((Cp : ℂ) + (Sp : ℂ)) +
          binaryWordComplexSum (r + 1)
            (fun e => chiMinus e * ((lamMinus e ^ n : ℝ) : ℂ)) := by rw [hPlusSum]
      _ = (1 / 2 : ℂ) * ((Cp : ℂ) + (Sp : ℂ)) +
          (1 / 2 : ℂ) * (Cm : ℂ) := by rw [hWeightedMinus]
      _ = (1 / 2 : ℂ) * ((Cp : ℂ) + (Sp : ℂ)) +
          (1 / 2 : ℂ) * ((Cm : ℂ) - (Sm : ℂ)) := by rw [hSmComplex]; complex_by_components
  apply trace_four_term_of_sector_sums (r + 2) n K1 K2 c a b Cp Sp Cm Sm
  · exact hSectorTrace
  · rfl
  · rfl
  · rfl
  · rfl

/-- 本文 `partition_function_four_term_formula` の四項式を、
本文 `trace_of_W_power_four_term_formula` と `Z_equals_trace_of_W` から実数へ戻す段。 -/
theorem partition_function_four_term_of_trace (M Nrow : ℕ)
    (K1 K2 c : ℝ) (a b : Fin M → ℝ)
    (hK1 : 0 < K1) (hK2 : 0 < K2) (hN : 1 ≤ Nrow)
    (htrace : (physicalSymTransferC M K1 K2 ^ Nrow).trace =
      (fourTermValue M Nrow c a b : ℂ)) :
    partitionFunction Nrow M K1 K2 = fourTermValue M Nrow c a b := by
  exact partition_function_eq_real_of_trace_formula M Nrow K1 K2 _ hK1 hK2 hN htrace

/-- 半整数運動量の固有値を二進語の各成分で書いた式。 -/
theorem checkLambda_word_explicit (r : ℕ) (P : IsingParam)
    (e : Fin (r + 2) → Fin 2) :
    checkLambda ((2 * Real.sinh (2 * P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2))
      (checkGam P (r + 2))
      (CheckFermi.finsetOfWord e) =
      (2 * Real.sinh (2 * P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2) *
        Real.exp (∑ j : Fin (r + 2),
          checkGam P (r + 2) j * (((e j).val : ℝ) - 1 / 2)) := by
  dsimp only [checkGam]
  unfold checkLambda
  congr 2
  apply Finset.sum_congr rfl
  intro j _
  congr 1
  simp only [CheckFermi.finsetOfWord, Finset.mem_filter, Finset.mem_univ, true_and]
  rcases binaryWord_fin_two_eq_one_or_zero (e j) with h | h
  · rw [h]; norm_num
  · rw [h]; norm_num

/-- 整数運動量の固有値を二進語の各成分で書いた式。 -/
theorem minusLambda_word_explicit (r : ℕ) (P : IsingParam)
    (e : Fin (r + 2) → Fin 2) :
    (⟨P, by omega⟩ : HatFermiSetup (r + 2)).minusLambda P.K2
      (HatFermiSetup.finsetOfBinWord e) =
      (2 * Real.sinh (2 * P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2) *
        Real.exp (∑ j : Fin (r + 2),
          hatEpsilon P (r + 2) (HatFermiSetup.hatIdxOfFin j).1 *
            (((e j).val : ℝ) - 1 / 2)) := by
  unfold HatFermiSetup.minusLambda
  congr 2
  apply Finset.sum_congr rfl
  intro j _
  congr 1
  simp only [HatFermiSetup.hatIdxOfFin_mem_finsetOfBinWord]
  rcases binaryWord_fin_two_eq_one_or_zero (e j) with h | h
  · rw [h]; norm_num

  · rw [h]; norm_num

/-- 二進語の `1` の個数は、整数運動量の添字集合へ送っても変わらない。 -/
theorem trace_card_finsetOfBinWord {M : ℕ} (e : Fin M → Fin 2) :
    (HatFermiSetup.finsetOfBinWord e).card = (CheckFermi.finsetOfWord e).card :=
  Finset.card_image_of_injective _ HatFermiSetup.hatIdxOfFin_injective

/-- 二進語の最後の位置は整数運動量の零モードに当たる。 -/
theorem trace_hatIdxOfFin_last_val (r : ℕ) :
    (HatFermiSetup.hatIdxOfFin (Fin.last (r + 1)) : HatIdx (r + 2)).1 =
      ((r + 2 : ℕ) : ℤ) := by
  change finIndexToZZ (r + 2) (Fin.last (r + 1)) = ((r + 2 : ℕ) : ℤ)
  unfold finIndexToZZ
  rw [inclusionNNtoZZ_eq_natCast, Fin.val_last]
  push_cast
  ring

/-- 非臨界点で、本文の固有値式と両セクターの選択則を四項式へ代入する。 -/
theorem trace_of_W_power_four_term_formula_offcritical (r n : ℕ) (hn : 1 ≤ n) (P : IsingParam)
    (h0 : zeroModeEnergy P ≠ 0) :
    (physicalSymTransferC (r + 2) P.K1 P.K2 ^ n).trace =
      (fourTermValue (r + 2) n
        ((2 * Real.sinh (2 * P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2))
        (checkGam P (r + 2))
        (fun j => hatEpsilon P (r + 2) (HatFermiSetup.hatIdxOfFin j).1) : ℂ) := by
  let Fp : CheckFermi (r + 2) := checkFermiOf P (by omega)
  let Fm : HatFermiSetup (r + 2) := ⟨P, by omega⟩
  apply trace_four_term_of_eigenvalue_data_offcritical r n hn P.K1 P.K2
    ((2 * Real.sinh (2 * P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2))
    (checkGam P (r + 2))
    (fun j => hatEpsilon P (r + 2) (HatFermiSetup.hatIdxOfFin j).1)
    (fun e => plusSectorWeight Fp (CheckFermi.finsetOfWord e))
    (fun e => minusSectorWeight Fm (HatFermiSetup.finsetOfBinWord e))
    (fun e => Fp.eta (CheckFermi.finsetOfWord e))
    (fun e => Fm.eta (HatFermiSetup.finsetOfBinWord e))
    (fun e => checkLambda
      ((2 * Real.sinh (2 * P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2))
      (checkGam P (r + 2)) (CheckFermi.finsetOfWord e))
    (fun e => Fm.minusLambda P.K2 (HatFermiSetup.finsetOfBinWord e))
  · exact trace_of_W_power_via_full_spectrum r P n
  · intro e
    exact checkLambda_word_explicit r P e
  · intro e
    exact minusLambda_word_explicit r P e
  · intro e
    rfl
  · intro e
    rfl
  · intro e
    have hu := vPlusDataOf_eta_univ_eq_one P (by omega : 2 ≤ r + 2)
    have h := (checkFermiOf P (by omega : r + 2 ≠ 0)).eta_eq_neg_one_pow_sub_card
      hu (CheckFermi.finsetOfWord e)
    calc
      Fp.eta (CheckFermi.finsetOfWord e) =
          (-1 : ℂ) ^ ((r + 2) - (CheckFermi.finsetOfWord e).card) := h
      _ = (((-1 : ℝ) : ℂ)) ^ ((r + 2) - (CheckFermi.finsetOfWord e).card) := by
            rw [trace_neg_one_eq_ofReal_neg_one]
      _ = (((-1 : ℝ) ^ ((r + 2) - (CheckFermi.finsetOfWord e).card)) : ℂ) := by
            rw [← real_inclusion_of_power (-1 : ℝ)]
  · intro e
    have hu := Fm.eta_univ_eq_one_of_zeroModeEnergy_ne_zero h0
    have h := Fm.eta_eq_neg_one_pow_of_eta_univ hu
      (HatFermiSetup.finsetOfBinWord e)
    rw [trace_card_finsetOfBinWord] at h
    calc
      Fm.eta (HatFermiSetup.finsetOfBinWord e) =
          (-1 : ℂ) ^ ((r + 2) - (CheckFermi.finsetOfWord e).card) := h
      _ = (((-1 : ℝ) : ℂ)) ^ ((r + 2) - (CheckFermi.finsetOfWord e).card) := by
            rw [trace_neg_one_eq_ofReal_neg_one]
      _ = (((-1 : ℝ) ^ ((r + 2) - (CheckFermi.finsetOfWord e).card)) : ℂ) := by
            rw [← real_inclusion_of_power (-1 : ℝ)]

/-- 最後の二進成分を反転すると、整数運動量の零モードだけが部分集合へ加わる。 -/
theorem hat_finsetOfBinWord_snoc_one_eq_insert (r : ℕ)
    (F : HatFermiSetup (r + 2)) (e : Fin (r + 1) → Fin 2) :
    HatFermiSetup.finsetOfBinWord (Fin.snoc e 1) =
      insert F.zeroIdx (HatFermiSetup.finsetOfBinWord (Fin.snoc e 0)) := by
  ext μ
  obtain ⟨j, rfl⟩ := HatFermiSetup.hatIdxOfFin_surjective μ
  induction j using Fin.lastCases with
  | last =>
    have hmem : HatFermiSetup.hatIdxOfFin (Fin.last (r + 1)) ∈
        HatFermiSetup.finsetOfBinWord (Fin.snoc e 1) :=
      (HatFermiSetup.hatIdxOfFin_mem_finsetOfBinWord _ _).2 (by simp)
    simpa [F.hatIdxOfFin_last_eq_zeroIdx] using hmem
  | cast i =>
    simp [HatFermiSetup.hatIdxOfFin_mem_finsetOfBinWord,
      F.hatIdxOfFin_castSucc_ne_zeroIdx i]

/-- 臨界点での零モード一個の反転は固有値を保ち、パリティ固有値の符号を反転する。 -/
theorem hat_zero_mode_pair_at_critical_point (r : ℕ) (P : IsingParam)
    (h0 : zeroModeEnergy P = 0) (e : Fin (r + 1) → Fin 2) :
    (⟨P, by omega⟩ : HatFermiSetup (r + 2)).minusLambda P.K2
      (HatFermiSetup.finsetOfBinWord (Fin.snoc e 1)) =
      (⟨P, by omega⟩ : HatFermiSetup (r + 2)).minusLambda P.K2
        (HatFermiSetup.finsetOfBinWord (Fin.snoc e 0)) ∧
    (⟨P, by omega⟩ : HatFermiSetup (r + 2)).eta
      (HatFermiSetup.finsetOfBinWord (Fin.snoc e 1)) =
      -(⟨P, by omega⟩ : HatFermiSetup (r + 2)).eta
        (HatFermiSetup.finsetOfBinWord (Fin.snoc e 0)) := by
  let F : HatFermiSetup (r + 2) := ⟨P, by omega⟩
  have hnot : F.zeroIdx ∉ HatFermiSetup.finsetOfBinWord (Fin.snoc e 0) := by
    rw [← F.hatIdxOfFin_last_eq_zeroIdx]
    simp [HatFermiSetup.hatIdxOfFin_mem_finsetOfBinWord]
  have hLam := F.minusLambda_insert_zeroIdx_eq h0 P.K2 hnot
  have hEta := F.eta_insert_zeroIdx hnot
  rw [← hat_finsetOfBinWord_snoc_one_eq_insert r F e] at hLam hEta
  exact ⟨hLam, hEta⟩

/-- 臨界点でも正セクターの寄与は通常の cosh と sinh の和である。 -/
theorem plus_sector_weighted_sum_physical (r n : ℕ) (hn : 1 ≤ n) (P : IsingParam) :
    binaryWordComplexSum (r + 1) (fun e =>
      plusSectorWeight (checkFermiOf P (by omega : r + 2 ≠ 0))
        (CheckFermi.finsetOfWord e) *
      ((checkLambda ((2 * Real.sinh (2 * P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2))
      (checkGam P (r + 2))
        (CheckFermi.finsetOfWord e) ^ n : ℝ) : ℂ)) =
      (1 / 2 : ℂ) *
        (((((2 * Real.sinh (2 * P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2)) ^ n *
          (∏ j : Fin (r + 2), 2 * Real.cosh ((n : ℝ) * checkGam P (r + 2) j / 2)) : ℝ) : ℂ) +
         ((((2 * Real.sinh (2 * P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2)) ^ n *
          (∏ j : Fin (r + 2), 2 * Real.sinh ((n : ℝ) * checkGam P (r + 2) j / 2)) : ℝ) : ℂ)) := by
  let c : ℝ := (2 * Real.sinh (2 * P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2)
  let a : Fin (r + 2) → ℝ := checkGam P (r + 2)
  let lam : (Fin (r + 2) → Fin 2) → ℝ := fun e =>
    checkLambda ((2 * Real.sinh (2 * P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2))
      (checkGam P (r + 2))
      (CheckFermi.finsetOfWord e)
  let sign : (Fin (r + 2) → Fin 2) → ℝ := fun e =>
    (-1 : ℝ) ^ ((r + 2) - (CheckFermi.finsetOfWord e).card)
  change binaryWordComplexSum (r + 1) (fun e =>
      plusSectorWeight (checkFermiOf P (by omega)) (CheckFermi.finsetOfWord e) *
        ((lam e ^ n : ℝ) : ℂ)) =
      (1 / 2 : ℂ) * ((c ^ n * ∏ j, 2 * Real.cosh ((n : ℝ) * a j / 2) : ℝ) +
        (c ^ n * ∏ j, 2 * Real.sinh ((n : ℝ) * a j / 2) : ℝ))
  have hweighted := weighted_eigenvalue_sum_from_unsigned_and_signed
    (r + 1) n
    (fun e => plusSectorWeight (checkFermiOf P (by omega)) (CheckFermi.finsetOfWord e))
    (fun e => (checkFermiOf P (by omega : r + 2 ≠ 0)).eta (CheckFermi.finsetOfWord e))
    sign lam 1
    (c ^ n * ∏ j, 2 * Real.cosh ((n : ℝ) * a j / 2))
    (c ^ n * ∏ j, 2 * Real.sinh ((n : ℝ) * a j / 2))
    (by intro e; rw [complex_one_is_multiplicative_identity_left]; rfl)
    (by
      intro e
      have hu := vPlusDataOf_eta_univ_eq_one P (by omega : 2 ≤ r + 2)
      have h := (checkFermiOf P (by omega : r + 2 ≠ 0)).eta_eq_neg_one_pow_sub_card
        hu (CheckFermi.finsetOfWord e)
      calc
        (checkFermiOf P (by omega : r + 2 ≠ 0)).eta (CheckFermi.finsetOfWord e) =
            (-1 : ℂ) ^ ((r + 2) - (CheckFermi.finsetOfWord e).card) := h
        _ = (((-1 : ℝ) : ℂ)) ^ ((r + 2) - (CheckFermi.finsetOfWord e).card) := by
            rw [trace_neg_one_eq_ofReal_neg_one]
        _ = (sign e : ℂ) := (real_inclusion_of_power (-1 : ℝ) _).symm)
    (by
      simp_rw [show ∀ e, lam e = c * Real.exp
          (∑ j, a j * (((e j).val : ℝ) - 1 / 2)) from
          fun e => checkLambda_word_explicit r P e]
      exact eigenvalue_power_sum_eq_cosh_product (r + 1) n hn c a)
    (by
      simp_rw [show ∀ e, lam e = c * Real.exp
          (∑ j, a j * (((e j).val : ℝ) - 1 / 2)) from
          fun e => checkLambda_word_explicit r P e]
      exact signed_eigenvalue_power_sum_eq_sinh_product (r + 1) n hn c a)
  simpa only [complex_one_is_multiplicative_identity_left] using hweighted

/-- 臨界点では零モードの符号つき寄与が対消滅し、本文の四項式に一致する。 -/
theorem trace_of_W_power_four_term_formula_critical (r n : ℕ) (hn : 1 ≤ n) (P : IsingParam)
    (h0 : zeroModeEnergy P = 0) :
    (physicalSymTransferC (r + 2) P.K1 P.K2 ^ n).trace =
      (fourTermValue (r + 2) n
        ((2 * Real.sinh (2 * P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2))
        (checkGam P (r + 2))
        (fun j => hatEpsilon P (r + 2) (HatFermiSetup.hatIdxOfFin j).1) : ℂ) := by
  let Fp : CheckFermi (r + 2) := checkFermiOf P (by omega)
  let Fm : HatFermiSetup (r + 2) := ⟨P, by omega⟩
  apply trace_four_term_of_eigenvalue_data_at_critical_point r n hn P.K1 P.K2
    ((2 * Real.sinh (2 * P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2))
    (checkGam P (r + 2))
    (fun j => hatEpsilon P (r + 2) (HatFermiSetup.hatIdxOfFin j).1)
    (fun e => plusSectorWeight Fp (CheckFermi.finsetOfWord e))
    (fun e => minusSectorWeight Fm (HatFermiSetup.finsetOfBinWord e))
    (fun e => Fm.eta (HatFermiSetup.finsetOfBinWord e))
    (fun e => checkLambda
      ((2 * Real.sinh (2 * P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2))
      (checkGam P (r + 2)) (CheckFermi.finsetOfWord e))
    (fun e => Fm.minusLambda P.K2 (HatFermiSetup.finsetOfBinWord e))
  · exact trace_of_W_power_via_full_spectrum r P n
  · exact plus_sector_weighted_sum_physical r n hn P
  · intro e
    exact minusLambda_word_explicit r P e
  · intro e
    rfl
  · intro e
    exact (hat_zero_mode_pair_at_critical_point r P h0 e).2
  · intro e
    exact (hat_zero_mode_pair_at_critical_point r P h0 e).1
  · rw [trace_hatIdxOfFin_last_val, hatEpsilon_zero_mode, h0]

/-- 本文 `trace_of_W_power_four_term_formula`。零モードが零かどうかで選択則を分ける。 -/
theorem trace_of_W_power_four_term_formula (r n : ℕ) (P : IsingParam)
    (hn : 1 ≤ n) :
    (physicalSymTransferC (r + 2) P.K1 P.K2 ^ n).trace =
      (fourTermValue (r + 2) n
        ((2 * Real.sinh (2 * P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2))
        (checkGam P (r + 2))
        (fun j => hatEpsilon P (r + 2) (HatFermiSetup.hatIdxOfFin j).1) : ℂ) := by
  by_cases h0 : zeroModeEnergy P = 0
  · exact trace_of_W_power_four_term_formula_critical r n hn P h0
  · exact trace_of_W_power_four_term_formula_offcritical r n hn P h0

/-- 本文 `partition_function_four_term_formula` の実数の等式。 -/
theorem partition_function_four_term_formula (r Nrow : ℕ) (P : IsingParam)
    (hN : 1 ≤ Nrow) :
    partitionFunction Nrow (r + 2) P.K1 P.K2 =
      fourTermValue (r + 2) Nrow
        ((2 * Real.sinh (2 * P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2))
        (checkGam P (r + 2))
        (fun j => hatEpsilon P (r + 2) (HatFermiSetup.hatIdxOfFin j).1) := by
  apply partition_function_four_term_of_trace (r + 2) Nrow P.K1 P.K2
    ((2 * Real.sinh (2 * P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2))
    (checkGam P (r + 2))
    (fun j => hatEpsilon P (r + 2) (HatFermiSetup.hatIdxOfFin j).1)
    P.K1_pos P.K2_pos hN
  exact trace_of_W_power_four_term_formula r Nrow P hN

end Ising2D

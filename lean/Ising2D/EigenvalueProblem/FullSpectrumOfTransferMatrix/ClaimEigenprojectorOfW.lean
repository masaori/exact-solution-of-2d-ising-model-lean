import Ising2D.EigenvalueProblem.FullSpectrumOfTransferMatrix.ClaimWOnWeightedJointEigenprojectors
import Ising2D.EigenvalueProblem.FullSpectrumOfTransferMatrix.ClaimMultiplicityBySectorWeights
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.ClaimTraceOfSumOverBinaryWords
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultAssociative

set_option maxHeartbeats 200000

namespace Ising2D

open Matrix

/-- **本文 `def_eigenprojector_of_W_by_sector_weights`**。 -/
noncomputable def eigenprojectorOfW (r : ℕ) (Fminus : HatFermiSetup (r + 2)) (lam : ℂ) :
    TensorPow (r + 2) :=
  let Fplus := checkFermiOf Fminus.P (by omega : r + 2 ≠ 0)
  let D := vPlusDataOf Fminus.P (by omega : r + 2 ≠ 0)
  binaryWordMatrixSum_tensorPow (r + 1) (fun ε =>
    (plusSectorWeight Fplus (CheckFermi.finsetOfWord ε) *
      indicatorComplexValue lam
        ((checkLambda D.C D.gam (CheckFermi.finsetOfWord ε) : ℝ) : ℂ)) •
      Fplus.Qproj (CheckFermi.finsetOfWord ε)) +
  binaryWordMatrixSum_tensorPow (r + 1) (fun ε =>
    (minusSectorWeight Fminus (HatFermiSetup.finsetOfBinWord ε) *
      indicatorComplexValue lam
        ((Fminus.minusLambda Fminus.P.K2 (HatFermiSetup.finsetOfBinWord ε) : ℝ) : ℂ)) •
      Fminus.Qproj (HatFermiSetup.finsetOfBinWord ε))

private theorem indicator_mul_value (lam z : ℂ) :
    indicatorComplexValue lam z * z = indicatorComplexValue lam z * lam := by
  by_cases h : z = lam
  · rw [h]
  · calc
      indicatorComplexValue lam z * z = 0 * z := by rw [indicatorComplexValue_eq_zero h]
      _ = 0 := zero_mul z
      _ = 0 * lam := (zero_mul lam).symm
      _ = indicatorComplexValue lam z * lam := by rw [indicatorComplexValue_eq_zero h]

private theorem weighted_eigen_term {M : ℕ} (W Q : TensorPow M) (χ μ lam : ℂ)
    (h : W * (χ • Q) = (χ * μ) • Q) :
    W * ((χ * indicatorComplexValue lam μ) • Q) =
      lam • ((χ * indicatorComplexValue lam μ) • Q) := by
  let δ := indicatorComplexValue lam μ
  calc
    W * ((χ * δ) • Q) = W * ((δ * χ) • Q) := by rw [mul_comm χ δ]
    _ = W * (δ • (χ • Q)) := by rw [smul_smul]
    _ = δ • (W * (χ • Q)) := mul_smul_matrix_tensorPow _ _ _
    _ = δ • ((χ * μ) • Q) := by rw [h]
    _ = (δ * (χ * μ)) • Q := scalar_multiple_is_associative_tensorPow _ _ _
    _ = (δ * (μ * χ)) • Q := by rw [mul_comm χ μ]
    _ = ((δ * μ) * χ) • Q := by rw [mul_assoc]
    _ = ((δ * lam) * χ) • Q := by rw [indicator_mul_value]
    _ = ((lam * δ) * χ) • Q := by rw [mul_comm lam δ]
    _ = (lam * (δ * χ)) • Q := by rw [mul_assoc]
    _ = (lam * (χ * δ)) • Q := by rw [mul_comm δ χ]
    _ = lam • ((χ * δ) • Q) := (scalar_multiple_is_associative_tensorPow _ _ _).symm

/-- **本文 `W_times_eigenprojector_is_lambda_times_eigenprojector`**。 -/
theorem W_times_eigenprojector_is_lambda_times_eigenprojector (r : ℕ)
    (Fminus : HatFermiSetup (r + 2)) (lam : ℂ) :
    physicalSymTransferC (r + 2) Fminus.P.K1 Fminus.P.K2 *
        eigenprojectorOfW r Fminus lam = lam • eigenprojectorOfW r Fminus lam := by
  let Fplus := checkFermiOf Fminus.P (by omega : r + 2 ≠ 0)
  let D := vPlusDataOf Fminus.P (by omega : r + 2 ≠ 0)
  let W := physicalSymTransferC (r + 2) Fminus.P.K1 Fminus.P.K2
  let plusTerm : (Fin (r + 2) → Fin 2) → TensorPow (r + 2) := fun ε =>
    (plusSectorWeight Fplus (CheckFermi.finsetOfWord ε) *
      indicatorComplexValue lam
        ((checkLambda D.C D.gam (CheckFermi.finsetOfWord ε) : ℝ) : ℂ)) •
      Fplus.Qproj (CheckFermi.finsetOfWord ε)
  let minusTerm : (Fin (r + 2) → Fin 2) → TensorPow (r + 2) := fun ε =>
    (minusSectorWeight Fminus (HatFermiSetup.finsetOfBinWord ε) *
      indicatorComplexValue lam
        ((Fminus.minusLambda Fminus.P.K2 (HatFermiSetup.finsetOfBinWord ε) : ℝ) : ℂ)) •
      Fminus.Qproj (HatFermiSetup.finsetOfBinWord ε)
  have hp (ε : Fin (r + 2) → Fin 2) : W * plusTerm ε = lam • plusTerm ε := by
    exact weighted_eigen_term W _ _ _ lam
      (W_on_weighted_check_Q Fminus.P r (CheckFermi.finsetOfWord ε)).1
  have hm (ε : Fin (r + 2) → Fin 2) : W * minusTerm ε = lam • minusTerm ε := by
    exact weighted_eigen_term W _ _ _ lam
      (W_on_weighted_hat_Q r Fminus (HatFermiSetup.finsetOfBinWord ε)).1
  have hscalar (X : TensorPow (r + 2)) :
      (lam • (1 : TensorPow (r + 2))) * X = lam • X := by
    calc
      (lam • (1 : TensorPow (r + 2))) * X = lam • ((1 : TensorPow (r + 2)) * X) :=
        smul_mul_matrix_tensorPow _ _ _
      _ = lam • X := by rw [one_mul]
  change W * (binaryWordMatrixSum_tensorPow (r + 1) plusTerm +
    binaryWordMatrixSum_tensorPow (r + 1) minusTerm) =
    lam • (binaryWordMatrixSum_tensorPow (r + 1) plusTerm +
      binaryWordMatrixSum_tensorPow (r + 1) minusTerm)
  calc
    W * (binaryWordMatrixSum_tensorPow (r + 1) plusTerm +
      binaryWordMatrixSum_tensorPow (r + 1) minusTerm) =
        W * binaryWordMatrixSum_tensorPow (r + 1) plusTerm +
          W * binaryWordMatrixSum_tensorPow (r + 1) minusTerm := mul_add_matrix_tensorPow _ _ _
    _ = binaryWordMatrixSum_tensorPow (r + 1) (fun ε => W * plusTerm ε) +
          binaryWordMatrixSum_tensorPow (r + 1) (fun ε => W * minusTerm ε) := by
          rw [mul_binaryWordMatrixSum_tensorPow, mul_binaryWordMatrixSum_tensorPow]
    _ = binaryWordMatrixSum_tensorPow (r + 1) (fun ε => lam • plusTerm ε) +
          binaryWordMatrixSum_tensorPow (r + 1) (fun ε => W * minusTerm ε) := by
          simp only [binaryWordMatrixSum_tensorPow_eq_sum, hp]
    _ = binaryWordMatrixSum_tensorPow (r + 1) (fun ε => lam • plusTerm ε) +
          binaryWordMatrixSum_tensorPow (r + 1) (fun ε => lam • minusTerm ε) := by
          simp only [binaryWordMatrixSum_tensorPow_eq_sum, hm]
    _ = binaryWordMatrixSum_tensorPow (r + 1) (fun ε =>
          (lam • (1 : TensorPow (r + 2))) * plusTerm ε) +
        binaryWordMatrixSum_tensorPow (r + 1) (fun ε =>
          (lam • (1 : TensorPow (r + 2))) * minusTerm ε) := by
          simp only [hscalar]
    _ = (lam • (1 : TensorPow (r + 2))) * binaryWordMatrixSum_tensorPow (r + 1) plusTerm +
        (lam • (1 : TensorPow (r + 2))) * binaryWordMatrixSum_tensorPow (r + 1) minusTerm := by
          rw [mul_binaryWordMatrixSum_tensorPow, mul_binaryWordMatrixSum_tensorPow]
    _ = (lam • (1 : TensorPow (r + 2))) *
          (binaryWordMatrixSum_tensorPow (r + 1) plusTerm +
            binaryWordMatrixSum_tensorPow (r + 1) minusTerm) :=
          (mul_add_matrix_tensorPow _ _ _).symm
    _ = lam • (binaryWordMatrixSum_tensorPow (r + 1) plusTerm +
          binaryWordMatrixSum_tensorPow (r + 1) minusTerm) := hscalar _

/-- **本文 `trace_of_eigenprojector_of_W_is_multiplicity`**。 -/
theorem trace_of_eigenprojector_of_W_is_multiplicity (r : ℕ)
    (Fminus : HatFermiSetup (r + 2)) (lam : ℂ) :
    (eigenprojectorOfW r Fminus lam).trace =
      multiplicityOfWEigenvalueBySectorWeights
        (checkFermiOf Fminus.P (by omega : r + 2 ≠ 0)) Fminus
        (fun ε => checkLambda
          (vPlusDataOf Fminus.P (by omega : r + 2 ≠ 0)).C
          (vPlusDataOf Fminus.P (by omega : r + 2 ≠ 0)).gam
          (CheckFermi.finsetOfWord ε))
        (fun ε => Fminus.minusLambda Fminus.P.K2 (HatFermiSetup.finsetOfBinWord ε))
        lam := by
  let Fplus := checkFermiOf Fminus.P (by omega : r + 2 ≠ 0)
  let D := vPlusDataOf Fminus.P (by omega : r + 2 ≠ 0)
  let plusCoef : (Fin (r + 2) → Fin 2) → ℂ := fun ε =>
    plusSectorWeight Fplus (CheckFermi.finsetOfWord ε) *
      indicatorComplexValue lam
        ((checkLambda D.C D.gam (CheckFermi.finsetOfWord ε) : ℝ) : ℂ)
  let minusCoef : (Fin (r + 2) → Fin 2) → ℂ := fun ε =>
    minusSectorWeight Fminus (HatFermiSetup.finsetOfBinWord ε) *
      indicatorComplexValue lam
        ((Fminus.minusLambda Fminus.P.K2 (HatFermiSetup.finsetOfBinWord ε) : ℝ) : ℂ)
  change (binaryWordMatrixSum_tensorPow (r + 1) (fun ε =>
    plusCoef ε • Fplus.Qproj (CheckFermi.finsetOfWord ε)) +
    binaryWordMatrixSum_tensorPow (r + 1) (fun ε =>
    minusCoef ε • Fminus.Qproj (HatFermiSetup.finsetOfBinWord ε))).trace =
    binaryWordComplexSum (r + 1) plusCoef + binaryWordComplexSum (r + 1) minusCoef
  calc
    (binaryWordMatrixSum_tensorPow (r + 1) (fun ε =>
      plusCoef ε • Fplus.Qproj (CheckFermi.finsetOfWord ε)) +
      binaryWordMatrixSum_tensorPow (r + 1) (fun ε =>
      minusCoef ε • Fminus.Qproj (HatFermiSetup.finsetOfBinWord ε))).trace =
        ((1 : ℂ) • binaryWordMatrixSum_tensorPow (r + 1) (fun ε =>
          plusCoef ε • Fplus.Qproj (CheckFermi.finsetOfWord ε)) +
          (1 : ℂ) • binaryWordMatrixSum_tensorPow (r + 1) (fun ε =>
          minusCoef ε • Fminus.Qproj (HatFermiSetup.finsetOfBinWord ε))).trace := by
          rw [one_smul, one_smul]
    _ = (1 : ℂ) * (binaryWordMatrixSum_tensorPow (r + 1) (fun ε =>
          plusCoef ε • Fplus.Qproj (CheckFermi.finsetOfWord ε))).trace +
        (1 : ℂ) * (binaryWordMatrixSum_tensorPow (r + 1) (fun ε =>
          minusCoef ε • Fminus.Qproj (HatFermiSetup.finsetOfBinWord ε))).trace := by
          exact tensorPow_trace_linear (card_conf_is_at_least_one (r + 2)) 1 1 _ _
    _ =
        (binaryWordMatrixSum_tensorPow (r + 1) (fun ε =>
          plusCoef ε • Fplus.Qproj (CheckFermi.finsetOfWord ε))).trace +
        (binaryWordMatrixSum_tensorPow (r + 1) (fun ε =>
          minusCoef ε • Fminus.Qproj (HatFermiSetup.finsetOfBinWord ε))).trace := by
          rw [one_mul, one_mul]
    _ = binaryWordComplexSum (r + 1) (fun ε =>
          (plusCoef ε • Fplus.Qproj (CheckFermi.finsetOfWord ε)).trace) +
        binaryWordComplexSum (r + 1) (fun ε =>
          (minusCoef ε • Fminus.Qproj (HatFermiSetup.finsetOfBinWord ε)).trace) := by
          exact congrArg₂ (fun x y : ℂ => x + y)
            (trace_binaryWordMatrixSum_tensorPow (card_conf_is_at_least_one (r + 2)) (r + 1) _)
            (trace_binaryWordMatrixSum_tensorPow (card_conf_is_at_least_one (r + 2)) (r + 1) _)
    _ = binaryWordComplexSum (r + 1) (fun ε =>
          plusCoef ε * (Fplus.Qproj (CheckFermi.finsetOfWord ε)).trace) +
        binaryWordComplexSum (r + 1) (fun ε =>
          minusCoef ε * (Fminus.Qproj (HatFermiSetup.finsetOfBinWord ε)).trace) := by
          exact congrArg₂ (fun x y : ℂ => x + y)
            (congrArg (binaryWordComplexSum (r + 1))
              (funext fun ε => trace_smul_tensorPow (card_conf_is_at_least_one (r + 2)) _ _))
            (congrArg (binaryWordComplexSum (r + 1))
              (funext fun ε => trace_smul_tensorPow (card_conf_is_at_least_one (r + 2)) _ _))
    _ = binaryWordComplexSum (r + 1) (fun ε => plusCoef ε * (1 : ℂ)) +
        binaryWordComplexSum (r + 1) (fun ε =>
          minusCoef ε * (Fminus.Qproj (HatFermiSetup.finsetOfBinWord ε)).trace) := by
          have htrace (ε : Fin (r + 2) → Fin 2) :
              (Fplus.Qproj (CheckFermi.finsetOfWord ε)).trace = 1 :=
            Fplus.trace_Qproj _
          simp only [htrace]
    _ = binaryWordComplexSum (r + 1) (fun ε => plusCoef ε * (1 : ℂ)) +
        binaryWordComplexSum (r + 1) (fun ε => minusCoef ε * (1 : ℂ)) := by
          simp only [Fminus.trace_Qproj]
    _ = binaryWordComplexSum (r + 1) plusCoef +
        binaryWordComplexSum (r + 1) minusCoef := by
          simp only [mul_one]

private theorem weighted_eigen_term_fixes {M : ℕ} (W Q : TensorPow M)
    (χ μ lam : ℂ) (x : Conf M → ℂ)
    (hWx : W *ᵥ x = lam • x)
    (hQW : (χ • Q) * W = (χ * μ) • Q) :
    (χ • Q) *ᵥ x =
      ((χ * indicatorComplexValue lam μ) • Q) *ᵥ x := by
  let v := (χ • Q) *ᵥ x
  have hv : μ • v = lam • v := by
    calc
      μ • v = (μ • (χ • Q)) *ᵥ x := (smul_mulVec_tensorPow _ _ _).symm
      _ = ((μ * χ) • Q) *ᵥ x := by rw [smul_smul]
      _ = ((χ * μ) • Q) *ᵥ x := by
        congr 2
        exact mul_comm μ χ
      _ = ((χ • Q) * W) *ᵥ x := by rw [hQW]
      _ = (χ • Q) *ᵥ (W *ᵥ x) := mat_mult_associative_mulVec_tensorPow _ _ _
      _ = (χ • Q) *ᵥ (lam • x) := by rw [hWx]
      _ = lam • v := by
        change (χ • Q) *ᵥ (lam • x) = lam • ((χ • Q) *ᵥ x)
        exact Matrix.mulVec_smul _ _ _
  by_cases hμ : μ = lam
  · calc
      (χ • Q) *ᵥ x = ((χ * 1) • Q) *ᵥ x := by rw [mul_one]
      _ = ((χ * indicatorComplexValue lam μ) • Q) *ᵥ x := by rw [indicatorComplexValue_eq_one hμ]
  · have hdiff : (μ - lam) • v = 0 := by
      calc
        (μ - lam) • v = μ • v - lam • v := sub_smul μ lam v
        _ = 0 := sub_eq_zero.mpr hv
    have hv0 : v = 0 := by
      have hne : μ - lam ≠ 0 := sub_ne_zero.mpr hμ
      calc
        v = (1 : ℂ) • v := (one_smul ℂ v).symm
        _ = ((μ - lam)⁻¹ * (μ - lam)) • v := by rw [inv_mul_cancel₀ hne]
        _ = (μ - lam)⁻¹ • ((μ - lam) • v) := (smul_smul _ _ _).symm
        _ = (μ - lam)⁻¹ • (0 : Conf M → ℂ) := by rw [hdiff]
        _ = 0 := smul_zero _
    calc
      (χ • Q) *ᵥ x = v := rfl
      _ = 0 := hv0
      _ = (0 : TensorPow M) *ᵥ x := by rw [Matrix.zero_mulVec]
      _ = ((0 : ℂ) • Q) *ᵥ x := by rw [zero_smul]
      _ = ((χ * 0) • Q) *ᵥ x := by rw [mul_zero]
      _ = ((χ * indicatorComplexValue lam μ) • Q) *ᵥ x := by rw [indicatorComplexValue_eq_zero hμ]

/-- **本文 `eigenprojector_fixes_eigenvectors_of_W`**。 -/
theorem eigenprojector_fixes_eigenvectors_of_W (r : ℕ)
    (Fminus : HatFermiSetup (r + 2)) (lam : ℂ) (x : Conf (r + 2) → ℂ)
    (hWx : physicalSymTransferC (r + 2) Fminus.P.K1 Fminus.P.K2 *ᵥ x = lam • x) :
    x = eigenprojectorOfW r Fminus lam *ᵥ x := by
  let Fplus := checkFermiOf Fminus.P (by omega : r + 2 ≠ 0)
  let D := vPlusDataOf Fminus.P (by omega : r + 2 ≠ 0)
  let W := physicalSymTransferC (r + 2) Fminus.P.K1 Fminus.P.K2
  let plusWeight : (Fin (r + 2) → Fin 2) → TensorPow (r + 2) := fun ε =>
    plusSectorWeight Fplus (CheckFermi.finsetOfWord ε) •
      Fplus.Qproj (CheckFermi.finsetOfWord ε)
  let minusWeight : (Fin (r + 2) → Fin 2) → TensorPow (r + 2) := fun ε =>
    minusSectorWeight Fminus (HatFermiSetup.finsetOfBinWord ε) •
      Fminus.Qproj (HatFermiSetup.finsetOfBinWord ε)
  let plusTerm : (Fin (r + 2) → Fin 2) → TensorPow (r + 2) := fun ε =>
    (plusSectorWeight Fplus (CheckFermi.finsetOfWord ε) *
      indicatorComplexValue lam
        ((checkLambda D.C D.gam (CheckFermi.finsetOfWord ε) : ℝ) : ℂ)) •
      Fplus.Qproj (CheckFermi.finsetOfWord ε)
  let minusTerm : (Fin (r + 2) → Fin 2) → TensorPow (r + 2) := fun ε =>
    (minusSectorWeight Fminus (HatFermiSetup.finsetOfBinWord ε) *
      indicatorComplexValue lam
        ((Fminus.minusLambda Fminus.P.K2 (HatFermiSetup.finsetOfBinWord ε) : ℝ) : ℂ)) •
      Fminus.Qproj (HatFermiSetup.finsetOfBinWord ε)
  have hp (ε : Fin (r + 2) → Fin 2) : plusWeight ε *ᵥ x = plusTerm ε *ᵥ x := by
    exact weighted_eigen_term_fixes W _ _ _ lam x hWx
      (W_on_weighted_check_Q Fminus.P r (CheckFermi.finsetOfWord ε)).2.1
  have hm (ε : Fin (r + 2) → Fin 2) : minusWeight ε *ᵥ x = minusTerm ε *ᵥ x := by
    exact weighted_eigen_term_fixes W _ _ _ lam x hWx
      (W_on_weighted_hat_Q r Fminus (HatFermiSetup.finsetOfBinWord ε)).2.1
  have hidentity : (1 : TensorPow (r + 2)) =
      binaryWordMatrixSum_tensorPow (r + 1) plusWeight +
      binaryWordMatrixSum_tensorPow (r + 1) minusWeight :=
    identity_as_weighted_sum_of_joint_eigenprojectors Fplus Fminus
  change x = (binaryWordMatrixSum_tensorPow (r + 1) plusTerm +
    binaryWordMatrixSum_tensorPow (r + 1) minusTerm) *ᵥ x
  calc
    x = (1 : TensorPow (r + 2)) *ᵥ x := by simp
    _ = (binaryWordMatrixSum_tensorPow (r + 1) plusWeight +
          binaryWordMatrixSum_tensorPow (r + 1) minusWeight) *ᵥ x := by rw [hidentity]
    _ = (binaryWordMatrixSum_tensorPow (r + 1) plusWeight) *ᵥ x +
          (binaryWordMatrixSum_tensorPow (r + 1) minusWeight) *ᵥ x := Matrix.add_mulVec _ _ _
    _ = (∑ ε, plusWeight ε *ᵥ x) + (∑ ε, minusWeight ε *ᵥ x) := by
          rw [binaryWordMatrixSum_tensorPow_eq_sum, binaryWordMatrixSum_tensorPow_eq_sum,
            Matrix.sum_mulVec, Matrix.sum_mulVec]
    _ = (∑ ε, plusTerm ε *ᵥ x) + (∑ ε, minusWeight ε *ᵥ x) := by
          simp only [hp]
    _ = (∑ ε, plusTerm ε *ᵥ x) + (∑ ε, minusTerm ε *ᵥ x) := by
          simp only [hm]
    _ = (binaryWordMatrixSum_tensorPow (r + 1) plusTerm) *ᵥ x +
          (binaryWordMatrixSum_tensorPow (r + 1) minusTerm) *ᵥ x := by
          rw [binaryWordMatrixSum_tensorPow_eq_sum, binaryWordMatrixSum_tensorPow_eq_sum,
            Matrix.sum_mulVec, Matrix.sum_mulVec]
    _ = (binaryWordMatrixSum_tensorPow (r + 1) plusTerm +
          binaryWordMatrixSum_tensorPow (r + 1) minusTerm) *ᵥ x := (Matrix.add_mulVec _ _ _).symm

/-- **本文 `eigenspace_of_W_is_image_of_eigenprojector`**。 -/
theorem eigenspace_of_W_is_image_of_eigenprojector (r : ℕ)
    (Fminus : HatFermiSetup (r + 2)) (lam : ℂ) :
    {x : Conf (r + 2) → ℂ |
      physicalSymTransferC (r + 2) Fminus.P.K1 Fminus.P.K2 *ᵥ x = lam • x} =
    Set.range (fun x : Conf (r + 2) → ℂ => eigenprojectorOfW r Fminus lam *ᵥ x) := by
  let W := physicalSymTransferC (r + 2) Fminus.P.K1 Fminus.P.K2
  let Pi := eigenprojectorOfW r Fminus lam
  have hWPi : W * Pi = lam • Pi :=
    W_times_eigenprojector_is_lambda_times_eigenprojector r Fminus lam
  ext y
  constructor
  · intro hy
    exact ⟨y, (eigenprojector_fixes_eigenvectors_of_W r Fminus lam y hy).symm⟩
  · rintro ⟨x, rfl⟩
    change W *ᵥ (Pi *ᵥ x) = lam • (Pi *ᵥ x)
    calc
      W *ᵥ (Pi *ᵥ x) = (W * Pi) *ᵥ x := (mat_mult_associative_mulVec_tensorPow _ _ _).symm
      _ = (lam • Pi) *ᵥ x := by rw [hWPi]
      _ = lam • (Pi *ᵥ x) := smul_mulVec_tensorPow _ _ _

/-- **本文 `eigenprojector_of_W_is_idempotent`**。 -/
theorem eigenprojector_of_W_is_idempotent (r : ℕ)
    (Fminus : HatFermiSetup (r + 2)) (lam : ℂ) :
    eigenprojectorOfW r Fminus lam * eigenprojectorOfW r Fminus lam =
      eigenprojectorOfW r Fminus lam := by
  let Pi := eigenprojectorOfW r Fminus lam
  let W := physicalSymTransferC (r + 2) Fminus.P.K1 Fminus.P.K2
  have hWPi : W * Pi = lam • Pi :=
    W_times_eigenprojector_is_lambda_times_eigenprojector r Fminus lam
  let b (j : Conf (r + 2)) : Conf (r + 2) → ℂ := fun i => Pi i j
  let columns : TensorPow (r + 2) := Matrix.of fun i j => b j i
  have hcolumns : columns = Pi := rfl
  have hWcol (j : Conf (r + 2)) : W *ᵥ b j = lam • b j := by
    ext k
    calc
      (W *ᵥ b j) k = (Matrix.of fun i j => (W *ᵥ b j) i) k j := rfl
      _ = (W * columns) k j := by
        simp only [Matrix.of_apply, Matrix.mul_apply, Matrix.mulVec_apply_eq_sum, columns, b]
      _ = (W * Pi) k j := by rw [hcolumns]
      _ = (lam • Pi) k j := congrArg (fun A : TensorPow (r + 2) => A k j) hWPi
      _ = lam * Pi k j := rfl
      _ = lam * b j k := rfl
      _ = (lam • b j) k := rfl
  have hfix (j : Conf (r + 2)) : b j = Pi *ᵥ b j :=
    eigenprojector_fixes_eigenvectors_of_W r Fminus lam (b j) (hWcol j)
  change Pi * Pi = Pi
  calc
    Pi * Pi = Pi * columns := by rw [hcolumns]
    _ = Matrix.of (fun i j => (Pi *ᵥ b j) i) := by
      ext i j
      simp only [Matrix.mul_apply, Matrix.mulVec_apply_eq_sum, Matrix.of_apply, columns, b]
    _ = Matrix.of (fun i j => b j i) := by
      ext i j
      exact congrArg (fun v : Conf (r + 2) → ℂ => v i) (hfix j).symm
    _ = Pi := by rw [← hcolumns]

end Ising2D

import Ising2D.EigenvalueProblem.FullSpectrumOfTransferMatrix.ClaimWOnWeightedJointEigenprojectors
import Ising2D.EigenvalueProblem.FullSpectrumOfTransferMatrix.ClaimMultiplicityBySectorWeights
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.ClaimTraceOfSumOverBinaryWords
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultAssociative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowDifferenceOfScalarMultiplesOfOneMatrix
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleByOne
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleIsAssociative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowZeroScalarMultipleAndMatrixSumCommutative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowIdentityScalarMultipleAndDifferenceOnVectors
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityAndScalarMultipleInTensorPowProduct
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultDistributesOverSum
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowZeroMatrixProductAndSumEquations
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimScalarMultipleOfZeroMatrix
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexOneIsMultiplicativeIdentity
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexTimesZeroIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexZeroTimesIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexMultiplicationIsCommutative
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexMultiplicationIsAssociative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatColumnwise

set_option maxHeartbeats 200000

namespace Ising2D

open Matrix

/-- **本文 `def_eigenprojector_of_W_by_sector_weights`**。 -/
noncomputable def eigenprojectorOfW (r : ℕ) (Fminus : HatFermiSetup (r + 2)) (lam : ℂ) :
    TensorPow (r + 2) :=
  let Fplus := checkFermiOf Fminus.P (by omega : r + 2 ≠ 0)
  let C : ℝ := (2 * Real.sinh (2 * Fminus.P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2)
  let gam := checkGam Fminus.P (r + 2)
  binaryWordMatrixSum_tensorPow (r + 1) (fun ε =>
    (plusSectorWeight Fplus (CheckFermi.finsetOfWord ε) *
      indicatorComplexValue lam
        ((checkLambda C gam (CheckFermi.finsetOfWord ε) : ℝ) : ℂ)) •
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
      _ = 0 := complex_zero_times_is_zero z
      _ = 0 * lam := (complex_zero_times_is_zero lam).symm
      _ = indicatorComplexValue lam z * lam := by rw [indicatorComplexValue_eq_zero h]

private theorem weighted_eigen_term {M : ℕ} (W Q : TensorPow M) (χ μ lam : ℂ)
    (h : W * (χ • Q) = (χ * μ) • Q) :
    W * ((χ * indicatorComplexValue lam μ) • Q) =
      lam • ((χ * indicatorComplexValue lam μ) • Q) := by
  let δ := indicatorComplexValue lam μ
  calc
    W * ((χ * δ) • Q) = W * ((δ * χ) • Q) := by
      rw [complex_multiplication_is_commutative δ χ]
    _ = W * (δ • (χ • Q)) := by rw [scalar_multiple_is_associative_tensorPow]
    _ = δ • (W * (χ • Q)) := mul_smul_matrix_tensorPow _ _ _
    _ = δ • ((χ * μ) • Q) := by rw [h]
    _ = (δ * (χ * μ)) • Q := scalar_multiple_is_associative_tensorPow _ _ _
    _ = (δ * (μ * χ)) • Q := by
      rw [complex_multiplication_is_commutative μ χ]
    _ = ((δ * μ) * χ) • Q := by
      rw [complex_multiplication_is_associative δ μ χ]
    _ = ((δ * lam) * χ) • Q := by rw [indicator_mul_value]
    _ = ((lam * δ) * χ) • Q := by
      rw [complex_multiplication_is_commutative lam δ]
    _ = (lam * (δ * χ)) • Q := by
      rw [complex_multiplication_is_associative lam δ χ]
    _ = (lam * (χ * δ)) • Q := by
      rw [complex_multiplication_is_commutative χ δ]
    _ = lam • ((χ * δ) • Q) := (scalar_multiple_is_associative_tensorPow _ _ _).symm

/-- **本文 `W_times_eigenprojector_is_lambda_times_eigenprojector`**。 -/
theorem W_times_eigenprojector_is_lambda_times_eigenprojector (r : ℕ)
    (Fminus : HatFermiSetup (r + 2)) (lam : ℂ) :
    physicalSymTransferC (r + 2) Fminus.P.K1 Fminus.P.K2 *
        eigenprojectorOfW r Fminus lam = lam • eigenprojectorOfW r Fminus lam := by
  let Fplus := checkFermiOf Fminus.P (by omega : r + 2 ≠ 0)
  let C : ℝ := (2 * Real.sinh (2 * Fminus.P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2)
  let gam := checkGam Fminus.P (r + 2)
  let W := physicalSymTransferC (r + 2) Fminus.P.K1 Fminus.P.K2
  let plusTerm : (Fin (r + 2) → Fin 2) → TensorPow (r + 2) := fun ε =>
    (plusSectorWeight Fplus (CheckFermi.finsetOfWord ε) *
      indicatorComplexValue lam
        ((checkLambda C gam (CheckFermi.finsetOfWord ε) : ℝ) : ℂ)) •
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
      _ = lam • X := by rw [identity_matrix_mul_tensorPow]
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
          ((2 * Real.sinh (2 * Fminus.P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2))
          (checkGam Fminus.P (r + 2))
          (CheckFermi.finsetOfWord ε))
        (fun ε => Fminus.minusLambda Fminus.P.K2 (HatFermiSetup.finsetOfBinWord ε))
        lam := by
  let Fplus := checkFermiOf Fminus.P (by omega : r + 2 ≠ 0)
  let C : ℝ := (2 * Real.sinh (2 * Fminus.P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2)
  let gam := checkGam Fminus.P (r + 2)
  let plusCoef : (Fin (r + 2) → Fin 2) → ℂ := fun ε =>
    plusSectorWeight Fplus (CheckFermi.finsetOfWord ε) *
      indicatorComplexValue lam
        ((checkLambda C gam (CheckFermi.finsetOfWord ε) : ℝ) : ℂ)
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
          rw [one_smul_tensorPow, one_smul_tensorPow]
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
          rw [complex_one_is_multiplicative_identity_left,
            complex_one_is_multiplicative_identity_left]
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
          simp only [complex_one_is_multiplicative_identity_right]

private def constantColumns {M : ℕ} (v : Conf M → ℂ) : TensorPow M :=
  fun i _ => v i

private theorem product_every_column {M : ℕ} (A : TensorPow M) (v : Conf M → ℂ)
    (i j : Conf M) :
    (A * constantColumns v) i j = (A *ᵥ v) i := rfl

private theorem product_column {M : ℕ} (A : TensorPow M) (v : Conf M → ℂ)
    (i : Conf M) :
    (A * constantColumns v) i default = (A *ᵥ v) i := by
  simp [Matrix.mul_apply, Matrix.mulVec, constantColumns, dotProduct]

private theorem matrix_mulVec_smul {M : ℕ} (a : ℂ) (A : TensorPow M)
    (v : Conf M → ℂ) : A *ᵥ (a • v) = a • (A *ᵥ v) := by
  have hcol : constantColumns (a • v) = a • constantColumns v := by
    ext i j
    rfl
  have h := mul_smul_matrix_tensorPow a A (constantColumns v)
  funext i
  calc
    (A *ᵥ (a • v)) i = (A * constantColumns (a • v)) i default :=
      (product_column A (a • v) i).symm
    _ = (A * (a • constantColumns v)) i default := by rw [hcol]
    _ = (a • (A * constantColumns v)) i default := by rw [h]
    _ = a * (A * constantColumns v) i default := rfl
    _ = a * (A *ᵥ v) i := by rw [product_column]
    _ = (a • (A *ᵥ v)) i := rfl

private theorem matrix_add_mulVec {M : ℕ} (A B : TensorPow M)
    (v : Conf M → ℂ) : (A + B) *ᵥ v = A *ᵥ v + B *ᵥ v := by
  have h := add_mul_matrix_tensorPow A B (constantColumns v)
  funext i
  calc
    ((A + B) *ᵥ v) i = ((A + B) * constantColumns v) i default :=
      (product_column (A + B) v i).symm
    _ = ((A * constantColumns v) + (B * constantColumns v)) i default :=
      congrArg (fun T : TensorPow M => T i default) h
    _ = (A *ᵥ v) i + (B *ᵥ v) i := by
      rw [Matrix.add_apply, product_column, product_column]
    _ = (A *ᵥ v + B *ᵥ v) i := rfl

private theorem binaryWordMatrixSum_mul_tensorPow {M : ℕ} (r : ℕ)
    (X : (Fin (r + 1) → Fin 2) → TensorPow M) (C : TensorPow M) :
    binaryWordMatrixSum_tensorPow r X * C =
      binaryWordMatrixSum_tensorPow r (fun ε => X ε * C) := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  apply numberedMatrix_injective hord hσ
  calc
    numberedMatrix σ (binaryWordMatrixSum_tensorPow r X * C) =
        binaryWordMatrixSum r (fun ε => numberedMatrix σ (X ε)) * numberedMatrix σ C := by
          rw [numberedMatrix_mul hord hσ, numberedMatrix_binaryWordMatrixSum]
    _ = binaryWordMatrixSum r (fun ε => numberedMatrix σ (X ε) * numberedMatrix σ C) :=
      binaryWordMatrixSum_mul r _ _
    _ = numberedMatrix σ (binaryWordMatrixSum_tensorPow r (fun ε => X ε * C)) := by
      rw [numberedMatrix_binaryWordMatrixSum]
      simp only [numberedMatrix_mul hord hσ]

/-- 本文 `eigenprojector_fixes_eigenvectors_of_W` の、和を各項の列ベクトルへ配り、
(P3) を各項へ入れ、和を戻す段。列ベクトルは、全ての列がそのベクトルである行列で表す。 -/
private theorem binaryWordMatrixSum_mulVec_congr {M : ℕ} (r : ℕ)
    (X Y : (Fin (r + 1) → Fin 2) → TensorPow M) (v : Conf M → ℂ)
    (h : ∀ ε, X ε *ᵥ v = Y ε *ᵥ v) :
    (binaryWordMatrixSum_tensorPow r X) *ᵥ v = (binaryWordMatrixSum_tensorPow r Y) *ᵥ v := by
  have hterm (ε : Fin (r + 1) → Fin 2) :
      X ε * constantColumns v = Y ε * constantColumns v := by
    ext i j
    calc
      (X ε * constantColumns v) i j = (X ε *ᵥ v) i := product_every_column _ v i j
      _ = (Y ε *ᵥ v) i := by rw [h ε]
      _ = (Y ε * constantColumns v) i j := (product_every_column _ v i j).symm
  have hsum : binaryWordMatrixSum_tensorPow r X * constantColumns v =
      binaryWordMatrixSum_tensorPow r Y * constantColumns v := by
    calc
      binaryWordMatrixSum_tensorPow r X * constantColumns v =
          binaryWordMatrixSum_tensorPow r (fun ε => X ε * constantColumns v) :=
        binaryWordMatrixSum_mul_tensorPow r X _
      _ = binaryWordMatrixSum_tensorPow r (fun ε => Y ε * constantColumns v) := by
        congr 1; funext ε; exact hterm ε
      _ = binaryWordMatrixSum_tensorPow r Y * constantColumns v :=
        (binaryWordMatrixSum_mul_tensorPow r Y _).symm
  funext i
  calc
    (binaryWordMatrixSum_tensorPow r X *ᵥ v) i =
        (binaryWordMatrixSum_tensorPow r X * constantColumns v) i default :=
      (product_column _ v i).symm
    _ = (binaryWordMatrixSum_tensorPow r Y * constantColumns v) i default :=
      congrArg (fun T : TensorPow M => T i default) hsum
    _ = (binaryWordMatrixSum_tensorPow r Y *ᵥ v) i := product_column _ v i

private theorem zero_matrix_mulVec {M : ℕ} (v : Conf M → ℂ) :
    (0 : TensorPow M) *ᵥ v = 0 := by
  have h := zero_matrix_mul_tensorPow (constantColumns v)
  funext i
  have hi := congrArg (fun T : TensorPow M => T i (default : Conf M)) h
  simpa [product_column] using hi

private theorem vector_smul_zero {M : ℕ} (a : ℂ) :
    a • (0 : Conf M → ℂ) = 0 := by
  have h := matrix_smul_zero_matrix (m := 1) (n := 1) a
  have h00 := congrArg (fun A : Matrix (Fin 1) (Fin 1) ℂ => A 0 0) h
  funext i
  exact h00

private theorem vector_smul_sub_smul {M : ℕ} (a b : ℂ) (v : Conf M → ℂ) :
    a • v - b • v = (a - b) • v := by
  have h := smul_sub_smul_tensorPow a b (constantColumns v)
  funext i
  have hi := congrArg (fun A : TensorPow M => A i (default : Conf M)) h
  simpa [constantColumns, Pi.smul_apply, Pi.sub_apply] using hi

private theorem vector_one_smul {M : ℕ} (v : Conf M → ℂ) :
    (1 : ℂ) • v = v := by
  have h := one_smul_tensorPow (constantColumns v)
  funext i
  have hi := congrArg (fun A : TensorPow M => A i (default : Conf M)) h
  exact hi

private theorem vector_smul_assoc {M : ℕ} (a b : ℂ) (v : Conf M → ℂ) :
    (a * b) • v = a • (b • v) := by
  have h := scalar_multiple_is_associative_tensorPow a b (constantColumns v)
  funext i
  have hi := congrArg (fun A : TensorPow M => A i (default : Conf M)) h
  simpa [constantColumns, Pi.smul_apply] using hi.symm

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
      _ = ((μ * χ) • Q) *ᵥ x := by rw [scalar_multiple_is_associative_tensorPow]
      _ = ((χ * μ) • Q) *ᵥ x := by
        congr 2
        exact complex_multiplication_is_commutative χ μ
      _ = ((χ • Q) * W) *ᵥ x := by rw [hQW]
      _ = (χ • Q) *ᵥ (W *ᵥ x) := mat_mult_associative_mulVec_tensorPow _ _ _
      _ = (χ • Q) *ᵥ (lam • x) := by rw [hWx]
      _ = lam • v := by
        change (χ • Q) *ᵥ (lam • x) = lam • ((χ • Q) *ᵥ x)
        exact matrix_mulVec_smul lam (χ • Q) x
  by_cases hμ : μ = lam
  · calc
      (χ • Q) *ᵥ x = ((χ * 1) • Q) *ᵥ x := by
        rw [complex_one_is_multiplicative_identity_right]
      _ = ((χ * indicatorComplexValue lam μ) • Q) *ᵥ x := by rw [indicatorComplexValue_eq_one hμ]
  · have hdiff : (μ - lam) • v = 0 := by
      calc
        (μ - lam) • v = μ • v - lam • v := (vector_smul_sub_smul μ lam v).symm
        _ = 0 := (vec_sub_eq_zero_iff_tensorPow _ _).2 hv
    have hv0 : v = 0 := by
      have hne : μ - lam ≠ 0 := sub_ne_zero.mpr hμ
      obtain ⟨invd, _, hinvd⟩ := complex_numbers_form_a_field.2.2.2.2 (μ - lam) hne
      calc
        v = (1 : ℂ) • v := (vector_one_smul v).symm
        _ = (invd * (μ - lam)) • v := by rw [hinvd]
        _ = invd • ((μ - lam) • v) := vector_smul_assoc invd (μ - lam) v
        _ = invd • (0 : Conf M → ℂ) := by rw [hdiff]
        _ = 0 := vector_smul_zero invd
    calc
      (χ • Q) *ᵥ x = v := rfl
      _ = 0 := hv0
      _ = (0 : TensorPow M) *ᵥ x := (zero_matrix_mulVec x).symm
      _ = ((0 : ℂ) • Q) *ᵥ x := by rw [zero_smul_tensorPow]
      _ = ((χ * 0) • Q) *ᵥ x := by rw [complex_times_zero_is_zero]
      _ = ((χ * indicatorComplexValue lam μ) • Q) *ᵥ x := by rw [indicatorComplexValue_eq_zero hμ]

/-- **本文 `eigenprojector_fixes_eigenvectors_of_W`**。 -/
theorem eigenprojector_fixes_eigenvectors_of_W (r : ℕ)
    (Fminus : HatFermiSetup (r + 2)) (lam : ℂ) (x : Conf (r + 2) → ℂ)
    (hWx : physicalSymTransferC (r + 2) Fminus.P.K1 Fminus.P.K2 *ᵥ x = lam • x) :
    x = eigenprojectorOfW r Fminus lam *ᵥ x := by
  let Fplus := checkFermiOf Fminus.P (by omega : r + 2 ≠ 0)
  let C : ℝ := (2 * Real.sinh (2 * Fminus.P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2)
  let gam := checkGam Fminus.P (r + 2)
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
        ((checkLambda C gam (CheckFermi.finsetOfWord ε) : ℝ) : ℂ)) •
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
    x = (1 : TensorPow (r + 2)) *ᵥ x :=
      (identity_matrix_mulVec_tensorPow x).symm
    _ = (binaryWordMatrixSum_tensorPow (r + 1) plusWeight +
          binaryWordMatrixSum_tensorPow (r + 1) minusWeight) *ᵥ x := by rw [hidentity]
    _ = (binaryWordMatrixSum_tensorPow (r + 1) plusWeight) *ᵥ x +
          (binaryWordMatrixSum_tensorPow (r + 1) minusWeight) *ᵥ x := matrix_add_mulVec _ _ _
    _ = (binaryWordMatrixSum_tensorPow (r + 1) plusTerm) *ᵥ x +
          (binaryWordMatrixSum_tensorPow (r + 1) minusWeight) *ᵥ x := by
          rw [binaryWordMatrixSum_mulVec_congr (r + 1) plusWeight plusTerm x hp]
    _ = (binaryWordMatrixSum_tensorPow (r + 1) plusTerm) *ᵥ x +
          (binaryWordMatrixSum_tensorPow (r + 1) minusTerm) *ᵥ x := by
          rw [binaryWordMatrixSum_mulVec_congr (r + 1) minusWeight minusTerm x hm]
    _ = (binaryWordMatrixSum_tensorPow (r + 1) plusTerm +
          binaryWordMatrixSum_tensorPow (r + 1) minusTerm) *ᵥ x := (matrix_add_mulVec _ _ _).symm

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
  have hcolumnwise (A : TensorPow (r + 2)) :
      A * columns = Matrix.of (fun i j => (A *ᵥ b j) i) :=
    mul_columns_tensorPow A columns _ b (by intro j k; rfl) (by intro i k; rfl)
  have hWcol (j : Conf (r + 2)) : W *ᵥ b j = lam • b j := by
    ext k
    calc
      (W *ᵥ b j) k = (Matrix.of fun i j => (W *ᵥ b j) i) k j := rfl
      _ = (W * columns) k j := by
        rw [hcolumnwise W]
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
    _ = Matrix.of (fun i j => (Pi *ᵥ b j) i) := hcolumnwise Pi
    _ = Matrix.of (fun i j => b j i) := by
      ext i j
      exact congrArg (fun v : Conf (r + 2) → ℂ => v i) (hfix j).symm
    _ = Pi := by rw [← hcolumns]

end Ising2D

/- 本文 `eigenvalues_of_V_minus` の固有値を尽くす部分。 -/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimEigenvaluesVMinusPreparations
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimConstantCOddSector
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultAssociative
import Ising2D.EigenvalueProblem.EigenvaluesOfVPlus.ClaimColVecEqQprojMulOfZero
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowIdentityScalarMultipleAndDifferenceOnVectors
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimScalarMultiplesOfOneMatrix
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimScalarMultipleOfZeroMatrix
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimScalarMultipleByOne
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleIsAssociative
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.DefinitionSumOverBinaryWords
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ComplexScalarVectorMatrixCalculationsByComponents

namespace Ising2D
open Matrix
namespace HatFermiSetup
variable {r : ℕ} (F : HatFermiSetup (r + 2))

/-- `Mat(2^M,ℂ)` と一列行列についての `identity_matrix_is_left_unit_of_mat_mult`。 -/
private theorem one_mul_column {M : ℕ} (x : Matrix (Conf M) (Fin 1) ℂ) :
    (1 : TensorPow M) * x = x := by
  ext i j
  have h := congrFun (identity_matrix_mulVec_tensorPow (fun k => x k 0)) i
  fin_cases j
  exact h

/-- 本文にブロックの無い補助: 行列と 1 列の行列の積を番号で読む。 -/
private theorem numberedColumn_mul {M n : ℕ} {σ : Fin n → Conf M}
    (hord : ∀ I : Conf M, ∃ k : Fin n, kroneckerNumbering I = finIndexToZZ n k)
    (hσ : ∀ k, kroneckerNumbering (σ k) = finIndexToZZ n k)
    (A : TensorPow M) (x : Matrix (Conf M) (Fin 1) ℂ) :
    numberedColumn σ (A * x) = numberedMatrix σ A * numberedColumn σ x := by
  apply Matrix.ext
  intro i k
  fin_cases k
  calc (numberedColumn σ (A * x)) i 0
      = (A *ᵥ fun I => x I 0) (σ i) := rfl
    _ = ∑ j : Fin n, A (σ i) (σ j) * x (σ j) 0 :=
      tensorPow_mulVec_apply_eq_mat_mult M n hord σ hσ A _ i
    _ = (numberedMatrix σ A * numberedColumn σ x) i 0 := by
      rw [matrix_mul_apply_sum]
      rfl

/-- 本文にブロックの無い補助: 語の上の行列の和を番号で読む。 -/
private theorem numberedMatrix_sum_binary {M n r : ℕ} (σ : Fin n → Conf M)
    (B : (Fin (r + 1) → Fin 2) → TensorPow M) :
    numberedMatrix σ (∑ ε, B ε) = ∑ ε, numberedMatrix σ (B ε) := by
  have hsum (s : Finset (Fin (r + 1) → Fin 2)) :
      numberedMatrix σ (s.sum B) = s.sum fun ε => numberedMatrix σ (B ε) := by
    induction s using Finset.induction_on with
    | empty => rw [Finset.sum_empty, Finset.sum_empty]; rfl
    | @insert ε s hε ih => rw [Finset.sum_insert hε, Finset.sum_insert hε, ← ih]; rfl
  exact hsum Finset.univ

/-- 一列行列についての `sum_over_binary_words_distributes_in_left_factor`。両辺を番号で読み、有限行列の具体版
`binaryWordMatrixSum_mul`（`m,n → 2^{M_col}`、`p → 1`）を引く。 -/
private theorem binaryWordSum_mul_column {M : ℕ} (r : ℕ) (B : (Fin (r + 1) → Fin 2) → TensorPow M)
    (x : Matrix (Conf M) (Fin 1) ℂ) :
    binaryWordMatrixSum_tensorPow r B * x = ∑ ε, B ε * x := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  rw [binaryWordMatrixSum_tensorPow_eq_sum]
  apply numberedColumn_injective hord hσ
  calc numberedColumn σ ((∑ ε, B ε) * x)
      = numberedMatrix σ (∑ ε, B ε) * numberedColumn σ x := numberedColumn_mul hord hσ _ _
    _ = binaryWordMatrixSum r (fun ε => numberedMatrix σ (B ε)) * numberedColumn σ x := by
        rw [numberedMatrix_sum_binary, binaryWordMatrixSum_eq_sum]
    _ = binaryWordMatrixSum r (fun ε => numberedMatrix σ (B ε) * numberedColumn σ x) :=
        binaryWordMatrixSum_mul r _ _
    _ = ∑ ε, numberedColumn σ (B ε * x) := by
        rw [binaryWordMatrixSum_eq_sum]
        exact Finset.sum_congr rfl fun ε _ => (numberedColumn_mul hord hσ (B ε) x).symm
    _ = numberedColumn σ (∑ ε, B ε * x) := (numberedColumn_sum σ _).symm

/-- `Mat(2^M,1,ℂ)` の `difference_of_scalar_multiples_of_one_matrix`。 -/
private theorem colVec_sub_smul {M : ℕ} (a b : ℂ) (v : Conf M → ℂ) :
    (a - b) • v = a • v - b • v := by
  let e := Fintype.equivFin (Conf M)
  let vν : Matrix (Fin (Fintype.card (Conf M))) (Fin 1) ℂ :=
    vecToColumn (fun j => v (e.symm j))
  funext i
  have hi := congrArg (fun B : Matrix (Fin (Fintype.card (Conf M))) (Fin 1) ℂ => B (e i) 0)
    (smul_sub_smul_matrix a b vν)
  simpa only [vν, vecToColumn, Matrix.sub_apply, Matrix.smul_apply,
    Pi.sub_apply, Pi.smul_apply, Equiv.symm_apply_apply] using hi.symm

/-- `Mat(2^M,1,ℂ)` の `scalar_multiple_by_one`。 -/
private theorem colVec_one_smul {M : ℕ} (v : Conf M → ℂ) : (1 : ℂ) • v = v := by
  let e := Fintype.equivFin (Conf M)
  let vν : Matrix (Fin (Fintype.card (Conf M))) (Fin 1) ℂ :=
    vecToColumn (fun j => v (e.symm j))
  funext i
  have hi := congrArg (fun B : Matrix (Fin (Fintype.card (Conf M))) (Fin 1) ℂ => B (e i) 0)
    (matrix_one_smul vν)
  simpa only [vν, vecToColumn, Matrix.smul_apply, Pi.smul_apply,
    Equiv.symm_apply_apply] using hi

/-- `Mat(2^M,1,ℂ)` の `scalar_multiple_is_associative`。 -/
private theorem colVec_smul_assoc {M : ℕ} (a b : ℂ) (v : Conf M → ℂ) :
    (a * b) • v = a • (b • v) := by
  exact (scalar_multiple_is_associative_confVec a b v).symm

/-- `Mat(2^M,1,ℂ)` の `scalar_multiple_of_zero_matrix`。 -/
private theorem colVec_smul_zero {M : ℕ} (a : ℂ) :
    a • (0 : Conf M → ℂ) = 0 := by
  let e := Fintype.equivFin (Conf M)
  funext i
  have hi := congrArg (fun B : Matrix (Fin (Fintype.card (Conf M))) (Fin 1) ℂ => B (e i) 0)
    (matrix_smul_zero_matrix (m := Fintype.card (Conf M)) (n := 1) a)
  simpa only [Matrix.smul_apply, Pi.smul_apply, Pi.zero_apply,
    matrix_zero_apply] using hi

/-- 定数係数を代入した本文の左右の固有値等式。 -/
theorem eigenvalues_VMinus (K1 : ℝ) {K2 : ℝ} (hK2 : 0 < K2) {c : ℂ}
    (hcne : c ≠ 0) (hVeq : VMinusOfTransfer (r + 2) K1 K2 = c • F.Vprime)
    (T : Finset (HatIdx (r + 2))) :
    VMinusOfTransfer (r + 2) K1 K2 * F.Qproj T = ((F.minusLambda K2 T : ℝ) : ℂ) • F.Qproj T ∧
    F.Qproj T * VMinusOfTransfer (r + 2) K1 K2 = ((F.minusLambda K2 T : ℝ) : ℂ) • F.Qproj T := by
  have hc := constant_c_value_odd_sector_of_eq F K1 hK2 hcne hVeq
  have hPref : VMinusOfTransfer (r + 2) K1 K2 =
      ((((2 * Real.sinh (2 * K2)) ^ (((r + 2 : ℕ) : ℝ) / 2) : ℝ) : ℂ)) • F.Vprime := by
    rw [hVeq, hc]
  exact F.eigenvalues_VMinus_of_prefactor K1 K2 hPref T

/-- 本文の固有ベクトルへ左から射影を掛ける5行。 -/
theorem minusLambda_smul_Qproj_mulVec_of_eigenvalue (K1 : ℝ) {K2 : ℝ} (hK2 : 0 < K2)
    {c : ℂ} (hcne : c ≠ 0) (hVeq : VMinusOfTransfer (r + 2) K1 K2 = c • F.Vprime)
    {lam : ℂ} {x : Conf (r + 2) → ℂ}
    (hx : (VMinusOfTransfer (r + 2) K1 K2).mulVec x = lam • x)
    (T : Finset (HatIdx (r + 2))) :
    ((F.minusLambda K2 T : ℝ) : ℂ) • (F.Qproj T).mulVec x = lam • (F.Qproj T).mulVec x :=
  calc ((F.minusLambda K2 T : ℝ) : ℂ) • (F.Qproj T).mulVec x
      = (((F.minusLambda K2 T : ℝ) : ℂ) • F.Qproj T).mulVec x :=
          (smul_mulVec_tensorPow _ _ _).symm
    _ = (F.Qproj T * VMinusOfTransfer (r + 2) K1 K2).mulVec x := by
          rw [(F.eigenvalues_VMinus K1 hK2 hcne hVeq T).2]
    _ = (F.Qproj T).mulVec ((VMinusOfTransfer (r + 2) K1 K2).mulVec x) :=
          mat_mult_associative_mulVec_tensorPow _ _ _
    _ = (F.Qproj T).mulVec (lam • x) := by rw [hx]
    _ = lam • (F.Qproj T).mulVec x := by
          ext i
          change (∑ j, F.Qproj T i j * (lam * x j)) =
            lam * (∑ j, F.Qproj T i j * x j)
          rw [complex_mul_finset_sum_by_components]
          apply Finset.sum_congr rfl
          intro j _
          complex_by_components

/-- 本文の `Λ̂_ε ≠ λ` なら `Q̂_εx=0` の鎖。 -/
theorem Qproj_mulVec_eq_zero_of_ne_eigenvalue (K1 : ℝ) {K2 : ℝ} (hK2 : 0 < K2)
    {c : ℂ} (hcne : c ≠ 0) (hVeq : VMinusOfTransfer (r + 2) K1 K2 = c • F.Vprime)
    {lam : ℂ} {x : Conf (r + 2) → ℂ}
    (hx : (VMinusOfTransfer (r + 2) K1 K2).mulVec x = lam • x)
    {T : Finset (HatIdx (r + 2))} (hne : ((F.minusLambda K2 T : ℝ) : ℂ) ≠ lam) :
    (F.Qproj T).mulVec x = 0 := by
  have hchain := F.minusLambda_smul_Qproj_mulVec_of_eigenvalue K1 hK2 hcne hVeq hx T
  set a : ℂ := ((F.minusLambda K2 T : ℝ) : ℂ)
  set v : Conf (r + 2) → ℂ := (F.Qproj T).mulVec x
  set d : ℂ := a - lam with hd_def
  have hd : d ≠ 0 := by
    intro h0
    apply hne
    calc a = (a - lam) + lam := by complex_by_components
      _ = 0 + lam := by rw [← hd_def, h0]
      _ = lam + 0 := complex_numbers_form_a_field_add_comm 0 lam
      _ = lam := complex_numbers_form_a_field_add_zero lam
  have hdv : d • v = 0 :=
    calc d • v = (a - lam) • v := by rw [hd_def]
      _ = a • v - lam • v := colVec_sub_smul a lam v
      _ = lam • v - lam • v := by rw [hchain]
      _ = 0 := by
        let e := Fintype.equivFin (Conf (r + 2))
        let vν : Matrix (Fin (Fintype.card (Conf (r + 2)))) (Fin 1) ℂ :=
          vecToColumn (fun j => (lam • v) (e.symm j))
        have hz := (matrix_sub_eq_zero_iff vν vν).mpr rfl
        funext i
        have hi := congrArg
          (fun B : Matrix (Fin (Fintype.card (Conf (r + 2)))) (Fin 1) ℂ => B (e i) 0) hz
        simpa only [vν, vecToColumn, Matrix.sub_apply, Pi.sub_apply,
          Pi.zero_apply, matrix_zero_apply, Equiv.symm_apply_apply] using hi
  calc v = (1 : ℂ) • v := (colVec_one_smul v).symm
    _ = (d⁻¹ * d) • v := by rw [complex_inv_mul_cancel _ hd]
    _ = d⁻¹ • (d • v) := colVec_smul_assoc d⁻¹ d v
    _ = d⁻¹ • (0 : Conf (r + 2) → ℂ) := by rw [hdv]
    _ = 0 := colVec_smul_zero d⁻¹

/-- 本文の `x = Q̂_{(1,…,1)}x` の5行のうち、最後の零を除く4行。 -/
theorem colVec_eq_Qproj_mul_of_zero
    (x : Matrix (Conf (r + 2)) (Fin 1) ℂ)
    (hzero : ∀ ε, ε ≠ (fun _ => 1) → F.Qproj (finsetOfBinWord ε) * x = 0) :
    x = F.Qproj (finsetOfBinWord (fun _ => 1)) * x :=
  calc x
      = (1 : TensorPow (r + 2)) * x := (one_mul_column x).symm
    _ = binaryWordMatrixSum_tensorPow (r + 1) (fun ε => F.Qproj (finsetOfBinWord ε)) * x := by
          rw [← F.sum_Qproj_eq_binWordSum, F.sum_Qproj]
    _ = (∑ ε : Fin (r + 2) → Fin 2, F.Qproj (finsetOfBinWord ε)) * x := by
          rw [binaryWordMatrixSum_tensorPow_eq_sum]
    _ = ∑ ε : Fin (r + 2) → Fin 2, F.Qproj (finsetOfBinWord ε) * x := by
          have h := binaryWordSum_mul_column (r + 1)
            (fun ε => F.Qproj (finsetOfBinWord ε)) x
          rw [binaryWordMatrixSum_tensorPow_eq_sum] at h
          exact h
    _ = F.Qproj (finsetOfBinWord (fun _ => 1)) * x := by
          obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering (r + 2)
          apply numberedColumn_injective hord hσ
          calc numberedColumn σ (∑ ε : Fin (r + 2) → Fin 2, F.Qproj (finsetOfBinWord ε) * x)
              = binaryWordMatrixSum (r + 1) (fun ε => numberedColumn σ (F.Qproj (finsetOfBinWord ε) * x)) := by
                rw [numberedColumn_sum, binaryWordMatrixSum_eq_sum]
            _ = numberedColumn σ (F.Qproj (finsetOfBinWord (fun _ => 1)) * x) :=
                binaryWordMatrixSum_eq_of_eq_zero (r + 1) (fun _ => 1) _ (fun ε h => by rw [hzero ε h]; rfl)

/-- 本文の、固有値がすべてある二進語の値に等しいこと。 -/
theorem exists_minusLambda_eq_of_eigenvalue (K1 : ℝ) {K2 : ℝ} (hK2 : 0 < K2)
    {c : ℂ} (hcne : c ≠ 0) (hVeq : VMinusOfTransfer (r + 2) K1 K2 = c • F.Vprime)
    {lam : ℂ} (hlam : IsEigenvalue (VMinusOfTransfer (r + 2) K1 K2) lam) :
    ∃ T : Finset (HatIdx (r + 2)), ((F.minusLambda K2 T : ℝ) : ℂ) = lam := by
  obtain ⟨x, hx0, hx⟩ := hlam
  by_contra hall
  push Not at hall
  have hz : ∀ T : Finset (HatIdx (r + 2)), (F.Qproj T).mulVec x = 0 :=
    fun T => F.Qproj_mulVec_eq_zero_of_ne_eigenvalue K1 hK2 hcne hVeq hx (hall T)
  have hε₀ : finsetOfBinWord (fun _ : Fin (r + 2) => (1 : Fin 2)) =
      (Finset.univ : Finset (HatIdx (r + 2))) := by
    ext i
    obtain ⟨j, rfl⟩ := hatIdxOfFin_surjective i
    rw [hatIdxOfFin_mem_finsetOfBinWord]
    simp
  apply hx0
  apply Matrix.replicateCol_injective (ι := Fin 1)
  calc Matrix.replicateCol (Fin 1) x
      = F.Qproj (finsetOfBinWord (fun _ => 1)) * Matrix.replicateCol (Fin 1) x := by
          refine F.colVec_eq_Qproj_mul_of_zero _ (fun ε _ => ?_)
          rw [← Matrix.replicateCol_mulVec, hz _]
          ext a b
          simp
    _ = Matrix.replicateCol (Fin 1) ((F.Qproj Finset.univ).mulVec x) := by
          rw [hε₀, Matrix.replicateCol_mulVec]
    _ = Matrix.replicateCol (Fin 1) (0 : Conf (r + 2) → ℂ) := by rw [hz Finset.univ]

end HatFermiSetup
end Ising2D

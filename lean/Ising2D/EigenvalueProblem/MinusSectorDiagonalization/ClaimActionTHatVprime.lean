/-
本文 `action_of_T_hat_Vprime_on_hat_psi` の具体版。
Step 1・1′ は反交換関係から一項の交換子を計算し、Step 2・2′ は
有限和のうち一致する添字だけを残す。指数共役の Step 3〜6 は
複素行列の級数で示した `matExp_conj_eigen` を使う。
-/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.DefinitionHatVprime
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowCommutatorViaAnticommutators
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimFiniteSumOfMatricesWithSingleNonzeroTerm
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimActionTCheckVprime
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimPeriodicityOfHatFermi
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimComplexExpOfRealArgument
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarIdentityCommutes
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityAndScalarMultipleInTensorPowProduct
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowFiniteSumOfMatricesDistributes
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleDistributesOverMatrixDifference
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatrixDifferenceZeroIffEqual
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowDifferenceIsSumWithNegation
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultDistributesOverSum
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimNegationFactorsOutOfTensorPowProduct
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimDoubleNegationAndReversedDifferenceInCC
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimNegationInProductAndNegationPlusSelfInCC
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexZeroPlusIsOriginal
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowZeroMatrixPlusMatrixAndRightZero
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowAddAndSubtractZeroMatrix
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowZeroScalarMultipleAndMatrixSumCommutative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleByOne
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleOfNegatedMatrix
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleIsAssociative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowFiniteSumOfNegatedMatrices
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimFiniteSumOfMatricesEntrywise
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimMatMultDistributesOverSum
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimScalarMultipleOfZeroMatrix
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowNegationIsScalarMultipleByMinusOne
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesProduct
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealMinusOneTimesIsNegation

namespace Ising2D
namespace HatFermiSetup

variable {M : ℕ} (F : HatFermiSetup M)

private theorem sum_mul_right_hat (W : TensorPow M) (X : HatIdx M → TensorPow M)
    (hM : 2 ≤ M) : (∑ i : HatIdx M, X i) * W = ∑ i : HatIdx M, X i * W := by
  have hcard : Fintype.card (HatIdx M) ≠ 0 := by rw [HatIdx.card]; omega
  obtain ⟨m, hm⟩ := Nat.exists_eq_succ_of_ne_zero hcard
  let e : HatIdx M ≃ Fin (m + 1) := (Fintype.equivFin _).trans (finCongr hm)
  calc
    (∑ i : HatIdx M, X i) * W
        = (∑ j : Fin (m + 1), X (e.symm j)) * W := by
            rw [(e.symm.sum_comp X).symm]
    _ = ∑ j : Fin (m + 1), X (e.symm j) * W :=
          finite_sum_mul_of_matrices_tensorPow W m _
    _ = ∑ i : HatIdx M, X i * W := e.symm.sum_comp (fun i => X i * W)

private theorem mul_sum_right_hat (W : TensorPow M) (X : HatIdx M → TensorPow M)
    (hM : 2 ≤ M) : W * (∑ i : HatIdx M, X i) = ∑ i : HatIdx M, W * X i := by
  have hcard : Fintype.card (HatIdx M) ≠ 0 := by rw [HatIdx.card]; omega
  obtain ⟨m, hm⟩ := Nat.exists_eq_succ_of_ne_zero hcard
  let e : HatIdx M ≃ Fin (m + 1) := (Fintype.equivFin _).trans (finCongr hm)
  calc
    W * (∑ i : HatIdx M, X i)
        = W * (∑ j : Fin (m + 1), X (e.symm j)) := by
            rw [(e.symm.sum_comp X).symm]
    _ = ∑ j : Fin (m + 1), W * X (e.symm j) :=
          mul_finite_sum_of_matrices_tensorPow W m _
    _ = ∑ i : HatIdx M, W * X i := e.symm.sum_comp (fun i => W * X i)

private theorem sub_mul_right (A B C : TensorPow M) :
    (A - B) * C = A * C - B * C := by
  calc
    (A - B) * C = (A + -B) * C := by rw [sub_eq_add_neg_tensorPow]
    _ = A * C + (-B) * C := add_mul_matrix_tensorPow _ _ _
    _ = A * C + -(B * C) := by rw [neg_mul_matrix_tensorPow]
    _ = A * C - B * C := (sub_eq_add_neg_tensorPow _ _).symm

private theorem mul_sub_right (A B C : TensorPow M) :
    C * (A - B) = C * A - C * B := by
  calc
    C * (A - B) = C * (A + -B) := by rw [sub_eq_add_neg_tensorPow]
    _ = C * A + C * (-B) := mul_add_matrix_tensorPow _ _ _
    _ = C * A + -(C * B) := by rw [mul_neg_matrix_tensorPow]
    _ = C * A - C * B := (sub_eq_add_neg_tensorPow _ _).symm

private theorem sub_sub_cancel_right (A B C : TensorPow M) :
    (A - B) - (C - B) = A - C := by
  ext k l
  simp only [tensorPow_sub_apply]
  calc
    (A k l - B k l) - (C k l - B k l)
        = (A k l - B k l) + -(C k l - B k l) := sub_eq_add_neg _ _
    _ = (A k l - B k l) + (B k l - C k l) := by
          rw [complex_reversed_difference (C k l) (B k l)]
    _ = (A k l + -B k l) + (B k l + -C k l) := by simp only [sub_eq_add_neg]
    _ = A k l + (-B k l + (B k l + -C k l)) :=
          complex_numbers_form_a_field_add_assoc _ _ _
    _ = A k l + ((-B k l + B k l) + -C k l) := by
          exact congrArg (fun z : ℂ => A k l + z)
            (complex_numbers_form_a_field_add_assoc _ _ _).symm
    _ = A k l + (0 + -C k l) := by rw [neg_add_self_complex]
    _ = A k l + -C k l := by rw [complex_zero_plus_is_original]
    _ = A k l - C k l := by rw [sub_eq_add_neg]

private theorem sum_add_fin_tensorPow (r : ℕ)
    (X Y : Fin (r + 1) → TensorPow M) :
    (∑ j : Fin (r + 1), (X j + Y j : TensorPow M)) =
      (∑ j : Fin (r + 1), X j) + (∑ j : Fin (r + 1), Y j) := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  apply numberedMatrix_injective hord hσ
  rw [numberedMatrix_finite_sum, numberedMatrix_add,
    numberedMatrix_finite_sum, numberedMatrix_finite_sum]
  apply Matrix.ext
  intro i k
  calc (∑ j : Fin (r + 1), numberedMatrix σ (X j + Y j)) i k
      = ∑ j, (numberedMatrix σ (X j + Y j)) i k :=
        finite_sum_of_matrices_entrywise r _ i k
    _ = ∑ j : Fin (r + 1),
        ((numberedMatrix σ (X j)) i k + (numberedMatrix σ (Y j)) i k : ℂ) := by
        simp only [numberedMatrix_add, matrix_sum_apply]
    _ = (∑ j, (numberedMatrix σ (X j)) i k) +
        (∑ j, (numberedMatrix σ (Y j)) i k) :=
          finite_sum_of_complex_sums (r + 1) _ _
    _ = (∑ j, numberedMatrix σ (X j)) i k +
        (∑ j, numberedMatrix σ (Y j)) i k := by
          rw [finite_sum_of_matrices_entrywise r, finite_sum_of_matrices_entrywise r]
    _ = ((∑ j, numberedMatrix σ (X j)) +
        (∑ j, numberedMatrix σ (Y j))) i k :=
          (matrix_sum_apply _ _ _ _).symm

private theorem sum_sub_hat (X Y : HatIdx M → TensorPow M) (hM : 2 ≤ M) :
    (∑ i : HatIdx M, (X i - Y i : TensorPow M)) = (∑ i, X i) - (∑ i, Y i) := by
  have hcard : Fintype.card (HatIdx M) ≠ 0 := by rw [HatIdx.card]; omega
  obtain ⟨r, hr⟩ := Nat.exists_eq_succ_of_ne_zero hcard
  let e : HatIdx M ≃ Fin (r + 1) := (Fintype.equivFin _).trans (finCongr hr)
  calc (∑ i : HatIdx M, (X i - Y i : TensorPow M))
      = ∑ j : Fin (r + 1), (X (e.symm j) - Y (e.symm j) : TensorPow M) := by
          rw [(e.symm.sum_comp (fun i => X i - Y i)).symm]
    _ = ∑ j : Fin (r + 1), (X (e.symm j) + -Y (e.symm j) : TensorPow M) := by
          simp_rw [sub_eq_add_neg_tensorPow]
    _ = (∑ j : Fin (r + 1), X (e.symm j)) +
        (∑ j : Fin (r + 1), -Y (e.symm j)) :=
          sum_add_fin_tensorPow r _ _
    _ = (∑ j : Fin (r + 1), X (e.symm j)) -
        (∑ j : Fin (r + 1), Y (e.symm j)) := by
          rw [neg_finite_sum_tensorPow r]
          exact (sub_eq_add_neg_tensorPow _ _).symm
    _ = (∑ i, X i) - (∑ i, Y i) := by
          rw [e.symm.sum_comp X, e.symm.sum_comp Y]

private theorem smul_zero_tensorPow_from_matrix (a : ℂ) :
    a • (0 : TensorPow M) = 0 := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  apply numberedMatrix_injective hord hσ
  rw [numberedMatrix_smul]
  change a • (0 : Matrix (Fin n) (Fin n) ℂ) = 0
  exact matrix_smul_zero_matrix a

/-- 本文の準備 5: `[X̂,W]` を各数演算子との交換子の和へ展開する。 -/
theorem lie_Xop_eq_sum (W : TensorPow M) :
    F.Xop * W - W * F.Xop =
      ∑ i : HatIdx M, ((hatEpsilon F.P M i.1 : ℝ) : ℂ) •
        ((F.nOp i * W) - (W * F.nOp i)) := by
  let U : TensorPow M := (1 / 2 : ℂ) • 1
  have hUW : U * W = W * U := by
    exact (matrix_sub_eq_zero_iff_tensorPow _ _).1
      (scalar_identity_commutes_tensorPow (1 / 2 : ℂ) W)
  have hterm (c : ℂ) (A : TensorPow M) :
      (c • (A - U)) * W - W * (c • (A - U)) = c • (A * W - W * A) := by
    calc
      (c • (A - U)) * W - W * (c • (A - U))
          = c • ((A - U) * W) - c • (W * (A - U)) := by
              rw [smul_mul_matrix_tensorPow, mul_smul_matrix_tensorPow]
      _ = c • (((A - U) * W) - (W * (A - U))) := (smul_sub_tensorPow c _ _).symm
      _ = c • ((A * W - U * W) - (W * A - W * U)) := by
            rw [sub_mul_right, mul_sub_right]
      _ = c • ((A * W - U * W) - (W * A - U * W)) := by rw [hUW]
      _ = c • (A * W - W * A) := by rw [sub_sub_cancel_right]
  unfold Xop
  rw [sum_mul_right_hat W _ F.hM, mul_sum_right_hat W _ F.hM,
    ← sum_sub_hat _ _ F.hM]
  apply Finset.sum_congr rfl
  intro i _
  exact hterm _ _

/-- 本文 Step 1: `[ψ̂_ν† ψ̂_{ν̄}, ψ̂_μ†] = δ_{νμ} ψ̂_ν†`。 -/
theorem lie_nOp_psiDag (i k : HatIdx M) :
    F.nOp i * F.cre k - F.cre k * F.nOp i =
      (if i = k then (1 : ℂ) else 0) • F.cre i := by
  have hdelta : (integerMomentumConjugateIndex M i.1 = integerMomentumConjugateIndex M k.1) ↔ i = k := by
    constructor
    · intro h
      exact Subtype.ext ((hatConjIdx_injective M) (Subtype.ext h) |> congrArg Subtype.val)
    · intro h
      rw [h]
  have hca : F.ann i * F.cre k + F.cre k * F.ann i =
      (if i = k then (1 : ℂ) else 0) • (1 : TensorPow M) := by
    have h := F.hca k.1 (hatConjIdx M i).1 (HatIdx.prop' k) (HatIdx.prop' (hatConjIdx M i))
    simp only [ann, cre] at *
    rw [add_comm_tensorPow] at h
    exact h.trans (by rw [hatConjIdx_val, if_congr hdelta rfl rfl])
  have hcc : F.cre i * F.cre k + F.cre k * F.cre i = 0 :=
    F.hcc i.1 k.1 (HatIdx.prop' i) (HatIdx.prop' k)
  calc
    F.nOp i * F.cre k - F.cre k * F.nOp i
        = F.cre i * (F.ann i * F.cre k + F.cre k * F.ann i) -
          (F.cre i * F.cre k + F.cre k * F.cre i) * F.ann i := by
            exact matComm_mul_eq_matAcomm_sub_matAcomm_tensorPow _ _ _
    _ = F.cre i * ((if i = k then (1 : ℂ) else 0) • (1 : TensorPow M)) - 0 * F.ann i := by
          rw [hca, hcc]
    _ = (if i = k then (1 : ℂ) else 0) • F.cre i := by
          rw [zero_matrix_mul_tensorPow, matrix_sub_zero_matrix_tensorPow,
            mul_smul_matrix_tensorPow, mul_identity_matrix_tensorPow]

/-- 本文 Step 1′: `[ψ̂_ν† ψ̂_{ν̄}, ψ̂_μ] = -δ_{ν,μ̄} ψ̂_{ν̄}`。 -/
theorem lie_nOp_psi (i k : HatIdx M) :
    F.nOp i * F.psi k.1 - F.psi k.1 * F.nOp i =
      -((if i = hatConjIdx M k then (1 : ℂ) else 0) • F.ann i) := by
  have haa : F.ann i * F.psi k.1 + F.psi k.1 * F.ann i = 0 :=
    F.haa (hatConjIdx M i).1 k.1 (HatIdx.prop' (hatConjIdx M i)) (HatIdx.prop' k)
  have hca : F.cre i * F.psi k.1 + F.psi k.1 * F.cre i =
      (if i = hatConjIdx M k then (1 : ℂ) else 0) • (1 : TensorPow M) := by
    have h := F.hca i.1 k.1 (HatIdx.prop' i) (HatIdx.prop' k)
    have hiff : k.1 = integerMomentumConjugateIndex M i.1 ↔ i = hatConjIdx M k := by
      constructor
      · intro hki
        have heq : k = hatConjIdx M i := Subtype.ext hki
        calc i = hatConjIdx M (hatConjIdx M i) := (hatConjIdx_involutive M i).symm
          _ = hatConjIdx M k := by rw [← heq]
      · intro h
        have heq : k = hatConjIdx M i := by
          calc k = hatConjIdx M (hatConjIdx M k) := (hatConjIdx_involutive M k).symm
            _ = hatConjIdx M i := by rw [h]
        exact congrArg Subtype.val heq
    exact h.trans (by rw [if_congr hiff rfl rfl])
  calc
    F.nOp i * F.psi k.1 - F.psi k.1 * F.nOp i
        = F.cre i * (F.ann i * F.psi k.1 + F.psi k.1 * F.ann i) -
          (F.cre i * F.psi k.1 + F.psi k.1 * F.cre i) * F.ann i := by
            exact matComm_mul_eq_matAcomm_sub_matAcomm_tensorPow _ _ _
    _ = F.cre i * 0 - ((if i = hatConjIdx M k then (1 : ℂ) else 0) • (1 : TensorPow M)) * F.ann i := by
          rw [haa, hca]
    _ = -((if i = hatConjIdx M k then (1 : ℂ) else 0) • F.ann i) := by
          rw [zero_matrix_is_right_zero_tensorPow, smul_mul_matrix_tensorPow,
            identity_matrix_mul_tensorPow]
          rw [sub_eq_add_neg_tensorPow, zero_matrix_plus_matrix_tensorPow]

/-- 本文 Step 2: `[X̂, ψ̂_μ†] = ε̂_μ ψ̂_μ†`。 -/
theorem lie_Xop_psiDag (k : HatIdx M) :
    F.Xop * F.cre k - F.cre k * F.Xop =
      ((hatEpsilon F.P M k.1 : ℝ) : ℂ) • F.cre k := by
  rw [F.lie_Xop_eq_sum]
  simp_rw [F.lie_nOp_psiDag]
  have hsingle := finite_sum_of_matrices_with_single_nonzero_term
    (fun i : HatIdx M => ((hatEpsilon F.P M i.1 : ℝ) : ℂ) •
      ((if i = k then (1 : ℂ) else 0) • F.cre i)) k
    (by
      intro i hik
      rw [if_neg hik, zero_smul_tensorPow, smul_zero_tensorPow_from_matrix])
  rw [hsingle]
  rw [if_pos rfl, one_smul_tensorPow]

/-- `periodicity_of_hat_fermi` から得る `ε̂_{μ̄} = ε̂_μ`。 -/
theorem hatEpsilon_conj (k : HatIdx M) :
    hatEpsilon F.P M (hatConjIdx M k).1 = hatEpsilon F.P M k.1 := by
  by_cases hzero : k.1 = (M : ℤ)
  · change hatEpsilon F.P M (integerMomentumConjugateIndex M k.1) =
        hatEpsilon F.P M k.1
    rw [hzero, integerMomentumConjugateIndex_zero]
  · have hnonzero : IntegerMomentumNonzeroIndex M k.1 := by
      have h := HatIdx.prop' k
      exact ⟨h.1, by have := h.2; omega⟩
    have hconj : IntegerMomentumNonzeroIndex M (hatConjIdx M k).1 :=
      integerMomentumConjugateIndex_nonzero hnonzero
    rw [hatEpsilon_of_nonzero F.P hconj, hatEpsilon_of_nonzero F.P hnonzero]
    exact (periodicity_of_hat_fermi F.P M F.hM (HatIdx.prop' k)).2.2.2

/-- 本文 Step 2′: `[X̂, ψ̂_μ] = -ε̂_μ ψ̂_μ`。 -/
theorem lie_Xop_psi (k : HatIdx M) :
    F.Xop * F.psi k.1 - F.psi k.1 * F.Xop =
      (-((hatEpsilon F.P M k.1 : ℝ) : ℂ)) • F.psi k.1 := by
  rw [F.lie_Xop_eq_sum]
  simp_rw [F.lie_nOp_psi]
  have hsingle := finite_sum_of_matrices_with_single_nonzero_term
    (fun i : HatIdx M => ((hatEpsilon F.P M i.1 : ℝ) : ℂ) •
      (-((if i = hatConjIdx M k then (1 : ℂ) else 0) • F.ann i)))
    (hatConjIdx M k)
    (by
      intro i hik
      calc ((hatEpsilon F.P M i.1 : ℝ) : ℂ) •
            (-((if i = hatConjIdx M k then (1 : ℂ) else 0) • F.ann i))
          = ((hatEpsilon F.P M i.1 : ℝ) : ℂ) •
              (-((0 : ℂ) • F.ann i)) := by rw [if_neg hik]
        _ = ((hatEpsilon F.P M i.1 : ℝ) : ℂ) • (-(0 : TensorPow M)) := by
              rw [zero_smul_tensorPow]
        _ = ((hatEpsilon F.P M i.1 : ℝ) : ℂ) •
              ((-1 : ℂ) • (0 : TensorPow M)) := by
              rw [← neg_eq_neg_one_smul_tensorPow]
        _ = ((hatEpsilon F.P M i.1 : ℝ) : ℂ) • (0 : TensorPow M) := by
              rw [smul_zero_tensorPow_from_matrix]
        _ = 0 := smul_zero_tensorPow_from_matrix _)
  rw [hsingle, if_pos rfl, one_smul_tensorPow]
  simp only [ann]
  rw [F.hatEpsilon_conj k, hatConjIdx_involutive M k]
  calc ((hatEpsilon F.P M k.1 : ℝ) : ℂ) • (-F.psi k.1)
      = -(((hatEpsilon F.P M k.1 : ℝ) : ℂ) • F.psi k.1) :=
        smul_neg_matrix_tensorPow _ _
    _ = (-1 : ℂ) • (((hatEpsilon F.P M k.1 : ℝ) : ℂ) • F.psi k.1) :=
        neg_eq_neg_one_smul_tensorPow _
    _ = ((-1 : ℂ) * ((hatEpsilon F.P M k.1 : ℝ) : ℂ)) • F.psi k.1 :=
        scalar_multiple_is_associative_tensorPow _ _ _
    _ = (-((hatEpsilon F.P M k.1 : ℝ) : ℂ)) • F.psi k.1 := by
        have hneg : (-1 : ℂ) * ((hatEpsilon F.P M k.1 : ℝ) : ℂ) =
            -((hatEpsilon F.P M k.1 : ℝ) : ℂ) := by
          have hone : ((-1 : ℝ) : ℂ) = -1 :=
            ((complex_neg_eq_ofReal_neg_one_mul 1).trans
              (complex_numbers_form_a_field_mul_one _)).symm
          calc (-1 : ℂ) * ((hatEpsilon F.P M k.1 : ℝ) : ℂ)
              = ((-1 : ℝ) : ℂ) * ((hatEpsilon F.P M k.1 : ℝ) : ℂ) := by rw [hone]
            _ = -((hatEpsilon F.P M k.1 : ℝ) : ℂ) := (complex_neg_eq_ofReal_neg_one_mul _).symm
        rw [hneg]

/-- 本文の結論: `T_{(V̂′)}` の二つの作用を符号つき `ε̂_μ` で表す。 -/
theorem TVprime_psi_pair (k : HatIdx M) :
    TConj F.VprimeUnits (F.psiDag k.1) =
        ((Real.exp (hatEpsilon F.P M k.1) : ℝ) : ℂ) • F.psiDag k.1 ∧
    TConj F.VprimeUnits (F.psi k.1) =
        ((Real.exp (-hatEpsilon F.P M k.1) : ℝ) : ℂ) • F.psi k.1 := by
  constructor
  · change F.Vprime * F.cre k * (((F.VprimeUnits)⁻¹ : (TensorPow M)ˣ) : TensorPow M) = _
    rw [F.VprimeUnits_inv]
    change matExp F.Xop * F.cre k * matExp (-F.Xop) =
      ((Real.exp (hatEpsilon F.P M k.1) : ℝ) : ℂ) • F.cre k
    calc
      matExp F.Xop * F.cre k * matExp (-F.Xop) =
          Complex.exp (((hatEpsilon F.P M k.1 : ℝ) : ℂ)) • F.cre k :=
        matExp_conj_eigen (F.lie_Xop_psiDag k)
      _ = ((Real.exp (hatEpsilon F.P M k.1) : ℝ) : ℂ) • F.cre k := by
        rw [complex_exp_of_real_argument]
  · change F.Vprime * F.psi k.1 * (((F.VprimeUnits)⁻¹ : (TensorPow M)ˣ) : TensorPow M) = _
    rw [F.VprimeUnits_inv]
    change matExp F.Xop * F.psi k.1 * matExp (-F.Xop) =
      ((Real.exp (-hatEpsilon F.P M k.1) : ℝ) : ℂ) • F.psi k.1
    calc
      matExp F.Xop * F.psi k.1 * matExp (-F.Xop) =
          Complex.exp (-((hatEpsilon F.P M k.1 : ℝ) : ℂ)) • F.psi k.1 :=
        matExp_conj_eigen (F.lie_Xop_psi k)
      _ = ((Real.exp (-hatEpsilon F.P M k.1) : ℝ) : ℂ) • F.psi k.1 := by
        have hneg : -((hatEpsilon F.P M k.1 : ℝ) : ℂ) =
            ((-hatEpsilon F.P M k.1 : ℝ) : ℂ) := by
          calc
            -((hatEpsilon F.P M k.1 : ℝ) : ℂ)
                = ((-1 : ℝ) : ℂ) * ((hatEpsilon F.P M k.1 : ℝ) : ℂ) :=
                  complex_neg_eq_ofReal_neg_one_mul _
            _ = (((-1 : ℝ) * hatEpsilon F.P M k.1 : ℝ) : ℂ) :=
              real_inclusion_mul _ _
            _ = ((-hatEpsilon F.P M k.1 : ℝ) : ℂ) := by rw [real_minus_one_times_is_negation]
        rw [hneg, complex_exp_of_real_argument]

end HatFermiSetup
end Ising2D

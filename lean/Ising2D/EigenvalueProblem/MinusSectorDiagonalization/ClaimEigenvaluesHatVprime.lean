/-
本文 `eigenvalues_of_hat_Vprime` の具体版。
零モードを含む全添字で、符号つきの `ε̂_μ` を用いる。
-/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.DefinitionHatVprime
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimHatJointEigenspace
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultAssociative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleIsAssociative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowScalarMultipleByOne
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowDifferenceOfScalarMultiplesOfOneMatrix
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityAndScalarMultipleInTensorPowProduct
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowFiniteSumOfMatricesDistributes
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowFiniteSumOfScalarMultiplesOfOneMatrix
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultDistributesOverSum
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowDifferenceIsSumWithNegation
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimNegationFactorsOutOfTensorPowProduct
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesFiniteSum
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesProduct
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexQuotient
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.DefinitionFactorial
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimMatrixExpSeriesConverges
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimScalarExpIsLimitOfPartialSums
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimComplexExpOfRealArgument
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.DefinitionMatrixAndComplexSequenceConvergence
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.ClaimTensorPowMatrixMultiplicationContinuity
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.ClaimTensorPowScalarSequenceTimesMatrixConverges
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.ClaimMatrixMultiplicationContinuityInRightFactor
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.ClaimMatrixNormTriangleInequality
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ComplexScalarVectorMatrixCalculationsByComponents

namespace Ising2D

open Matrix Filter Topology

namespace HatFermiSetup

variable {M : ℕ} (F : HatFermiSetup M)

private theorem hat_sum_mul (W : TensorPow M) (X : HatIdx M → TensorPow M)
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

private theorem hat_mul_sum (W : TensorPow M) (X : HatIdx M → TensorPow M)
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

private theorem hat_sum_smul (Q : TensorPow M) (c : HatIdx M → ℂ)
    (hM : 2 ≤ M) : (∑ i : HatIdx M, c i • Q) = (∑ i : HatIdx M, c i) • Q := by
  have hcard : Fintype.card (HatIdx M) ≠ 0 := by rw [HatIdx.card]; omega
  obtain ⟨m, hm⟩ := Nat.exists_eq_succ_of_ne_zero hcard
  let e : HatIdx M ≃ Fin (m + 1) := (Fintype.equivFin _).trans (finCongr hm)
  calc
    (∑ i : HatIdx M, c i • Q)
        = ∑ j : Fin (m + 1), c (e.symm j) • Q :=
          (e.symm.sum_comp (fun i => c i • Q)).symm
    _ = (∑ j : Fin (m + 1), c (e.symm j)) • Q :=
          finite_sum_smul_one_tensorPow m _ Q
    _ = (∑ i : HatIdx M, c i) • Q := by rw [e.symm.sum_comp]

private theorem range_sum_mul (K : ℕ) (X : ℕ → TensorPow M) (Q : TensorPow M) :
    (∑ k ∈ Finset.range (K + 1), X k) * Q =
      ∑ k ∈ Finset.range (K + 1), X k * Q := by
  calc
    (∑ k ∈ Finset.range (K + 1), X k) * Q
        = (∑ j : Fin (K + 1), X j) * Q := by
            rw [Fin.sum_univ_eq_sum_range]
    _ = ∑ j : Fin (K + 1), X j * Q :=
          finite_sum_mul_of_matrices_tensorPow Q K _
    _ = ∑ k ∈ Finset.range (K + 1), X k * Q :=
          Fin.sum_univ_eq_sum_range (fun k => X k * Q) _

private theorem mul_range_sum (K : ℕ) (X : ℕ → TensorPow M) (Q : TensorPow M) :
    Q * (∑ k ∈ Finset.range (K + 1), X k) =
      ∑ k ∈ Finset.range (K + 1), Q * X k := by
  calc
    Q * (∑ k ∈ Finset.range (K + 1), X k)
        = Q * (∑ j : Fin (K + 1), X j) := by
            rw [Fin.sum_univ_eq_sum_range]
    _ = ∑ j : Fin (K + 1), Q * X j :=
          mul_finite_sum_of_matrices_tensorPow Q K _
    _ = ∑ k ∈ Finset.range (K + 1), Q * X k :=
          Fin.sum_univ_eq_sum_range (fun k => Q * X k) _

private theorem range_sum_smul (K : ℕ) (c : ℕ → ℂ) (Q : TensorPow M) :
    (∑ k ∈ Finset.range (K + 1), c k • Q) =
      (∑ k ∈ Finset.range (K + 1), c k) • Q := by
  calc
    (∑ k ∈ Finset.range (K + 1), c k • Q)
        = ∑ j : Fin (K + 1), c j • Q := by
            exact (Fin.sum_univ_eq_sum_range (fun k => c k • Q) (K + 1)).symm
    _ = (∑ j : Fin (K + 1), c j) • Q :=
          finite_sum_smul_one_tensorPow K _ Q
    _ = (∑ k ∈ Finset.range (K + 1), c k) • Q := by
          rw [Fin.sum_univ_eq_sum_range]

private theorem sub_mul_matrix (A B C : TensorPow M) :
    (A - B) * C = A * C - B * C := by
  calc
    (A - B) * C = (A + -B) * C := by rw [sub_eq_add_neg_tensorPow]
    _ = A * C + (-B) * C := add_mul_matrix_tensorPow _ _ _
    _ = A * C + -(B * C) := by rw [neg_mul_matrix_tensorPow]
    _ = A * C - B * C := (sub_eq_add_neg_tensorPow _ _).symm

private theorem mul_sub_matrix (A B C : TensorPow M) :
    C * (A - B) = C * A - C * B := by
  calc
    C * (A - B) = C * (A + -B) := by rw [sub_eq_add_neg_tensorPow]
    _ = C * A + C * (-B) := mul_add_matrix_tensorPow _ _ _
    _ = C * A + -(C * B) := by rw [mul_neg_matrix_tensorPow]
    _ = C * A - C * B := (sub_eq_add_neg_tensorPow _ _).symm

/-- 本文 `eigenvalues_of_hat_Vprime` の `ĝ(ε)`。
二進語 `ε` は、値が 1 である添字の集合 `T` で表す。 -/
noncomputable def gval (T : Finset (HatIdx M)) : ℝ :=
  ∑ i : HatIdx M, hatEpsilon F.P M i.1 * ((if i ∈ T then (1 : ℝ) else 0) - 1 / 2)

/-- 本文 Step 1 の各項: `(n̂_μ − ½I)Q̂_ε = (ε_μ − ½)Q̂_ε`。 -/
theorem nOp_sub_half_mul_Qproj (i : HatIdx M) (T : Finset (HatIdx M)) :
    (F.nOp i - (1 / 2 : ℂ) • (1 : TensorPow M)) * F.Qproj T
      = (((if i ∈ T then (1 : ℝ) else 0) - 1 / 2 : ℝ) : ℂ) • F.Qproj T := by
  rw [sub_mul_matrix, smul_mul_matrix_tensorPow, identity_matrix_mul_tensorPow]
  have hjoint : F.nOp i * F.Qproj T = epsC T i • F.Qproj T := by
    match M, F, i, T with
    | 0, F, _, _ => exact absurd F.hM (by omega)
    | 1, F, _, _ => exact absurd F.hM (by omega)
    | r + 2, F, i, T =>
      obtain ⟨j, rfl⟩ := hatIdxOfFin_surjective i
      exact nOp_mul_Qproj_scalar_step3 F j T
  rw [hjoint]
  calc
    epsC T i • F.Qproj T - (1 / 2 : ℂ) • F.Qproj T
        = (epsC T i - 1 / 2) • F.Qproj T := smul_sub_smul_tensorPow _ _ _
    _ = (((if i ∈ T then (1 : ℝ) else 0) - 1 / 2 : ℝ) : ℂ) • F.Qproj T :=
      congrArg (· • F.Qproj T) (by
        by_cases hi : i ∈ T
        · rw [epsC, if_pos hi, if_pos hi, ← real_inclusion_half_by_components]; complex_by_components
        · rw [epsC, if_neg hi, if_neg hi, ← real_inclusion_half_by_components]; complex_by_components)

/-- 本文 Step 1 の左の和: `X̂Q̂_ε = ĝ(ε)Q̂_ε`。 -/
theorem Xop_mul_Qproj (T : Finset (HatIdx M)) :
    F.Xop * F.Qproj T = ((F.gval T : ℝ) : ℂ) • F.Qproj T := by
  rw [F.Xop_eq_sum_nOp, hat_sum_mul _ _ F.hM, gval]
  calc
    (∑ i : HatIdx M, ((hatEpsilon F.P M i.1 : ℝ) : ℂ) •
        (F.nOp i - (1 / 2 : ℂ) • (1 : TensorPow M)) * F.Qproj T)
        = ∑ i : HatIdx M,
            (((hatEpsilon F.P M i.1 *
              ((if i ∈ T then (1 : ℝ) else 0) - 1 / 2) : ℝ) : ℂ)) • F.Qproj T := by
              apply Finset.sum_congr rfl
              intro i _
              rw [smul_mul_matrix_tensorPow, F.nOp_sub_half_mul_Qproj,
                scalar_multiple_is_associative_tensorPow]
              rw [real_inclusion_mul]
    _ = (∑ i : HatIdx M,
          (((hatEpsilon F.P M i.1 *
            ((if i ∈ T then (1 : ℝ) else 0) - 1 / 2) : ℝ) : ℂ))) • F.Qproj T :=
          hat_sum_smul _ _ F.hM
    _ = ((∑ i : HatIdx M, hatEpsilon F.P M i.1 *
          ((if i ∈ T then (1 : ℝ) else 0) - 1 / 2) : ℝ) : ℂ) • F.Qproj T := by
          congr 1
          exact real_inclusion_of_finite_sum_fintype_or_empty _

/-- 本文 Step 1 の右の各項: `Q̂_ε(n̂_μ − ½I) = (ε_μ − ½)Q̂_ε`。 -/
theorem Qproj_mul_nOp_sub_half (i : HatIdx M) (T : Finset (HatIdx M)) :
    F.Qproj T * (F.nOp i - (1 / 2 : ℂ) • (1 : TensorPow M))
      = (((if i ∈ T then (1 : ℝ) else 0) - 1 / 2 : ℝ) : ℂ) • F.Qproj T := by
  rw [mul_sub_matrix, mul_smul_matrix_tensorPow, mul_identity_matrix_tensorPow]
  have hjoint : F.Qproj T * F.nOp i = epsC T i • F.Qproj T := by
    have hcomm : F.Qproj T * F.nOp i = F.nOp i * F.Qproj T := by
      by_cases hi : i ∈ T
      · rw [F.Qproj_mul_nOp_of_mem hi, F.nOp_mul_Qproj_of_mem hi]
      · rw [F.Qproj_mul_nOp_of_not_mem hi, F.nOp_mul_Qproj_of_not_mem hi]
    rw [hcomm]
    match M, F, i, T with
    | 0, F, _, _ => exact absurd F.hM (by omega)
    | 1, F, _, _ => exact absurd F.hM (by omega)
    | r + 2, F, i, T =>
      obtain ⟨j, rfl⟩ := hatIdxOfFin_surjective i
      exact nOp_mul_Qproj_scalar_step3 F j T
  rw [hjoint]
  calc
    epsC T i • F.Qproj T - (1 / 2 : ℂ) • F.Qproj T
        = (epsC T i - 1 / 2) • F.Qproj T := smul_sub_smul_tensorPow _ _ _
    _ = (((if i ∈ T then (1 : ℝ) else 0) - 1 / 2 : ℝ) : ℂ) • F.Qproj T :=
      congrArg (· • F.Qproj T) (by
        by_cases hi : i ∈ T
        · rw [epsC, if_pos hi, if_pos hi, ← real_inclusion_half_by_components]; complex_by_components
        · rw [epsC, if_neg hi, if_neg hi, ← real_inclusion_half_by_components]; complex_by_components)

/-- 本文 Step 1 の右の和: `Q̂_εX̂ = ĝ(ε)Q̂_ε`。 -/
theorem Qproj_mul_Xop (T : Finset (HatIdx M)) :
    F.Qproj T * F.Xop = ((F.gval T : ℝ) : ℂ) • F.Qproj T := by
  rw [F.Xop_eq_sum_nOp, hat_mul_sum _ _ F.hM, gval]
  calc
    (∑ i : HatIdx M, F.Qproj T *
        (((hatEpsilon F.P M i.1 : ℝ) : ℂ) •
          (F.nOp i - (1 / 2 : ℂ) • (1 : TensorPow M))))
        = ∑ i : HatIdx M,
            (((hatEpsilon F.P M i.1 *
              ((if i ∈ T then (1 : ℝ) else 0) - 1 / 2) : ℝ) : ℂ)) • F.Qproj T := by
              apply Finset.sum_congr rfl
              intro i _
              rw [mul_smul_matrix_tensorPow, F.Qproj_mul_nOp_sub_half,
                scalar_multiple_is_associative_tensorPow]
              rw [real_inclusion_mul]
    _ = (∑ i : HatIdx M,
          (((hatEpsilon F.P M i.1 *
            ((if i ∈ T then (1 : ℝ) else 0) - 1 / 2) : ℝ) : ℂ))) • F.Qproj T :=
          hat_sum_smul _ _ F.hM
    _ = ((∑ i : HatIdx M, hatEpsilon F.P M i.1 *
          ((if i ∈ T then (1 : ℝ) else 0) - 1 / 2) : ℝ) : ℂ) • F.Qproj T := by
          congr 1
          exact real_inclusion_of_finite_sum_fintype_or_empty _

/-- `X^{k+1} = X X^k`（冪の定義 `X^{k+1} = X^k X` からの `k` の帰納法）。 -/
private theorem tensorPow_pow_succ_left (X : TensorPow M) (k : ℕ) : X ^ (k + 1) = X * X ^ k := by
  induction k with
  | zero => rw [pow_succ, pow_zero, identity_matrix_mul_tensorPow, mul_identity_matrix_tensorPow]
  | succ k ih =>
    calc X ^ (k + 1 + 1) = X ^ (k + 1) * X := by rw [pow_succ]
      _ = (X * X ^ k) * X := by rw [ih]
      _ = X * (X ^ k * X) := mat_mult_associative_tensorPow X (X ^ k) X
      _ = X * X ^ (k + 1) := by rw [← pow_succ]

/-- `n ≠ 0` ならば `n_ℂ ≠ 0_ℂ`（第 1 成分が実数 `n ≠ 0`）。 -/
private theorem natCast_ne_zero_of_ne_zero {n : ℕ} (hn : n ≠ 0) : (n : ℂ) ≠ 0 := by
  intro h
  have hre : (n : ℝ) = 0 := congrArg Complex.re h
  exact hn (Nat.cast_eq_zero.mp hre)

/-- 本文 Step 2 の左の鎖: `X̂^k Q̂_ε = ĝ(ε)^k Q̂_ε`。 -/
theorem Xop_pow_mul_Qproj (T : Finset (HatIdx M)) (k : ℕ) :
    F.Xop ^ k * F.Qproj T = ((F.gval T : ℝ) : ℂ) ^ k • F.Qproj T := by
  set Q := F.Qproj T
  set X := F.Xop
  set G : ℂ := ((F.gval T : ℝ) : ℂ)
  induction k with
  | zero =>
    calc X ^ 0 * Q = 1 * Q := by rw [pow_zero]
      _ = Q := identity_matrix_mul_tensorPow Q
      _ = (1 : ℂ) • Q := (one_smul_tensorPow Q).symm
      _ = G ^ 0 • Q := by rw [pow_zero]
  | succ k ih =>
    calc X ^ (k + 1) * Q = (X * X ^ k) * Q := by rw [tensorPow_pow_succ_left]
      _ = X * (X ^ k * Q) := mat_mult_associative_tensorPow X (X ^ k) Q
      _ = X * (G ^ k • Q) := by rw [ih]
      _ = G ^ k • (X * Q) := mul_smul_matrix_tensorPow (G ^ k) X Q
      _ = G ^ k • (G • Q) := by rw [F.Xop_mul_Qproj T]
      _ = (G ^ k * G) • Q := scalar_multiple_is_associative_tensorPow (G ^ k) G Q
      _ = G ^ (k + 1) • Q := by rw [pow_succ]

/-- 本文 Step 2 の右の鎖: `Q̂_εX̂^k = ĝ(ε)^k Q̂_ε`。 -/
theorem Qproj_mul_Xop_pow (T : Finset (HatIdx M)) (k : ℕ) :
    F.Qproj T * F.Xop ^ k = ((F.gval T : ℝ) : ℂ) ^ k • F.Qproj T := by
  set Q := F.Qproj T
  set X := F.Xop
  set G : ℂ := ((F.gval T : ℝ) : ℂ)
  induction k with
  | zero =>
    calc Q * X ^ 0 = Q * 1 := by rw [pow_zero]
      _ = Q := mul_identity_matrix_tensorPow Q
      _ = (1 : ℂ) • Q := (one_smul_tensorPow Q).symm
      _ = G ^ 0 • Q := by rw [pow_zero]
  | succ k ih =>
    calc Q * X ^ (k + 1) = Q * (X ^ k * X) := by rw [pow_succ]
      _ = (Q * X ^ k) * X := (mat_mult_associative_tensorPow Q (X ^ k) X).symm
      _ = (G ^ k • Q) * X := by rw [ih]
      _ = G ^ k • (Q * X) := smul_mul_matrix_tensorPow (G ^ k) Q X
      _ = G ^ k • (G • Q) := by rw [F.Qproj_mul_Xop T]
      _ = (G ^ k * G) • Q := scalar_multiple_is_associative_tensorPow (G ^ k) G Q
      _ = G ^ (k + 1) • Q := by rw [pow_succ]

/-- 本文 Step 3 の部分和 `E_K := Σ_{k=0}^K (1/k!)X̂^k`。 -/
noncomputable def partialExpSum (K : ℕ) : TensorPow M :=
  ∑ k ∈ Finset.range (K + 1), (1 / (k.factorial : ℂ)) • F.Xop ^ k

/-- 本文 Step 3 の左の部分和の鎖。 -/
theorem partialExpSum_mul_Qproj (T : Finset (HatIdx M)) (K : ℕ) :
    F.partialExpSum K * F.Qproj T
      = (∑ k ∈ Finset.range (K + 1), ((F.gval T : ℝ) : ℂ) ^ k / (k.factorial : ℂ)) • F.Qproj T := by
  set Q := F.Qproj T
  set X := F.Xop
  set G : ℂ := ((F.gval T : ℝ) : ℂ)
  calc F.partialExpSum K * Q
      = ∑ k ∈ Finset.range (K + 1), ((1 / (k.factorial : ℂ)) • X ^ k) * Q :=
          range_sum_mul K _ Q
    _ = ∑ k ∈ Finset.range (K + 1), (1 / (k.factorial : ℂ)) • (X ^ k * Q) :=
          Finset.sum_congr rfl fun k _ => smul_mul_matrix_tensorPow _ _ _
    _ = ∑ k ∈ Finset.range (K + 1), (1 / (k.factorial : ℂ)) • (G ^ k • Q) :=
          Finset.sum_congr rfl fun k _ => by rw [F.Xop_pow_mul_Qproj T k]
    _ = ∑ k ∈ Finset.range (K + 1), ((1 / (k.factorial : ℂ)) * G ^ k) • Q :=
          Finset.sum_congr rfl fun k _ => scalar_multiple_is_associative_tensorPow _ _ _
    _ = (∑ k ∈ Finset.range (K + 1), (1 / (k.factorial : ℂ)) * G ^ k) • Q :=
          range_sum_smul K _ Q
    _ = (∑ k ∈ Finset.range (K + 1), G ^ k / (k.factorial : ℂ)) • Q := by
          congr 1
          exact Finset.sum_congr rfl fun k _ => by
            calc
              (1 / (k.factorial : ℂ)) * G ^ k
                  = G ^ k * (1 / (k.factorial : ℂ)) :=
                    complex_numbers_form_a_field_mul_comm _ _
              _ = G ^ k / (k.factorial : ℂ) := by
                    have hk : (k.factorial : ℂ) ≠ 0 := natCast_ne_zero_of_ne_zero (nat_factorial_ne_zero k)
                    calc
                      G ^ k * (1 / (k.factorial : ℂ))
                          = G ^ k * (1 * (k.factorial : ℂ)⁻¹) := by
                              rw [complex_div_eq_mul_inv 1 _ hk]
                      _ = G ^ k * (k.factorial : ℂ)⁻¹ := by
                            rw [complex_numbers_form_a_field_one_mul]
                      _ = G ^ k / (k.factorial : ℂ) :=
                            (complex_div_eq_mul_inv _ _ hk).symm

/-- 本文 Step 3 の右の部分和の鎖。 -/
theorem Qproj_mul_partialExpSum (T : Finset (HatIdx M)) (K : ℕ) :
    F.Qproj T * F.partialExpSum K
      = (∑ k ∈ Finset.range (K + 1), ((F.gval T : ℝ) : ℂ) ^ k / (k.factorial : ℂ)) • F.Qproj T := by
  set Q := F.Qproj T
  set X := F.Xop
  set G : ℂ := ((F.gval T : ℝ) : ℂ)
  calc Q * F.partialExpSum K
      = ∑ k ∈ Finset.range (K + 1), Q * ((1 / (k.factorial : ℂ)) • X ^ k) :=
          mul_range_sum K _ Q
    _ = ∑ k ∈ Finset.range (K + 1), (1 / (k.factorial : ℂ)) • (Q * X ^ k) :=
          Finset.sum_congr rfl fun k _ => mul_smul_matrix_tensorPow _ _ _
    _ = ∑ k ∈ Finset.range (K + 1), (1 / (k.factorial : ℂ)) • (G ^ k • Q) :=
          Finset.sum_congr rfl fun k _ => by rw [F.Qproj_mul_Xop_pow T k]
    _ = ∑ k ∈ Finset.range (K + 1), ((1 / (k.factorial : ℂ)) * G ^ k) • Q :=
          Finset.sum_congr rfl fun k _ => scalar_multiple_is_associative_tensorPow _ _ _
    _ = (∑ k ∈ Finset.range (K + 1), (1 / (k.factorial : ℂ)) * G ^ k) • Q :=
          range_sum_smul K _ Q
    _ = (∑ k ∈ Finset.range (K + 1), G ^ k / (k.factorial : ℂ)) • Q := by
          congr 1
          exact Finset.sum_congr rfl fun k _ => by
            calc
              (1 / (k.factorial : ℂ)) * G ^ k
                  = G ^ k * (1 / (k.factorial : ℂ)) :=
                    complex_numbers_form_a_field_mul_comm _ _
              _ = G ^ k / (k.factorial : ℂ) := by
                    have hk : (k.factorial : ℂ) ≠ 0 := natCast_ne_zero_of_ne_zero (nat_factorial_ne_zero k)
                    calc
                      G ^ k * (1 / (k.factorial : ℂ))
                          = G ^ k * (1 * (k.factorial : ℂ)⁻¹) := by
                              rw [complex_div_eq_mul_inv 1 _ hk]
                      _ = G ^ k * (k.factorial : ℂ)⁻¹ := by
                            rw [complex_numbers_form_a_field_one_mul]
                      _ = G ^ k / (k.factorial : ℂ) :=
                            (complex_div_eq_mul_inv _ _ hk).symm

/-- 本文 Step 3 の準備: 指数行列の部分和は `V̂'` へ収束する。 -/
theorem partialExpSum_tendsto : Tendsto (fun K => F.partialExpSum K) atTop (𝓝 F.Vprime) := by
  letI : NormedAddCommGroup (TensorPow M) := Matrix.frobeniusNormedAddCommGroup
  have h := (matrix_exp_series_converges F.Xop).1
  change Tendsto (fun K => F.partialExpSum K) atTop (𝓝 (NormedSpace.exp F.Xop))
  refine h.congr fun K => ?_
  simp only [matrixExpPartialSum, partialExpSum, one_div]

/-- 本文 Step 3: `V̂'Q̂_ε = (exp ĝ(ε))_ℂ Q̂_ε`。 -/
theorem Vprime_mul_Qproj (T : Finset (HatIdx M)) :
    F.Vprime * F.Qproj T = ((Real.exp (F.gval T) : ℝ) : ℂ) • F.Qproj T := by
  letI : NormedAddCommGroup (TensorPow M) := Matrix.frobeniusNormedAddCommGroup
  set Q := F.Qproj T
  set G : ℂ := ((F.gval T : ℝ) : ℂ)
  have hE := F.partialExpSum_tendsto
  have hE0 : Tendsto (fun K => ‖F.partialExpSum K - F.Vprime‖) atTop (𝓝 0) :=
    ((tensorPow_sequence_tendsto_iff _ _).1 hE).congr fun K => by
      rw [Matrix.frobenius_norm_def, Real.sqrt_eq_rpow]
      congr 1
      exact Finset.sum_congr rfl fun I _ => Finset.sum_congr rfl fun J _ => (Real.rpow_two _).symm
  have hEQ : Tendsto (fun K => F.partialExpSum K * Q) atTop (𝓝 (F.Vprime * Q)) :=
    tendsto_iff_norm_sub_tendsto_zero.2 (mul_right_tendsto_tensorPow Q _ _ hE0)
  have hcQ : Tendsto (fun K => (∑ k ∈ Finset.range (K + 1), G ^ k / (k.factorial : ℂ)) • Q) atTop
      (𝓝 (Complex.exp G • Q)) :=
    tendsto_iff_norm_sub_tendsto_zero.2
      (smul_tendsto_tensorPow _ _ Q ((complex_sequence_tendsto_iff _ _).1 ((CheckFermiSetup.complex_exp_partial_sum_tendsto G).1)))
  have hsame : (fun K => F.partialExpSum K * Q) =
      (fun K => (∑ k ∈ Finset.range (K + 1), G ^ k / (k.factorial : ℂ)) • Q) := by
    funext K
    exact F.partialExpSum_mul_Qproj T K
  have hright : Tendsto (fun K => F.partialExpSum K * Q) atTop (𝓝 (Complex.exp G • Q)) := by
    rw [hsame]
    exact hcQ
  have hunique : F.Vprime * Q = Complex.exp G • Q :=
    matrix_limit_unique (fun K => F.partialExpSum K * Q) _ _
      (tendsto_iff_norm_sub_tendsto_zero.1 hEQ)
      (tendsto_iff_norm_sub_tendsto_zero.1 hright)
  calc F.Vprime * Q
      = (limUnder atTop (fun K => F.partialExpSum K)) * Q := by rw [limUnder_matrix_eq_of_tendsto _ _ hE]
    _ = limUnder atTop (fun K => F.partialExpSum K * Q) := by rw [limUnder_matrix_eq_of_tendsto _ _ hE, limUnder_matrix_eq_of_tendsto _ _ hEQ]
    _ = limUnder atTop (fun K => (∑ k ∈ Finset.range (K + 1), G ^ k / (k.factorial : ℂ)) • Q) :=
          congrArg (limUnder atTop) hsame
    _ = Complex.exp G • Q := by
          rw [← hsame, limUnder_matrix_eq_of_tendsto _ _ hEQ]
          exact hunique
    _ = ((Real.exp (F.gval T) : ℝ) : ℂ) • Q := by rw [← complex_exp_of_real_argument]

/-- 本文 Step 3' の左右を入れ替えた極限の鎖。 -/
theorem Qproj_mul_Vprime (T : Finset (HatIdx M)) :
    F.Qproj T * F.Vprime = ((Real.exp (F.gval T) : ℝ) : ℂ) • F.Qproj T := by
  letI : NormedAddCommGroup (TensorPow M) := Matrix.frobeniusNormedAddCommGroup
  set Q := F.Qproj T
  set G : ℂ := ((F.gval T : ℝ) : ℂ)
  have hE := F.partialExpSum_tendsto
  have hE0 : Tendsto (fun K => ‖F.partialExpSum K - F.Vprime‖) atTop (𝓝 0) :=
    ((tensorPow_sequence_tendsto_iff _ _).1 hE).congr fun K => by
      rw [Matrix.frobenius_norm_def, Real.sqrt_eq_rpow]
      congr 1
      exact Finset.sum_congr rfl fun I _ => Finset.sum_congr rfl fun J _ => (Real.rpow_two _).symm
  have hQE0 : Tendsto (fun K => ‖Q * F.partialExpSum K - Q * F.Vprime‖) atTop (𝓝 0) := by
    obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
    letI : NormedAddCommGroup (Matrix (Fin n) (Fin n) ℂ) := Matrix.frobeniusNormedAddCommGroup
    have hν : Tendsto (fun K => ‖numberedMatrix σ (F.partialExpSum K) - numberedMatrix σ F.Vprime‖) atTop (𝓝 0) :=
      hE0.congr fun K => by rw [tensorPow_norm_eq_numberedMatrix_norm hord hσ, numberedMatrix_sub]
    refine (matrix_mul_left_tendsto (numberedMatrix σ Q) _ _ hν).congr fun K => ?_
    rw [tensorPow_norm_eq_numberedMatrix_norm hord hσ, numberedMatrix_sub, numberedMatrix_mul hord hσ,
      numberedMatrix_mul hord hσ]
  have hQE : Tendsto (fun K => Q * F.partialExpSum K) atTop (𝓝 (Q * F.Vprime)) :=
    tendsto_iff_norm_sub_tendsto_zero.2 hQE0
  have hcQ : Tendsto (fun K => (∑ k ∈ Finset.range (K + 1), G ^ k / (k.factorial : ℂ)) • Q) atTop
      (𝓝 (Complex.exp G • Q)) :=
    tendsto_iff_norm_sub_tendsto_zero.2
      (smul_tendsto_tensorPow _ _ Q ((complex_sequence_tendsto_iff _ _).1 ((CheckFermiSetup.complex_exp_partial_sum_tendsto G).1)))
  have hsame : (fun K => Q * F.partialExpSum K) =
      (fun K => (∑ k ∈ Finset.range (K + 1), G ^ k / (k.factorial : ℂ)) • Q) := by
    funext K
    exact F.Qproj_mul_partialExpSum T K
  have hright : Tendsto (fun K => Q * F.partialExpSum K) atTop (𝓝 (Complex.exp G • Q)) := by
    rw [hsame]
    exact hcQ
  have hunique : Q * F.Vprime = Complex.exp G • Q :=
    matrix_limit_unique (fun K => Q * F.partialExpSum K) _ _
      (tendsto_iff_norm_sub_tendsto_zero.1 hQE)
      (tendsto_iff_norm_sub_tendsto_zero.1 hright)
  calc Q * F.Vprime
      = Q * (limUnder atTop (fun K => F.partialExpSum K)) := by rw [limUnder_matrix_eq_of_tendsto _ _ hE]
    _ = limUnder atTop (fun K => Q * F.partialExpSum K) := by rw [limUnder_matrix_eq_of_tendsto _ _ hE, limUnder_matrix_eq_of_tendsto _ _ hQE]
    _ = limUnder atTop (fun K => (∑ k ∈ Finset.range (K + 1), G ^ k / (k.factorial : ℂ)) • Q) :=
          congrArg (limUnder atTop) hsame
    _ = Complex.exp G • Q := by
          rw [← hsame, limUnder_matrix_eq_of_tendsto _ _ hQE]
          exact hunique
    _ = ((Real.exp (F.gval T) : ℝ) : ℂ) • Q := by rw [← complex_exp_of_real_argument]

/-- 本文 Step 4: `im Q̂_ε` の元は固有値 `exp ĝ(ε)` の固有ベクトルである。 -/
theorem Vprime_mulVec_of_mem_range (T : Finset (HatIdx M)) (x : Conf M → ℂ) :
    F.Vprime.mulVec ((F.Qproj T).mulVec x)
      = ((Real.exp (F.gval T) : ℝ) : ℂ) • ((F.Qproj T).mulVec x) := by
  set y := (F.Qproj T).mulVec x
  have hQy : (F.Qproj T).mulVec y = y := by
    calc (F.Qproj T).mulVec y
        = (F.Qproj T * F.Qproj T).mulVec x := (mat_mult_associative_mulVec_tensorPow _ _ _).symm
      _ = (F.Qproj T).mulVec x := by rw [(F.Qproj_mul_Qproj).2 T]
  calc F.Vprime.mulVec y
      = F.Vprime.mulVec ((F.Qproj T).mulVec y) := by rw [hQy]
    _ = (F.Vprime * F.Qproj T).mulVec y := (mat_mult_associative_mulVec_tensorPow _ _ _).symm
    _ = (((Real.exp (F.gval T) : ℝ) : ℂ) • F.Qproj T).mulVec y := by rw [F.Vprime_mul_Qproj T]
    _ = ((Real.exp (F.gval T) : ℝ) : ℂ) • (F.Qproj T).mulVec y := smul_mulVec_tensorPow _ _ _
    _ = ((Real.exp (F.gval T) : ℝ) : ℂ) • y := by rw [hQy]

/-- 本文 `eigenvalues_of_hat_Vprime` の両側の固有値等式と、Step 4 の像上の固有ベクトル。 -/
theorem eigenvalues_of_hat_Vprime (T : Finset (HatIdx M)) :
    F.Vprime * F.Qproj T = ((Real.exp (F.gval T) : ℝ) : ℂ) • F.Qproj T ∧
    F.Qproj T * F.Vprime = ((Real.exp (F.gval T) : ℝ) : ℂ) • F.Qproj T ∧
    ∀ x : Conf M → ℂ, F.Vprime.mulVec ((F.Qproj T).mulVec x) =
      ((Real.exp (F.gval T) : ℝ) : ℂ) • ((F.Qproj T).mulVec x) :=
  ⟨F.Vprime_mul_Qproj T, F.Qproj_mul_Vprime T, F.Vprime_mulVec_of_mem_range T⟩

end HatFermiSetup

end Ising2D

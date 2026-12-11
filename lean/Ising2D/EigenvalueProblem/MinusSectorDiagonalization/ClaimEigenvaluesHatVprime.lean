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
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimMatrixExpSeriesConverges
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimScalarExpIsLimitOfPartialSums
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimComplexExpOfRealArgument
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.DefinitionMatrixAndComplexSequenceConvergence
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.ClaimTensorPowMatrixMultiplicationContinuity
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.ClaimTensorPowScalarSequenceTimesMatrixConverges
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.ClaimMatrixMultiplicationContinuityInRightFactor

namespace Ising2D

open Matrix Filter Topology

namespace HatFermiSetup

variable {M : ℕ} (F : HatFermiSetup M)

/-- 本文 `eigenvalues_of_hat_Vprime` の `ĝ(ε)`。
二進語 `ε` は、値が 1 である添字の集合 `T` で表す。 -/
noncomputable def gval (T : Finset (HatIdx M)) : ℝ :=
  ∑ i : HatIdx M, hatEpsilon F.P M i.1 * ((if i ∈ T then (1 : ℝ) else 0) - 1 / 2)

/-- 本文 Step 1 の各項: `(n̂_μ − ½I)Q̂_ε = (ε_μ − ½)Q̂_ε`。 -/
theorem nOp_sub_half_mul_Qproj (i : HatIdx M) (T : Finset (HatIdx M)) :
    (F.nOp i - (1 / 2 : ℂ) • (1 : TensorPow M)) * F.Qproj T
      = (((if i ∈ T then (1 : ℝ) else 0) - 1 / 2 : ℝ) : ℂ) • F.Qproj T := by
  rw [sub_mul, smul_mul_assoc, one_mul]
  by_cases hi : i ∈ T
  · rw [F.nOp_mul_Qproj_of_mem hi]
    simp only [if_pos hi]
    simp [sub_smul, one_smul]
  · rw [F.nOp_mul_Qproj_of_not_mem hi]
    simp only [if_neg hi]
    simp

/-- 本文 Step 1 の左の和: `X̂Q̂_ε = ĝ(ε)Q̂_ε`。 -/
theorem Xop_mul_Qproj (T : Finset (HatIdx M)) :
    F.Xop * F.Qproj T = ((F.gval T : ℝ) : ℂ) • F.Qproj T := by
  rw [F.Xop_eq_sum_nOp, Finset.sum_mul, gval]
  simp only [Finset.sum_smul, Complex.ofReal_sum]
  apply Finset.sum_congr rfl
  intro i _
  rw [smul_mul_assoc, F.nOp_sub_half_mul_Qproj, smul_smul]
  push_cast
  rfl

/-- 本文 Step 1 の右の各項: `Q̂_ε(n̂_μ − ½I) = (ε_μ − ½)Q̂_ε`。 -/
theorem Qproj_mul_nOp_sub_half (i : HatIdx M) (T : Finset (HatIdx M)) :
    F.Qproj T * (F.nOp i - (1 / 2 : ℂ) • (1 : TensorPow M))
      = (((if i ∈ T then (1 : ℝ) else 0) - 1 / 2 : ℝ) : ℂ) • F.Qproj T := by
  rw [mul_sub, mul_smul_comm, mul_one]
  by_cases hi : i ∈ T
  · rw [F.Qproj_mul_nOp_of_mem hi]
    simp only [if_pos hi]
    simp [sub_smul, one_smul]
  · rw [F.Qproj_mul_nOp_of_not_mem hi]
    simp only [if_neg hi]
    simp

/-- 本文 Step 1 の右の和: `Q̂_εX̂ = ĝ(ε)Q̂_ε`。 -/
theorem Qproj_mul_Xop (T : Finset (HatIdx M)) :
    F.Qproj T * F.Xop = ((F.gval T : ℝ) : ℂ) • F.Qproj T := by
  rw [F.Xop_eq_sum_nOp, Finset.mul_sum, gval]
  simp only [Finset.sum_smul, Complex.ofReal_sum]
  apply Finset.sum_congr rfl
  intro i _
  rw [mul_smul_comm, F.Qproj_mul_nOp_sub_half, smul_smul]
  push_cast
  rfl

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
      _ = (1 : ℂ) • Q := (one_smul ℂ Q).symm
      _ = G ^ 0 • Q := by rw [pow_zero]
  | succ k ih =>
    calc X ^ (k + 1) * Q = (X * X ^ k) * Q := by rw [pow_succ']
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
      _ = (1 : ℂ) • Q := (one_smul ℂ Q).symm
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
      = ∑ k ∈ Finset.range (K + 1), ((1 / (k.factorial : ℂ)) • X ^ k) * Q := Finset.sum_mul _ _ _
    _ = ∑ k ∈ Finset.range (K + 1), (1 / (k.factorial : ℂ)) • (X ^ k * Q) :=
          Finset.sum_congr rfl fun k _ => smul_mul_matrix_tensorPow _ _ _
    _ = ∑ k ∈ Finset.range (K + 1), (1 / (k.factorial : ℂ)) • (G ^ k • Q) :=
          Finset.sum_congr rfl fun k _ => by rw [F.Xop_pow_mul_Qproj T k]
    _ = ∑ k ∈ Finset.range (K + 1), ((1 / (k.factorial : ℂ)) * G ^ k) • Q :=
          Finset.sum_congr rfl fun k _ => scalar_multiple_is_associative_tensorPow _ _ _
    _ = (∑ k ∈ Finset.range (K + 1), (1 / (k.factorial : ℂ)) * G ^ k) • Q := Finset.sum_smul.symm
    _ = (∑ k ∈ Finset.range (K + 1), G ^ k / (k.factorial : ℂ)) • Q := by
          congr 1
          exact Finset.sum_congr rfl fun k _ => one_div_mul_eq_div _ _

/-- 本文 Step 3 の右の部分和の鎖。 -/
theorem Qproj_mul_partialExpSum (T : Finset (HatIdx M)) (K : ℕ) :
    F.Qproj T * F.partialExpSum K
      = (∑ k ∈ Finset.range (K + 1), ((F.gval T : ℝ) : ℂ) ^ k / (k.factorial : ℂ)) • F.Qproj T := by
  set Q := F.Qproj T
  set X := F.Xop
  set G : ℂ := ((F.gval T : ℝ) : ℂ)
  calc Q * F.partialExpSum K
      = ∑ k ∈ Finset.range (K + 1), Q * ((1 / (k.factorial : ℂ)) • X ^ k) := Finset.mul_sum _ _ _
    _ = ∑ k ∈ Finset.range (K + 1), (1 / (k.factorial : ℂ)) • (Q * X ^ k) :=
          Finset.sum_congr rfl fun k _ => mul_smul_matrix_tensorPow _ _ _
    _ = ∑ k ∈ Finset.range (K + 1), (1 / (k.factorial : ℂ)) • (G ^ k • Q) :=
          Finset.sum_congr rfl fun k _ => by rw [F.Qproj_mul_Xop_pow T k]
    _ = ∑ k ∈ Finset.range (K + 1), ((1 / (k.factorial : ℂ)) * G ^ k) • Q :=
          Finset.sum_congr rfl fun k _ => scalar_multiple_is_associative_tensorPow _ _ _
    _ = (∑ k ∈ Finset.range (K + 1), (1 / (k.factorial : ℂ)) * G ^ k) • Q := Finset.sum_smul.symm
    _ = (∑ k ∈ Finset.range (K + 1), G ^ k / (k.factorial : ℂ)) • Q := by
          congr 1
          exact Finset.sum_congr rfl fun k _ => one_div_mul_eq_div _ _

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
  calc F.Vprime * Q
      = (limUnder atTop (fun K => F.partialExpSum K)) * Q := by rw [hE.limUnder_eq]
    _ = limUnder atTop (fun K => F.partialExpSum K * Q) := by rw [hE.limUnder_eq, hEQ.limUnder_eq]
    _ = limUnder atTop (fun K => (∑ k ∈ Finset.range (K + 1), G ^ k / (k.factorial : ℂ)) • Q) := by
          congr 1; funext K; exact F.partialExpSum_mul_Qproj T K
    _ = Complex.exp G • Q := hcQ.limUnder_eq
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
  calc Q * F.Vprime
      = Q * (limUnder atTop (fun K => F.partialExpSum K)) := by rw [hE.limUnder_eq]
    _ = limUnder atTop (fun K => Q * F.partialExpSum K) := by rw [hE.limUnder_eq, hQE.limUnder_eq]
    _ = limUnder atTop (fun K => (∑ k ∈ Finset.range (K + 1), G ^ k / (k.factorial : ℂ)) • Q) := by
          congr 1; funext K; exact F.Qproj_mul_partialExpSum T K
    _ = Complex.exp G • Q := hcQ.limUnder_eq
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

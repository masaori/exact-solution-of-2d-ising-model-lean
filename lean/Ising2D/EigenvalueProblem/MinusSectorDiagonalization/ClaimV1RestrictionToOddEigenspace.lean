/-
本文 `V1_restriction_to_odd_eigenspace` の具体版。
境界項の固有値による置換、生成子の一致、冪、指数級数の部分和と極限を順に示す。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.DefinitionFiniteSumOfMatrices
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.DefinitionOddEigenvectors
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.DefinitionV1Minus
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimEpsilonCommutesWithH1Minus
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.ClaimV1RestrictionToEigenspaces
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowCommutingWithDifference
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowCommutingWithScalarMultiple
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowIdentityScalarMultipleAndDifferenceOnVectors
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowDifferenceIsSumWithNegation
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowDoubleNegation
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultDistributesOverSum
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultAssociative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimNegationFactorsOutOfTensorPowProduct
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ComplexScalarVectorMatrixCalculationsByComponents

namespace Ising2D

open Matrix Filter Topology

private def oddConstantColumns {M : ℕ} (v : Conf M → ℂ) : TensorPow M :=
  fun i _ => v i

private theorem oddProductColumn {M : ℕ} (A : TensorPow M) (v : Conf M → ℂ)
    (i : Conf M) : (A * oddConstantColumns v) i default = (A *ᵥ v) i := by
  simp [Matrix.mul_apply, Matrix.mulVec, oddConstantColumns, dotProduct]

private theorem oddMulVecNeg {M : ℕ} (A : TensorPow M) (v : Conf M → ℂ) :
    A *ᵥ (-v) = -(A *ᵥ v) := by
  have hcol : oddConstantColumns (-v) = -oddConstantColumns v := by ext i j; rfl
  funext i
  calc
    (A *ᵥ (-v)) i = (A * oddConstantColumns (-v)) i default :=
      (oddProductColumn A (-v) i).symm
    _ = (A * (-oddConstantColumns v)) i default := by rw [hcol]
    _ = (-(A * oddConstantColumns v)) i default :=
      congrArg (fun X : TensorPow M => X i default) (mul_neg_matrix_tensorPow A (oddConstantColumns v))
    _ = -((A *ᵥ v) i) := by rw [Matrix.neg_apply, oddProductColumn]
    _ = (-(A *ᵥ v)) i := rfl

private theorem oddVecSubEqAddNeg {M : ℕ} (u v : Conf M → ℂ) :
    u - v = u + -v := by
  funext i
  have h := congrArg (fun X : TensorPow M => X i default)
    (sub_eq_add_neg_tensorPow (oddConstantColumns u) (oddConstantColumns v))
  simpa only [Matrix.sub_apply, Matrix.add_apply, Matrix.neg_apply,
    oddConstantColumns, Pi.sub_apply, Pi.add_apply, Pi.neg_apply] using h

private theorem oddVecDoubleNeg {M : ℕ} (v : Conf M → ℂ) : -(-v) = v := by
  funext i
  have h := congrArg (fun X : TensorPow M => X i default)
    (neg_neg_tensorPow (oddConstantColumns v))
  simpa only [Matrix.neg_apply, oddConstantColumns, Pi.neg_apply] using h

private theorem oddAddMulVec {M : ℕ} (A B : TensorPow M) (v : Conf M → ℂ) :
    (A + B) *ᵥ v = A *ᵥ v + B *ᵥ v := by
  funext i
  calc
    ((A + B) *ᵥ v) i = ((A + B) * oddConstantColumns v) i default :=
      (oddProductColumn (A + B) v i).symm
    _ = (A * oddConstantColumns v + B * oddConstantColumns v) i default :=
      congrArg (fun X : TensorPow M => X i default)
        (add_mul_matrix_tensorPow A B (oddConstantColumns v))
    _ = (A *ᵥ v) i + (B *ᵥ v) i := by
      rw [Matrix.add_apply, oddProductColumn, oddProductColumn]
    _ = (A *ᵥ v + B *ᵥ v) i := rfl

/-- 本文の `S - εR` と巡回和による表示の一致。 -/
theorem H1JordanWigner_eq_sub (r : ℕ) :
    H1JordanWigner (r + 2) =
      (∑ m : Fin (r + 1), Y (Fin.castSucc m) * Z (Fin.succ m)) -
        epsilon (r + 2) * (Y (Fin.last (r + 1)) * Z 0) := by
  rw [H1JordanWigner, finset_sum_fin_matrix_succ r, sub_eq_add_neg_tensorPow]
  congr 1
  · refine Finset.sum_congr rfl fun m _ => ?_
    have hlt : ((Fin.castSucc m : Fin (r + 2)) : ℕ) + 1 < r + 2 := by
      simp only [Fin.val_castSucc]
      omega
    have hnext : nextSite (Fin.castSucc m) = Fin.succ m :=
      Fin.ext (by rw [nextSite_val_of_lt hlt]; simp)
    rw [if_neg (Nat.ne_of_lt hlt), hnext]
  · have hlast : ((Fin.last (r + 1) : Fin (r + 2)) : ℕ) + 1 = r + 2 := by simp
    have hnext : nextSite (Fin.last (r + 1)) = 0 :=
      Fin.ext (by rw [nextSite_val_of_last hlast]; rfl)
    rw [if_pos hlast, hnext, mat_mult_associative_tensorPow]

private noncomputable def minusGenerator (r : ℕ) (K1 : ℝ) : TensorPow (r + 2) :=
  (Complex.I * (K1 : ℂ)) • H1JordanWigner (r + 2)

private noncomputable def minusFixedGenerator (r : ℕ) (K1 : ℝ) : TensorPow (r + 2) :=
  (Complex.I * (K1 : ℂ)) • H1minus (r + 2)

/-- 本文 Step 1: `ε` と `R`, `G`, `G⁽⁻⁾` は可換。 -/
theorem minus_generators_commute_epsilon (r : ℕ) (K1 : ℝ) :
    Commute (epsilon (r + 2)) (Y (Fin.last (r + 1)) * Z 0) ∧
      Commute (epsilon (r + 2)) (minusGenerator r K1) ∧
      Commute (epsilon (r + 2)) (minusFixedGenerator r K1) := by
  let S : TensorPow (r + 2) :=
    ∑ m : Fin (r + 1), Y (Fin.castSucc m) * Z (Fin.succ m)
  let R : TensorPow (r + 2) := Y (Fin.last (r + 1)) * Z 0
  have hR : Commute (epsilon (r + 2)) R :=
    epsilon_commute_jordanWigner_YZ (r + 2) (Fin.last (r + 1)) 0
  have hS : epsilon (r + 2) * S = S * epsilon (r + 2) :=
    (epsilon_commute_open_chain_YZ_sum r).eq
  have hER : epsilon (r + 2) * (epsilon (r + 2) * R) =
      (epsilon (r + 2) * R) * epsilon (r + 2) := by
    calc
      epsilon (r + 2) * (epsilon (r + 2) * R)
          = epsilon (r + 2) * (R * epsilon (r + 2)) :=
            congrArg (fun X : TensorPow (r + 2) => epsilon (r + 2) * X) hR.eq
      _ = (epsilon (r + 2) * R) * epsilon (r + 2) :=
        (mat_mult_associative_tensorPow _ _ _).symm
  have hG : Commute (epsilon (r + 2)) (minusGenerator r K1) := by
    unfold minusGenerator
    rw [H1JordanWigner_eq_sub]
    exact mul_smul_comm_of_commute_tensorPow _ _ _
      (mul_sub_eq_sub_mul_of_commute_tensorPow _ _ _ hS hER)
  have hB : Commute (epsilon (r + 2)) (minusFixedGenerator r K1) := by
    unfold minusFixedGenerator
    exact mul_smul_comm_of_commute_tensorPow _ _ _ (epsilon_commute_H1minus r)
  exact ⟨hR, hG, hB⟩

/-- 本文 Step 2: `ε` と可換な行列は奇固有空間を保つ。 -/
theorem odd_eigenspace_invariant_of_commute (r : ℕ) {A : TensorPow (r + 2)}
    (hA : Commute (epsilon (r + 2)) A) {f : Conf (r + 2) → ℂ}
    (hf : f ∈ oddEigenvectors (r + 2) (by omega)) :
    A *ᵥ f ∈ oddEigenvectors (r + 2) (by omega) := by
  have hfε : endMap (epsilon (r + 2)) f = (-1 : ℂ) • f := by
    rw [endMap_eq_mulVec, vec_neg_one_smul_by_components]
    exact hf
  change epsilon (r + 2) *ᵥ (A *ᵥ f) = -(A *ᵥ f)
  calc
    epsilon (r + 2) *ᵥ (A *ᵥ f)
        = endMap (epsilon (r + 2)) (endMap A f) := by
          rw [endMap_eq_mulVec, endMap_eq_mulVec]
    _ = endMap (epsilon (r + 2) * A) f :=
          (by simp only [endMap_eq_mulVec, mat_mult_associative_mulVec_tensorPow])
    _ = endMap (A * epsilon (r + 2)) f := by rw [hA.eq]
    _ = endMap A (endMap (epsilon (r + 2)) f) :=
      (by simp only [endMap_eq_mulVec, mat_mult_associative_mulVec_tensorPow])
    _ = endMap A ((-1 : ℂ) • f) := by rw [hfε]
    _ = endMap A (-f) := by rw [vec_neg_one_smul_by_components]
    _ = -(endMap A f) := by
      simp only [endMap_eq_mulVec]
      exact oddMulVecNeg A f
    _ = -(A *ᵥ f) := by rw [endMap_eq_mulVec]

/-- 本文 Step 3: 奇固有ベクトル上で二つの指数生成子の作用は一致する。 -/
theorem minus_generators_agree_on_odd (r : ℕ) (K1 : ℝ)
    {f : Conf (r + 2) → ℂ} (hf : f ∈ oddEigenvectors (r + 2) (by omega)) :
    endMap (minusGenerator r K1) f = endMap (minusFixedGenerator r K1) f := by
  let S : TensorPow (r + 2) :=
    ∑ m : Fin (r + 1), Y (Fin.castSucc m) * Z (Fin.succ m)
  let R : TensorPow (r + 2) := Y (Fin.last (r + 1)) * Z 0
  let c : ℂ := Complex.I * (K1 : ℂ)
  have hR : Commute (epsilon (r + 2)) R := (minus_generators_commute_epsilon r K1).1
  have hRf : endMap (epsilon (r + 2)) (endMap R f) = -(endMap R f) := by
    have hmem := odd_eigenspace_invariant_of_commute r hR hf
    change epsilon (r + 2) *ᵥ (R *ᵥ f) = -(R *ᵥ f) at hmem
    simpa only [endMap_eq_mulVec] using hmem
  calc
    endMap (minusGenerator r K1) f
        = endMap (c • (S - epsilon (r + 2) * R)) f := by
          rw [minusGenerator, H1JordanWigner_eq_sub]
    _ = c • endMap (S - epsilon (r + 2) * R) f := by
      simp only [endMap_eq_mulVec]
      exact smul_mulVec_tensorPow c (S - epsilon (r + 2) * R) f
    _ = c • (endMap S f - endMap (epsilon (r + 2) * R) f) := by
      rw [endMap_eq_mulVec, endMap_eq_mulVec, endMap_eq_mulVec]
      rw [← sub_mulVec_tensorPow]
    _ = c • (endMap S f - endMap (epsilon (r + 2)) (endMap R f)) := by
      simp only [endMap_eq_mulVec, mat_mult_associative_mulVec_tensorPow]
    _ = c • (endMap S f - -(endMap R f)) := by rw [hRf]
    _ = c • (endMap S f + -(-(endMap R f))) := by
      rw [oddVecSubEqAddNeg]
    _ = c • (endMap S f + endMap R f) := by rw [oddVecDoubleNeg]
    _ = c • endMap (S + R) f := by
      simp only [endMap_eq_mulVec]
      rw [oddAddMulVec]
    _ = c • endMap (H1minus (r + 2)) f := by rw [H1minus_eq_add]
    _ = endMap (minusFixedGenerator r K1) f := by
      rw [minusFixedGenerator]
      simp only [endMap_eq_mulVec, c]
      rw [smul_mulVec_tensorPow]

/-- 本文 Step 4: 生成子の一致と奇固有空間の不変性から、全ての冪の作用が一致する。 -/
theorem minus_generator_powers_agree_on_odd (r : ℕ) (K1 : ℝ)
    {f : Conf (r + 2) → ℂ} (hf : f ∈ oddEigenvectors (r + 2) (by omega)) (k : ℕ) :
    (endMap (minusGenerator r K1))^[k] f =
      (endMap (minusFixedGenerator r K1))^[k] f := by
  induction k generalizing f with
  | zero => rfl
  | succ k ih =>
      have hG : Commute (epsilon (r + 2)) (minusGenerator r K1) :=
        (minus_generators_commute_epsilon r K1).2.1
      have hg : endMap (minusGenerator r K1) f ∈ oddEigenvectors (r + 2) (by omega) := by
        rw [endMap_eq_mulVec]
        exact odd_eigenspace_invariant_of_commute r hG hf
      have heq := minus_generators_agree_on_odd r K1 hf
      calc
        (endMap (minusGenerator r K1))^[k + 1] f
            = (endMap (minusGenerator r K1))^[k] (endMap (minusGenerator r K1) f) :=
              Function.iterate_succ_apply _ _ _
        _ = (endMap (minusFixedGenerator r K1))^[k] (endMap (minusGenerator r K1) f) := ih hg
        _ = (endMap (minusFixedGenerator r K1))^[k] (endMap (minusFixedGenerator r K1) f) := by rw [heq]
        _ = (endMap (minusFixedGenerator r K1))^[k + 1] f :=
              (Function.iterate_succ_apply _ _ _).symm

/-- 本文 Step 5: 各有限部分和は項ごとに一致する。 -/
theorem minus_generator_partial_sums_agree_on_odd (r : ℕ) (K1 : ℝ)
    {f : Conf (r + 2) → ℂ} (hf : f ∈ oddEigenvectors (r + 2) (by omega)) (N : ℕ) :
    (∑ k ∈ Finset.range (N + 1), ((Nat.factorial k : ℂ))⁻¹ •
      (endMap (minusGenerator r K1))^[k] f) =
    (∑ k ∈ Finset.range (N + 1), ((Nat.factorial k : ℂ))⁻¹ •
      (endMap (minusFixedGenerator r K1))^[k] f) := by
  apply Finset.sum_congr rfl
  intro k _
  rw [minus_generator_powers_agree_on_odd r K1 hf k]

private theorem oddVecSubAddSubCancel {ι : Type*} (a b c : ι → ℂ) : (a - b) + (b - c) = a - c := by
  funext i
  change (a i - b i) + (b i - c i) = a i - c i
  complex_by_components

private theorem oddVecSubEqNegOneSmul {ι : Type*} (a b : ι → ℂ) : a - b = (-1 : ℂ) • (b - a) := by
  funext i
  change a i - b i = -1 * (b i - a i)
  complex_by_components

private theorem oddVecEqOfSubEqZero {ι : Type*} {a b : ι → ℂ} (h : a - b = 0) : a = b :=
  funext fun i => (complex_sub_eq_zero_iff_by_components (a i) (b i)).mp (congrFun h i)

/-- `|-1_ℂ| = √((-1)² + 0²) = 1`。 -/
private theorem oddNormNegOne : ‖(-1 : ℂ)‖ = 1 := by
  rw [Complex.norm_def]
  change Real.sqrt (Complex.normSq ⟨-1, -0⟩) = 1
  rw [Complex.normSq_mk, show (-1 : ℝ) * -1 + -0 * -0 = 1 by ring]
  obtain ⟨h0, h1⟩ := real_sqrt_nonneg_and_sq 1 (by norm_num)
  nlinarith

/-- 本文 `V1_restriction_to_odd_eigenspace`。同じ部分和の極限の一意性を使う。 -/
theorem V1_restriction_to_odd_eigenspace (r : ℕ) (K1 : ℝ)
    {f : Conf (r + 2) → ℂ} (hf : f ∈ oddEigenvectors (r + 2) (by omega)) :
    V1 (r + 2) K1 *ᵥ f = V1minus (r + 2) K1 *ᵥ f := by
  let A : TensorPow (r + 2) := minusGenerator r K1
  let B : TensorPow (r + 2) := minusFixedGenerator r K1
  set α := endMap (NormedSpace.exp A) f
  set β := endMap (NormedSpace.exp B) f
  set T : ℕ → (Conf (r + 2) → ℂ) := fun N =>
    ∑ k ∈ Finset.range (N + 1), ((Nat.factorial k : ℂ))⁻¹ • (endMap A)^[k] f
  have hα : Tendsto (fun N => ‖WithLp.toLp 2 (T N - α)‖) atTop (𝓝 0) :=
    (end_preserves_matrix_exponential A f).1
  have hβ : Tendsto (fun N => ‖WithLp.toLp 2 (T N - β)‖) atTop (𝓝 0) :=
    (end_preserves_matrix_exponential B f).1.congr fun N => by
      simp only [T, A, B]
      rw [minus_generator_partial_sums_agree_on_odd r K1 hf N]
  have hle : ∀ N, ‖WithLp.toLp 2 (α - β)‖ ≤
      ‖WithLp.toLp 2 (T N - α)‖ + ‖WithLp.toLp 2 (T N - β)‖ := fun N =>
    calc
      ‖WithLp.toLp 2 (α - β)‖
          = ‖WithLp.toLp 2 ((α - T N) + (T N - β))‖ := by rw [oddVecSubAddSubCancel]
      _ ≤ ‖WithLp.toLp 2 (α - T N)‖ + ‖WithLp.toLp 2 (T N - β)‖ :=
        vector_norm_add_le _ _
      _ = ‖WithLp.toLp 2 (T N - α)‖ + ‖WithLp.toLp 2 (T N - β)‖ := by
        rw [show α - T N = (-1 : ℂ) • (T N - α) from oddVecSubEqNegOneSmul _ _,
          vector_norm_smul, oddNormNegOne, one_mul]
  have hzero : ‖WithLp.toLp 2 (α - β)‖ = 0 :=
    le_antisymm (ge_of_tendsto' (by simpa using hα.add hβ) hle)
      (vector_norm_nonneg_and_eq_zero_iff _).1
  have hαβ : α = β := oddVecEqOfSubEqZero ((vector_norm_nonneg_and_eq_zero_iff _).2.1 hzero)
  calc
    V1 (r + 2) K1 *ᵥ f = endMap (V1 (r + 2) K1) f :=
      (endMap_eq_mulVec _ _).symm
    _ = endMap (NormedSpace.exp A) f := by
      rw [V1_in_Z_Y_epsilon (by omega : 2 ≤ r + 2)]
      rfl
    _ = endMap (NormedSpace.exp B) f := hαβ
    _ = endMap (V1minus (r + 2) K1) f := by rw [V1minus]; rfl
    _ = V1minus (r + 2) K1 *ᵥ f := endMap_eq_mulVec _ _

end Ising2D

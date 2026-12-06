/-
# 共役は行列の exp と交換する（具体版）

正本: `structured-latex/content/eigenvalue_problem_eigenvalues_of_V_plus.ts`
（`evenEigen_claim_conjugation_commutes_with_matrix_exp`、ラベル **`conjugation_commutes_with_matrix_exp`**）

人手の主張: 正則な `B ∈ Mat(n, ℂ)` と `X ∈ Mat(n, ℂ)` について `T_B(exp(X)) = exp(T_B(X))`。
Lean の具体版は `n = 2^{M_col}`（`TensorPow M`）の場合で、`B` を `TensorPow M` の単元として受け取る
（`T_B` は `mat_conj` の具体版 `Conjugation.T`。単元の `↑B⁻¹` が `conjugation_is_ring_homomorphism` の正則の意味の逆行列）。

## 人手証明との対応

| 人手 | Lean |
| --- | --- |
| 準備の `P_N(A)` | `matExpSeriesPartialSum A N`（`matrix_exp_series_converges` の部分和と同じもの） |
| 準備の `P_N(A) → exp(A)`（`def_exp` (1) と `matrix_exp_series_converges` (1)） | `conj_exp_partialSum_tendsto` |
| Step 1（冪の共役。`conjugation_is_ring_homomorphism` の単位的・乗法的） | `conj_pow_tensorPow_unit` |
| Step 2（部分和の共役。`mat_conj` の和・スカラー倍を保つこと） | `conj_matExpSeriesPartialSum` |
| Step 3（部分和の共役の極限） | 主定理の `hconj` |
| 結論（極限の一意性） | 主定理の最後の `tendsto_nhds_unique` |

Step 3 の人手は行列の積の連続性（法則の章の主張）を二度当てる。Lean はその中身である
`‖(BW)B^{-1} − (BW')B^{-1}‖ ≤ ‖B‖‖B^{-1}‖‖W − W'‖`（`matrix_norm_submultiplicativity`）で書く。
ノルムは mathlib の Frobenius ノルムで、`def_matrix_norm` の行列ノルムと値が一致する。
-/
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimMatrixExpSeriesConverges
import Ising2D.Representation
import Ising2D.MathematicalTools.InvertibleMatricesLinearMapCorrespondenceAndConjugation.ClaimConjugationIsRingHom
import Ising2D.MathematicalTools.InvertibleMatricesLinearMapCorrespondenceAndConjugation.ClaimTensorPowConjugationIsRingHom
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowConjugationPreservesSum
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowConjugationPreservesScalarMultiple
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.DefinitionMatrixOperationsOverMultiIndices

namespace Ising2D

open Filter Topology

section ConjugationCommutesWithMatrixExp

attribute [local instance] Matrix.frobeniusNormedAddCommGroup Matrix.frobeniusNormedSpace

variable {M : ℕ}

/-- 人手 準備: `def_exp` (1) と `matrix_exp_series_converges` (1) より `P_N(A) → exp(A)`。
`matrix_exp_series_converges` (1) の極限 `L` は、`def_exp` (1) の `exp(A)`（`matExp_hasSum`）と極限の一意性で一致する。 -/
theorem conj_exp_partialSum_tendsto (A : TensorPow M) :
    Tendsto (matExpSeriesPartialSum A) atTop (𝓝 (matExp A)) := by
  obtain ⟨L, hL⟩ := (matrix_exp_series_converges A).1
  have hexp : Tendsto (matExpSeriesPartialSum A) atTop (𝓝 (matExp A)) :=
    (tendsto_add_atTop_iff_nat 1).2 (matExp_hasSum A).tendsto_sum_nat
  rwa [tendsto_nhds_unique hL hexp] at hL

/-- 人手 Step 1: `T_B(X^p) = (T_B(X))^p`（`p` についての帰納法）。 -/
theorem conj_pow_tensorPow_unit (B : (TensorPow M)ˣ) (X : TensorPow M) (p : ℕ) :
    Conjugation.T B (X ^ p) = (Conjugation.T B X) ^ p := by
  induction p with
  | zero =>
    calc Conjugation.T B (X ^ 0)
        = Conjugation.T B 1 := by rw [(tensorPow_pow_zero_and_succ X).1]   -- `def_exp` (1) の `X^0 := I`
      _ = 1 := Conjugation.conj_one_tensorPow (B : TensorPow M) ((B⁻¹ : (TensorPow M)ˣ) : TensorPow M)
            B.mul_inv                                                     -- `conjugation_is_ring_homomorphism` の単位的
      _ = (Conjugation.T B X) ^ 0 := ((tensorPow_pow_zero_and_succ _).1).symm  -- `def_exp` (1) の `(T_B(X))^0 := I`
  | succ p ih =>
    calc Conjugation.T B (X ^ (p + 1))
        = Conjugation.T B (X ^ p * X) := by rw [(tensorPow_pow_zero_and_succ X).2 p]  -- `X^{p+1} := X^pX`
      _ = Conjugation.T B (X ^ p) * Conjugation.T B X :=
          Conjugation.conj_mul_tensorPow (B : TensorPow M) ((B⁻¹ : (TensorPow M)ˣ) : TensorPow M)
            B.inv_mul _ _                                                 -- `conjugation_is_ring_homomorphism` の乗法的
      _ = (Conjugation.T B X) ^ p * Conjugation.T B X := by rw [ih]      -- 帰納法の仮定
      _ = (Conjugation.T B X) ^ (p + 1) := ((tensorPow_pow_zero_and_succ _).2 p).symm  -- `def_exp` (1)

/-- 人手 Step 2: `T_B(P_N(X)) = P_N(T_B(X))`（`N` についての帰納法）。 -/
theorem conj_matExpSeriesPartialSum (B : (TensorPow M)ˣ) (X : TensorPow M) (N : ℕ) :
    Conjugation.T B (matExpSeriesPartialSum X N) = matExpSeriesPartialSum (Conjugation.T B X) N := by
  induction N with
  | zero =>
    calc Conjugation.T B (matExpSeriesPartialSum X 0)
        = Conjugation.T B (((Nat.factorial 0 : ℂ))⁻¹ • X ^ 0) := by
          simp only [matExpSeriesPartialSum, zero_add, Finset.sum_range_one]  -- 準備の `P_0(X) = c_0X^0`
      _ = ((Nat.factorial 0 : ℂ))⁻¹ • Conjugation.T B (X ^ 0) :=
          conj_smul_tensorPow _ _ _ _                                     -- `mat_conj` のスカラー倍を保つこと
      _ = ((Nat.factorial 0 : ℂ))⁻¹ • (Conjugation.T B X) ^ 0 := by
          rw [conj_pow_tensorPow_unit]                                    -- Step 1 の `p = 0`
      _ = matExpSeriesPartialSum (Conjugation.T B X) 0 := by
          simp only [matExpSeriesPartialSum, zero_add, Finset.sum_range_one]  -- 準備の `P_0(T_B(X))`
  | succ N ih =>
    calc Conjugation.T B (matExpSeriesPartialSum X (N + 1))
        = Conjugation.T B (matExpSeriesPartialSum X N
            + ((Nat.factorial (N + 1) : ℂ))⁻¹ • X ^ (N + 1)) := by
          rw [matExpSeriesPartialSum, Finset.sum_range_succ]; rfl         -- 準備の `P_{N+1}(X) = P_N(X) + c_{N+1}X^{N+1}`
      _ = Conjugation.T B (matExpSeriesPartialSum X N)
            + Conjugation.T B (((Nat.factorial (N + 1) : ℂ))⁻¹ • X ^ (N + 1)) :=
          conj_add_tensorPow _ _ _ _                                      -- `mat_conj` の和を保つこと
      _ = matExpSeriesPartialSum (Conjugation.T B X) N
            + Conjugation.T B (((Nat.factorial (N + 1) : ℂ))⁻¹ • X ^ (N + 1)) := by
          rw [ih]                                                         -- 帰納法の仮定
      _ = matExpSeriesPartialSum (Conjugation.T B X) N
            + ((Nat.factorial (N + 1) : ℂ))⁻¹ • Conjugation.T B (X ^ (N + 1)) :=
          congrArg (matExpSeriesPartialSum (Conjugation.T B X) N + ·)
            (conj_smul_tensorPow _ _ _ _)                                 -- `mat_conj` のスカラー倍を保つこと
      _ = matExpSeriesPartialSum (Conjugation.T B X) N
            + ((Nat.factorial (N + 1) : ℂ))⁻¹ • (Conjugation.T B X) ^ (N + 1) := by
          rw [conj_pow_tensorPow_unit]                                    -- Step 1 の `p = N+1`
      _ = matExpSeriesPartialSum (Conjugation.T B X) (N + 1) := by
          rw [matExpSeriesPartialSum, matExpSeriesPartialSum, Finset.sum_range_succ (n := N + 1)]
                                                                          -- 準備の `P_{N+1}(T_B(X))`

/-- **人手 `conjugation_commutes_with_matrix_exp`**（`n = 2^{M_col}`）: 正則な `B` について `T_B(exp(X)) = exp(T_B(X))`。 -/
theorem conjugation_commutes_with_matrix_exp_tensorPow (B : (TensorPow M)ˣ) (X : TensorPow M) :
    Conjugation.T B (matExp X) = matExp (Conjugation.T B X) := by
  -- Step 3 の評価（行列の積の連続性の中身）: `‖T_B(W) − T_B(W')‖ ≤ ‖B‖‖B^{-1}‖‖W − W'‖`
  have hle : ∀ W W' : TensorPow M,
      ‖Conjugation.T B W - Conjugation.T B W'‖
        ≤ ‖(B : TensorPow M)‖ * ‖((B⁻¹ : (TensorPow M)ˣ) : TensorPow M)‖ * ‖W - W'‖ := by
    intro W W'
    calc ‖Conjugation.T B W - Conjugation.T B W'‖
        = ‖(B : TensorPow M) * (W - W') * ((B⁻¹ : (TensorPow M)ˣ) : TensorPow M)‖ := by
          rw [Conjugation.T, Conjugation.T, mul_sub, sub_mul]
      _ ≤ ‖(B : TensorPow M) * (W - W')‖ * ‖((B⁻¹ : (TensorPow M)ˣ) : TensorPow M)‖ :=
          Matrix.frobenius_norm_mul _ _
      _ ≤ ‖(B : TensorPow M)‖ * ‖W - W'‖ * ‖((B⁻¹ : (TensorPow M)ˣ) : TensorPow M)‖ := by
          gcongr
          exact Matrix.frobenius_norm_mul _ _
      _ = ‖(B : TensorPow M)‖ * ‖((B⁻¹ : (TensorPow M)ˣ) : TensorPow M)‖ * ‖W - W'‖ := by ring
  -- 準備: `P_N(X) → exp(X)`
  have hX := conj_exp_partialSum_tendsto X
  -- Step 3: `T_B(P_N(X)) → T_B(exp(X))`
  have hconj : Tendsto (fun N => Conjugation.T B (matExpSeriesPartialSum X N)) atTop
      (𝓝 (Conjugation.T B (matExp X))) := by
    have hX0 := tendsto_iff_norm_sub_tendsto_zero.1 hX
    refine tendsto_iff_norm_sub_tendsto_zero.2 ?_
    have h0 : Tendsto
        (fun N => ‖(B : TensorPow M)‖ * ‖((B⁻¹ : (TensorPow M)ˣ) : TensorPow M)‖
          * ‖matExpSeriesPartialSum X N - matExp X‖) atTop (𝓝 0) := by
      simpa using hX0.const_mul (‖(B : TensorPow M)‖ * ‖((B⁻¹ : (TensorPow M)ˣ) : TensorPow M)‖)
    exact squeeze_zero (fun _ => norm_nonneg _) (fun N => hle _ _) h0
  -- 結論: Step 2 で `C_N = P_N(T_B(X))`、準備より `C_N → exp(T_B(X))`
  have hconj' : Tendsto (matExpSeriesPartialSum (Conjugation.T B X)) atTop
      (𝓝 (Conjugation.T B (matExp X))) := by
    simpa only [conj_matExpSeriesPartialSum] using hconj
  -- 二つの極限に極限の一意性（`matrix_norm_triangle_inequality` (4)）
  exact tendsto_nhds_unique hconj' (conj_exp_partialSum_tendsto (Conjugation.T B X))

end ConjugationCommutesWithMatrixExp

end Ising2D

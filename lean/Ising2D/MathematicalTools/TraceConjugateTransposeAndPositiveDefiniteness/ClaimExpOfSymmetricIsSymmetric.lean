/-
# 転置で不変な行列の exp は転置で不変（**具体版**）

対応する人手証明のラベル: `exp_of_symmetric_is_symmetric`
（`structured-latex/content/009_eigenvalues_of_V.ts` の `eigenvalues_of_V_claim_exp_of_symmetric_is_symmetric`）。

**必要十分版**: `Ising2D/NecSuf/SeriesOfSymmetricIsSymmetric.lean`。具体版をその特殊化として導くのは
`ClaimExpOfSymmetricIsSymmetricFromNecSuf.lean`。

## 人手証明との対応

| 人手 | Lean |
| --- | --- |
| 冒頭の `(I^⊤)_{kl}` の 4 行（`def_matrix_transpose` → `def_identity_matrix` → `def_kronecker_delta` → `def_identity_matrix`） | `identity_transpose_tensorPow` の `calc` の 4 段（前に Lean だけの準備として、`ν^{-1}`（`σ`）を取り、その全射で添字を `σ k`・`σ l` と書く） |
| 準備 `SS^m = S^mS` の `m = 0` の 4 行と `m → m+1` の 4 行 | `tensorPow_mul_pow_comm` の 2 つの `calc` |
| 準備 `(S^m)^⊤ = S^m` の `m = 0` の 3 行と `m → m+1` の 6 行（`transpose_of_matrix_product`） | `tensorPow_pow_transpose_of_transpose_eq` の 2 つの `calc` |
| 部分和 `E_N := Σ_{m=0}^{N}(1/m!)S^m` と成分の式 `(E_N)_{kl} = Σ_{m=0}^{N}(1/m!)_ℂ(S^m)_{kl}` | `expPartialSum`、`expPartialSum_apply` |
| `((E_N)^⊤)_{kl}` の 5 行と「すべての `N` で `E_N^⊤ = E_N`」 | `expPartialSum_transpose_apply` の `calc` の 5 段、`expPartialSum_transpose` |
| `def_exp` (1) の `E_N → exp(S)`、`transpose_preserves_matrix_limits` の `E_N^⊤ → exp(S)^⊤`、`E_N^⊤ = E_N` による書き換え、`matrix_norm_triangle_inequality` (4)（極限の一意性） | `matExp_transpose_of_transpose_eq` の `hE`・`hT`・書き換え・`matrix_limit_unique` |

* 行列は `TensorPow M`（添字 `Conf M`）で述べる。使う側（`W_is_real_symmetric_positive_definite` の Step 2 の `B = exp(½K_1D)`・`A = exp(S_2)`）が
  `TensorPow M` の `matExp` だからである。人手の `n` は `2^{M_col}` にあたる。添字が `Conf M` なので、
  `transpose_of_matrix_product` は添字を `Fin (2^M)` へ付け替えて具体版 `matrix_transpose_mul` を引く。
  `transpose_preserves_matrix_limits` も同じく、行列の列を添字 `Fin (2^M)` へ付け替えて具体版 `matrix_transpose_tendsto` を引く
  （`transpose_tendsto_tensorPow_from_fin`。付け替えが行列ノルムを変えないことは、ノルムの和の添字を同じ全単射で付け替えて示す）。
  `identity_matrix_is_left_unit_of_mat_mult`・`identity_matrix_is_right_unit_of_mat_mult` は、`TensorPow M` での具体版 `identity_matrix_mul_tensorPow`・`mul_identity_matrix_tensorPow`
  （`ClaimIdentityAndScalarMultipleInTensorPowProduct.lean`）を引く。
* `def_matrix_power` の冪 `A^0 := I`・`A^{m+1} := A^mA` は、`TensorPow M` での一致の補題 `tensorPow_pow_zero_and_succ`
  （`DefinitionMatrixOperationsOverMultiIndices.lean`）の二つの式で引く。
  `mat_mult_associative` は `TensorPow M` での具体版 `mat_mult_associative_tensorPow`（`ClaimTensorPowMatMultAssociative.lean`）を引く。
* 部分和の成分の式は、人手が `def_matrix_sum` を項の数についての帰納法で、`def_matrix_scalar_multiple` を各項へ当てはめて得ている段で、
  Lean は和とスカラー倍の成分の定義そのもの（mathlib の `Matrix.sum_apply`・`Matrix.smul_apply`）で閉じる。
* `def_exp` (1) の「部分和 `Σ_{m=0}^{N}` が `exp(S)` へ収束する」は、`def_exp` の具体版 `matrix_exp_eq_limit_of_partial_sums` で引く。
  ノルムは mathlib の Frobenius ノルムで、`def_matrix_norm` の行列ノルムと値が一致する（`ClaimTransposePreservesMatrixNormAndLimits.lean` と同じ入れ方）。
  極限の段で `ℝ` へ脱出する（人手の主張に書いてある）。
* 極限の一意性（人手 `matrix_norm_triangle_inequality` (4)）は、具体版 `matrix_limit_unique` を引く。
-/
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.ClaimMatrixNormTriangleInequality
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimMatrixExpSeriesConverges
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultAssociative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTransposeOfMatrixProduct
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.ClaimTransposePreservesMatrixNormAndLimits
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityAndScalarMultipleInTensorPowProduct
import Mathlib.Logic.Equiv.Fin.Basic
import Ising2D.Representation
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.DefinitionMatrixOperationsOverMultiIndices
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionFiniteSumOverIndexSet

namespace Ising2D

open Matrix Filter Topology

attribute [local instance] Matrix.frobeniusNormedAddCommGroup

variable {M : ℕ}

/-- 人手 冒頭の `I^⊤ = I`（成分の 4 行）。人手の成分 `(I^⊤)_{kl}`（`k, l ∈ {1,…,2^M}`）は Lean の `1ᵀ (σ k) (σ l)` に当たる
（`σ` は `ν^{-1}`。`def_inverse_of_kronecker_numbering`）。`σ` の全射により Lean の全ての添字はこの形に書ける。
`σ` を取ることと全射を示すことは、4 段の前に置く Lean だけの準備である。 -/
theorem identity_transpose_tensorPow : (1 : TensorPow M)ᵀ = 1 := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M     -- `def_inverse_of_kronecker_numbering`
  -- `ν^{-1}` の全射: `ν(I)` の番号 `k` について `ν(ν^{-1}(k)) = ν(I)` と `ν` の単射（`kronecker_numbering_injective`）から
  have hσsurj : ∀ I, ∃ k, σ k = I := fun I => by
    obtain ⟨k, hk⟩ := hord I
    exact ⟨k, kronecker_numbering_injective _ _ (by rw [hσ, hk])⟩
  refine Matrix.ext fun I J => ?_
  obtain ⟨k, rfl⟩ := hσsurj I
  obtain ⟨l, rfl⟩ := hσsurj J
  calc (1 : TensorPow M)ᵀ (σ k) (σ l)
      = (1 : TensorPow M) (σ l) (σ k) := rfl                         -- `def_matrix_transpose`（`B → I`, `p → k`, `q → l`）
    _ = kroneckerDelta l k := tensorPow_one_apply_eq_identity_matrix M n σ hσ l k
                                                                      -- `def_identity_matrix`（`i → l`, `j → k`）
    _ = kroneckerDelta k l := by
        unfold kroneckerDelta; simp only [eq_comm]                    -- `def_kronecker_delta` で `l = k` と `k = l` は同じ条件
    _ = (1 : TensorPow M) (σ k) (σ l) := (tensorPow_one_apply_eq_identity_matrix M n σ hσ k l).symm
                                                                      -- `def_identity_matrix`（`i → k`, `j → l`）

/-- 人手 準備: すべての `m` について `SS^m = S^mS`（`m` についての帰納法）。 -/
theorem tensorPow_mul_pow_comm (S : TensorPow M) (m : ℕ) : S * S ^ m = S ^ m * S := by
  induction m with
  | zero =>
    calc S * S ^ 0 = S * 1 := by rw [(tensorPow_pow_zero_and_succ S).1]                      -- `def_matrix_power` の `A^0 := I`
      _ = S := mul_identity_matrix_tensorPow S                        -- `identity_matrix_is_right_unit_of_mat_mult`
      _ = 1 * S := (identity_matrix_mul_tensorPow S).symm             -- `identity_matrix_is_left_unit_of_mat_mult`
      _ = S ^ 0 * S := by rw [(tensorPow_pow_zero_and_succ S).1]                               -- `def_matrix_power` の `A^0 := I`
  | succ m ih =>
    calc S * S ^ (m + 1) = S * (S ^ m * S) := by rw [(tensorPow_pow_zero_and_succ S).2 m]      -- `def_matrix_power` の `A^{m+1} := A^mA`
      _ = (S * S ^ m) * S := (mat_mult_associative_tensorPow _ _ _).symm -- `mat_mult_associative`
      _ = (S ^ m * S) * S := by rw [ih]                               -- 帰納法の仮定
      _ = S ^ (m + 1) * S := by rw [(tensorPow_pow_zero_and_succ S).2 m]                         -- `def_matrix_power` の `A^{m+1} := A^mA`

private theorem transpose_mul_tensorPow_from_fin (A B : TensorPow M) :
    (A * B)ᵀ = Bᵀ * Aᵀ := by
  let e : Conf M ≃ Fin (2 ^ M) := finFunctionFinEquiv
  apply (Matrix.reindex e e).injective
  calc
    Matrix.reindex e e ((A * B)ᵀ)
        = (Matrix.reindex e e (A * B))ᵀ := (Matrix.transpose_reindex e e (A * B)).symm
    _ = (Matrix.reindex e e A * Matrix.reindex e e B)ᵀ := by
          simp only [Matrix.reindex_apply, Matrix.submatrix_mul_equiv]
    _ = (Matrix.reindex e e B)ᵀ * (Matrix.reindex e e A)ᵀ :=
          matrix_transpose_mul _ _
    _ = Matrix.reindex e e (Bᵀ) * Matrix.reindex e e (Aᵀ) := by
          rw [Matrix.transpose_reindex, Matrix.transpose_reindex]
    _ = Matrix.reindex e e (Bᵀ * Aᵀ) := by
          simp only [Matrix.reindex_apply, Matrix.submatrix_mul_equiv]

/-- 添字を全単射 `finFunctionFinEquiv : Conf M ≃ Fin (2^M)` で付け替えても行列ノルムは変わらない
（`def_matrix_norm` の二重和の添字を同じ全単射で付け替える）。 -/
private theorem norm_reindex_tensorPow (B : TensorPow M) :
    ‖Matrix.reindex (finFunctionFinEquiv : Conf M ≃ Fin (2 ^ M)) finFunctionFinEquiv B‖ = ‖B‖ := by
  rw [Matrix.frobenius_norm_def, Matrix.frobenius_norm_def]              -- `def_matrix_norm`
  congr 1
  rw [finset_sum_real_eq_finite_sum_over_numbering finFunctionFinEquiv.symm finFunctionFinEquiv.symm.bijective]
  refine Finset.sum_congr rfl fun i _ => ?_
  rw [finset_sum_real_eq_finite_sum_over_numbering finFunctionFinEquiv.symm finFunctionFinEquiv.symm.bijective]
  rfl                                                                    -- `Conf M` の上の和を番号 `ν^{-1}` で読む

/-- 付け替えは差を保つ（`def_matrix_difference` の成分ごと）。 -/
private theorem reindex_sub_tensorPow (X Y : TensorPow M) :
    Matrix.reindex (finFunctionFinEquiv : Conf M ≃ Fin (2 ^ M)) finFunctionFinEquiv X
      - Matrix.reindex (finFunctionFinEquiv : Conf M ≃ Fin (2 ^ M)) finFunctionFinEquiv Y
      = Matrix.reindex (finFunctionFinEquiv : Conf M ≃ Fin (2 ^ M)) finFunctionFinEquiv (X - Y) := by
  ext i j; rfl

/-- `transpose_preserves_matrix_limits`（具体版 `matrix_transpose_tendsto`、`n → 2^M`）を、添字を `Fin (2^M)` へ付け替えて
`TensorPow M` の行列の列に当てたもの。 -/
private theorem transpose_tendsto_tensorPow_from_fin (A : ℕ → TensorPow M) (Alim : TensorPow M)
    (h : Tendsto (fun N => ‖A N - Alim‖) atTop (𝓝 0)) :
    Tendsto (fun N => ‖(A N)ᵀ - Alimᵀ‖) atTop (𝓝 0) := by
  have hA : Tendsto (fun N => ‖Matrix.reindex (finFunctionFinEquiv : Conf M ≃ Fin (2 ^ M)) finFunctionFinEquiv (A N)
      - Matrix.reindex (finFunctionFinEquiv : Conf M ≃ Fin (2 ^ M)) finFunctionFinEquiv Alim‖) atTop (𝓝 0) := by
    have heq : ∀ N, ‖Matrix.reindex (finFunctionFinEquiv : Conf M ≃ Fin (2 ^ M)) finFunctionFinEquiv (A N)
        - Matrix.reindex (finFunctionFinEquiv : Conf M ≃ Fin (2 ^ M)) finFunctionFinEquiv Alim‖ = ‖A N - Alim‖ :=
      fun N => by rw [reindex_sub_tensorPow, norm_reindex_tensorPow]
    rw [funext heq]
    exact h
  have hT := matrix_transpose_tendsto _ _ hA
  have heq : ∀ N, ‖(Matrix.reindex (finFunctionFinEquiv : Conf M ≃ Fin (2 ^ M)) finFunctionFinEquiv (A N))ᵀ
      - (Matrix.reindex (finFunctionFinEquiv : Conf M ≃ Fin (2 ^ M)) finFunctionFinEquiv Alim)ᵀ‖ = ‖(A N)ᵀ - Alimᵀ‖ :=
    fun N => by
      rw [Matrix.transpose_reindex, Matrix.transpose_reindex, reindex_sub_tensorPow, norm_reindex_tensorPow]
  rw [funext heq] at hT
  exact hT

/-- 人手 準備: `S^⊤ = S` なら、すべての `m` について `(S^m)^⊤ = S^m`（`m` についての帰納法）。 -/
theorem tensorPow_pow_transpose_of_transpose_eq (S : TensorPow M) (hS : Sᵀ = S) (m : ℕ) :
    (S ^ m)ᵀ = S ^ m := by
  induction m with
  | zero =>
    calc (S ^ 0)ᵀ = (1 : TensorPow M)ᵀ := by rw [(tensorPow_pow_zero_and_succ S).1]          -- `def_matrix_power` の `A^0 := I`
      _ = 1 := identity_transpose_tensorPow                           -- `I^⊤ = I`
      _ = S ^ 0 := (tensorPow_pow_zero_and_succ S).1.symm                                  -- `def_matrix_power` の `A^0 := I`
  | succ m ih =>
    calc (S ^ (m + 1))ᵀ = (S ^ m * S)ᵀ := by rw [(tensorPow_pow_zero_and_succ S).2 m]          -- `def_matrix_power` の `A^{m+1} := A^mA`
      _ = Sᵀ * (S ^ m)ᵀ := transpose_mul_tensorPow_from_fin _ _         -- `transpose_of_matrix_product`（`A → S^m`, `B → S`）
      _ = S * (S ^ m)ᵀ := by rw [hS]                                  -- `S^⊤ = S`
      _ = S * S ^ m := by rw [ih]                                     -- 帰納法の仮定
      _ = S ^ m * S := tensorPow_mul_pow_comm S m                     -- 準備の `SS^m = S^mS`
      _ = S ^ (m + 1) := ((tensorPow_pow_zero_and_succ S).2 m).symm                          -- `def_matrix_power` の `A^{m+1} := A^mA`

/-- 人手の部分和 `E_N := Σ_{m=0}^{N} (1/m!) S^m`（`def_exp` (1) の部分和。係数は `(1/m!)_ℂ`）。 -/
noncomputable def expPartialSum (S : TensorPow M) (N : ℕ) : TensorPow M :=
  ∑ m ∈ Finset.range (N + 1), ((m.factorial : ℂ))⁻¹ • S ^ m

/-- 人手の部分和の成分の式 `(E_N)_{kl} = Σ_{m=0}^{N}(1/m!)_ℂ(S^m)_{kl}`（`def_matrix_sum`・`def_matrix_scalar_multiple`）。 -/
theorem expPartialSum_apply (S : TensorPow M) (N : ℕ) (k l : Conf M) :
    expPartialSum S N k l = ∑ m ∈ Finset.range (N + 1), ((m.factorial : ℂ))⁻¹ * (S ^ m) k l := by
  rw [expPartialSum, Finset.sum_range, Finset.sum_range, finite_sum_of_matrices_entrywise]
  rfl

/-- 人手 `((E_N)^⊤)_{kl}` の 5 行。 -/
theorem expPartialSum_transpose_apply (S : TensorPow M) (hS : Sᵀ = S) (N : ℕ) (k l : Conf M) :
    (expPartialSum S N)ᵀ k l = expPartialSum S N k l :=
  calc (expPartialSum S N)ᵀ k l
      = expPartialSum S N l k := rfl                                                 -- `def_matrix_transpose`（`B → E_N`）
    _ = ∑ m ∈ Finset.range (N + 1), ((m.factorial : ℂ))⁻¹ * (S ^ m) l k :=
        expPartialSum_apply S N l k                                                  -- `(E_N)_{lk}` の成分の式
    _ = ∑ m ∈ Finset.range (N + 1), ((m.factorial : ℂ))⁻¹ * (S ^ m)ᵀ k l := rfl     -- `def_matrix_transpose`（`B → S^m`）を各項へ
    _ = ∑ m ∈ Finset.range (N + 1), ((m.factorial : ℂ))⁻¹ * (S ^ m) k l := by
        simp only [tensorPow_pow_transpose_of_transpose_eq S hS]                    -- 上で示した `(S^m)^⊤ = S^m` を各項へ
    _ = expPartialSum S N k l := (expPartialSum_apply S N k l).symm                  -- `(E_N)_{kl}` の成分の式

/-- 人手「すべての `N` で `E_N^⊤ = E_N`」。 -/
theorem expPartialSum_transpose (S : TensorPow M) (hS : Sᵀ = S) (N : ℕ) :
    (expPartialSum S N)ᵀ = expPartialSum S N :=
  Matrix.ext (expPartialSum_transpose_apply S hS N)

/-- **人手 `exp_of_symmetric_is_symmetric`**: `S^⊤ = S` なら `exp(S)^⊤ = exp(S)`。 -/
theorem matExp_transpose_of_transpose_eq (S : TensorPow M) (hS : Sᵀ = S) :
    (matExp S)ᵀ = matExp S := by
  -- `def_exp` (1): `E_N → exp(S)`（具体版 `matrix_exp_eq_limit_of_partial_sums`）
  have hE : Tendsto (fun N => expPartialSum S N) atTop (𝓝 (matExp S)) :=
    matrix_exp_eq_limit_of_partial_sums S
  -- `transpose_preserves_matrix_limits`（`A_N → E_N`, `A → exp(S)`）: `E_N^⊤ → exp(S)^⊤`
  have hT := transpose_tendsto_tensorPow_from_fin (fun N => expPartialSum S N) (matExp S)
    (tendsto_iff_norm_sub_tendsto_zero.1 hE)
  -- `E_N^⊤ = E_N` なので `E_N → exp(S)^⊤`
  simp only [expPartialSum_transpose S hS] at hT
  -- `matrix_norm_triangle_inequality` (4)（極限の一意性）
  exact matrix_limit_unique _ _ _ hT (tendsto_iff_norm_sub_tendsto_zero.1 hE)

end Ising2D

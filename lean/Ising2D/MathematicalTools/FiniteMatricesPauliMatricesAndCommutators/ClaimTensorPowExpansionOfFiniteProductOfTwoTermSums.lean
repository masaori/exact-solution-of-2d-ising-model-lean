/-
# `Mat(2^M, ℂ)` の、二値の語の上の和と、二項の和の有限積の展開（**具体版**）

対応する人手証明のラベル: `def_sum_over_binary_words`・`sum_over_binary_words_distributes_in_left_factor`・
`sum_over_binary_words_distributes_in_right_factor`・`expansion_of_finite_product_of_two_term_sums`（`structured-latex/content/002_linear_space_general.ts`）の、
行列が `Mat(2^M, ℂ)`（Lean の `TensorPow M`）の場合。

## 人手証明との対応

人手の定義と主張は行列の大きさ `m, n` を固定せずに述べてあり、ここはその `m, n → 2^M` の場合である。定義の式と
`expansion_of_finite_product_of_two_term_sums` の帰納法の鎖は `DefinitionSumOverBinaryWords.lean`・`ClaimExpansionOfFiniteProductOfTwoTermSums.lean` の
同じ名前の宣言と行ごとに同じで、`mat_mult_distributes_over_sum_in_left_factor`・`mat_mult_distributes_over_sum_in_right_factor` を
`add_mul_matrix_tensorPow`・`mul_add_matrix_tensorPow` で引く。人手の `r` は Lean の `r + 1`、`(ε', e)` は `Fin.snoc ε' e` である。
`sum_over_binary_words_distributes_in_left_factor`・`…_in_right_factor` は、両辺を番号で読んだ行列（`numberedMatrix σ`、
`TensorPowReadAsNumberedMatrix.lean`）にし、積・二値の語の上の和を番号で読むことと入れ替えて（`numberedMatrix_mul`（`mat_mult`）・
`numberedMatrix_binaryWordMatrixSum`（`def_sum_over_binary_words`））、添字 `Fin m`・`Fin n` の行列の具体版
`binaryWordMatrixSum_mul`・`mul_binaryWordMatrixSum`（人手の帰納法の鎖と 1 対 1）を引く。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.DefinitionFiniteProductOfMatrices
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultDistributesOverSum
import Mathlib.Data.Fin.Tuple.Basic
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.TensorPowReadAsNumberedMatrix

namespace Ising2D

open Matrix

/-- **`def_sum_over_binary_words`**（`Mat(2^M, ℂ)`）: `{0,1}^{r+1}` で添字付けられた `Mat(m,n,ℂ)` の元の和。 -/
def binaryWordMatrixSum_tensorPow {M : ℕ} :
    (r : ℕ) → ((Fin (r + 1) → Fin 2) → TensorPow M) → TensorPow M
  | 0, B => B (fun _ => 1) + B (fun _ => 0)
  | r + 1, B => binaryWordMatrixSum_tensorPow r (fun ε' => B (Fin.snoc (α := fun _ => Fin 2) ε' 1) + B (Fin.snoc (α := fun _ => Fin 2) ε' 0))

/-- `def_sum_over_binary_words` の 1 つ目の式: `Σ_{ε∈{0,1}^1} B_ε := B_{(1)} + B_{(0)}`。 -/
theorem binaryWordMatrixSum_zero_tensorPow {M : ℕ} (B : (Fin 1 → Fin 2) → TensorPow M) :
    binaryWordMatrixSum_tensorPow 0 B = B (fun _ => 1) + B (fun _ => 0) := rfl

/-- `def_sum_over_binary_words` の 2 つ目の式: `Σ_{ε∈{0,1}^{r+2}} B_ε := Σ_{ε'∈{0,1}^{r+1}} (B_{(ε',1)} + B_{(ε',0)})`（人手の `r` は Lean の `r + 1`）。 -/
theorem binaryWordMatrixSum_succ_tensorPow {M : ℕ} (r : ℕ) (B : (Fin (r + 2) → Fin 2) → TensorPow M) :
    binaryWordMatrixSum_tensorPow (r + 1) B
      = binaryWordMatrixSum_tensorPow r
          (fun ε' => B (Fin.snoc (α := fun _ => Fin 2) ε' 1) + B (Fin.snoc (α := fun _ => Fin 2) ε' 0)) := rfl

/-- `{0,1}^{r+1}` の上の和 `binaryWordMatrixSum_tensorPow` は、語の上の `Finset.sum` に等しい（Lean だけの読み替え。人手の証明の行ではない。
下流の主張の和は `Finset.sum` で述べてある）。語の長さについての帰納法で、末尾の文字を分ける付け替えは mathlib の `Fin.snocEquiv`。 -/
theorem binaryWordMatrixSum_tensorPow_eq_sum {M : ℕ} :
    ∀ (r : ℕ) (B : (Fin (r + 1) → Fin 2) → TensorPow M), binaryWordMatrixSum_tensorPow r B = ∑ ε, B ε
  | 0, B => by
    rw [binaryWordMatrixSum_zero_tensorPow, add_comm,
      ← Fin.sum_univ_two (fun e => B (fun _ => e))]
    exact Fintype.sum_equiv (Equiv.funUnique (Fin 1) (Fin 2)).symm _ _ (fun _ => rfl)
  | r + 1, B => by
    rw [binaryWordMatrixSum_succ_tensorPow, binaryWordMatrixSum_tensorPow_eq_sum r]
    calc ∑ ε' : Fin (r + 1) → Fin 2,
          (B (Fin.snoc (α := fun _ => Fin 2) ε' 1) + B (Fin.snoc (α := fun _ => Fin 2) ε' 0))
        = ∑ ε' : Fin (r + 1) → Fin 2, ∑ e : Fin 2, B (Fin.snoc (α := fun _ => Fin 2) ε' e) := by
          refine Finset.sum_congr rfl (fun ε' _ => ?_)
          rw [Fin.sum_univ_two, add_comm]
      _ = ∑ p : (Fin (r + 1) → Fin 2) × Fin 2, B (Fin.snoc (α := fun _ => Fin 2) p.1 p.2) :=
          (Fintype.sum_prod_type (fun p : (Fin (r + 1) → Fin 2) × Fin 2 =>
            B (Fin.snoc (α := fun _ => Fin 2) p.1 p.2))).symm
      _ = ∑ ε : Fin (r + 2) → Fin 2, B ε :=
          Fintype.sum_equiv ((Equiv.prodComm _ _).trans (Fin.snocEquiv (fun _ => Fin 2))) _ _ (fun _ => rfl)

/-- 本文にブロックの無い補助（`def_sum_over_binary_words`）: 二値の語の上の和を番号で読むと、番号で読んだ行列の二値の語の上の和である。
`r` についての帰納法で、両辺を `def_sum_over_binary_words` の 2 つの式で開く。 -/
theorem numberedMatrix_binaryWordMatrixSum {M n : ℕ} {σ : Fin n → Conf M} :
    ∀ (r : ℕ) (B : (Fin (r + 1) → Fin 2) → TensorPow M),
      numberedMatrix σ (binaryWordMatrixSum_tensorPow r B) = binaryWordMatrixSum r (fun ε => numberedMatrix σ (B ε))
  | 0, B => by
    rw [binaryWordMatrixSum_zero_tensorPow, binaryWordMatrixSum_zero, numberedMatrix_add]
  | r + 1, B => by
    rw [binaryWordMatrixSum_succ_tensorPow, binaryWordMatrixSum_succ, numberedMatrix_binaryWordMatrixSum r]
    simp only [numberedMatrix_add]

/-- **`sum_over_binary_words_distributes_in_left_factor`**（`Mat(2^M, ℂ)`）: `(Σ_{ε∈{0,1}^r} X_ε) C = Σ_{ε∈{0,1}^r} X_ε C`（人手の `r` は Lean の `r + 1`）。
添字 `Fin m`・`Fin n` の行列の具体版 `binaryWordMatrixSum_mul` を番号で読んだ行列に引く。 -/
theorem binaryWordMatrixSum_mul_tensorPow {M : ℕ} :
    ∀ (r : ℕ) (X : (Fin (r + 1) → Fin 2) → TensorPow M) (C : TensorPow M),
      binaryWordMatrixSum_tensorPow r X * C = binaryWordMatrixSum_tensorPow r (fun ε => X ε * C) := by
  intro r X C
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  apply numberedMatrix_injective hord hσ                                       -- `def_complex_matrices`
  calc numberedMatrix σ (binaryWordMatrixSum_tensorPow r X * C)
      = binaryWordMatrixSum r (fun ε => numberedMatrix σ (X ε)) * numberedMatrix σ C := by
        rw [numberedMatrix_mul hord hσ, numberedMatrix_binaryWordMatrixSum]    -- `mat_mult`, `def_sum_over_binary_words`
    _ = binaryWordMatrixSum r (fun ε => numberedMatrix σ (X ε) * numberedMatrix σ C) :=
        binaryWordMatrixSum_mul r _ _                                          -- `sum_over_binary_words_distributes_in_left_factor`
    _ = numberedMatrix σ (binaryWordMatrixSum_tensorPow r (fun ε => X ε * C)) := by
        rw [numberedMatrix_binaryWordMatrixSum]
        simp only [numberedMatrix_mul hord hσ]                                 -- `def_sum_over_binary_words`, `mat_mult`

/-- **`sum_over_binary_words_distributes_in_right_factor`**（`Mat(2^M, ℂ)`）: `C (Σ_{ε∈{0,1}^r} X_ε) = Σ_{ε∈{0,1}^r} C X_ε`（人手の `r` は Lean の `r + 1`）。
添字 `Fin m`・`Fin n` の行列の具体版 `mul_binaryWordMatrixSum` を番号で読んだ行列に引く。 -/
theorem mul_binaryWordMatrixSum_tensorPow {M : ℕ} :
    ∀ (r : ℕ) (C : TensorPow M) (X : (Fin (r + 1) → Fin 2) → TensorPow M),
      C * binaryWordMatrixSum_tensorPow r X = binaryWordMatrixSum_tensorPow r (fun ε => C * X ε) := by
  intro r C X
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  apply numberedMatrix_injective hord hσ                                       -- `def_complex_matrices`
  calc numberedMatrix σ (C * binaryWordMatrixSum_tensorPow r X)
      = numberedMatrix σ C * binaryWordMatrixSum r (fun ε => numberedMatrix σ (X ε)) := by
        rw [numberedMatrix_mul hord hσ, numberedMatrix_binaryWordMatrixSum]    -- `mat_mult`, `def_sum_over_binary_words`
    _ = binaryWordMatrixSum r (fun ε => numberedMatrix σ C * numberedMatrix σ (X ε)) :=
        mul_binaryWordMatrixSum r _ _                                          -- `sum_over_binary_words_distributes_in_right_factor`
    _ = numberedMatrix σ (binaryWordMatrixSum_tensorPow r (fun ε => C * X ε)) := by
        rw [numberedMatrix_binaryWordMatrixSum]
        simp only [numberedMatrix_mul hord hσ]                                 -- `def_sum_over_binary_words`, `mat_mult`

/-- **`expansion_of_finite_product_of_two_term_sums`**（`Mat(2^M, ℂ)`）: `∏_{j=1}^{r}(A_j^{(1)} + A_j^{(0)}) = Σ_{ε∈{0,1}^r} ∏_{j=1}^{r} A_j^{(ε_j)}`（人手の `r` は Lean の `r + 1`）。 -/
theorem tensorPow_expansion_of_finite_product_of_two_term_sums {M : ℕ} :
    ∀ (r : ℕ) (A : Fin (r + 1) → Fin 2 → TensorPow M),
      finiteMatrixProduct r (fun j => A j 1 + A j 0)
        = binaryWordMatrixSum_tensorPow r (fun ε => finiteMatrixProduct r (fun j => A j (ε j)))
  | 0, A =>
    calc finiteMatrixProduct 0 (fun j => A j 1 + A j 0)
        = A 0 1 + A 0 0 := finiteMatrixProduct_zero _                           -- `def_finite_product_of_matrices`
      _ = A 0 ((fun _ : Fin 1 => (1 : Fin 2)) 0) + A 0 ((fun _ : Fin 1 => (0 : Fin 2)) 0) := rfl
                                                                               -- `def_sum_over_binary_words` の `(1)_1 = 1`、`(0)_1 = 0`
      _ = finiteMatrixProduct 0 (fun j => A j ((fun _ : Fin 1 => (1 : Fin 2)) j))
            + finiteMatrixProduct 0 (fun j => A j ((fun _ : Fin 1 => (0 : Fin 2)) j)) := rfl
                                                                               -- `def_finite_product_of_matrices` を右辺から左辺へ 2 か所
      _ = binaryWordMatrixSum_tensorPow 0 (fun ε => finiteMatrixProduct 0 (fun j => A j (ε j))) := rfl
                                                                               -- `def_sum_over_binary_words` を右辺から左辺へ
  | r + 1, A =>
    calc finiteMatrixProduct (r + 1) (fun j => A j 1 + A j 0)
        = finiteMatrixProduct r (fun j => A (Fin.castSucc j) 1 + A (Fin.castSucc j) 0)
            * (A (Fin.last (r + 1)) 1 + A (Fin.last (r + 1)) 0) := finiteMatrixProduct_succ r _
                                                                               -- `def_finite_product_of_matrices`
      _ = binaryWordMatrixSum_tensorPow r (fun ε' => finiteMatrixProduct r (fun j => A (Fin.castSucc j) (ε' j)))
            * (A (Fin.last (r + 1)) 1 + A (Fin.last (r + 1)) 0) := by
          rw [tensorPow_expansion_of_finite_product_of_two_term_sums r (fun j => A (Fin.castSucc j))]
                                                                               -- 帰納法の仮定
      _ = binaryWordMatrixSum_tensorPow r (fun ε' => finiteMatrixProduct r (fun j => A (Fin.castSucc j) (ε' j))
            * (A (Fin.last (r + 1)) 1 + A (Fin.last (r + 1)) 0)) :=
          binaryWordMatrixSum_mul_tensorPow r _ _                                         -- `sum_over_binary_words_distributes_in_left_factor`
      _ = binaryWordMatrixSum_tensorPow r (fun ε' => finiteMatrixProduct r (fun j => A (Fin.castSucc j) (ε' j)) * A (Fin.last (r + 1)) 1
            + finiteMatrixProduct r (fun j => A (Fin.castSucc j) (ε' j)) * A (Fin.last (r + 1)) 0) := by
          congr 1; funext ε'; exact mul_add_matrix_tensorPow _ _ _                        -- `mat_mult_distributes_over_sum_in_right_factor` を各項へ
      _ = binaryWordMatrixSum_tensorPow r (fun ε' =>
            finiteMatrixProduct r (fun j => A (Fin.castSucc j) (Fin.snoc (α := fun _ => Fin 2) ε' 1 (Fin.castSucc j)))
              * A (Fin.last (r + 1)) (Fin.snoc (α := fun _ => Fin 2) ε' 1 (Fin.last (r + 1)))
            + finiteMatrixProduct r (fun j => A (Fin.castSucc j) (Fin.snoc (α := fun _ => Fin 2) ε' 0 (Fin.castSucc j)))
              * A (Fin.last (r + 1)) (Fin.snoc (α := fun _ => Fin 2) ε' 0 (Fin.last (r + 1)))) := by
          simp only [Fin.snoc_castSucc, Fin.snoc_last]                         -- `def_sum_over_binary_words` の `(ε', e)_j = ε'_j`、`(ε', e)_{r+1} = e`
      _ = binaryWordMatrixSum_tensorPow r (fun ε' =>
            finiteMatrixProduct (r + 1) (fun j => A j (Fin.snoc (α := fun _ => Fin 2) ε' 1 j))
            + finiteMatrixProduct (r + 1) (fun j => A j (Fin.snoc (α := fun _ => Fin 2) ε' 0 j))) := rfl
                                                                               -- `def_finite_product_of_matrices` を右辺から左辺へ（各項の 2 か所）
      _ = binaryWordMatrixSum_tensorPow (r + 1) (fun ε => finiteMatrixProduct (r + 1) (fun j => A j (ε j))) := rfl
                                                                               -- `def_sum_over_binary_words` を右辺から左辺へ

end Ising2D

/-
# `Mat(2^M, ℂ)` の、二値の語の上の和と、二項の和の有限積の展開（**具体版**）

対応する人手証明のラベル: `def_sum_over_binary_words`・`sum_over_binary_words_distributes_in_right_factor`・`expansion_of_finite_product_of_two_term_sums`（`structured-latex/content/002_linear_space_general.ts`）の、
行列が `Mat(2^M, ℂ)`（Lean の `TensorPow M`）の場合。

## 人手証明との対応

人手の定義と主張は行列の大きさ `m, n` を固定せずに述べてあり、ここはその `m, n → 2^M` の場合である。定義の式は
`DefinitionSumOverBinaryWords.lean` の同じ名前の宣言と同じである。人手の `r` は Lean の `r + 1`、`(ε', e)` は `Fin.snoc ε' e` である。
`sum_over_binary_words_distributes_in_right_factor`・`expansion_of_finite_product_of_two_term_sums` は、両辺を番号で読んだ行列（`numberedMatrix σ`、
`TensorPowReadAsNumberedMatrix.lean`）にし、和・積・有限積・二値の語の上の和を番号で読むことと入れ替えて（`numberedMatrix_add`（`def_matrix_sum`）・
`numberedMatrix_mul`（`mat_mult`）・`numberedMatrix_finiteMatrixProduct`（`def_finite_product_of_matrices`）・
`numberedMatrix_binaryWordMatrixSum`（`def_sum_over_binary_words`））、添字 `Fin m`・`Fin n` の行列の同じ名前の具体版
（`mul_binaryWordMatrixSum`・`expansion_of_finite_product_of_two_term_sums`。人手の帰納法の鎖と 1 対 1）を引く。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.DefinitionFiniteProductOfMatrices
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultDistributesOverSum
import Mathlib.Data.Fin.Tuple.Basic
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.TensorPowReadAsNumberedMatrix
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimExpansionOfFiniteProductOfTwoTermSums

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

/-- `Fin 2` の上の和を、添字 `1` の項、添字 `0` の項の順に書いたもの（Lean だけの読み替え）。 -/
private theorem sum_fin_two_one_first {M : ℕ} (f : Fin 2 → TensorPow M) : ∑ e, f e = f 1 + f 0 := by
  have h : (Finset.univ : Finset (Fin 2)) = {1, 0} := by rw [Finset.pair_comm]; rfl
  rw [h, Finset.sum_pair Fin.zero_ne_one.symm]

/-- `{0,1}^{r+1}` の上の和 `binaryWordMatrixSum_tensorPow` は、語の上の `Finset.sum` に等しい（Lean だけの読み替え。人手の証明の行ではない。
下流の主張の和は `Finset.sum` で述べてある）。語の長さについての帰納法で、末尾の文字を分ける付け替えは mathlib の `Fin.snocEquiv`。 -/
theorem binaryWordMatrixSum_tensorPow_eq_sum {M : ℕ} :
    ∀ (r : ℕ) (B : (Fin (r + 1) → Fin 2) → TensorPow M), binaryWordMatrixSum_tensorPow r B = ∑ ε, B ε
  | 0, B => by
    rw [binaryWordMatrixSum_zero_tensorPow, ← sum_fin_two_one_first (fun e => B (fun _ => e))]
    exact Fintype.sum_equiv (Equiv.funUnique (Fin 1) (Fin 2)).symm _ _ (fun _ => rfl)
  | r + 1, B => by
    rw [binaryWordMatrixSum_succ_tensorPow, binaryWordMatrixSum_tensorPow_eq_sum r]
    calc ∑ ε' : Fin (r + 1) → Fin 2,
          (B (Fin.snoc (α := fun _ => Fin 2) ε' 1) + B (Fin.snoc (α := fun _ => Fin 2) ε' 0))
        = ∑ ε' : Fin (r + 1) → Fin 2, ∑ e : Fin 2, B (Fin.snoc (α := fun _ => Fin 2) ε' e) := by
          refine Finset.sum_congr rfl (fun ε' _ => ?_)
          rw [sum_fin_two_one_first]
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

/-- **`expansion_of_finite_product_of_two_term_sums`**（`Mat(2^M, ℂ)`）: `∏_{j=1}^{r}(A_j^{(1)} + A_j^{(0)}) = Σ_{ε∈{0,1}^r} ∏_{j=1}^{r} A_j^{(ε_j)}`（人手の `r` は Lean の `r + 1`）。
添字 `Fin n` の行列の具体版 `expansion_of_finite_product_of_two_term_sums`（本文の任意の `n` の主張）を、番号で読んだ行列に引く（`n → 2^M`）。 -/
theorem tensorPow_expansion_of_finite_product_of_two_term_sums {M : ℕ} (r : ℕ) (A : Fin (r + 1) → Fin 2 → TensorPow M) :
    finiteMatrixProduct r (fun j => A j 1 + A j 0)
      = binaryWordMatrixSum_tensorPow r (fun ε => finiteMatrixProduct r (fun j => A j (ε j))) := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  apply numberedMatrix_injective hord hσ                                       -- `def_complex_matrices`
  calc numberedMatrix σ (finiteMatrixProduct r (fun j => A j 1 + A j 0))
      = finiteMatrixProduct r (fun j => numberedMatrix σ (A j 1) + numberedMatrix σ (A j 0)) := by
        rw [numberedMatrix_finiteMatrixProduct hord hσ]
        simp only [numberedMatrix_add]                                         -- `def_finite_product_of_matrices`, `def_matrix_sum`
    _ = binaryWordMatrixSum r (fun ε => finiteMatrixProduct r (fun j => numberedMatrix σ (A j (ε j)))) :=
        expansion_of_finite_product_of_two_term_sums r (fun j e => numberedMatrix σ (A j e))
                                                                               -- `expansion_of_finite_product_of_two_term_sums`
    _ = numberedMatrix σ (binaryWordMatrixSum_tensorPow r (fun ε => finiteMatrixProduct r (fun j => A j (ε j)))) := by
        rw [numberedMatrix_binaryWordMatrixSum]
        simp only [numberedMatrix_finiteMatrixProduct hord hσ]                 -- `def_sum_over_binary_words`, `def_finite_product_of_matrices`

end Ising2D

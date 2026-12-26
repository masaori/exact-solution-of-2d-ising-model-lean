/-
# `Mat(2^M, ℂ)` の行列を番号で読んだ `Mat(n, ℂ)` の行列（本文にブロックの無い補助）

人手の `Mat(2^M, ℂ)` の行列は成分を番号 `1,…,2^M` で持ち、Lean の `TensorPow M` は多重添字 `𝓘_M`（Lean の `Conf M`）で持つ。
`ν^{-1}`（Lean の `σ : Fin n → Conf M`、`exists_inverse_of_kronecker_numbering`）で番号へ移した成分 `A (σ i) (σ k)` が人手の `A_{ik}` である
（`DefinitionMatrixOperationsOverMultiIndices.lean` の冒頭）。このファイルは、その成分を並べた `Fin n` の添字の行列
`numberedMatrix σ A` を置き、行列の等号・和・符号反転・差・スカラー倍・積・有限和・有限積・二値語の上の和が、
成分を番号で読むことと入れ替わることを示す（Lean だけの段の補題）。

本文の演算律の主張は任意の `n` の `Mat(n, ℂ)` について述べてあり、`Mat(2^M, ℂ)` の場合はその `n → 2^M` である。
`TensorPow M` の具体版は、両辺を `numberedMatrix σ` で読み、`Fin n` の添字の行列の具体版を引いて示す。
各補題は、行列の等号を番号で読んだ全ての成分の等号にし（`tensorPow_entries_by_kronecker_numbering`、`def_complex_matrices`）、
演算の成分の式（`def_matrix_sum`・`def_matrix_negation`・`def_matrix_difference`・`def_matrix_scalar_multiple`・`mat_mult`・
`def_finite_sum_of_matrices`・`def_finite_product_of_matrices`・`def_sum_over_binary_words`）を両側で並べる。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.DefinitionFiniteSumOfMatrices
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.DefinitionMatrixOperationsOverMultiIndices
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.DefinitionFiniteProductOfMatrices
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.DefinitionSumOverBinaryWords
import Mathlib.Algebra.BigOperators.Fin

namespace Ising2D

/-- 本文にブロックの無い補助: `TensorPow M` の行列 `A` を番号 `ν^{-1}`（`σ`）で読んだ行列 `(A_{ik})_{i,k} := (A (σ i) (σ k))_{i,k}`。 -/
def numberedMatrix {M n : ℕ} (σ : Fin n → Conf M) (A : TensorPow M) : Matrix (Fin n) (Fin n) ℂ :=
  Matrix.of fun i k => A (σ i) (σ k)

section

variable {M n : ℕ} {σ : Fin n → Conf M}

/-- 本文にブロックの無い補助: 番号で読んだ行列の成分は、もとの行列の成分 `A (σ i) (σ k)` である。 -/
theorem numberedMatrix_apply (A : TensorPow M) (i k : Fin n) : numberedMatrix σ A i k = A (σ i) (σ k) := rfl

/-- 本文にブロックの無い補助: 番号で読んだ行列が等しければ、もとの `TensorPow M` の行列も等しい
（`tensorPow_entries_by_kronecker_numbering`、`def_complex_matrices`）。 -/
theorem numberedMatrix_injective
    (hord : ∀ I : Conf M, ∃ k : Fin n, kroneckerNumbering I = finIndexToZZ n k)
    (hσ : ∀ k, kroneckerNumbering (σ k) = finIndexToZZ n k) {A B : TensorPow M}
    (h : numberedMatrix σ A = numberedMatrix σ B) : A = B :=
  ((tensorPow_entries_by_kronecker_numbering M n hord σ hσ).1 A B).2 fun i k =>
    congrArg (fun X => X i k) h

/-- 本文にブロックの無い補助（`def_matrix_sum`）: 和を番号で読むと、番号で読んだ行列の和である。 -/
theorem numberedMatrix_add (A B : TensorPow M) :
    numberedMatrix σ (A + B) = numberedMatrix σ A + numberedMatrix σ B :=
  Matrix.ext fun i k => by
    rw [matrix_sum_apply, numberedMatrix_apply, numberedMatrix_apply, numberedMatrix_apply, tensorPow_add_apply]

/-- 本文にブロックの無い補助（`def_matrix_negation`）: 符号反転を番号で読むと、番号で読んだ行列の符号反転である。 -/
theorem numberedMatrix_neg (A : TensorPow M) : numberedMatrix σ (-A) = -numberedMatrix σ A :=
  Matrix.ext fun i k => by
    rw [matrix_neg_apply, numberedMatrix_apply, numberedMatrix_apply, tensorPow_neg_apply]

/-- 本文にブロックの無い補助（`def_matrix_difference`）: 差を番号で読むと、番号で読んだ行列の差である。 -/
theorem numberedMatrix_sub (A B : TensorPow M) :
    numberedMatrix σ (A - B) = numberedMatrix σ A - numberedMatrix σ B :=
  Matrix.ext fun i k => by
    rw [matrix_sub_apply, numberedMatrix_apply, numberedMatrix_apply, numberedMatrix_apply, tensorPow_sub_apply]

/-- 本文にブロックの無い補助（`def_matrix_scalar_multiple`）: スカラー倍を番号で読むと、番号で読んだ行列のスカラー倍である。 -/
theorem numberedMatrix_smul (c : ℂ) (A : TensorPow M) : numberedMatrix σ (c • A) = c • numberedMatrix σ A :=
  Matrix.ext fun i k => by
    rw [matrix_smul_apply, numberedMatrix_apply, numberedMatrix_apply, tensorPow_smul_apply]

/-- 本文にブロックの無い補助（`def_identity_matrix`）: 単位行列を番号で読むと、`Mat(n, ℂ)` の単位行列である。 -/
theorem numberedMatrix_one (hσ : ∀ k, kroneckerNumbering (σ k) = finIndexToZZ n k) :
    numberedMatrix σ (1 : TensorPow M) = 1 :=
  Matrix.ext fun i k => by
    rw [numberedMatrix_apply, tensorPow_one_apply_eq_identity_matrix M n σ hσ i k, identity_matrix_apply]

/-- 本文にブロックの無い補助（`mat_mult`）: 積を番号で読むと、番号で読んだ行列の積である。 -/
theorem numberedMatrix_mul
    (hord : ∀ I : Conf M, ∃ k : Fin n, kroneckerNumbering I = finIndexToZZ n k)
    (hσ : ∀ k, kroneckerNumbering (σ k) = finIndexToZZ n k) (A B : TensorPow M) :
    numberedMatrix σ (A * B) = numberedMatrix σ A * numberedMatrix σ B :=
  Matrix.ext fun i k => by
    rw [matrix_mul_apply_sum, numberedMatrix_apply, tensorPow_mul_apply_eq_mat_mult M n hord σ hσ A B i k]
    rfl

/-- 本文にブロックの無い補助（`def_finite_sum_of_matrices`）: `r + 1` 項の有限和を番号で読むと、番号で読んだ行列の有限和である。
`r` についての帰納法（`Fin.sum_univ_one`・`finset_sum_fin_matrix_succ` が本文の有限和の 2 つの式）。 -/
theorem numberedMatrix_finite_sum :
    ∀ (r : ℕ) (X : Fin (r + 1) → TensorPow M),
      numberedMatrix σ (∑ j, X j) = ∑ j, numberedMatrix σ (X j)
  | 0, X => by rw [Fin.sum_univ_one, Fin.sum_univ_one]
  | r + 1, X => by
    rw [finset_sum_fin_matrix_succ _ X, finset_sum_fin_matrix_succ _ (fun j => numberedMatrix σ (X j)), numberedMatrix_add,
      numberedMatrix_finite_sum r (fun j => X j.castSucc)]

/-- 本文にブロックの無い補助（`def_finite_product_of_matrices`）: 有限積を番号で読むと、番号で読んだ行列の有限積である。`r` についての帰納法。 -/
theorem numberedMatrix_finiteMatrixProduct
    (hord : ∀ I : Conf M, ∃ k : Fin n, kroneckerNumbering I = finIndexToZZ n k)
    (hσ : ∀ k, kroneckerNumbering (σ k) = finIndexToZZ n k) :
    ∀ (r : ℕ) (A : Fin (r + 1) → TensorPow M),
      numberedMatrix σ (finiteMatrixProduct r A) = finiteMatrixProduct r (fun j => numberedMatrix σ (A j))
  | 0, A => by rw [finiteMatrixProduct_zero, finiteMatrixProduct_zero]
  | r + 1, A => by
    rw [finiteMatrixProduct_succ, finiteMatrixProduct_succ, numberedMatrix_mul hord hσ,
      numberedMatrix_finiteMatrixProduct hord hσ r (fun j => A j.castSucc)]

end

end Ising2D

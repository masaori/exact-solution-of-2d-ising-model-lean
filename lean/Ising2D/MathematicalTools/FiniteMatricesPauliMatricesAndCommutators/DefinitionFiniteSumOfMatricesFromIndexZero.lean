/-
# 添字が 0 から始まる行列の有限和と Lean の `Finset.range` の上の和（具体版）

正本: `structured-latex/content/002_linear_space_general.ts`
（`linear_space_general_definition_finite_sum_of_matrices_from_index_zero`、ラベル **`def_finite_sum_of_matrices_from_index_zero`**）。

人手は `K ∈ ℤ_{≥0}` と `X_0,…,X_K ∈ Mat(m,n,ℂ)` について `Σ_{k=0}^{K} X_k := Σ_{j=1}^{K+1} X_{j−1}` と定める
（右辺は `def_finite_sum_of_matrices` の和）。Lean の具体版は添字 `0` からの和を `Finset.range N` の上の `Finset.sum` で書き、
右辺の添字 `1` からの和を `Fin N` の上の `Finset.sum` で書く。人手の `K` は Lean の `N − 1` で、人手の `j` 番目の項 `X_{j−1}` は
Lean の `X (j : ℕ)` である（複素数の版 `finset_sum_range_complex_eq_finite_sum_of_complex_numbers_from_index_zero` と同じ読み方）。

人手の本文は和を定めるだけで、Lean の和との一致の主張を持たない。補題は Lean だけの段である。
`Mat(2^M, ℂ)`（`TensorPow M`）の場合は、両辺を番号で読んだ `Fin n` の添字の行列（`numberedMatrix σ`）にして `Mat(m,n,ℂ)` の補題を引く。
定義の一致を述べる補題なので、必要十分版は置かない。
-/
import Mathlib.Algebra.BigOperators.Fin
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.TensorPowReadAsNumberedMatrix

namespace Ising2D

/-- **`def_finite_sum_of_matrices_from_index_zero`**: `Finset.range N`（人手の添字の集合 `{0,…,K}`、`K = N − 1`）の上の
`Mat(m,n,ℂ)` の `Finset.sum` は、人手の右辺 `Σ_{j=1}^{K+1} X_{j−1}` を `Fin N` の上で書いた和に等しい（Lean だけの段の補題。上の説明を見よ）。 -/
theorem finset_sum_range_matrix_eq_finite_sum_of_matrices_from_index_zero {m n : ℕ} (N : ℕ)
    (X : ℕ → Matrix (Fin m) (Fin n) ℂ) :
    ∑ k ∈ Finset.range N, X k = ∑ j : Fin N, X (j : ℕ) :=
  (Fin.sum_univ_eq_sum_range X N).symm                     -- 添字 `0, …, N − 1` を `Fin N` の元の値として付け替える

/-- 本文にブロックの無い補助: `TensorPow M` の行列の `Finset.sum` を番号で読むと、番号で読んだ行列の `Finset.sum` である
（成分ごとの和。Lean だけの段）。 -/
theorem numberedMatrix_finset_sum {M n : ℕ} (σ : Fin n → Conf M) {ι : Type*} (s : Finset ι) (X : ι → TensorPow M) :
    numberedMatrix σ (∑ k ∈ s, X k) = ∑ k ∈ s, numberedMatrix σ (X k) :=
  by
    classical
    induction s using Finset.induction_on with
    | empty => rfl
    | @insert a s ha ih => rw [Finset.sum_insert ha, Finset.sum_insert ha, numberedMatrix_add, ih]

/-- **`def_finite_sum_of_matrices_from_index_zero`**（`Mat(2^M, ℂ)`）: `Finset.range N` の上の `TensorPow M` の `Finset.sum` は、
人手の右辺 `Σ_{j=1}^{K+1} X_{j−1}` を `Fin N` の上で書いた和に等しい。両辺を番号で読み、`Mat(m,n,ℂ)` の補題（`m = n = 2^M`）を引く。 -/
theorem finset_sum_range_tensorPow_eq_finite_sum_of_matrices_from_index_zero {M : ℕ} (N : ℕ) (X : ℕ → TensorPow M) :
    ∑ k ∈ Finset.range N, X k = ∑ j : Fin N, X (j : ℕ) := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  apply numberedMatrix_injective hord hσ
  rw [numberedMatrix_finset_sum, numberedMatrix_finset_sum]                     -- 和を番号で読む
  exact finset_sum_range_matrix_eq_finite_sum_of_matrices_from_index_zero N _   -- `def_finite_sum_of_matrices_from_index_zero`（`2^M` の場合）

end Ising2D

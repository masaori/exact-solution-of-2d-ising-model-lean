/-
# `Mat(2^M, ℂ)` の符号反転した行列の有限和は有限和の符号反転に等しい（**具体版**）

対応する人手証明のラベル: `finite_sum_of_negated_matrices`
（`structured-latex/content/002_linear_space_general.ts`）の、行列が `Mat(2^M, ℂ)`（Lean の `TensorPow M`）の場合。
`Mat(m, n, ℂ)`（添字 `Fin m`・`Fin n`）の場合の具体版は `ClaimNegationDistributesOverMatrixSum.lean` の `neg_finite_sum_of_matrices`。

**必要十分版**: `Ising2D/NecSuf/NegMatrixSum.lean` の `NecSuf.neg_finite_sum_matrix'`。
この具体版をその特殊化として得るのは `ClaimNegationDistributesOverMatrixSumFromNecSuf.lean` の `neg_finite_sum_tensorPow_of_necSuf`。

## 人手証明との対応

本文の主張は任意の `m, n` の行列について述べてあり、ここはその `m = n = 2^M` の場合である。両辺を番号で読んだ行列
（`numberedMatrix σ`、`TensorPowReadAsNumberedMatrix.lean`）にし、符号反転・有限和を番号で読むことと入れ替えて
（`numberedMatrix_neg`（`def_matrix_negation`）・`numberedMatrix_finite_sum`（`def_finite_sum_of_matrices`））、
添字 `Fin m`・`Fin n` の行列の具体版 `neg_finite_sum_of_matrices`（人手の帰納法の鎖と 1 対 1）を引く。
行列の等号は番号で読んだ行列の等号から戻す（`numberedMatrix_injective`、`def_complex_matrices`）。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.TensorPowReadAsNumberedMatrix
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimNegationDistributesOverTensorPowSum
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimNegationDistributesOverMatrixSum

namespace Ising2D

/-- **`finite_sum_of_negated_matrices`**（`Mat(2^M, ℂ)`）: `Σ_{j=1}^{r+1} (-X_j) = -Σ_{j=1}^{r+1} X_j`
（人手の `r` は Lean の `r + 1`）。添字 `Fin n` の行列の具体版 `neg_finite_sum_of_matrices` を番号で読んだ行列に引く。 -/
theorem neg_finite_sum_tensorPow {M : ℕ} :
    ∀ (r : ℕ) (X : Fin (r + 1) → TensorPow M), ∑ j, -X j = -∑ j, X j := by
  intro r X
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  apply numberedMatrix_injective hord hσ                                       -- `def_complex_matrices`
  calc numberedMatrix σ (∑ j, -X j)
      = ∑ j, -numberedMatrix σ (X j) := by
        rw [numberedMatrix_finite_sum]
        simp only [numberedMatrix_neg]                                         -- `def_finite_sum_of_matrices`, `def_matrix_negation`
    _ = -∑ j, numberedMatrix σ (X j) := neg_finite_sum_of_matrices r _         -- `finite_sum_of_negated_matrices`
    _ = numberedMatrix σ (-∑ j, X j) := by
        rw [numberedMatrix_neg, numberedMatrix_finite_sum]                     -- `def_matrix_negation`, `def_finite_sum_of_matrices`

end Ising2D

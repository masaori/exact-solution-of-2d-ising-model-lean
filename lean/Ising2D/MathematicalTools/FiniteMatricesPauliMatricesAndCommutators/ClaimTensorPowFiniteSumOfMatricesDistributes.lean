/-
# `Mat(2^M, ℂ)` の行列の有限和を左・右の因子とする積は各項の積の有限和（**具体版**）

対応する人手証明のラベル: `finite_sum_of_matrices_distributes_in_left_factor`, `finite_sum_of_matrices_distributes_in_right_factor`
（`structured-latex/content/002_linear_space_general.ts`）の、行列が `Mat(2^M, ℂ)` の場合（`m = n = p = 2^M`）。

## 人手証明との対応

本文の主張は任意の `m, n, p` の行列について述べてあり、ここはその `m = n = p = 2^M` の場合である。両辺を番号で読んだ行列
（`numberedMatrix σ`、`TensorPowReadAsNumberedMatrix.lean`）にし、積・有限和を番号で読むことと入れ替えて
（`numberedMatrix_mul`（`mat_mult`）・`numberedMatrix_finite_sum`（`def_finite_sum_of_matrices`））、
添字 `Fin n` の行列の具体版 `finite_sum_mul_of_matrices`・`mul_finite_sum_of_matrices`
（`ClaimFiniteSumOfMatricesDistributesInLeftFactor.lean`・`…InRightFactor.lean`。人手の帰納法の鎖と 1 対 1）を引く。
行列の等号は番号で読んだ行列の等号から戻す（`numberedMatrix_injective`、`def_complex_matrices`）。

必要十分版は `NecSuf.finite_sum_mul_matrix'`・`NecSuf.mul_finite_sum_matrix'`（`Ising2D/NecSuf/FiniteSumMulMatrix.lean`・
`MatrixMulFiniteSum.lean`）。この具体版をその添字 `Conf M` の特殊化として得る導出は
`ClaimFiniteSumOfMatricesDistributesInLeftFactorFromNecSuf.lean`・`…InRightFactorFromNecSuf.lean` に置く。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.TensorPowReadAsNumberedMatrix
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimFiniteSumOfMatricesDistributesInLeftFactor
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimFiniteSumOfMatricesDistributesInRightFactor
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultDistributesOverSum

namespace Ising2D

/-- **`finite_sum_of_matrices_distributes_in_left_factor`**（`Mat(2^M, ℂ)`）: `(Σ_{j=1}^{r+1} X_j)C = Σ_{j=1}^{r+1} (X_jC)`
（人手の `r` は Lean の `r + 1`）。添字 `Fin n` の行列の具体版 `finite_sum_mul_of_matrices` を番号で読んだ行列に引く。 -/
theorem finite_sum_mul_of_matrices_tensorPow {M : ℕ} (C : TensorPow M) :
    ∀ (r : ℕ) (X : Fin (r + 1) → TensorPow M), (∑ j, X j) * C = ∑ j, X j * C := by
  intro r X
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  apply numberedMatrix_injective hord hσ                                       -- `def_complex_matrices`
  calc numberedMatrix σ ((∑ j, X j) * C)
      = (∑ j, numberedMatrix σ (X j)) * numberedMatrix σ C := by
        rw [numberedMatrix_mul hord hσ, numberedMatrix_finite_sum]             -- `mat_mult`, `def_finite_sum_of_matrices`
    _ = ∑ j, numberedMatrix σ (X j) * numberedMatrix σ C :=
        finite_sum_mul_of_matrices _ r _                                       -- `finite_sum_of_matrices_distributes_in_left_factor`
    _ = numberedMatrix σ (∑ j, X j * C) := by
        rw [numberedMatrix_finite_sum]
        simp only [numberedMatrix_mul hord hσ]                                 -- `def_finite_sum_of_matrices`, `mat_mult`

/-- **`finite_sum_of_matrices_distributes_in_right_factor`**（`Mat(2^M, ℂ)`）: `C(Σ_{j=1}^{r+1} X_j) = Σ_{j=1}^{r+1} (CX_j)`
（人手の `r` は Lean の `r + 1`）。添字 `Fin n` の行列の具体版 `mul_finite_sum_of_matrices` を番号で読んだ行列に引く。 -/
theorem mul_finite_sum_of_matrices_tensorPow {M : ℕ} (C : TensorPow M) :
    ∀ (r : ℕ) (X : Fin (r + 1) → TensorPow M), C * (∑ j, X j) = ∑ j, C * X j := by
  intro r X
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  apply numberedMatrix_injective hord hσ                                       -- `def_complex_matrices`
  calc numberedMatrix σ (C * ∑ j, X j)
      = numberedMatrix σ C * ∑ j, numberedMatrix σ (X j) := by
        rw [numberedMatrix_mul hord hσ, numberedMatrix_finite_sum]             -- `mat_mult`, `def_finite_sum_of_matrices`
    _ = ∑ j, numberedMatrix σ C * numberedMatrix σ (X j) :=
        mul_finite_sum_of_matrices _ r _                                       -- `finite_sum_of_matrices_distributes_in_right_factor`
    _ = numberedMatrix σ (∑ j, C * X j) := by
        rw [numberedMatrix_finite_sum]
        simp only [numberedMatrix_mul hord hσ]                                 -- `def_finite_sum_of_matrices`, `mat_mult`

end Ising2D

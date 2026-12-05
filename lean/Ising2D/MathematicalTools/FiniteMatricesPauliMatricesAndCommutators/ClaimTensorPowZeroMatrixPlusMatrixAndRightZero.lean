/-
# `Mat(2^M, ℂ)` の行列に左から零行列を足すことと、右から零行列を掛けること（**具体版**）

対応する人手証明のラベル: `zero_matrix_plus_matrix`・`zero_matrix_is_right_zero_of_mat_mult`
（`structured-latex/content/002_linear_space_general.ts`）の、行列が `Mat(2^M, ℂ)` の場合。
証明の中の `n` は `exists_inverse_of_kronecker_numbering` が与える数で、番号 `ν` が `𝓘_M` から `{1,…,n}` への全単射なので `2^M` に等しい（等しいことは証明に使わない）。

## 人手証明との対応

人手の `Mat(2^M, ℂ)` の行列は成分を番号 `1,…,2^M` で持ち、Lean の `TensorPow M` は多重添字 `𝓘_M`（Lean の `Conf M`）で持つ。
`ν^{-1}`（Lean の `σ : Fin n → Conf M`、`exists_inverse_of_kronecker_numbering`）で番号へ移した成分が人手の成分である
（`DefinitionMatrixOperationsOverMultiIndices.lean` の冒頭）。二つの主張は、`ClaimTensorPowAddAndSubtractZeroMatrix.lean`・
`ClaimTensorPowZeroMatrixProductAndSumEquations.lean` と同じ順に示す。

* 行列の等号を、番号で読んだ全ての成分の等号にする（`tensorPow_entries_by_kronecker_numbering`、`def_complex_matrices`）。
* 和・積・零行列の成分を、番号の上の本文の式へ移す（`tensorPow_add_apply`（`def_matrix_sum`）・`tensorPow_mul_apply_eq_mat_mult`（`mat_mult`）・
  `tensorPow_zero_apply`（`def_zero_matrix`））。
* 番号で読んだ成分の行列（`Fin n` の添字の行列）について、人手の主張（`ClaimAddAndSubtractZeroMatrix.lean` の `zero_matrix_add_matrix_apply`、
  `ClaimZeroMatrixIsRightZeroOfMatMult.lean` の `matrix_mul_zero_matrix`）を引く。人手の主張は任意の `m, n, p` について述べてあり、
  ここはその `2^M` の場合である。

名前の `zero_matrix_add_matrix_tensorPow`・`matrix_mul_zero_matrix_tensorPow` は導出（`*FromNecSuf.lean`）が使っているので、
具体版は本文のラベルの語で名付ける。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimAddAndSubtractZeroMatrix
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimZeroMatrixIsRightZeroOfMatMult
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.DefinitionMatrixOperationsOverMultiIndices

namespace Ising2D

/-- **`zero_matrix_plus_matrix`**（`Mat(2^M, ℂ)`）: `O + X = X`（`X ∈ TensorPow M`）。 -/
theorem zero_matrix_plus_matrix_tensorPow {M : ℕ} (X : TensorPow M) : 0 + X = X := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  -- 番号で読んだ成分の行列 `X_{jl}`（`Mat(2^M, ℂ)` の元）
  set Xν : Matrix (Fin n) (Fin n) ℂ := Matrix.of fun j l => X (σ j) (σ l) with hXν
  -- 全ての成分が一致する（`def_complex_matrices`）
  refine ((tensorPow_entries_by_kronecker_numbering M n hord σ hσ).1 _ _).2 fun i k => ?_
  calc (0 + X) (σ i) (σ k)
      = (0 : TensorPow M) (σ i) (σ k) + X (σ i) (σ k) := tensorPow_add_apply _ _ _ _ -- `def_matrix_sum`
    _ = 0 + X (σ i) (σ k) := by rw [tensorPow_zero_apply]                            -- `def_zero_matrix`
    _ = 0 + Xν i k := by simp only [hXν, Matrix.of_apply]                            -- 番号で読んだ成分の行列 `Xν` の定義
    _ = (0 : Matrix (Fin n) (Fin n) ℂ) i k + Xν i k := by rw [matrix_zero_apply]      -- `def_zero_matrix`
    _ = (0 + Xν) i k := (matrix_sum_apply _ _ _ _).symm                              -- `def_matrix_sum`
    _ = Xν i k := zero_matrix_add_matrix_apply Xν i k                                -- `zero_matrix_plus_matrix`
    _ = X (σ i) (σ k) := by simp only [hXν, Matrix.of_apply]                         -- 番号で読んだ成分の行列 `Xν` の定義

/-- **`zero_matrix_is_right_zero_of_mat_mult`**（`Mat(2^M, ℂ)`）: `A O = O`（`A ∈ TensorPow M`）。 -/
theorem zero_matrix_is_right_zero_tensorPow {M : ℕ} (A : TensorPow M) : A * (0 : TensorPow M) = 0 := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  -- 番号で読んだ成分の行列 `A_{jl}`（`Mat(2^M, ℂ)` の元）
  set Aν : Matrix (Fin n) (Fin n) ℂ := Matrix.of fun j l => A (σ j) (σ l) with hAν
  -- 全ての成分が一致する（`def_complex_matrices`）
  refine ((tensorPow_entries_by_kronecker_numbering M n hord σ hσ).1 _ _).2 fun i k => ?_
  calc (A * (0 : TensorPow M)) (σ i) (σ k)
      = ∑ j : Fin n, A (σ i) (σ j) * (0 : TensorPow M) (σ j) (σ k) :=
        tensorPow_mul_apply_eq_mat_mult M n hord σ hσ A 0 i k                       -- `mat_mult`
    _ = ∑ j : Fin n, A (σ i) (σ j) * (0 : ℂ) := by simp only [tensorPow_zero_apply]  -- `def_zero_matrix` を各項へ
    _ = ∑ j : Fin n, Aν i j * (0 : Matrix (Fin n) (Fin n) ℂ) j k := by
        simp only [matrix_zero_apply, hAν, Matrix.of_apply]                        -- `def_zero_matrix` を各項へ、番号で読んだ成分の行列 `Aν` の定義
    _ = (Aν * (0 : Matrix (Fin n) (Fin n) ℂ)) i k := (matrix_mul_apply_sum _ _ _ _).symm  -- `mat_mult`
    _ = (0 : Matrix (Fin n) (Fin n) ℂ) i k := by rw [matrix_mul_zero_matrix Aν]     -- `zero_matrix_is_right_zero_of_mat_mult`
    _ = 0 := matrix_zero_apply _ _                                                 -- `def_zero_matrix`
    _ = (0 : TensorPow M) (σ i) (σ k) := (tensorPow_zero_apply _ _).symm           -- `def_zero_matrix`

end Ising2D

/-
# `Mat(2^M, ℂ)` の行列の積・スカラー倍・差・有限和の転置（**具体版**）

対応する人手証明のラベル: `transpose_of_matrix_product`, `transpose_of_matrix_scalar_multiple`, `transpose_of_matrix_difference`,
`transpose_of_finite_sum_of_matrices`（`structured-latex/content/002_linear_space_general.ts`）の、行列が `Mat(2^M, ℂ)` の場合。
証明の中の `n` は `exists_inverse_of_kronecker_numbering` が与える数で、番号 `ν` が `𝓘_M` から `{1,…,n}` への全単射なので `2^M` に等しい（等しいことは証明に使わない）。

**必要十分版**: `Ising2D/NecSuf/TransposeOfMatrixProduct.lean`・`Ising2D/NecSuf/TransposeOfMatrixSums.lean`。具体版をその系として導くのは
`ClaimTransposeOfMatrixProductFromNecSuf.lean`・`ClaimTransposeOfMatrixSumsAndScalarMultiplesFromNecSuf.lean`。

## 人手証明との対応

人手の `Mat(2^M, ℂ)` の行列は成分を番号 `1,…,2^M` で持ち、Lean の `TensorPow M` は多重添字 `𝓘_M`（Lean の `Conf M`）で持つ。
`ν^{-1}`（Lean の `σ : Fin n → Conf M`、`exists_inverse_of_kronecker_numbering`）で番号へ移した成分 `A (σ i) (σ k)` が人手の `A_{ik}` である
（`DefinitionMatrixOperationsOverMultiIndices.lean` の冒頭）。各主張は次の順に示す。

* 行列の等号を、番号で読んだ全ての成分の等号にする（`tensorPow_entries_by_kronecker_numbering`、`def_complex_matrices`）。
* 転置・積・スカラー倍・差・有限和の成分を、番号の上の本文の式へ移す（`matrix_conf_transpose_apply`（`def_matrix_transpose`）・
  `tensorPow_mul_apply_eq_mat_mult`・`matrix_conf_mul_apply_eq_mat_mult`（`mat_mult`）・`tensorPow_smul_apply`・`matrix_conf_smul_apply`
  （`def_matrix_scalar_multiple`）・`tensorPow_sub_apply`・`matrix_conf_sub_apply`（`def_matrix_difference`）・mathlib の `Matrix.sum_apply`
  （`finite_sum_of_matrices_entrywise`））。
* 番号で読んだ成分の行列（`Fin n` の添字の行列）について、人手の主張の具体版（`ClaimTransposeOfMatrixProduct.lean` の `matrix_transpose_mul`、
  `ClaimTransposeOfMatrixSumsAndScalarMultiples.lean` の `matrix_transpose_smul`・`matrix_transpose_sub`・`finite_sum_transpose_of_matrices`）を引く。
  人手の主張は任意の行数・列数について述べてあり、ここはその行数・列数を共に `2^M` とした場合である。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTransposeOfMatrixProduct
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTransposeOfMatrixSumsAndScalarMultiples
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.DefinitionMatrixOperationsOverMultiIndices

namespace Ising2D

open Matrix

/-- **`transpose_of_matrix_product`**（`Mat(2^M, ℂ)`）: `(AB)^⊤ = B^⊤A^⊤`（`A, B ∈ TensorPow M`）。 -/
theorem transpose_mul_tensorPow {M : ℕ} (A B : TensorPow M) : (A * B)ᵀ = Bᵀ * Aᵀ := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  -- 番号で読んだ成分の行列 `A_{jl}`・`B_{jl}`（`Mat(2^M, ℂ)` の元）
  obtain ⟨Aν, hAν⟩ : ∃ Aν : Matrix (Fin n) (Fin n) ℂ, ∀ j l, Aν j l = A (σ j) (σ l) :=
    ⟨Matrix.of fun j l => A (σ j) (σ l), fun _ _ => rfl⟩
  obtain ⟨Bν, hBν⟩ : ∃ Bν : Matrix (Fin n) (Fin n) ℂ, ∀ j l, Bν j l = B (σ j) (σ l) :=
    ⟨Matrix.of fun j l => B (σ j) (σ l), fun _ _ => rfl⟩
  -- 全ての成分が一致する（`def_complex_matrices`）
  refine ((tensorPow_entries_by_kronecker_numbering M n hord σ hσ).1 _ _).2 fun i k => ?_
  calc (A * B)ᵀ (σ i) (σ k)
      = (A * B) (σ k) (σ i) := matrix_conf_transpose_apply _ _ _                -- `def_matrix_transpose`
    _ = ∑ j : Fin n, A (σ k) (σ j) * B (σ j) (σ i) :=
        tensorPow_mul_apply_eq_mat_mult M n hord σ hσ A B k i                   -- `mat_mult`
    _ = ∑ j : Fin n, Aν k j * Bν j i := by simp only [hAν, hBν]                 -- 番号で読んだ成分の行列 `Aν`・`Bν` の定義
    _ = (Aν * Bν) k i := (matrix_mul_apply_sum _ _ _ _).symm                    -- `mat_mult`
    _ = (Aν * Bν)ᵀ i k := (matrix_transpose_apply _ _ _).symm                   -- `def_matrix_transpose`
    _ = (Bνᵀ * Aνᵀ) i k := by rw [matrix_transpose_mul]                         -- `transpose_of_matrix_product`
    _ = ∑ j : Fin n, Bνᵀ i j * Aνᵀ j k := matrix_mul_apply_sum _ _ _ _          -- `mat_mult`
    _ = ∑ j : Fin n, Bν j i * Aν k j := by simp only [matrix_transpose_apply]   -- `def_matrix_transpose` を各項の 2 箇所へ
    _ = ∑ j : Fin n, Bᵀ (σ i) (σ j) * Aᵀ (σ j) (σ k) := by
        simp only [hAν, hBν, matrix_conf_transpose_apply]                       -- 番号で読んだ成分の行列の定義、`def_matrix_transpose`
    _ = (Bᵀ * Aᵀ) (σ i) (σ k) :=
        (matrix_conf_mul_apply_eq_mat_mult M n hord σ hσ _ _ i k).symm          -- `mat_mult`

/-- **`transpose_of_matrix_scalar_multiple`**（`Mat(2^M, ℂ)`）: `(cA)^⊤ = cA^⊤`（`c ∈ ℂ`、`A ∈ TensorPow M`）。 -/
theorem transpose_smul_tensorPow {M : ℕ} (c : ℂ) (A : TensorPow M) : (c • A)ᵀ = c • Aᵀ := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  -- 番号で読んだ成分の行列 `A_{jl}`（`Mat(2^M, ℂ)` の元）
  obtain ⟨Aν, hAν⟩ : ∃ Aν : Matrix (Fin n) (Fin n) ℂ, ∀ j l, Aν j l = A (σ j) (σ l) :=
    ⟨Matrix.of fun j l => A (σ j) (σ l), fun _ _ => rfl⟩
  -- 全ての成分が一致する（`def_complex_matrices`）
  refine ((tensorPow_entries_by_kronecker_numbering M n hord σ hσ).1 _ _).2 fun i k => ?_
  calc (c • A)ᵀ (σ i) (σ k)
      = (c • A) (σ k) (σ i) := matrix_conf_transpose_apply _ _ _                -- `def_matrix_transpose`
    _ = c * A (σ k) (σ i) := tensorPow_smul_apply _ _ _ _                       -- `def_matrix_scalar_multiple`
    _ = c * Aν k i := by rw [hAν]                                               -- 番号で読んだ成分の行列 `Aν` の定義
    _ = (c • Aν) k i := (matrix_smul_apply _ _ _ _).symm                        -- `def_matrix_scalar_multiple`
    _ = (c • Aν)ᵀ i k := (matrix_transpose_apply _ _ _).symm                    -- `def_matrix_transpose`
    _ = (c • Aνᵀ) i k := by rw [matrix_transpose_smul]                          -- `transpose_of_matrix_scalar_multiple`
    _ = c * Aνᵀ i k := matrix_smul_apply _ _ _ _                                -- `def_matrix_scalar_multiple`
    _ = c * Aν k i := by rw [matrix_transpose_apply]                            -- `def_matrix_transpose`
    _ = c * Aᵀ (σ i) (σ k) := by rw [hAν, matrix_conf_transpose_apply]          -- 番号で読んだ成分の行列の定義、`def_matrix_transpose`
    _ = (c • Aᵀ) (σ i) (σ k) := (matrix_conf_smul_apply _ _ _ _).symm           -- `def_matrix_scalar_multiple`

/-- **`transpose_of_finite_sum_of_matrices`**（`Mat(2^M, ℂ)`）: `(Σ_{j=1}^{r+1} X_j)^⊤ = Σ_{j=1}^{r+1} X_j^⊤`（`X_j ∈ TensorPow M`。
人手の `r` は Lean の `r + 1`）。 -/
theorem finite_sum_transpose_tensorPow {M : ℕ} (r : ℕ) (X : Fin (r + 1) → TensorPow M) :
    (∑ j, X j)ᵀ = ∑ j, (X j)ᵀ := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  -- 番号で読んだ成分の行列 `(X_j)_{ab}`（`Mat(2^M, ℂ)` の元）
  obtain ⟨Xν, hXν⟩ : ∃ Xν : Fin (r + 1) → Matrix (Fin n) (Fin n) ℂ, ∀ j a b, Xν j a b = X j (σ a) (σ b) :=
    ⟨fun j => Matrix.of fun a b => X j (σ a) (σ b), fun _ _ _ => rfl⟩
  -- 全ての成分が一致する（`def_complex_matrices`）
  refine ((tensorPow_entries_by_kronecker_numbering M n hord σ hσ).1 _ _).2 fun i k => ?_
  calc (∑ j, X j)ᵀ (σ i) (σ k)
      = (∑ j, X j) (σ k) (σ i) := matrix_conf_transpose_apply _ _ _             -- `def_matrix_transpose`
    _ = ∑ j, X j (σ k) (σ i) := Matrix.sum_apply _ _ _ _                        -- `finite_sum_of_matrices_entrywise`（mathlib の `Matrix.sum_apply`）
    _ = ∑ j, Xν j k i := by simp only [hXν]                                     -- 番号で読んだ成分の行列 `Xν` の定義
    _ = (∑ j, Xν j) k i := (Matrix.sum_apply _ _ _ _).symm                      -- `finite_sum_of_matrices_entrywise`
    _ = (∑ j, Xν j)ᵀ i k := (matrix_transpose_apply _ _ _).symm                 -- `def_matrix_transpose`
    _ = (∑ j, (Xν j)ᵀ) i k := by rw [finite_sum_transpose_of_matrices r Xν]     -- `transpose_of_finite_sum_of_matrices`
    _ = ∑ j, (Xν j)ᵀ i k := Matrix.sum_apply _ _ _ _                            -- `finite_sum_of_matrices_entrywise`
    _ = ∑ j, Xν j k i := by simp only [matrix_transpose_apply]                  -- `def_matrix_transpose` を各項へ
    _ = ∑ j, (X j)ᵀ (σ i) (σ k) := by
        simp only [hXν, matrix_conf_transpose_apply]                            -- 番号で読んだ成分の行列の定義、`def_matrix_transpose`
    _ = (∑ j, (X j)ᵀ) (σ i) (σ k) := (Matrix.sum_apply _ _ _ _).symm            -- `finite_sum_of_matrices_entrywise`

end Ising2D

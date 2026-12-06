/-
# `Mat(2^M, ℂ)` の可換な行列の有限積と、単位行列の有限積（**具体版**）

対応する人手証明のラベル: `matrix_commuting_with_each_factor_commutes_with_finite_product`・
`product_of_two_finite_products_of_matrices`・`finite_product_of_identity_matrices`
（`structured-latex/content/002_linear_space_general.ts`）の、行列が `Mat(2^M, ℂ)`（Lean の `TensorPow M`）の場合。

## 人手証明との対応

人手の主張は行列の次数 `n` を固定せずに述べてあり、ここはその `n → 2^M` の場合である。両辺と仮定を番号で読んだ行列
（`numberedMatrix σ`、`TensorPowReadAsNumberedMatrix.lean`）にし、積・有限積・単位行列を番号で読むことと入れ替えて
（`numberedMatrix_mul`（`mat_mult`）・`numberedMatrix_finiteMatrixProduct`（`def_finite_product_of_matrices`）・
`numberedMatrix_one`（`def_identity_matrix`））、添字 `Fin n` の行列の具体版
（`ClaimFiniteProductsOfCommutingMatrices.lean`・`DefinitionFiniteProductOfMatrices.lean` の同じ名前の定理。人手の帰納法の鎖と 1 対 1）を引く。
行列の等号は番号で読んだ行列の等号から戻す（`numberedMatrix_injective`、`def_complex_matrices`）。人手の `r` は Lean の `r + 1` である。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.DefinitionFiniteProductOfMatrices
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultAssociative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityAndScalarMultipleInTensorPowProduct
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.TensorPowReadAsNumberedMatrix
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimFiniteProductsOfCommutingMatrices

namespace Ising2D

open Matrix

/-- **`matrix_commuting_with_each_factor_commutes_with_finite_product`**（`Mat(2^M, ℂ)`）: 全ての `j` で `XA_j = A_jX` なら `X∏A_j = (∏A_j)X`（人手の `r` は Lean の `r + 1`）。
添字 `Fin n` の行列の具体版 `matrix_commuting_with_each_factor_commutes_with_finite_product` を番号で読んだ行列に引く。 -/
theorem matrix_commuting_with_each_factor_commutes_with_finite_product_tensorPow {M : ℕ} :
    ∀ (r : ℕ) (X : TensorPow M) (A : Fin (r + 1) → TensorPow M),
      (∀ j, X * A j = A j * X) → X * finiteMatrixProduct r A = finiteMatrixProduct r A * X := by
  intro r X A h
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  -- 仮定 `XA_j = A_jX` を番号で読む（`mat_mult`）
  have hν : ∀ j, numberedMatrix σ X * numberedMatrix σ (A j) = numberedMatrix σ (A j) * numberedMatrix σ X := fun j => by
    rw [← numberedMatrix_mul hord hσ, ← numberedMatrix_mul hord hσ, h j]
  apply numberedMatrix_injective hord hσ                                       -- `def_complex_matrices`
  calc numberedMatrix σ (X * finiteMatrixProduct r A)
      = numberedMatrix σ X * finiteMatrixProduct r (fun j => numberedMatrix σ (A j)) := by
        rw [numberedMatrix_mul hord hσ, numberedMatrix_finiteMatrixProduct hord hσ]  -- `mat_mult`, `def_finite_product_of_matrices`
    _ = finiteMatrixProduct r (fun j => numberedMatrix σ (A j)) * numberedMatrix σ X :=
        matrix_commuting_with_each_factor_commutes_with_finite_product r _ _ hν
                                                            -- `matrix_commuting_with_each_factor_commutes_with_finite_product`
    _ = numberedMatrix σ (finiteMatrixProduct r A * X) := by
        rw [numberedMatrix_mul hord hσ, numberedMatrix_finiteMatrixProduct hord hσ]  -- `mat_mult`, `def_finite_product_of_matrices`

/-- **`product_of_two_finite_products_of_matrices`**（`Mat(2^M, ℂ)`）: `j < i` なら `A_iB_j = B_jA_i` のとき
`(∏A_j)(∏B_j) = ∏(A_jB_j)`（人手の `r` は Lean の `r + 1`）。
添字 `Fin n` の行列の具体版 `product_of_two_finite_products_of_matrices` を番号で読んだ行列に引く。 -/
theorem product_of_two_finite_products_of_matrices_tensorPow {M : ℕ} :
    ∀ (r : ℕ) (A B : Fin (r + 1) → TensorPow M),
      (∀ i j : Fin (r + 1), j < i → A i * B j = B j * A i) →
      finiteMatrixProduct r A * finiteMatrixProduct r B = finiteMatrixProduct r (fun j => A j * B j) := by
  intro r A B h
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  -- 仮定 `A_iB_j = B_jA_i` を番号で読む（`mat_mult`）
  have hν : ∀ i j : Fin (r + 1), j < i →
      numberedMatrix σ (A i) * numberedMatrix σ (B j) = numberedMatrix σ (B j) * numberedMatrix σ (A i) :=
    fun i j hji => by rw [← numberedMatrix_mul hord hσ, ← numberedMatrix_mul hord hσ, h i j hji]
  apply numberedMatrix_injective hord hσ                                       -- `def_complex_matrices`
  calc numberedMatrix σ (finiteMatrixProduct r A * finiteMatrixProduct r B)
      = finiteMatrixProduct r (fun j => numberedMatrix σ (A j))
          * finiteMatrixProduct r (fun j => numberedMatrix σ (B j)) := by
        rw [numberedMatrix_mul hord hσ, numberedMatrix_finiteMatrixProduct hord hσ,
          numberedMatrix_finiteMatrixProduct hord hσ]                          -- `mat_mult`, `def_finite_product_of_matrices`
    _ = finiteMatrixProduct r (fun j => numberedMatrix σ (A j) * numberedMatrix σ (B j)) :=
        product_of_two_finite_products_of_matrices r _ _ hν                    -- `product_of_two_finite_products_of_matrices`
    _ = numberedMatrix σ (finiteMatrixProduct r (fun j => A j * B j)) := by
        rw [numberedMatrix_finiteMatrixProduct hord hσ]
        simp only [numberedMatrix_mul hord hσ]                                 -- `def_finite_product_of_matrices`, `mat_mult`

/-- **`finite_product_of_identity_matrices`**（`Mat(2^M, ℂ)`）: `∏_{j=1}^{r} I = I`（人手の `r` は Lean の `r + 1`）。
添字 `Fin n` の行列の具体版 `finite_product_of_identity_matrices` を番号で読んだ行列に引く。 -/
theorem tensorPow_finite_product_of_identity_matrices {M : ℕ} :
    ∀ r : ℕ, finiteMatrixProduct r (fun _ => (1 : TensorPow M)) = 1 := by
  intro r
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  apply numberedMatrix_injective hord hσ                                       -- `def_complex_matrices`
  calc numberedMatrix σ (finiteMatrixProduct r (fun _ => (1 : TensorPow M)))
      = finiteMatrixProduct r (fun _ => (1 : Matrix (Fin n) (Fin n) ℂ)) := by
        rw [numberedMatrix_finiteMatrixProduct hord hσ, numberedMatrix_one hσ]  -- `def_finite_product_of_matrices`, `def_identity_matrix`
    _ = 1 := finite_product_of_identity_matrices r                             -- `finite_product_of_identity_matrices`
    _ = numberedMatrix σ (1 : TensorPow M) := (numberedMatrix_one hσ).symm      -- `def_identity_matrix`

end Ising2D

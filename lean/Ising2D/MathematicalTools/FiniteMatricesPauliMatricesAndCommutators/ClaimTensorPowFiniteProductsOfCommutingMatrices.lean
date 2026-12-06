/-
# `Mat(2^M, ℂ)` の可換な行列の有限積と、単位行列の有限積（**具体版**）

対応する人手証明のラベル: `matrix_commuting_with_each_factor_commutes_with_finite_product`・
`product_of_two_finite_products_of_matrices`・`finite_product_of_identity_matrices`
（`structured-latex/content/002_linear_space_general.ts`）の、行列が `Mat(2^M, ℂ)`（Lean の `TensorPow M`）の場合。

## 人手証明との対応

人手の主張は行列の次数 `n` を固定せずに述べてあり、ここはその `n → 2^M` の場合である。帰納法の鎖は
`ClaimFiniteProductsOfCommutingMatrices.lean`・`DefinitionFiniteProductOfMatrices.lean` の同じ名前の定理と行ごとに同じで、
`mat_mult_associative` を `mat_mult_associative_tensorPow`、`identity_matrix_is_right_unit_of_mat_mult` を
`mul_identity_matrix_tensorPow` で引く。人手の `r` は Lean の `r + 1` である。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.DefinitionFiniteProductOfMatrices
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultAssociative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityAndScalarMultipleInTensorPowProduct

namespace Ising2D

open Matrix

/-- **`matrix_commuting_with_each_factor_commutes_with_finite_product`**（`Mat(2^M, ℂ)`）: 全ての `j` で `XA_j = A_jX` なら `X∏A_j = (∏A_j)X`（人手の `r` は Lean の `r + 1`）。 -/
theorem matrix_commuting_with_each_factor_commutes_with_finite_product_tensorPow {M : ℕ} :
    ∀ (r : ℕ) (X : TensorPow M) (A : Fin (r + 1) → TensorPow M),
      (∀ j, X * A j = A j * X) → X * finiteMatrixProduct r A = finiteMatrixProduct r A * X
  | 0, X, A, h =>
    calc X * finiteMatrixProduct 0 A
        = X * A 0 := by rw [finiteMatrixProduct_zero]                            -- `def_finite_product_of_matrices`
      _ = A 0 * X := h 0                                                         -- 仮定（`j → 1`）
      _ = finiteMatrixProduct 0 A * X := by rw [finiteMatrixProduct_zero]        -- `def_finite_product_of_matrices` を右辺から左辺へ
  | r + 1, X, A, h =>
    calc X * finiteMatrixProduct (r + 1) A
        = X * (finiteMatrixProduct r (fun j => A (Fin.castSucc j)) * A (Fin.last (r + 1))) := by
          rw [finiteMatrixProduct_succ]                                          -- `def_finite_product_of_matrices`
      _ = (X * finiteMatrixProduct r (fun j => A (Fin.castSucc j))) * A (Fin.last (r + 1)) :=
          (mat_mult_associative_tensorPow _ _ _).symm                                          -- `mat_mult_associative` を右辺から左辺へ
      _ = (finiteMatrixProduct r (fun j => A (Fin.castSucc j)) * X) * A (Fin.last (r + 1)) := by
          rw [matrix_commuting_with_each_factor_commutes_with_finite_product_tensorPow r X _
            (fun j => h (Fin.castSucc j))]                                       -- 帰納法の仮定
      _ = finiteMatrixProduct r (fun j => A (Fin.castSucc j)) * (X * A (Fin.last (r + 1))) :=
          mat_mult_associative_tensorPow _ _ _                                                 -- `mat_mult_associative`
      _ = finiteMatrixProduct r (fun j => A (Fin.castSucc j)) * (A (Fin.last (r + 1)) * X) := by
          rw [h (Fin.last (r + 1))]                                              -- 仮定（`j → r + 1`）
      _ = (finiteMatrixProduct r (fun j => A (Fin.castSucc j)) * A (Fin.last (r + 1))) * X :=
          (mat_mult_associative_tensorPow _ _ _).symm                                          -- `mat_mult_associative` を右辺から左辺へ
      _ = finiteMatrixProduct (r + 1) A * X := by
          rw [finiteMatrixProduct_succ]                                          -- `def_finite_product_of_matrices` を右辺から左辺へ

/-- **`product_of_two_finite_products_of_matrices`**（`Mat(2^M, ℂ)`）: `j < i` で `A_iB_j = B_jA_i` なら `(∏A_j)(∏B_j) = ∏(A_jB_j)`（人手の `r` は Lean の `r + 1`）。 -/
theorem product_of_two_finite_products_of_matrices_tensorPow {M : ℕ} :
    ∀ (r : ℕ) (A B : Fin (r + 1) → TensorPow M),
      (∀ i j : Fin (r + 1), j < i → A i * B j = B j * A i) →
      finiteMatrixProduct r A * finiteMatrixProduct r B = finiteMatrixProduct r (fun j => A j * B j)
  | 0, A, B, _ =>
    calc finiteMatrixProduct 0 A * finiteMatrixProduct 0 B
        = A 0 * B 0 := by rw [finiteMatrixProduct_zero, finiteMatrixProduct_zero] -- `def_finite_product_of_matrices` を 2 か所
      _ = finiteMatrixProduct 0 (fun j => A j * B j) :=
          (finiteMatrixProduct_zero (fun j => A j * B j)).symm -- `def_finite_product_of_matrices`（`A_j → A_jB_j`）を右辺から左辺へ
  | r + 1, A, B, h =>
    calc finiteMatrixProduct (r + 1) A * finiteMatrixProduct (r + 1) B
        = (finiteMatrixProduct r (fun j => A (Fin.castSucc j)) * A (Fin.last (r + 1)))
            * (finiteMatrixProduct r (fun j => B (Fin.castSucc j)) * B (Fin.last (r + 1))) := by
          rw [finiteMatrixProduct_succ, finiteMatrixProduct_succ]                -- `def_finite_product_of_matrices` を 2 か所
      _ = ((finiteMatrixProduct r (fun j => A (Fin.castSucc j)) * A (Fin.last (r + 1)))
            * finiteMatrixProduct r (fun j => B (Fin.castSucc j))) * B (Fin.last (r + 1)) :=
          (mat_mult_associative_tensorPow _ _ _).symm                                          -- `mat_mult_associative` を右辺から左辺へ
      _ = (finiteMatrixProduct r (fun j => A (Fin.castSucc j))
            * (A (Fin.last (r + 1)) * finiteMatrixProduct r (fun j => B (Fin.castSucc j))))
            * B (Fin.last (r + 1)) := by
          rw [mat_mult_associative_tensorPow (finiteMatrixProduct r (fun j => A (Fin.castSucc j)))] -- `mat_mult_associative`
      _ = (finiteMatrixProduct r (fun j => A (Fin.castSucc j))
            * (finiteMatrixProduct r (fun j => B (Fin.castSucc j)) * A (Fin.last (r + 1))))
            * B (Fin.last (r + 1)) := by
          rw [matrix_commuting_with_each_factor_commutes_with_finite_product_tensorPow r (A (Fin.last (r + 1)))
            (fun j => B (Fin.castSucc j)) (fun j => h _ _ (Fin.castSucc_lt_last j))]
                                                                                 -- `matrix_commuting_with_each_factor_commutes_with_finite_product`（`X → A_{r+1}`、`A_j → B_j`）
      _ = ((finiteMatrixProduct r (fun j => A (Fin.castSucc j))
            * finiteMatrixProduct r (fun j => B (Fin.castSucc j))) * A (Fin.last (r + 1)))
            * B (Fin.last (r + 1)) := by
          rw [← mat_mult_associative_tensorPow (finiteMatrixProduct r (fun j => A (Fin.castSucc j)))] -- `mat_mult_associative` を右辺から左辺へ
      _ = (finiteMatrixProduct r (fun j => A (Fin.castSucc j) * B (Fin.castSucc j)) * A (Fin.last (r + 1)))
            * B (Fin.last (r + 1)) := by
          rw [product_of_two_finite_products_of_matrices_tensorPow r (fun j => A (Fin.castSucc j))
            (fun j => B (Fin.castSucc j))
            (fun i j hij => h _ _ (Fin.castSucc_lt_castSucc_iff.mpr hij))]       -- 帰納法の仮定
      _ = finiteMatrixProduct r (fun j => A (Fin.castSucc j) * B (Fin.castSucc j))
            * (A (Fin.last (r + 1)) * B (Fin.last (r + 1))) :=
          mat_mult_associative_tensorPow _ _ _                                                 -- `mat_mult_associative`
      _ = finiteMatrixProduct (r + 1) (fun j => A j * B j) :=
          (finiteMatrixProduct_succ r (fun j => A j * B j)).symm -- `def_finite_product_of_matrices`（`A_j → A_jB_j`）を右辺から左辺へ

/-- **`finite_product_of_identity_matrices`**（`Mat(2^M, ℂ)`）: `∏_{j=1}^{r} I = I`（人手の `r` は Lean の `r + 1`）。 -/
theorem tensorPow_finite_product_of_identity_matrices {M : ℕ} :
    ∀ r : ℕ, finiteMatrixProduct r (fun _ => (1 : TensorPow M)) = 1
  | 0 =>
    calc finiteMatrixProduct 0 (fun _ => (1 : TensorPow M))
        = 1 := finiteMatrixProduct_zero _                                       -- `def_finite_product_of_matrices`
  | r + 1 =>
    calc finiteMatrixProduct (r + 1) (fun _ => (1 : TensorPow M))
        = finiteMatrixProduct r (fun _ => (1 : TensorPow M)) * 1 :=
          finiteMatrixProduct_succ r _                                          -- `def_finite_product_of_matrices`
      _ = 1 * 1 := by rw [tensorPow_finite_product_of_identity_matrices r]     -- 帰納法の仮定
      _ = 1 := mul_identity_matrix_tensorPow 1                                  -- `identity_matrix_is_right_unit_of_mat_mult`（`A → I`）

end Ising2D

/-
# `Mat(2^M, ℂ)` の、一つの添字を除いた有限積と、有限積の一つの因子を末尾へ移すこと（**具体版**）

対応する人手証明のラベル: `def_finite_product_of_matrices_omitting_one_index`・`moving_one_factor_of_finite_product_to_the_end`
（`structured-latex/content/002_linear_space_general.ts`）の、行列が `Mat(2^M, ℂ)`（Lean の `TensorPow M`）の場合。

## 人手証明との対応

人手の定義と主張は行列の次数 `n` を固定せずに述べてあり、ここはその `n → 2^M` の場合である。定義の式は
`DefinitionFiniteProductOfMatricesOmittingOneIndex.lean` の同じ名前の宣言と同じである。人手の `r` は Lean の `r + 2`、人手の `s_{r,ν}` は `Fin.succAbove ν` である。
主張は、両辺と仮定を番号で読んだ行列
（`numberedMatrix σ`、`TensorPowReadAsNumberedMatrix.lean`）にし、積・有限積・一つの添字を除いた有限積を番号で読むことと入れ替えて
（`numberedMatrix_mul`（`mat_mult`）・`numberedMatrix_finiteMatrixProduct`（`def_finite_product_of_matrices`）・
`numberedMatrix_finiteMatrixProductOmitting`（`def_finite_product_of_matrices_omitting_one_index`））、添字 `Fin n` の行列の同じ名前の具体版を引く。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.DefinitionFiniteProductOfMatrices
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultAssociative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.TensorPowReadAsNumberedMatrix
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.DefinitionFiniteProductOfMatricesOmittingOneIndex

namespace Ising2D

open Matrix

/-- **`def_finite_product_of_matrices_omitting_one_index`**（`Mat(2^M, ℂ)`）: `ν` 以外の `r + 1` 個の因子を、添字の小さい順に左から掛ける
（人手の `r` は Lean の `r + 2`、人手の `s_{r,ν}` は `Fin.succAbove ν`）。 -/
def finiteMatrixProductOmitting_tensorPow {M : ℕ} (r : ℕ) (ν : Fin (r + 2)) (A : Fin (r + 2) → TensorPow M) :
    TensorPow M :=
  finiteMatrixProduct r (fun j => A (ν.succAbove j))

/-- `def_finite_product_of_matrices_omitting_one_index` の式: `∏_{j=1, j≠ν}^{r} A_j := ∏_{j=1}^{r-1} A_{s_{r,ν}(j)}`。 -/
theorem finiteMatrixProductOmitting_def_tensorPow {M : ℕ} (r : ℕ) (ν : Fin (r + 2)) (A : Fin (r + 2) → TensorPow M) :
    finiteMatrixProductOmitting_tensorPow r ν A = finiteMatrixProduct r (fun j => A (ν.succAbove j)) := rfl

/-- 本文にブロックの無い補助（`def_finite_product_of_matrices_omitting_one_index`）: 一つの添字を除いた有限積を番号で読むと、
番号で読んだ行列の、同じ添字を除いた有限積である。 -/
theorem numberedMatrix_finiteMatrixProductOmitting {M n : ℕ} {σ : Fin n → Conf M}
    (hord : ∀ I : Conf M, ∃ k : Fin n, kroneckerNumbering I = finIndexToZZ n k)
    (hσ : ∀ k, kroneckerNumbering (σ k) = finIndexToZZ n k) (r : ℕ) (ν : Fin (r + 2)) (A : Fin (r + 2) → TensorPow M) :
    numberedMatrix σ (finiteMatrixProductOmitting_tensorPow r ν A)
      = finiteMatrixProductOmitting r ν (fun j => numberedMatrix σ (A j)) := by
  rw [finiteMatrixProductOmitting_def_tensorPow, finiteMatrixProductOmitting_def,
    numberedMatrix_finiteMatrixProduct hord hσ]

/-- **`moving_one_factor_of_finite_product_to_the_end`**（`Mat(2^M, ℂ)`）: `ν < j` で `A_νA_j = A_jA_ν` なら `∏_{j=1}^{r} A_j = (∏_{j=1, j≠ν}^{r} A_j)A_ν`
（人手の `r` は Lean の `r + 2`）。添字 `Fin n` の行列の具体版 `moving_one_factor_of_finite_product_to_the_end`（本文の任意の `n` の主張）を、
番号で読んだ行列に引く（`n → 2^M`）。 -/
theorem moving_one_factor_of_finite_product_to_the_end_tensorPow {M : ℕ} (r : ℕ) (ν : Fin (r + 2))
    (A : Fin (r + 2) → TensorPow M) (h : ∀ j, ν < j → A ν * A j = A j * A ν) :
    finiteMatrixProduct (r + 1) A = finiteMatrixProductOmitting_tensorPow r ν A * A ν := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  -- 仮定 `ν < j ⇒ A_νA_j = A_jA_ν` を番号で読む（`mat_mult`）
  have hν : ∀ j, ν < j → numberedMatrix σ (A ν) * numberedMatrix σ (A j)
      = numberedMatrix σ (A j) * numberedMatrix σ (A ν) := fun j hj => by
    rw [← numberedMatrix_mul hord hσ, ← numberedMatrix_mul hord hσ, h j hj]
  apply numberedMatrix_injective hord hσ                                       -- `def_complex_matrices`
  calc numberedMatrix σ (finiteMatrixProduct (r + 1) A)
      = finiteMatrixProduct (r + 1) (fun j => numberedMatrix σ (A j)) :=
        numberedMatrix_finiteMatrixProduct hord hσ (r + 1) A                   -- `def_finite_product_of_matrices`
    _ = finiteMatrixProductOmitting r ν (fun j => numberedMatrix σ (A j)) * numberedMatrix σ (A ν) :=
        moving_one_factor_of_finite_product_to_the_end r ν _ hν                -- `moving_one_factor_of_finite_product_to_the_end`
    _ = numberedMatrix σ (finiteMatrixProductOmitting_tensorPow r ν A * A ν) := by
        rw [numberedMatrix_mul hord hσ, numberedMatrix_finiteMatrixProductOmitting hord hσ]
                                                  -- `mat_mult`, `def_finite_product_of_matrices_omitting_one_index`

end Ising2D

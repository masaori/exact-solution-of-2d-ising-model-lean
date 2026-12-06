/-
# `Mat(2^M, ℂ)` の、一つの添字を除いた有限積と、有限積の一つの因子を末尾へ移すこと（**具体版**）

対応する人手証明のラベル: `def_finite_product_of_matrices_omitting_one_index`・`moving_one_factor_of_finite_product_to_the_end`
（`structured-latex/content/002_linear_space_general.ts`）の、行列が `Mat(2^M, ℂ)`（Lean の `TensorPow M`）の場合。

## 人手証明との対応

人手の定義と主張は行列の次数 `n` を固定せずに述べてあり、ここはその `n → 2^M` の場合である。定義の式と帰納法の段は
`DefinitionFiniteProductOfMatricesOmittingOneIndex.lean` の同じ名前の宣言と行ごとに同じで、`mat_mult_associative` を
`mat_mult_associative_tensorPow` で引く。人手の `r` は Lean の `r + 2`、人手の `s_{r,ν}` は `Fin.succAbove ν` である。
帰納法の基底の `r = 2` の二つの場合（`…_two_first_tensorPow`・`…_two_second_tensorPow`）は、両辺と仮定を番号で読んだ行列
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

/-- **`moving_one_factor_of_finite_product_to_the_end`**（`Mat(2^M, ℂ)`）の `r = 2`、`ν = 1` の場合（人手の `A_1, A_2` は Lean の `A 0, A 1`）。
添字 `Fin n` の行列の具体版 `moving_one_factor_of_finite_product_to_the_end_two_first`（人手の 6 行）を番号で読んだ行列に引く。 -/
theorem moving_one_factor_of_finite_product_to_the_end_two_first_tensorPow {M : ℕ} (A : Fin 2 → TensorPow M)
    (h : A 0 * A 1 = A 1 * A 0) :
    finiteMatrixProduct 1 A = finiteMatrixProductOmitting_tensorPow 0 0 A * A 0 := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  -- 仮定 `A_1A_2 = A_2A_1` を番号で読む（`mat_mult`）
  have hν : numberedMatrix σ (A 0) * numberedMatrix σ (A 1) = numberedMatrix σ (A 1) * numberedMatrix σ (A 0) := by
    rw [← numberedMatrix_mul hord hσ, ← numberedMatrix_mul hord hσ, h]
  apply numberedMatrix_injective hord hσ                                       -- `def_complex_matrices`
  calc numberedMatrix σ (finiteMatrixProduct 1 A)
      = finiteMatrixProduct 1 (fun j => numberedMatrix σ (A j)) :=
        numberedMatrix_finiteMatrixProduct hord hσ 1 A                         -- `def_finite_product_of_matrices`
    _ = finiteMatrixProductOmitting 0 0 (fun j => numberedMatrix σ (A j)) * numberedMatrix σ (A 0) :=
        moving_one_factor_of_finite_product_to_the_end_two_first _ hν          -- `moving_one_factor_of_finite_product_to_the_end`（`r = 2`、`ν = 1`）
    _ = numberedMatrix σ (finiteMatrixProductOmitting_tensorPow 0 0 A * A 0) := by
        rw [numberedMatrix_mul hord hσ, numberedMatrix_finiteMatrixProductOmitting hord hσ]
                                                  -- `mat_mult`, `def_finite_product_of_matrices_omitting_one_index`

/-- **`moving_one_factor_of_finite_product_to_the_end`**（`Mat(2^M, ℂ)`）の `r = 2`、`ν = 2` の場合（人手の `A_1, A_2` は Lean の `A 0, A 1`）。
添字 `Fin n` の行列の具体版 `moving_one_factor_of_finite_product_to_the_end_two_second`（人手の 5 行）を番号で読んだ行列に引く。 -/
theorem moving_one_factor_of_finite_product_to_the_end_two_second_tensorPow {M : ℕ} (A : Fin 2 → TensorPow M) :
    finiteMatrixProduct 1 A = finiteMatrixProductOmitting_tensorPow 0 1 A * A 1 := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  apply numberedMatrix_injective hord hσ                                       -- `def_complex_matrices`
  calc numberedMatrix σ (finiteMatrixProduct 1 A)
      = finiteMatrixProduct 1 (fun j => numberedMatrix σ (A j)) :=
        numberedMatrix_finiteMatrixProduct hord hσ 1 A                         -- `def_finite_product_of_matrices`
    _ = finiteMatrixProductOmitting 0 1 (fun j => numberedMatrix σ (A j)) * numberedMatrix σ (A 1) :=
        moving_one_factor_of_finite_product_to_the_end_two_second _            -- `moving_one_factor_of_finite_product_to_the_end`（`r = 2`、`ν = 2`）
    _ = numberedMatrix σ (finiteMatrixProductOmitting_tensorPow 0 1 A * A 1) := by
        rw [numberedMatrix_mul hord hσ, numberedMatrix_finiteMatrixProductOmitting hord hσ]
                                                  -- `mat_mult`, `def_finite_product_of_matrices_omitting_one_index`

/-- **`moving_one_factor_of_finite_product_to_the_end`**（`Mat(2^M, ℂ)`）: `ν < j` で `A_νA_j = A_jA_ν` なら `∏_{j=1}^{r} A_j = (∏_{j=1, j≠ν}^{r} A_j)A_ν`
（人手の `r` は Lean の `r + 2`）。 -/
theorem moving_one_factor_of_finite_product_to_the_end_tensorPow {M : ℕ} :
    ∀ (r : ℕ) (ν : Fin (r + 2)) (A : Fin (r + 2) → TensorPow M),
      (∀ j, ν < j → A ν * A j = A j * A ν) →
      finiteMatrixProduct (r + 1) A = finiteMatrixProductOmitting_tensorPow r ν A * A ν
  | 0, ν, A, h => by
    match ν with
    | ⟨0, _⟩ => exact moving_one_factor_of_finite_product_to_the_end_two_first_tensorPow A (h 1 (Fin.mk_lt_mk.mpr Nat.zero_lt_one))
    | ⟨1, _⟩ => exact moving_one_factor_of_finite_product_to_the_end_two_second_tensorPow A
  | r + 1, ν, A, h => by
    induction ν using Fin.lastCases with
    | last =>
      -- 人手の `ν = r + 1` の場合の 3 行
      exact calc finiteMatrixProduct (r + 2) A
          = finiteMatrixProduct (r + 1) (fun j => A (Fin.castSucc j)) * A (Fin.last (r + 2)) :=
            finiteMatrixProduct_succ (r + 1) A                                   -- `def_finite_product_of_matrices`
        _ = finiteMatrixProduct (r + 1) (fun j => A ((Fin.last (r + 2)).succAbove j)) * A (Fin.last (r + 2)) := by
            congr 2; funext j
            rw [Fin.succAbove_of_castSucc_lt _ _ (Fin.castSucc_lt_last j)]       -- `s_{r+1,r+1}(j) = j`（`s` の定義の `j < ν` の場合）
        _ = finiteMatrixProductOmitting_tensorPow (r + 1) (Fin.last (r + 2)) A * A (Fin.last (r + 2)) := by rw [finiteMatrixProductOmitting_def_tensorPow]
                                                  -- `def_finite_product_of_matrices_omitting_one_index` を右辺から左辺へ
    | cast ν' =>
      -- 人手の `ν ≤ r` の場合の 10 行。`A_1, …, A_r` は帰納法の仮定の前提を満たす。
      have h' : ∀ j, ν' < j → A (Fin.castSucc ν') * A (Fin.castSucc j) = A (Fin.castSucc j) * A (Fin.castSucc ν') :=
        fun j hj => h (Fin.castSucc j) (Fin.castSucc_lt_castSucc_iff.mpr hj)
      exact calc finiteMatrixProduct (r + 2) A
          = finiteMatrixProduct (r + 1) (fun j => A (Fin.castSucc j)) * A (Fin.last (r + 2)) :=
            finiteMatrixProduct_succ (r + 1) A                                   -- `def_finite_product_of_matrices`
        _ = (finiteMatrixProductOmitting_tensorPow r ν' (fun j => A (Fin.castSucc j)) * A (Fin.castSucc ν'))
              * A (Fin.last (r + 2)) := by
            rw [moving_one_factor_of_finite_product_to_the_end_tensorPow r ν' (fun j => A (Fin.castSucc j)) h'] -- 帰納法の仮定
        _ = finiteMatrixProductOmitting_tensorPow r ν' (fun j => A (Fin.castSucc j))
              * (A (Fin.castSucc ν') * A (Fin.last (r + 2))) :=
            mat_mult_associative_tensorPow _ _ _                                               -- `mat_mult_associative`
        _ = finiteMatrixProductOmitting_tensorPow r ν' (fun j => A (Fin.castSucc j))
              * (A (Fin.last (r + 2)) * A (Fin.castSucc ν')) := by
            rw [h (Fin.last (r + 2)) (Fin.castSucc_lt_last ν')]                  -- 仮定（`j → r + 1`）
        _ = (finiteMatrixProductOmitting_tensorPow r ν' (fun j => A (Fin.castSucc j)) * A (Fin.last (r + 2)))
              * A (Fin.castSucc ν') :=
            (mat_mult_associative_tensorPow _ _ _).symm                                        -- `mat_mult_associative` を右辺から左辺へ
        _ = (finiteMatrixProduct r (fun j => A (Fin.castSucc (ν'.succAbove j))) * A (Fin.last (r + 2)))
              * A (Fin.castSucc ν') := rfl
                                                  -- `def_finite_product_of_matrices_omitting_one_index`（`r → r`）
        _ = (finiteMatrixProduct r (fun j => A (Fin.castSucc (ν'.succAbove j)))
              * A ((Fin.castSucc ν').succAbove (Fin.last (r + 1)))) * A (Fin.castSucc ν') := by
            rw [Fin.succAbove_of_le_castSucc _ _ (Fin.castSucc_le_castSucc_iff.mpr (Fin.le_last ν')),
              Fin.succ_last]                                                     -- `s_{r+1,ν}(r) = r + 1`（`ν ≤ r`）
        _ = (finiteMatrixProduct r (fun j => A ((Fin.castSucc ν').succAbove (Fin.castSucc j)))
              * A ((Fin.castSucc ν').succAbove (Fin.last (r + 1)))) * A (Fin.castSucc ν') := by
            simp only [Fin.castSucc_succAbove_castSucc]                          -- `s_{r+1,ν}(j) = s_{r,ν}(j)`（`j ≤ r − 1`）
        _ = finiteMatrixProduct (r + 1) (fun j => A ((Fin.castSucc ν').succAbove j)) * A (Fin.castSucc ν') := by
            rw [finiteMatrixProduct_succ]                                        -- `def_finite_product_of_matrices` を右辺から左辺へ
        _ = finiteMatrixProductOmitting_tensorPow (r + 1) (Fin.castSucc ν') A * A (Fin.castSucc ν') := by rw [finiteMatrixProductOmitting_def_tensorPow]
                                                  -- `def_finite_product_of_matrices_omitting_one_index`（`r → r + 1`）を右辺から左辺へ

end Ising2D

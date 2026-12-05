/-
# 一つの `Mat(2^M, ℂ)` の行列のスカラー倍の有限和は係数の有限和によるスカラー倍に等しい（**具体版**）

対応する人手証明のラベル: `finite_sum_of_scalar_multiples_of_one_matrix`
（`structured-latex/content/002_linear_space_general.ts`）の、行列が `Mat(2^M, ℂ)` の場合。
証明の中の `n` は `exists_inverse_of_kronecker_numbering` が与える数で、番号 `ν` が `𝓘_M` から `{1,…,n}` への全単射なので `2^M` に等しい（等しいことは証明に使わない）。

**必要十分版**: `Ising2D/NecSuf/SmulOneMatrix.lean`。具体版をその系として導くのは
`ClaimScalarMultiplesOfOneMatrixFromNecSuf.lean`。

## 人手証明との対応

人手の `Mat(2^M, ℂ)` の行列は成分を番号 `1,…,2^M` で持ち、Lean の `TensorPow M` は多重添字 `𝓘_M`（Lean の `Conf M`）で持つ。
`ν^{-1}`（Lean の `σ : Fin n → Conf M`、`exists_inverse_of_kronecker_numbering`）で番号へ移した成分 `A (σ i) (σ k)` が人手の `A_{ik}` である
（`DefinitionMatrixOperationsOverMultiIndices.lean` の冒頭）。主張は次の順に示す。

* 行列の等号を、番号で読んだ全ての成分の等号にする（`tensorPow_entries_by_kronecker_numbering`、`def_complex_matrices`）。
* 有限和・スカラー倍の成分を、番号の上の本文の式へ移す（mathlib の `Matrix.sum_apply`（`finite_sum_of_matrices_entrywise`）・
  `tensorPow_smul_apply`（`def_matrix_scalar_multiple`））。
* 番号で読んだ成分の行列（`Fin n` の添字の行列）について、人手の主張の具体版（`ClaimScalarMultiplesOfOneMatrix.lean` の
  `finite_sum_smul_one_matrix`）を引く。人手の主張は任意の `m, n` について述べてあり、ここはその `2^M` の場合である。
  人手の `r ∈ ℤ_{≥1}` が Lean の `r + 1` に当たる（`Fin (r + 1)` の上の和）。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimScalarMultiplesOfOneMatrix
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.DefinitionMatrixOperationsOverMultiIndices

namespace Ising2D

/-- **`finite_sum_of_scalar_multiples_of_one_matrix`**（`Mat(2^M, ℂ)`）: `Σ_{j=1}^{r+1} (c_jA) = (Σ_{j=1}^{r+1} c_j)A`
（`c_j ∈ ℂ`、`A ∈ TensorPow M`。人手の `r` は Lean の `r + 1`）。 -/
theorem finite_sum_smul_one_tensorPow {M : ℕ} (r : ℕ) (c : Fin (r + 1) → ℂ) (A : TensorPow M) :
    ∑ j, c j • A = (∑ j, c j) • A := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  -- 番号で読んだ成分の行列 `A_{jl}`（`Mat(2^M, ℂ)` の元）
  obtain ⟨Aν, hAν⟩ : ∃ Aν : Matrix (Fin n) (Fin n) ℂ, ∀ j l, Aν j l = A (σ j) (σ l) :=
    ⟨Matrix.of fun j l => A (σ j) (σ l), fun _ _ => rfl⟩
  -- 全ての成分が一致する（`def_complex_matrices`）
  refine ((tensorPow_entries_by_kronecker_numbering M n hord σ hσ).1 _ _).2 fun i k => ?_
  calc (∑ j, c j • A) (σ i) (σ k)
      = ∑ j, (c j • A) (σ i) (σ k) := Matrix.sum_apply _ _ _ _                 -- `finite_sum_of_matrices_entrywise`（mathlib の `Matrix.sum_apply`）
    _ = ∑ j, c j * A (σ i) (σ k) := by simp only [tensorPow_smul_apply]        -- `def_matrix_scalar_multiple` を各項へ
    _ = ∑ j, c j * Aν i k := by simp only [hAν]                                -- 番号で読んだ成分の行列 `Aν` の定義
    _ = ∑ j, (c j • Aν) i k := by simp only [matrix_smul_apply]               -- `def_matrix_scalar_multiple` を各項へ
    _ = (∑ j, c j • Aν) i k := (Matrix.sum_apply _ _ _ _).symm                 -- `finite_sum_of_matrices_entrywise`
    _ = ((∑ j, c j) • Aν) i k := by rw [finite_sum_smul_one_matrix r c Aν]     -- `finite_sum_of_scalar_multiples_of_one_matrix`
    _ = (∑ j, c j) * Aν i k := matrix_smul_apply _ _ _ _                       -- `def_matrix_scalar_multiple`
    _ = (∑ j, c j) * A (σ i) (σ k) := by rw [hAν]                              -- 番号で読んだ成分の行列 `Aν` の定義
    _ = ((∑ j, c j) • A) (σ i) (σ k) := (tensorPow_smul_apply _ _ _ _).symm    -- `def_matrix_scalar_multiple`

end Ising2D

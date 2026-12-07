/-
# 可換な `Mat(2^M, ℂ)` の行列の有限和とも可換（**具体版**）

対応する人手証明のラベル: `commuting_with_finite_sum`
（`structured-latex/content/002_linear_space_general.ts` の `linear_space_general_claim_commuting_with_finite_sum`）の、行列が `Mat(2^M, ℂ)`
（Lean の `TensorPow M`）の場合。人手の主張は任意の `n` の `Mat(n, ℂ)` について述べてあり、ここはその `n → 2^M` である。

## 人手証明との対応

両辺を番号 `ν^{-1}`（`σ`、`exists_inverse_of_kronecker_numbering`）で読んだ `Fin n` の添字の行列（`numberedMatrix σ`）にし、
積と有限和を番号で読むことと入れ替え（`numberedMatrix_mul`（`mat_mult`）・`numberedMatrix_finite_sum`（`def_finite_sum_of_matrices`））、
`Mat(n, ℂ)` の主張 `commuting_with_finite_sum` を引く。仮定 `GX_j = X_jG` も同じく番号で読む。

必要十分版は置かない。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimCommutingWithFiniteSum
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.TensorPowReadAsNumberedMatrix

namespace Ising2D

/-- **`commuting_with_finite_sum`**（`Mat(2^M, ℂ)`）: 全ての `j` で `GX_j = X_jG` なら
`G(Σ_{j=1}^{r+1} X_j) = (Σ_{j=1}^{r+1} X_j)G`（人手の `r` は Lean の `r + 1`）。 -/
theorem commuting_with_finite_sum_tensorPow {M : ℕ} (r : ℕ) (G : TensorPow M) (X : Fin (r + 1) → TensorPow M)
    (h : ∀ j, G * X j = X j * G) : G * (∑ j, X j) = (∑ j, X j) * G := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  apply numberedMatrix_injective hord hσ
  calc numberedMatrix σ (G * ∑ j, X j)
      = numberedMatrix σ G * ∑ j, numberedMatrix σ (X j) := by
        rw [numberedMatrix_mul hord hσ, numberedMatrix_finite_sum]              -- `mat_mult`・`def_finite_sum_of_matrices` を番号で読む
    _ = (∑ j, numberedMatrix σ (X j)) * numberedMatrix σ G :=
        commuting_with_finite_sum r _ _ fun j => by
          rw [← numberedMatrix_mul hord hσ, ← numberedMatrix_mul hord hσ, h j]  -- 仮定 `GX_j = X_jG` を番号で読む
                                                                                -- `commuting_with_finite_sum`（`n → 2^M`）
    _ = numberedMatrix σ ((∑ j, X j) * G) := by
        rw [numberedMatrix_mul hord hσ, numberedMatrix_finite_sum]              -- `mat_mult`・`def_finite_sum_of_matrices` を番号で読む

end Ising2D

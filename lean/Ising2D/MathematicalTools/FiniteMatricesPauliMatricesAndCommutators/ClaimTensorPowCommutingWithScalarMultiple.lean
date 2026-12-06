/-
# 可換な `Mat(2^M, ℂ)` の行列のスカラー倍とも可換（**具体版**）

対応する人手証明のラベル: `commuting_with_scalar_multiple`
（`structured-latex/content/002_linear_space_general.ts`）の、行列が `Mat(2^M, ℂ)` の場合。

**必要十分版**: `Ising2D/NecSuf/CommuteWithAnticommutingProductAndScalarMultiple.lean` の `NecSuf.commute_smul_of_commute'`。
具体版をその系として導くのは `ClaimCommutingWithScalarMultipleFromNecSuf.lean`。

## 人手証明との対応

本文の主張は任意の `n` の `Mat(n, ℂ)` の行列について述べてあり、ここはその `n = 2^M` の場合である。両辺と仮定を番号で読んだ行列
（`numberedMatrix σ`、`TensorPowReadAsNumberedMatrix.lean`）にし、積・スカラー倍を番号で読むことと入れ替えて
（`numberedMatrix_mul`（`mat_mult`）・`numberedMatrix_smul`（`def_matrix_scalar_multiple`））、
添字 `Fin n` の行列の具体版 `matrix_mul_smul_comm_of_commute`（`ClaimCommutingWithScalarMultiple.lean`。人手の 3 行の鎖と 1 対 1）を引く。
行列の等号は番号で読んだ行列の等号から戻す（`numberedMatrix_injective`、`def_complex_matrices`）。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityAndScalarMultipleInTensorPowProduct
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.TensorPowReadAsNumberedMatrix
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimCommutingWithScalarMultiple

namespace Ising2D

/-- **`commuting_with_scalar_multiple`**（`Mat(2^M, ℂ)`）: `GX = XG` なら `G(cX) = (cX)G`（`c ∈ ℂ`、`G, X ∈ TensorPow M`）。 -/
theorem mul_smul_comm_of_commute_tensorPow {M : ℕ} (c : ℂ) (G X : TensorPow M)
    (h : G * X = X * G) : G * (c • X) = (c • X) * G := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  -- 仮定 `GX = XG` を番号で読む（`mat_mult`）
  have hν : numberedMatrix σ G * numberedMatrix σ X = numberedMatrix σ X * numberedMatrix σ G := by
    rw [← numberedMatrix_mul hord hσ, ← numberedMatrix_mul hord hσ, h]
  apply numberedMatrix_injective hord hσ                                       -- `def_complex_matrices`
  calc numberedMatrix σ (G * (c • X))
      = numberedMatrix σ G * (c • numberedMatrix σ X) := by
        rw [numberedMatrix_mul hord hσ, numberedMatrix_smul]                   -- `mat_mult`, `def_matrix_scalar_multiple`
    _ = (c • numberedMatrix σ X) * numberedMatrix σ G :=
        matrix_mul_smul_comm_of_commute c _ _ hν                               -- `commuting_with_scalar_multiple`
    _ = numberedMatrix σ ((c • X) * G) := by
        rw [numberedMatrix_mul hord hσ, numberedMatrix_smul]                   -- `mat_mult`, `def_matrix_scalar_multiple`

end Ising2D

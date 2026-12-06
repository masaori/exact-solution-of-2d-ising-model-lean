/-
# 可換な二つの `Mat(2^M, ℂ)` の行列の差とも可換（**具体版**）

対応する人手証明のラベル: `commuting_with_difference`
（`structured-latex/content/002_linear_space_general.ts`）の、行列が `Mat(2^M, ℂ)` の場合。

**必要十分版**: `Ising2D/NecSuf/CommuteWithMatrixDifference.lean`。具体版をその系として導くのは
`ClaimCommutingWithDifferenceFromNecSuf.lean`。

## 人手証明との対応

本文の主張は任意の `n` の `Mat(n, ℂ)` の行列について述べてあり、ここはその `n = 2^M` の場合である。両辺と二つの仮定を番号で読んだ行列
（`numberedMatrix σ`、`TensorPowReadAsNumberedMatrix.lean`）にし、積・差を番号で読むことと入れ替えて
（`numberedMatrix_mul`（`mat_mult`）・`numberedMatrix_sub`（`def_matrix_difference`））、
添字 `Fin n` の行列の具体版 `matrix_mul_sub_eq_sub_mul_of_commute`（`ClaimCommutingWithDifference.lean`。人手の 8 行の鎖と 1 対 1）を引く。
行列の等号は番号で読んだ行列の等号から戻す（`numberedMatrix_injective`、`def_complex_matrices`）。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowDifferenceIsSumWithNegation
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultDistributesOverSum
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimNegationFactorsOutOfTensorPowProduct
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.TensorPowReadAsNumberedMatrix
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimCommutingWithDifference

namespace Ising2D

/-- **`commuting_with_difference`**（`Mat(2^M, ℂ)`）: `GX = XG` かつ `GW = WG` なら `G(X - W) = (X - W)G`（`G, X, W ∈ TensorPow M`）。 -/
theorem mul_sub_eq_sub_mul_of_commute_tensorPow {M : ℕ} (G X W : TensorPow M)
    (hX : G * X = X * G) (hW : G * W = W * G) : G * (X - W) = (X - W) * G := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  -- 仮定 `GX = XG`・`GW = WG` を番号で読む（`mat_mult`）
  have hXν : numberedMatrix σ G * numberedMatrix σ X = numberedMatrix σ X * numberedMatrix σ G := by
    rw [← numberedMatrix_mul hord hσ, ← numberedMatrix_mul hord hσ, hX]
  have hWν : numberedMatrix σ G * numberedMatrix σ W = numberedMatrix σ W * numberedMatrix σ G := by
    rw [← numberedMatrix_mul hord hσ, ← numberedMatrix_mul hord hσ, hW]
  apply numberedMatrix_injective hord hσ                                       -- `def_complex_matrices`
  calc numberedMatrix σ (G * (X - W))
      = numberedMatrix σ G * (numberedMatrix σ X - numberedMatrix σ W) := by
        rw [numberedMatrix_mul hord hσ, numberedMatrix_sub]                    -- `mat_mult`, `def_matrix_difference`
    _ = (numberedMatrix σ X - numberedMatrix σ W) * numberedMatrix σ G :=
        matrix_mul_sub_eq_sub_mul_of_commute _ _ _ hXν hWν                     -- `commuting_with_difference`
    _ = numberedMatrix σ ((X - W) * G) := by
        rw [numberedMatrix_mul hord hσ, numberedMatrix_sub]                    -- `mat_mult`, `def_matrix_difference`

end Ising2D

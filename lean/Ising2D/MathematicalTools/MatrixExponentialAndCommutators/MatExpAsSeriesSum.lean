/-
# `matExp` の級数表示（人手 `def_exp` (1) の読み替え）

人手 `def_exp` (1) は `exp(X)` を級数 `∑_k (1/k!)X^k` の部分和の極限と定め、その極限の存在を
`matrix_exp_series_converges` (1) に帰す。`TensorPow M` の `matExp X` は mathlib の `NormedSpace.exp X` の名前なので、
同じ級数の和であることを `HasSum` の形で述べておく。人手の行ではなく、Lean の `matExp` を `def_exp` の式で読むための補題である。

収束は `matrix_exp_series_converges` の Step 2 の結論（`summable_norm_matrix_exp_term`: `∑_k ‖(1/k!)X^k‖` は収束する）と
行列の完備性から得る。級数の和が `matExp X` であることは `def_exp` の具体版 `matrix_exp_eq_tsum` である。
-/
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimMatrixExpSeriesConverges

namespace Ising2D

section Frobenius

attribute [local instance] Matrix.frobeniusNormedAddCommGroup Matrix.frobeniusNormedSpace

/-- `def_exp` (1): `matExp X` は級数 `∑_k (1/k!)X^k` の和である。 -/
theorem matExp_hasSum {M : ℕ} (X : TensorPow M) :
    HasSum (fun k : ℕ => ((k.factorial : ℂ))⁻¹ • X ^ k) (matExp X) := by
  have h : matExp X = ∑' k : ℕ, ((k.factorial : ℂ))⁻¹ • X ^ k := matrix_exp_eq_tsum X   -- `def_exp` (1)
  rw [h]
  refine (@Summable.of_norm _ _ _ ?_ _ (summable_norm_matrix_exp_term X)).hasSum   -- `matrix_exp_series_converges` (1)
  -- 行列の完備性は、成分の `ℂ` の完備性から成分ごとに出る
  haveI : CompleteSpace ℂ := Complex.instCompleteSpace
  haveI : CompleteSpace (Conf M → ℂ) := Pi.complete _
  exact Pi.complete (fun _ : Conf M => Conf M → ℂ)

end Frobenius

end Ising2D

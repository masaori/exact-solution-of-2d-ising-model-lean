/-
# 収束する複素数の列による `Mat(2^M, ℂ)` の行列のスカラー倍は収束する（**具体版**）

対応する人手証明のラベル: `scalar_sequence_times_matrix_converges`
（`structured-latex/content/002_linear_space_general.ts` の `linear_space_general_claim_scalar_sequence_times_matrix_converges`）の、
行列が `Mat(2^M, ℂ)`（Lean の `TensorPow M`）の場合。人手の主張は任意の `n` について述べてあり、ここはその `n = 2^M` の場合である。

番号付け `ν` で番号へ移した成分の行列（`Fin n` の添字の行列）について、人手の主張の具体版（`ClaimScalarSequenceTimesMatrixConverges.lean` の
`smul_matrix_tendsto`）を引く。ノルムの読み替え（`tensorPow_norm_eq_numberedMatrix_norm`）と差の読み替え（`numberedMatrix_sub`（`def_matrix_difference`））は
`ClaimTensorPowMatrixMultiplicationContinuity.lean` の冒頭と同じで、スカラー倍は `numberedMatrix_smul`（`def_matrix_scalar_multiple`）で読む。

必要十分版は `Ising2D/NecSuf/ContinuityOfProductsAndScalarMultiples.lean` の `NecSuf.smul_tendsto'`、
この具体版をその特殊化として導くのは `ClaimContinuityOfProductsAndScalarMultiplesFromNecSuf.lean` の `smul_tendsto_tensorPow_of_necSuf`。
-/
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.ClaimScalarSequenceTimesMatrixConverges
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.ClaimTensorPowMatrixMultiplicationContinuity

namespace Ising2D

open Matrix Filter Topology

attribute [local instance] Matrix.frobeniusNormedAddCommGroup

/-- **`scalar_sequence_times_matrix_converges`**（`Mat(2^M, ℂ)`）: `|c_N − c| → 0` なら `‖c_NA − cA‖ → 0`（`A ∈ TensorPow M`）。 -/
theorem smul_tendsto_tensorPow {M : ℕ} (c : ℕ → ℂ) (clim : ℂ) (A : TensorPow M)
    (h : Tendsto (fun N => ‖c N - clim‖) atTop (𝓝 0)) :
    Tendsto (fun N => ‖c N • A - clim • A‖) atTop (𝓝 0) := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  -- `scalar_sequence_times_matrix_converges` の `n → 2^M`（番号で読んだ行列 `A`）
  refine (smul_matrix_tendsto c clim (numberedMatrix σ A) h).congr fun N => ?_
  rw [tensorPow_norm_eq_numberedMatrix_norm hord hσ, numberedMatrix_sub, numberedMatrix_smul,
    numberedMatrix_smul]                                -- ノルム・`def_matrix_difference`・`def_matrix_scalar_multiple` を番号で読む

end Ising2D

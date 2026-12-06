/-
# `Mat(2^M, ℂ)` の行列の共役転置は行列のノルムと行列の列の極限を保つこと（**具体版**）

対応する人手証明のラベル: `star_preserves_norm_and_limits`
（`structured-latex/content/009_eigenvalues_of_V.ts` の `eigenvalues_of_V_012_claim_star_is_norm_preserving`）の (2)・(3) の、
行列が `Mat(2^M, ℂ)` の場合（`n → 2^M`）。(1) の `Mat(2^M, ℂ)` の場合は `ClaimTensorPowStarOfProductAndLinearCombination.lean`。

**必要十分版**: `Ising2D/NecSuf/StarPreservesNormAndLimits.lean`。具体版をその特殊化として導くのは
`ClaimStarPreservesNormAndLimitsFromNecSuf.lean`（`conjTranspose_tendsto_tensorPow_of_necSuf`）。

## 人手証明との対応

本文の主張は任意の `n` の `Mat(n, ℂ)` について述べてあり、ここはその `n → 2^M` の場合である。
人手の `Mat(2^M, ℂ)` の行列は成分を番号 `1,…,2^M` で持ち、Lean の `TensorPow M` は多重添字 `𝓘_M`（Lean の `Conf M`）で持つので、
両辺を番号 `ν^{-1}`（`exists_inverse_of_kronecker_numbering` の `σ`）で読んだ `Fin n` の行列 `numberedMatrix σ` で書き、
`Mat(n, ℂ)` の具体版（`ClaimStarPreservesNormAndLimits.lean` の `matrix_conjTranspose_norm`・`matrix_conjTranspose_sub`・
`matrix_conjTranspose_tendsto`）を引く。番号で読むことと差・共役転置・ノルムの入れ替えは `numberedMatrix_sub`・
`numberedMatrix_conjTranspose`・`numberedMatrix_norm`（`TensorPowReadAsNumberedMatrixConjugateTransposeNormAndTrace.lean`）。
ノルムは `def_matrix_norm` と同じ値の mathlib の Frobenius ノルムで、(2)(3) で `ℝ` へ脱出する（人手の主張に書いてある）。
-/
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.DefinitionConjugateTransposeAndHermitian
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexConjugateOfSumProductDifference
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.DefinitionMatrixOperationsOverMultiIndices
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimAbsOfComplexConjugate
import Mathlib.Analysis.Matrix.Normed
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.ClaimStarPreservesNormAndLimits
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.TensorPowReadAsNumberedMatrixConjugateTransposeNormAndTrace
import Mathlib.Analysis.Complex.Basic

namespace Ising2D

open Matrix Filter Topology

attribute [local instance] Matrix.frobeniusNormedAddCommGroup



/-- **`star_preserves_norm_and_limits` (3)**（`Mat(2^M, ℂ)`）: `‖A_N − A‖ → 0` なら `‖A_N^* − A^*‖ → 0`。
数列を番号 `ν^{-1}` で読んだ `Fin n` の行列の列で書き、`Mat(n, ℂ)` の具体版 `matrix_conjTranspose_tendsto` の `n → 2^M` を引く。 -/
theorem conjTranspose_tendsto_tensorPow {M : ℕ} (A : ℕ → TensorPow M) (Alim : TensorPow M)
    (h : Tendsto (fun N => ‖A N - Alim‖) atTop (𝓝 0)) :
    Tendsto (fun N => ‖(A N)ᴴ - Alimᴴ‖) atTop (𝓝 0) := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  -- 仮定の実数列を番号で読む（`def_matrix_difference`・`def_matrix_norm`）
  have hν : ∀ N, ‖numberedMatrix σ (A N) - numberedMatrix σ Alim‖ = ‖A N - Alim‖ := fun N => by
    rw [← numberedMatrix_sub, numberedMatrix_norm hord hσ]
  -- 結論の実数列を番号で読む（`def_matrix_difference`・共役転置・`def_matrix_norm`）
  have hνT : ∀ N, ‖(numberedMatrix σ (A N))ᴴ - (numberedMatrix σ Alim)ᴴ‖ = ‖(A N)ᴴ - Alimᴴ‖ := fun N => by
    rw [← numberedMatrix_conjTranspose, ← numberedMatrix_conjTranspose, ← numberedMatrix_sub, numberedMatrix_norm hord hσ]
  have hT := matrix_conjTranspose_tendsto (fun N => numberedMatrix σ (A N)) (numberedMatrix σ Alim)
    (by simpa only [hν] using h)                                                -- (3) の `n → 2^M`
  simpa only [hνT] using hT

end Ising2D

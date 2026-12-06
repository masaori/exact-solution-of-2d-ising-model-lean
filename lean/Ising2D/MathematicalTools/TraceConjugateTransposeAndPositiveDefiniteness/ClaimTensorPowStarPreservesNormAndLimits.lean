/-
# `Mat(2^M, ℂ)` の行列の共役転置は行列のノルムと行列の列の極限を保つこと（**具体版**）

対応する人手証明のラベル: `star_preserves_norm_and_limits`
（`structured-latex/content/009_eigenvalues_of_V.ts` の `eigenvalues_of_V_012_claim_star_is_norm_preserving`）の (2)・(3) の、
行列が `Mat(2^M, ℂ)` の場合（`n → 2^M`）。(1) の `Mat(2^M, ℂ)` の場合は `ClaimTensorPowStarOfProductAndLinearCombination.lean`。

**必要十分版**: `Ising2D/NecSuf/StarPreservesNormAndLimits.lean`。具体版をその特殊化として導くのは
`ClaimStarPreservesNormAndLimitsFromNecSuf.lean`（`conjTranspose_tendsto_tensorPow_of_necSuf`）。

## 人手証明との対応

| 人手 | Lean（具体版） |
| --- | --- |
| (2) の 5 行（`def_matrix_norm` → 共役転置の定義を各項へ → `abs_of_complex_conjugate` を各項へ → `ℝ` の有限和の順序の入れ替え → `def_matrix_norm`） | `conjTranspose_norm_tensorPow` の `calc` の 5 段 |
| (3) の準備の成分の鎖の 5 行（`def_matrix_difference` → 共役転置の定義を各項へ → `complex_conjugate_of_difference` → `def_matrix_difference` → 共役転置の定義） | `conjTranspose_sub_tensorPow_apply` の `calc` の 5 段 |
| (3) の準備の「`A_N^* − A^* = (A_N − A)^*`」 | `conjTranspose_sub_tensorPow`（`Matrix.ext`） |
| (3) の各 `N` の 2 行（準備 → (2) の `A → A_N − A`）と、「2 つの実数列はすべての項が等しく、仮定より `‖A_N^* − A^*‖ → 0`」 | `conjTranspose_tendsto_tensorPow` の中の `heq` の `calc` の 2 段と、最後の段 |

* ノルム（`def_matrix_norm`）は `DefinitionMatrixAndComplexSequenceConvergence.lean` の `tensorPow_sequence_tendsto_iff` と同じく、
  `Mat(2^M, ℂ)` の式 `√(Σ_I Σ_J |a_{IJ}|²)` を多重添字 `𝓘_M`（Lean の `Conf M`）の上の実数の和で書いた mathlib の Frobenius ノルム
  （`Matrix.frobenius_norm_def`）である。(2)(3) で `ℝ` へ脱出する（人手の主張に書いてある）。
* 共役転置は `matrix_conf_conjTranspose_apply`（`def_hermitian_positive_definite`）、差の成分は `matrix_conf_sub_apply`・`tensorPow_sub_apply`
  （`def_matrix_difference`）を引く。共役転置の値は型 `Matrix (Conf M) (Conf M) ℂ` と書かれるので、その差は `matrix_conf_sub_apply` を引く。
* 複素共役の性質は `Fin n` の場合と同じく、`complex_conjugate_of_difference` の具体版 `complex_conjugate_of_difference_eq` を引き、
  `abs_of_complex_conjugate` は具体版 `abs_of_complex_conjugate` を引く。`ℝ` の有限和の順序の入れ替えは本文に主張が無く `Finset.sum_comm` を引く
  （`ClaimStarPreservesNormAndLimits.lean` と同じ扱い）。
-/
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.DefinitionConjugateTransposeAndHermitian
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexConjugateOfSumProductDifference
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.DefinitionMatrixOperationsOverMultiIndices
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimAbsOfComplexConjugate
import Mathlib.Analysis.Matrix.Normed
import Mathlib.Analysis.Complex.Basic

namespace Ising2D

open Matrix Filter Topology

attribute [local instance] Matrix.frobeniusNormedAddCommGroup

/-- **`star_preserves_norm_and_limits` (2)**（`Mat(2^M, ℂ)`）: `‖A^*‖ = ‖A‖`（人手の 5 行。`A ∈ TensorPow M`）。 -/
theorem conjTranspose_norm_tensorPow {M : ℕ} (A : TensorPow M) : ‖Aᴴ‖ = ‖A‖ :=
  calc ‖Aᴴ‖
      = (∑ k, ∑ l, ‖Aᴴ k l‖ ^ (2 : ℝ)) ^ (1 / 2 : ℝ) :=
        Matrix.frobenius_norm_def _                                           -- `def_matrix_norm`（`A → A^*`）
    _ = (∑ k, ∑ l, ‖star (A l k)‖ ^ (2 : ℝ)) ^ (1 / 2 : ℝ) := by
        simp only [matrix_conf_conjTranspose_apply]                           -- `def_hermitian_positive_definite` を各項へ
    _ = (∑ k, ∑ l, ‖A l k‖ ^ (2 : ℝ)) ^ (1 / 2 : ℝ) := by
        simp only [abs_of_complex_conjugate]                                       -- `abs_of_complex_conjugate` を各項へ
    _ = (∑ l, ∑ k, ‖A l k‖ ^ (2 : ℝ)) ^ (1 / 2 : ℝ) := by
        rw [Finset.sum_comm]                                                  -- `ℝ` の有限和の順序の入れ替え
    _ = ‖A‖ := (Matrix.frobenius_norm_def A).symm                             -- `def_matrix_norm` の `i = l`, `j = k`

/-- **`star_preserves_norm_and_limits` (3) の準備**（`Mat(2^M, ℂ)`）の成分の鎖:
`(A_N^* − A^*)_{kl} = ((A_N − A)^*)_{kl}`（人手の 5 行。`A_N, A ∈ TensorPow M`）。 -/
theorem conjTranspose_sub_tensorPow_apply {M : ℕ} (AN A : TensorPow M) (k l : Conf M) :
    (ANᴴ - Aᴴ) k l = (AN - A)ᴴ k l :=
  calc (ANᴴ - Aᴴ) k l
      = ANᴴ k l - Aᴴ k l := matrix_conf_sub_apply _ _ _ _                     -- `def_matrix_difference`
    _ = star (AN l k) - star (A l k) := by
        rw [matrix_conf_conjTranspose_apply, matrix_conf_conjTranspose_apply] -- `def_hermitian_positive_definite` を各項へ
    _ = star (AN l k - A l k) := (complex_conjugate_of_difference_eq _ _).symm -- `complex_conjugate_of_difference`
    _ = star ((AN - A) l k) := by rw [tensorPow_sub_apply]                    -- `def_matrix_difference`
    _ = (AN - A)ᴴ k l := (matrix_conf_conjTranspose_apply _ _ _).symm         -- `def_hermitian_positive_definite`

/-- **`star_preserves_norm_and_limits` (3) の準備**（`Mat(2^M, ℂ)`）: `A_N^* − A^* = (A_N − A)^*`。 -/
theorem conjTranspose_sub_tensorPow {M : ℕ} (AN A : TensorPow M) : ANᴴ - Aᴴ = (AN - A)ᴴ :=
  Matrix.ext (conjTranspose_sub_tensorPow_apply AN A)   -- すべての成分が等しい

/-- **`star_preserves_norm_and_limits` (3)**（`Mat(2^M, ℂ)`）: `‖A_N − A‖ → 0` なら `‖A_N^* − A^*‖ → 0`。 -/
theorem conjTranspose_tendsto_tensorPow {M : ℕ} (A : ℕ → TensorPow M) (Alim : TensorPow M)
    (h : Tendsto (fun N => ‖A N - Alim‖) atTop (𝓝 0)) :
    Tendsto (fun N => ‖(A N)ᴴ - Alimᴴ‖) atTop (𝓝 0) := by
  have heq : ∀ N, ‖(A N)ᴴ - Alimᴴ‖ = ‖A N - Alim‖ := fun N =>
    calc ‖(A N)ᴴ - Alimᴴ‖
        = ‖(A N - Alim)ᴴ‖ := by rw [conjTranspose_sub_tensorPow]              -- 準備の `A_N^* − A^* = (A_N − A)^*`
      _ = ‖A N - Alim‖ := conjTranspose_norm_tensorPow _                      -- (2) の `A → A_N − A`
  -- 2 つの実数列はすべての項が等しいので、仮定の収束がそのまま使える
  rw [funext heq]
  exact h

end Ising2D

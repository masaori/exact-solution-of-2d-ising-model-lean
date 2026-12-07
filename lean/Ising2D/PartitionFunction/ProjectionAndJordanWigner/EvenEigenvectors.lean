/-
# 全スピン反転行列の固有値 +1 の固有ベクトル全体

対応する人手本文は `structured-latex/content/partition_function_projection_and_jordan_wigner.ts` の
`transfer_matrix_004_definition_eigenspace_even_of_epsilon`
（ラベル **`def_even_eigenvectors_of_epsilon`**）。

本文と同じく、抽象線型写像を経由せず、具体的な複素行列 `epsilon M` の
数ベクトルへの作用だけで定義する。

零・和・複素スカラー倍についての閉性（もとの本文ラベル `even_eigenspace_is_complex_subspace`）は、
2026-12-07 に本文から参照用ノート `structured-latex/notes/claims_unused_by_chapter_goals_not_adopted.ts` へ退避した。
その形式化の記録は `RoutesNotAdopted/ClaimsUnusedByChapterGoals/ClaimEvenEigenspaceIsComplexSubspace.lean`
（部分加群としての読み替えは `ClaimEvenEigenspaceIsComplexSubspaceFromNecSuf.lean`）にある。
-/
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexTimesZeroIsZero
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.DefinitionTransferMatrixSymbols

namespace Ising2D

open Matrix

/-- **人手本文 `def_even_eigenvectors_of_epsilon`**:
全スピン反転行列を左から掛けても変わらない複素数ベクトルの集合 `𝓕⁽⁺⁾`。 -/
def evenEigenvectors (M : ℕ) (_hM : 1 ≤ M) : Set (Conf M → ℂ) :=
  {f | epsilon M *ᵥ f = f}

end Ising2D

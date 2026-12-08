/-
# 全スピン反転行列の固有値 -1 の固有ベクトル全体

対応する人手の定義は `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts` の
`def_odd_eigenvectors_of_epsilon` である。補助の零・和・スカラー倍は参照用ノートに残る。

* 本文 `def_odd_eigenvectors_of_epsilon`（`oddEigenvectors`）
* 参照用ノート `odd_eigenspace_is_complex_subspace`（零・和・スカラー倍）


ノートの記述と同じく、抽象線型写像を経由せず、具体的な複素行列 `epsilon M` の
数ベクトルへの作用だけで定義する。続いて参照用ノートのラベル
`odd_eigenspace_is_complex_subspace` の零・和・複素スカラー倍に関する三つの計算を
同じ順で形式化する。その集合を台集合とする複素部分加群は導出のファイルで構成する。
必要十分版 `NecSuf/NegatedVectorsSubmodule.lean` の特殊化であることは
`DefinitionOddEigenvectorsFromNecSuf.lean` が述べ、本ファイルはそれを import しない。
-/
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.DefinitionTransferMatrixSymbols

namespace Ising2D

open Matrix

/-- **本文 `def_odd_eigenvectors_of_epsilon`**:
全スピン反転行列を左から掛けると符号が反転する複素数ベクトルの集合 `𝓕⁽⁻⁾`。 -/
def oddEigenvectors (M : ℕ) (_hM : 1 ≤ M) : Set (Conf M → ℂ) :=
  {f | epsilon M *ᵥ f = -f}

end Ising2D

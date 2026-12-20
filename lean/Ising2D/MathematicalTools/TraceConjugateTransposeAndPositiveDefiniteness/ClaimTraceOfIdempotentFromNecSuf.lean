/-
# 冪等行列のトレースは像の次元（具体版を必要十分版から導く）

具体版 `DefinitionTrace.lean` の `trace_of_idempotent`（人手 `trace_of_idempotent`）を、
必要十分版 `Ising2D/NecSuf/TraceOfIdempotent.lean` の `trace_of_idempotent` の係数 `K := ℂ` の特殊化として得る。
二つの証明は準備・Step 1〜3 の段が同じ並びである（対応表は必要十分版の冒頭）。

必要十分版が仮定に置く「`im Q`・`ker Q` が基底を持つこと」は、`K := ℂ` では具体版の `matDim_spec`（`subspace_has_basis`）が与える。
具体版の右辺 `matDim` と必要十分版の右辺 `famDim` が同じ数であることは、`SubspacesBasesAndDimensionFromNecSuf.lean` の
`matDim_eq_necSuf` が述べる（具体版の基底 `MatIsBasis` は必要十分版の `FamIsBasis` の `K := ℂ` の場合そのもの）。
-/
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.DefinitionTrace
import Ising2D.MathematicalTools.SubspacesBasesAndDimension.SubspacesBasesAndDimensionFromNecSuf
import Ising2D.NecSuf.TraceOfIdempotent

namespace Ising2D

/-- `trace_of_idempotent` を `NecSuf.trace_of_idempotent`（`K := ℂ`）の特殊化として得る。具体版のトレース `tensorPowTrace hd Q` の値は
`Q.trace` なので、前提 `hd` は特殊化に使わない（必要十分版はトレースの定義の前提を持たない）。 -/
theorem trace_of_idempotent_of_necSuf {n : Type*} [Fintype n] [DecidableEq n] [Nonempty n]
    (hd : 1 ≤ Fintype.card n) (Q : Matrix n n ℂ) (hQ : Q ^ 2 = Q) :
    tensorPowTrace hd Q = (matDim {y : Matrix n (Fin 1) ℂ | ∃ x, y = Q * x} (image_of_matrix_is_subspace Q) : ℂ) := by
  have hIm : ∃ p, ∃ u : Fin p → Matrix n (Fin 1) ℂ, NecSuf.FamIsBasis ℂ {y : Matrix n (Fin 1) ℂ | ∃ x, y = Q * x} u :=
    ⟨_, matDim_spec _ (image_of_matrix_is_subspace Q)⟩
  have hKer : ∃ p, ∃ u : Fin p → Matrix n (Fin 1) ℂ, NecSuf.FamIsBasis ℂ {x : Matrix n (Fin 1) ℂ | Q * x = 0} u :=
    ⟨_, matDim_spec _ (kernel_of_matrix_is_subspace Q)⟩
  rw [tensorPowTrace, NecSuf.trace_of_idempotent Q hQ hIm hKer, matDim_eq_necSuf _ _ hIm]

end Ising2D

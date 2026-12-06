/-
# 冪等行列のトレースは像の次元（具体版を必要十分版から導く）

具体版 `DefinitionTrace.lean` の `trace_of_idempotent`（人手 `trace_of_idempotent`）を、
必要十分版 `Ising2D/NecSuf/TraceOfIdempotent.lean` の `trace_of_idempotent` の係数 `K := ℂ` の特殊化として得る。
二つの証明は、Step 1・Step 2 の段がまだ同じではない（具体版は自前の直和・基底・次元、必要十分版は mathlib の `IsCompl`・`Module.finBasis`）。
具体版の右辺は `def_dimension` の次元 `matDim`（数ベクトルは `n` 行 1 列の行列）、必要十分版の右辺は mathlib の
`Module.finrank`（数ベクトルは `n → K`）なので、`matDim_eq_finrank` と、列の行列を数ベクトルへ移す線型同型で両者をつなぐ。
-/
import Ising2D.MathematicalTools.TraceConjugateTransposeAndPositiveDefiniteness.DefinitionTrace
import Ising2D.MathematicalTools.SubspacesBasesAndDimension.DimensionAgreesWithFinrankFromNecSuf
import Ising2D.NecSuf.TraceOfIdempotent

namespace Ising2D

/-- `trace_of_idempotent` を `NecSuf.trace_of_idempotent`（`K := ℂ`）の特殊化として得る。 -/
theorem trace_of_idempotent_of_necSuf {n : Type*} [Fintype n] [DecidableEq n]
    (Q : Matrix n n ℂ) (hQ : Q ^ 2 = Q) :
    Q.trace = (matDim {y : Matrix n (Fin 1) ℂ | ∃ x : Matrix n (Fin 1) ℂ, y = Q * x}
      (image_of_matrix_is_subspace Q) : ℂ) := by
  rw [NecSuf.trace_of_idempotent Q hQ, matDim_eq_finrank]
  let e : Matrix n (Fin 1) ℂ ≃ₗ[ℂ] (n → ℂ) :=
    LinearEquiv.piCongrRight fun _ => LinearEquiv.funUnique (Fin 1) ℂ ℂ
  have hmap : (image_of_matrix_is_subspace Q).toSubmodule.map (e : Matrix n (Fin 1) ℂ →ₗ[ℂ] (n → ℂ))
      = LinearMap.range (Matrix.toLin' Q) := by
    ext y
    rw [Submodule.mem_map, LinearMap.mem_range]
    constructor
    · rintro ⟨_, ⟨x, rfl⟩, rfl⟩
      exact ⟨fun k => x k 0, funext fun i => rfl⟩
    · rintro ⟨z, rfl⟩
      exact ⟨Q * Matrix.of (fun k (_ : Fin 1) => z k), ⟨_, rfl⟩, funext fun i => rfl⟩
  rw [← hmap, (e.submoduleMap _).finrank_eq]

end Ising2D

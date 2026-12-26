/-
# 実数と複素数の exp（`def_scalar_exp`）と Lean の数の exp の読み替え（具体版の補助）

正本: `structured-latex/content/003_exp_linear_map.ts`
（`exp_linear_map_006_definition_scalar_exp`、ラベル **`def_scalar_exp`**）

人手は `x ∈ K`（`K = ℝ` または `ℂ`）の exp を `exp(x) := (exp([x]_K))_{11}` と定める。Lean の数の exp は mathlib の
`NormedSpace.exp` なので、それが人手の定義の式を満たすことをここで一本で示す。`Real.exp`・`Complex.exp` の形は
`real_exp_eq_oneByOne_exp_entry`・`complex_exp_eq_oneByOne_exp_entry`（`ClaimScalarExpProductAndZero.lean`）が述べる。

`Mat(1, K)` の行列に `(1, 1)` 成分を対応させる写像は、和と積を保つ連続な写像なので、級数で定まる exp と交換する。
定義の読み替えだけの段なので、必要十分版は置かない。
-/
import Mathlib.Analysis.Normed.Algebra.MatrixExponential
import Mathlib.Analysis.Matrix.Normed
import Mathlib.Analysis.RCLike.Basic

namespace Ising2D

set_option backward.isDefEq.respectTransparency false in
/-- 本文にブロックの無い補助（`def_scalar_exp` と Lean の数の exp の一致）: `(exp([x]_K))_{11} = exp(x)`
（左辺の exp は行列の、右辺の exp は数の `NormedSpace.exp`）。 -/
theorem exp_one_by_one_entry {𝕂 : Type*} [RCLike 𝕂] (x : 𝕂) :
    NormedSpace.exp (Matrix.of fun _ _ => x : Matrix (Fin 1) (Fin 1) 𝕂) 0 0 = NormedSpace.exp x := by
  letI : NormedRing (Matrix (Fin 1) (Fin 1) 𝕂) := Matrix.frobeniusNormedRing
  letI : NormedAlgebra 𝕂 (Matrix (Fin 1) (Fin 1) 𝕂) := Matrix.frobeniusNormedAlgebra
  letI : NormedAlgebra ℚ (Matrix (Fin 1) (Fin 1) 𝕂) := NormedAlgebra.restrictScalars ℚ 𝕂 _
  haveI : CompleteSpace (Matrix (Fin 1) (Fin 1) 𝕂) := inferInstanceAs (CompleteSpace (Fin 1 → Fin 1 → 𝕂))
  -- `(1, 1)` 成分を取る写像 `Mat(1, K) → K` は和と積を保つ
  let entry : Matrix (Fin 1) (Fin 1) 𝕂 →+* 𝕂 :=
    { toFun := fun A => A 0 0
      map_one' := rfl
      map_mul' := fun A B => by rw [Matrix.mul_apply, Fin.sum_univ_one]
      map_zero' := rfl
      map_add' := fun _ _ => rfl }
  have hentry : Continuous entry := continuous_id.matrix_elem 0 0
  exact NormedSpace.map_exp entry hentry _

end Ising2D

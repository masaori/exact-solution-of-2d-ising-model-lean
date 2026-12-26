/-
# 実数と複素数の exp（`def_scalar_exp`）と Lean の数の exp の読み替え（具体版の補助）

正本: `structured-latex/content/003_exp_linear_map.ts`
（`exp_linear_map_006_definition_scalar_exp`、ラベル **`def_scalar_exp`**）

人手は `x ∈ K`（`K = ℝ` または `ℂ`）の exp を `exp(x) := (exp([x]_K))_{11}` と定める。Lean の数の exp は mathlib の
`NormedSpace.exp` なので、それが人手の定義の式を満たすことをここで一本で示す。`Real.exp`・`Complex.exp` の形は
`real_exp_eq_oneByOne_exp_entry`・`complex_exp_eq_oneByOne_exp_entry`（`ClaimScalarExpProductAndZero.lean`）が述べる。

両辺の exp はどちらも級数 `Σ_m (m!)⁻¹ x^m` の和で定まる。`[x]_K` の冪の `(1, 1)` 成分は `x^m` なので、二つの級数は項ごとに
一致し、和も一致する。定義の読み替えだけの段なので、必要十分版は置かない。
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
  haveI : CompleteSpace (Matrix (Fin 1) (Fin 1) 𝕂) := inferInstanceAs (CompleteSpace (Fin 1 → Fin 1 → 𝕂))
  -- `([x]_K)^m` の `(1, 1)` 成分は `x^m`（`m` についての帰納法）
  have hpow : ∀ m : ℕ, ((Matrix.of fun _ _ => x : Matrix (Fin 1) (Fin 1) 𝕂) ^ m) 0 0 = x ^ m := by
    intro m
    induction m with
    | zero => rw [pow_zero, pow_zero, Matrix.one_apply_eq]
    | succ m ih => rw [pow_succ, pow_succ, Matrix.mul_apply, Fin.sum_univ_one, ih]; rfl
  -- 行列の exp を定める級数の `(1, 1)` 成分
  have hmat : HasSum (fun m : ℕ => ((m.factorial : 𝕂)⁻¹ • (Matrix.of fun _ _ => x : Matrix (Fin 1) (Fin 1) 𝕂) ^ m) 0 0)
      (NormedSpace.exp (Matrix.of fun _ _ => x : Matrix (Fin 1) (Fin 1) 𝕂) 0 0) :=
    Pi.hasSum.mp (Pi.hasSum.mp (NormedSpace.exp_series_hasSum_exp' (𝕂 := 𝕂)
      (Matrix.of fun _ _ => x : Matrix (Fin 1) (Fin 1) 𝕂)) 0) 0
  -- 数の exp を定める級数
  have hnum : HasSum (fun m : ℕ => (m.factorial : 𝕂)⁻¹ • x ^ m) (NormedSpace.exp x) :=
    NormedSpace.exp_series_hasSum_exp' (𝕂 := 𝕂) x
  refine hmat.unique ?_
  have hterm : (fun m : ℕ => ((m.factorial : 𝕂)⁻¹ • (Matrix.of fun _ _ => x : Matrix (Fin 1) (Fin 1) 𝕂) ^ m) 0 0)
      = fun m : ℕ => (m.factorial : 𝕂)⁻¹ • x ^ m := by
    funext m
    rw [Matrix.smul_apply, hpow]
  rw [hterm]
  exact hnum

end Ising2D

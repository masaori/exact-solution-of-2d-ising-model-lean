/-
# 実数と複素数の exp（`def_scalar_exp`）と Lean の数の exp の読み替え（具体版の補助）

正本: `structured-latex/content/003_exp_linear_map.ts`
（`exp_linear_map_006_definition_scalar_exp`、ラベル **`def_scalar_exp`**）

人手は `x ∈ K`（`K = ℝ` または `ℂ`）の exp を `exp(x) := (exp([x]_K))_{11}` と定める。Lean の数の exp は mathlib の
`NormedSpace.exp` なので、それが人手の定義の式を満たすことをここで一本で示す。`Real.exp`・`Complex.exp` の形は
`real_exp_eq_oneByOne_exp_entry`・`complex_exp_eq_oneByOne_exp_entry`（`ClaimScalarExpProductAndZero.lean`）が述べる。

両辺の exp はどちらも級数 `Σ_m (m!)⁻¹ x^m` の和で定まる。1 行 1 列の行列は `(1, 1)` 成分だけで決まり、行列の収束は成分の収束なので、
行列の級数の和の `(1, 1)` 成分は `(1, 1)` 成分の級数の和である。`[x]_K` の冪の `(1, 1)` 成分は `x^m` なので、二つの級数は項ごとに
一致する。級数が収束することはここでは使わない（本文で `matrix_exp_series_converges`・`scalar_exp_is_limit_of_partial_sums` が示す）。定義の読み替えだけの段なので、必要十分版は置かない。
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
  -- `([x]_K)^m` の `(1, 1)` 成分は `x^m`（`m` についての帰納法）
  have hpow : ∀ m : ℕ, ((Matrix.of fun _ _ => x : Matrix (Fin 1) (Fin 1) 𝕂) ^ m) 0 0 = x ^ m := by
    intro m
    induction m with
    | zero => rw [pow_zero, pow_zero, Matrix.one_apply_eq]
    | succ m ih => rw [pow_succ, pow_succ, Matrix.mul_apply, Fin.sum_univ_one, ih]; rfl
  -- 1 行 1 列の行列の `(1, 1)` 成分は和を保つ
  let entry : Matrix (Fin 1) (Fin 1) 𝕂 →+ 𝕂 :=
    { toFun := fun A => A 0 0
      map_zero' := rfl
      map_add' := fun _ _ => rfl }
  -- 1 行 1 列の行列は成分だけで決まり、行列の収束と成分の収束は同じである
  let entryHomeo : Matrix (Fin 1) (Fin 1) 𝕂 ≃ₜ 𝕂 :=
    { toFun := fun A => A 0 0
      invFun := fun a => Matrix.of fun _ _ => a
      left_inv := fun A => by
        ext i j
        rw [Subsingleton.elim i 0, Subsingleton.elim j 0]
        rfl
      right_inv := fun _ => rfl
      continuous_toFun := continuous_id.matrix_elem 0 0
      continuous_invFun := continuous_matrix fun _ _ => continuous_id }
  have hentry : Topology.IsClosedEmbedding entry := entryHomeo.isClosedEmbedding
  calc NormedSpace.exp (Matrix.of fun _ _ => x : Matrix (Fin 1) (Fin 1) 𝕂) 0 0
      = entry (∑' m : ℕ, (m.factorial : 𝕂)⁻¹ • (Matrix.of fun _ _ => x : Matrix (Fin 1) (Fin 1) 𝕂) ^ m) := by
        rw [NormedSpace.exp_eq_tsum 𝕂]; rfl                    -- 行列の exp の定義の級数
    _ = ∑' m : ℕ, entry ((m.factorial : 𝕂)⁻¹ • (Matrix.of fun _ _ => x : Matrix (Fin 1) (Fin 1) 𝕂) ^ m) :=
        hentry.map_tsum _                                       -- 級数の和の成分は成分の級数の和
    _ = ∑' m : ℕ, (m.factorial : 𝕂)⁻¹ • x ^ m :=
        tsum_congr fun m => congrArg ((m.factorial : 𝕂)⁻¹ • ·) (hpow m)
    _ = NormedSpace.exp x := (congrFun (NormedSpace.exp_eq_tsum 𝕂) x).symm   -- 数の exp の定義の級数

end Ising2D

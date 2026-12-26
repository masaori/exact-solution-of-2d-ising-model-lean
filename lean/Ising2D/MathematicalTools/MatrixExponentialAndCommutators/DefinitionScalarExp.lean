/-
# 実数と複素数の exp（`def_scalar_exp`）と Lean の数の exp の読み替え（具体版の補助）

正本: `structured-latex/content/003_exp_linear_map.ts`
（`exp_linear_map_006_definition_scalar_exp`、ラベル **`def_scalar_exp`**）

人手は `x ∈ K`（`K = ℝ` または `ℂ`）の exp を `exp(x) := (exp([x]_K))_{11}` と定める。Lean の数の exp は mathlib の
`NormedSpace.exp` なので、それが人手の定義の式を満たすことをここで一本で示す。`Real.exp`・`Complex.exp` の形は
`real_exp_eq_oneByOne_exp_entry`・`complex_exp_eq_oneByOne_exp_entry`（`ClaimScalarExpProductAndZero.lean`）が述べる。

両辺の exp はどちらも級数 `Σ_m (m!)⁻¹ x^m` の和で定まる。行列の級数は `exp([x]_K)` に収束し（`def_exp` (1)）、
1 行 1 列の行列のノルムは成分の絶対値なので、その `(1, 1)` 成分の級数は `(exp([x]_K))_{11}` に収束する。
`[x]_K` の冪の `(1, 1)` 成分は `x^m` なので、この級数は数の exp の級数である。定義の読み替えだけの段なので、必要十分版は置かない。
-/
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionSqrtOfNonnegativeReal
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimMatrixExpSeriesConverges
import Mathlib.Analysis.Normed.Algebra.MatrixExponential
import Mathlib.Analysis.Matrix.Normed
import Mathlib.Analysis.RCLike.Basic

namespace Ising2D

attribute [local instance] Matrix.frobeniusNormedAddCommGroup Matrix.frobeniusNormedSpace

/-- 本文にブロックの無い補助（`def_scalar_exp` と Lean の数の exp の一致）: `(exp([x]_K))_{11} = exp(x)`
（左辺の exp は行列の、右辺の exp は数の `NormedSpace.exp`）。 -/
theorem exp_one_by_one_entry {𝕂 : Type*} [RCLike 𝕂] (x : 𝕂) :
    NormedSpace.exp (Matrix.of fun _ _ => x : Matrix (Fin 1) (Fin 1) 𝕂) 0 0 = NormedSpace.exp x := by
  -- `([x]_K)^m` の `(1, 1)` 成分は `x^m`（`m` についての帰納法）
  have hpow : ∀ m : ℕ, ((Matrix.of fun _ _ => x : Matrix (Fin 1) (Fin 1) 𝕂) ^ m) 0 0 = x ^ m := by
    intro m
    induction m with
    | zero => rw [pow_zero, pow_zero, Matrix.one_apply_eq]
    | succ m ih => rw [pow_succ, pow_succ, Matrix.mul_apply, Fin.sum_univ_one, ih]; rfl
  -- 行列の級数 `Σ_m (1/m!)[x]_K^m` は `exp([x]_K)` に収束する（`def_exp` (1)）
  have hS := matrix_exp_hasSum (Matrix.of fun _ _ => x : Matrix (Fin 1) (Fin 1) 𝕂)
  -- 1 行 1 列の行列のノルムは成分の絶対値である（`def_matrix_norm`）
  have hnorm (A : Matrix (Fin 1) (Fin 1) 𝕂) : ‖A 0 0‖ ≤ ‖A‖ := by
    rw [matrix_norm_eq_sqrt_sum_sq, Fin.sum_univ_one, Fin.sum_univ_one]
    -- `√(|a|²)` は、二乗して `|a|²` になる非負の数（`definition_of_sqrt_r_positive`）
    obtain ⟨hs, hsq⟩ := real_sqrt_nonneg_and_sq (‖A 0 0‖ ^ 2) (sq_nonneg _)
    nlinarith [norm_nonneg (A 0 0)]
  -- 成分の差の絶対値はノルム以下なので、`(1, 1)` 成分の級数 `Σ_m (1/m!)x^m` は `(exp([x]_K))_{11}` に収束する
  have hentry : HasSum (fun m : ℕ => ((m.factorial : 𝕂))⁻¹ • x ^ m)
      (NormedSpace.exp (Matrix.of fun _ _ => x : Matrix (Fin 1) (Fin 1) 𝕂) 0 0) := by
    refine tendsto_iff_norm_sub_tendsto_zero.2 (squeeze_zero (fun _ => norm_nonneg _) (fun s => ?_)
      (tendsto_iff_norm_sub_tendsto_zero.1 hS))
    have hsum : ∀ s : Finset ℕ, (∑ m ∈ s, ((m.factorial : 𝕂))⁻¹ • (Matrix.of fun _ _ => x : Matrix (Fin 1) (Fin 1) 𝕂) ^ m) 0 0
        = ∑ m ∈ s, ((m.factorial : 𝕂))⁻¹ • x ^ m := by
      intro s
      induction s using Finset.induction_on with
      | empty => rw [Finset.sum_empty, Finset.sum_empty, Matrix.zero_apply]
      | insert a s ha ih =>
        rw [Finset.sum_insert ha, Finset.sum_insert ha, Matrix.add_apply, ih, Matrix.smul_apply, hpow]
    rw [← hsum, ← Matrix.sub_apply]
    exact hnorm _
  calc NormedSpace.exp (Matrix.of fun _ _ => x : Matrix (Fin 1) (Fin 1) 𝕂) 0 0
      = ∑' m : ℕ, ((m.factorial : 𝕂))⁻¹ • x ^ m := hentry.tsum_eq.symm
    _ = NormedSpace.exp x := (congrFun (NormedSpace.exp_eq_tsum 𝕂) x).symm   -- 数の exp の定義の級数

end Ising2D

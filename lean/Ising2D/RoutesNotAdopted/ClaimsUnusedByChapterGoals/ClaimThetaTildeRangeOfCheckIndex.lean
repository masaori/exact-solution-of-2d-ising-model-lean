/-
# `μ ∈ 𝓜̌ ⟹ 0 < θ~_μ < 2π`（**具体版**）

対応する人手の主張は、本文 `def_check_index_set`（`structured-latex/content/eigenvalue_problem_reduction_to_A_theta.ts`）の
(1) の後半で、本文のどこからも根拠として引かれないので参照用ノート
`structured-latex/notes/claims_unused_by_chapter_goals_not_adopted.ts` の
`note_evensector_003a_definition_check_index_set_theta_tilde_range_unused_by_chapter_goals` へ退避した。
本ファイルはその形式化の記録である。
-/
import Ising2D.EigenvalueProblem.ReductionToATheta.DefinitionCheckIndexSet

namespace Ising2D

variable {M : ℕ}

/-- **(1) 後半**: `μ ∈ 𝓜̌` なら `0 < θ~_μ < 2π`。 -/
theorem thetaTilde_pos (hM : M ≠ 0) {μ : ℤ} (hμ : CheckIndex M μ) : 0 < thetaTilde M μ := by
  have hMR : (0 : ℝ) < (M : ℝ) := by exact_mod_cast Nat.pos_of_ne_zero hM
  have h1 : (1 : ℝ) ≤ (μ : ℝ) := by exact_mod_cast hμ.1
  have hpi : 0 < Real.pi := Real.pi_pos
  -- Lean だけの段: `θ~` の分母の像 `ι_{ℕ→ℤ}(M)` を Lean の `Nat.cast` へ移す
  rw [thetaTilde, inclusionNNtoZZ_eq_natCast, Int.cast_natCast]
  apply div_pos _ hMR
  nlinarith

/-- **(1) 後半**: `μ ∈ 𝓜̌` なら `θ~_μ < 2π`。 -/
theorem thetaTilde_lt_two_pi (hM : M ≠ 0) {μ : ℤ} (hμ : CheckIndex M μ) :
    thetaTilde M μ < 2 * Real.pi := by
  have hMR : (0 : ℝ) < (M : ℝ) := by exact_mod_cast Nat.pos_of_ne_zero hM
  have h2 : (μ : ℝ) ≤ (M : ℝ) := by exact_mod_cast hμ.2
  have hpi : 0 < Real.pi := Real.pi_pos
  -- Lean だけの段: `θ~` の分母の像 `ι_{ℕ→ℤ}(M)` を Lean の `Nat.cast` へ移す
  rw [thetaTilde, inclusionNNtoZZ_eq_natCast, Int.cast_natCast, div_lt_iff₀ hMR]
  nlinarith

end Ising2D

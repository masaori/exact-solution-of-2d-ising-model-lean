/-
本文から参照用へ移した `def_check_index_set` (1)、(3)、(4) の具体版。
対応するノート: `note_evensector_003a_definition_check_index_set_unused_items`
-/
import Ising2D.EigenvalueProblem.ReductionToATheta.DefinitionCheckIndexSet

namespace Ising2D

variable {M : ℕ}

/-! ## (1) 相異なる `M` 個の運動量 -/

/-- 原文の `θ~_ν - θ~_μ = (2π/M)(ν - μ)`。 -/
theorem thetaTilde_sub (M : ℕ) (μ ν : ℤ) :
    thetaTilde M ν - thetaTilde M μ = 2 * Real.pi * ((ν : ℝ) - (μ : ℝ)) / M := by
  -- Lean だけの段: `θ~` の分母の像 `ι_{ℕ→ℤ}(M)` を Lean の `Nat.cast` へ移す
  rw [thetaTilde, thetaTilde, inclusionNNtoZZ_eq_natCast, Int.cast_natCast]
  ring

/-- **(1) 前半**: `μ ≠ ν` なら `θ~_μ ≠ θ~_ν`（`μ, ν ∈ ℤ` 全体で成り立つ）。 -/
theorem thetaTilde_ne (hM : M ≠ 0) {μ ν : ℤ} (h : μ ≠ ν) :
    thetaTilde M μ ≠ thetaTilde M ν := by
  have hMR : (0 : ℝ) < (M : ℝ) := by
    exact_mod_cast Nat.pos_of_ne_zero hM
  intro heq
  have hsub : 2 * Real.pi * ((ν : ℝ) - (μ : ℝ)) / M = 0 := by
    rw [← thetaTilde_sub, heq, sub_self]
  have hne : ((ν : ℝ) - (μ : ℝ)) ≠ 0 := by
    intro h0
    exact h (by exact_mod_cast (sub_eq_zero.1 h0).symm)
  have hnum : 2 * Real.pi * ((ν : ℝ) - (μ : ℝ)) = 0 :=
    (div_eq_zero_iff.1 hsub).resolve_right hMR.ne'
  rcases mul_eq_zero.1 hnum with h1 | h1
  · rcases mul_eq_zero.1 h1 with h2 | h2
    · norm_num at h2
    · exact Real.pi_ne_zero h2
  · exact hne h1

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

/-! ## (3) 共役添字の言い換え -/

/-- **(3)**: `(M+1-μ) - (1-μ) = M`、すなわち `1-μ ≡ M+1-μ (mod M)`。 -/
theorem conj_index_sub (M : ℕ) (μ : ℤ) : ((M : ℤ) + 1 - μ) - (1 - μ) = (M : ℤ) := by ring

/-! ## (4) 自己共役点 -/

/-- **(4) 前半**: `M+1-μ = μ ⟺ 2μ = M+1`（`μ ∈ ℤ` なので `M` は奇数でなければならない）。 -/
theorem conj_index_self_iff (M : ℕ) (μ : ℤ) : (M : ℤ) + 1 - μ = μ ↔ 2 * μ = (M : ℤ) + 1 := by
  omega

/-- **(4) 後半**: 自己共役点では `θ~_μ = π`。 -/
theorem thetaTilde_of_self_conj (hM : M ≠ 0) {μ : ℤ} (h : 2 * μ = (M : ℤ) + 1) :
    thetaTilde M μ = Real.pi := by
  have hMR : (M : ℝ) ≠ 0 := by
    exact_mod_cast Nat.cast_ne_zero.mpr hM
  have hR : 2 * (μ : ℝ) = (M : ℝ) + 1 := by exact_mod_cast h
  -- Lean だけの段: `θ~` の分母の像 `ι_{ℕ→ℤ}(M)` を Lean の `Nat.cast` へ移す
  rw [thetaTilde, inclusionNNtoZZ_eq_natCast, Int.cast_natCast]
  field_simp
  linarith

end Ising2D

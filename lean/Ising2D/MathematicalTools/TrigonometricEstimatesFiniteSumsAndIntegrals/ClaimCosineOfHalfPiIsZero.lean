/-
# `cos(π/2) = 0`（**具体版**）

正本: `structured-latex/content/020_critical_point.ts`（`critical_claim_cosine_of_half_pi_is_zero`、ラベル `cosine_of_half_pi_is_zero`）

- 人手の `cos`（`def_cos`。`θ ∈ [-π/2, π/2]` で `cos θ = √(1-(sin θ)^2)`）は Lean の `Real.cos` で、
  `def_cos` の式は `real_cos_eq_sqrt_one_sub_sin_sq`（`DefinitionCos.lean`）で読む。人手の `√·^{(ℝ_{≥0})}` は `Real.sqrt` である。
- 1 行目の `π/2 ∈ [-π/2, π/2]` は、人手どおり `π/2 = arcsin(1)`（具体版 `arcsin_of_one_is_half_pi`）と
  `arcsin_is_bijection` の値域（具体版 `arcsin_is_bijection` の第一の成分）で受ける。
- 2 行目は具体版 `sine_of_half_pi_is_one`、3 行目は `power_of_real_one_is_one`（`m → 2`）、
  4 行目の `a - a = 0`（`ℝ` は体）は `real_field_axioms`（`set_and_algebra_notation`）の加法の逆元で、
  5 行目は `sqrt_of_real_zero_is_zero` で受ける。mathlib の `Real.cos_pi_div_two` は使わない。
- 人手の 5 行の鎖を `calc` で 1 行ずつ写す。

必要十分版は置かない。主張は特定の関数 `cos` の特定の点での値で、抽象度を上げる対象の構造を持たない。
-/
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimSineOfHalfPiIsOne
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionCos
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimPowerOfRealOneIsOne
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimSqrtOfRealZeroIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionSetAndAlgebraNotation

namespace Ising2D

/-- **人手 `cosine_of_half_pi_is_zero`**: `cos(π/2) = 0`。 -/
theorem cosine_of_half_pi_is_zero : Real.cos (Real.pi / 2) = 0 := by
  -- `π/2 = arcsin(1) ∈ [-π/2, π/2]`（`arcsin_of_one_is_half_pi` と `arcsin_is_bijection` の値域）
  have hrange : -(Real.pi / 2) ≤ Real.pi / 2 ∧ Real.pi / 2 ≤ Real.pi / 2 := by
    have h := arcsin_is_bijection.1 1 ⟨by norm_num, le_rfl⟩
    rw [arcsin_of_one_is_half_pi] at h
    exact h
  calc Real.cos (Real.pi / 2)
      = Real.sqrt (1 - Real.sin (Real.pi / 2) ^ 2) :=
        real_cos_eq_sqrt_one_sub_sin_sq (Real.pi / 2) hrange.1 hrange.2   -- `def_cos` の `θ → π/2`
    _ = Real.sqrt (1 - 1 ^ 2) := by rw [sine_of_half_pi_is_one]          -- `sine_of_half_pi_is_one`
    _ = Real.sqrt (1 - 1) := by rw [power_of_real_one_is_one 2]          -- `power_of_real_one_is_one`（`m → 2`）
    _ = Real.sqrt 0 := by
        rw [sub_eq_add_neg, (real_field_axioms.2.2.2.1 1).1]            -- ℝ で `a - a = 0`（ℝ は体 `set_and_algebra_notation`）の `a → 1`
    _ = 0 := sqrt_of_real_zero_is_zero                                   -- `sqrt_of_real_zero_is_zero`

end Ising2D

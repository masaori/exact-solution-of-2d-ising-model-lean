/-
# `cos v ≤ 1`（`v ∈ [-π/2, π/2]`）（**具体版**）

参照用ノート: `structured-latex/notes/trigonometry_and_polar_form_replaced_by_imported_properties.ts`（`critical_claim_cosine_at_most_one`、ラベル `cosine_at_most_one`）

- 人手の `cos`（`def_cos`）の式 `cos v = √(1-(sin v)^2)` は `real_cos_eq_sqrt_one_sub_sin_sq`（`DefinitionCos.lean`）で、
  `definition_of_sqrt_r_positive` の `y ≥ 0`・`y^2 = x` は `real_sqrt_nonneg_and_sq` で読む。
  根号の中が `0` 以上であること（`def_cos` が `|sin v| ≤ 1` から前提にしている）は `Real.sin_sq_le_one` で受ける。
- 人手の `c^2 ≤ 1` の鎖と、`1 < c` を仮定して `c^2 > 1` を出す鎖をそのまま写す。

必要十分版は置かない。主張は特定の関数 `cos` の値についての大小で、抽象度を上げる対象の構造を持たない。
-/
import Mathlib.Analysis.SpecialFunctions.Trigonometric.Basic
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionSqrtOfNonnegativeReal
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionCos

namespace Ising2D

/-- **人手 `cosine_at_most_one`**: `v ∈ [-π/2, π/2]` なら `cos v ≤ 1`。 -/
theorem cosine_at_most_one {v : ℝ} (hl : -(Real.pi / 2) ≤ v) (hu : v ≤ Real.pi / 2) :
    Real.cos v ≤ 1 := by
  have hdef : Real.cos v = Real.sqrt (1 - Real.sin v ^ 2) :=
    real_cos_eq_sqrt_one_sub_sin_sq v hl hu                             -- `def_cos`
  have hsq := real_sqrt_nonneg_and_sq (1 - Real.sin v ^ 2) (by linarith [Real.sin_sq_le_one v])
                                                                        -- `definition_of_sqrt_r_positive`
  -- `c := cos v`。`def_cos` と `definition_of_sqrt_r_positive` より `c ≥ 0`
  set c : ℝ := Real.cos v with hc
  have hc0 : 0 ≤ c := by rw [hdef]; exact hsq.1
  have hc2 : c ^ 2 ≤ 1 :=
    calc c ^ 2
        = (Real.sqrt (1 - Real.sin v ^ 2)) ^ 2 := by rw [hdef]          -- `def_cos`
      _ = 1 - Real.sin v ^ 2 := hsq.2                                   -- `definition_of_sqrt_r_positive`
      _ ≤ 1 := by linarith [sq_nonneg (Real.sin v)]                     -- `(sin v)^2 ≥ 0`
  -- `1 < c` と仮定すると `c > 1 > 0` で `c^2 > 1` となり、`c^2 ≤ 1` に反する
  by_contra hcon
  have h1c : 1 < c := lt_of_not_ge hcon
  have hcpos : 0 < c := lt_trans one_pos h1c
  have hgt : c ^ 2 > 1 :=
    calc c ^ 2
        = c * c := sq c
      _ > 1 * c := mul_lt_mul_of_pos_right h1c hcpos                    -- `1 < c` の両辺に `c > 0` を掛ける
      _ > 1 * 1 := mul_lt_mul_of_pos_left h1c one_pos                   -- `1 < c` の両辺に `1 > 0` を掛ける
      _ = 1 := one_mul 1
  exact absurd hc2 (not_le.mpr hgt)

end Ising2D

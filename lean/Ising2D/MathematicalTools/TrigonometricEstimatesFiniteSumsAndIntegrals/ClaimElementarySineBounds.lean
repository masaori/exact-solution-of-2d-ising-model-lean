/-
# `θ/2 - sin(θ/2) ≤ θ³/48` と `c_0 θ/2 ≤ sin(θ/2) ≤ θ/2`（`0 ≤ θ ≤ π`）

人手証明（正本は `structured-latex/content/020_critical_point.ts`）:
- `critical_008_claim_elementary_sine_bounds`（ラベル `elementary_sine_bounds`）と `critical_claim_sine_half_angle_linear_bounds`（ラベル `sine_half_angle_linear_bounds`）

**具体版**（人手証明と同じ抽象度）。必要十分版は置かない（主張に固有の内容は `t = θ/2` と置いて `θ ∈ [0,π]` に制限することだけで、
効いている評価 `t - sin t ≥ 0`・`sin t - t + t³/6 ≥ 0` はそれぞれの主張の具体版にある）。

- 一般の `t ∈ [0,π/2]` の評価は、人手どおり `argument_minus_sine_nonnegative`・`sine_cubic_lower_bound` の具体版
  （`ClaimArgumentMinusSineNonnegative.lean`・`ClaimSineCubicLowerBound.lean`）を `t = θ/2` に当てて引く。
- `π` の数値評価は `Real.pi_gt_d6` / `Real.pi_lt_d6`。
-/
import Mathlib.Analysis.Real.Pi.Bounds
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimSineCubicLowerBound
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimPiIsPositive
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealZeroLessThanTwo
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealInverseOfPositiveIsPositive

namespace Ising2D

open Real

/-- 原文の `c_0 := 1 - π²/24`。 -/
noncomputable def c0 : ℝ := 1 - Real.pi ^ 2 / 24

/-- **人手 `pi_squared_numerical_bounds`**: `9.8696 ≤ π² ≤ 9.8697`。
人手が `remark_real_analysis_facts_R3_R4` から持ち込む円周率の数値の評価 `3.141592 ≤ π ≤ 3.141593` は
mathlib の `Real.pi_gt_d6`・`Real.pi_lt_d6` で、`π > 0` は `pi_is_positive` で引く。
二つの `calc` は人手の二本の鎖と 1 対 1 である（下界の鎖は右から左へ読む）。 -/
theorem pi_squared_numerical_bounds : (9.8696 : ℝ) ≤ Real.pi ^ 2 ∧ Real.pi ^ 2 ≤ 9.8697 := by
  have hl : (3.141592 : ℝ) ≤ Real.pi := Real.pi_gt_d6.le
  have hu : Real.pi ≤ 3.141593 := Real.pi_lt_d6.le
  have hpos : 0 < Real.pi := pi_is_positive                    -- `pi_is_positive`
  constructor
  · calc (9.8696 : ℝ)
        ≤ 3.141592 * 3.141592 := by norm_num                     -- `ℚ` の積と大小比較
      _ ≤ 3.141592 * Real.pi := mul_le_mul_of_nonneg_left hl (by norm_num)
                                                                  -- `3.141592 ≤ π` の両辺に `3.141592 > 0` を掛ける
      _ ≤ Real.pi * Real.pi := mul_le_mul_of_nonneg_right hl hpos.le
                                                                  -- `3.141592 ≤ π` の両辺に `π > 0` を掛ける
      _ = Real.pi ^ 2 := (sq _).symm
  · calc Real.pi ^ 2
        = Real.pi * Real.pi := sq _
      _ ≤ 3.141593 * Real.pi := mul_le_mul_of_nonneg_right hu hpos.le
                                                                  -- `π ≤ 3.141593` の両辺に `π > 0` を掛ける
      _ ≤ 3.141593 * 3.141593 := mul_le_mul_of_nonneg_left hu (by norm_num)
                                                                  -- `π ≤ 3.141593` の両辺に `3.141593 > 0` を掛ける
      _ ≤ 9.8697 := by norm_num                                   -- `ℚ` の積と大小比較

/-- **人手 `sine_bound_constant_numerical_bounds`**: `0.5887 ≤ c_0 ≤ 0.5888`。
人手は `pi_squared_numerical_bounds` の `9.8696 ≤ π² ≤ 9.8697` を `24` で割り、`−1` を掛け、`1` を足して
`c_0 = 1 − π²/24` を挟む。その `ℚ` の四則と大小比較を `linarith` で受ける。 -/
theorem c0_bounds : (0.5887 : ℝ) ≤ c0 ∧ c0 ≤ 0.5888 := by
  have hπ := pi_squared_numerical_bounds
  constructor <;> · simp only [c0]; linarith [hπ.1, hπ.2]

theorem c0_pos : 0 < c0 := by have := c0_bounds; linarith [this.1]

/-- **人手証明 `elementary_sine_bounds`**: `θ/2 - sin(θ/2) ≤ θ³/48`（`0 ≤ θ ≤ π`）。 -/
theorem elementary_sine_bounds_cube {θ : ℝ} (h0 : 0 ≤ θ) (hπ : θ ≤ Real.pi) :
    θ / 2 - Real.sin (θ / 2) ≤ θ ^ 3 / 48 := by
  -- `0 ≤ θ ≤ π` の各辺を `2 > 0` で割って `θ/2 ∈ [0, π/2]`
  have hh : (0:ℝ) ≤ θ / 2 := by linarith
  have hhπ : θ / 2 ≤ Real.pi / 2 := by linarith
  calc θ / 2 - Real.sin (θ / 2)
      = 1 / 6 * (θ / 2) ^ 3 - (Real.sin (θ / 2) - θ / 2 + (θ / 2) ^ 3 / 6) := by ring
                                  -- ℝ の四則
    _ ≤ 1 / 6 * (θ / 2) ^ 3 - 0 := sub_le_sub_left (sine_cubic_lower_bound hh hhπ) _
                                  -- `sine_cubic_lower_bound` を `t = θ/2` に
    _ = 1 / 6 * (θ / 2) ^ 3 := real_minus_zero_is_self _
                                  -- `real_minus_zero_is_self`（`a → (1/6)(θ/2)³`）
    _ = θ ^ 3 / 48 := by ring     -- ℝ の四則

/-- **人手 `sine_half_angle_linear_bounds`**: `c_0 θ/2 ≤ sin(θ/2) ≤ θ/2`（`0 ≤ θ ≤ π`）。
準備の `0 < π/2` と `(θ/2)² ≤ π²/4` の鎖、上からの評価の鎖、下からの評価の鎖を人手どおりに写す
（`π > 0` は `pi_is_positive`）。 -/
theorem elementary_sine_bounds_linear {θ : ℝ} (h0 : 0 ≤ θ) (hπ : θ ≤ Real.pi) :
    c0 * (θ / 2) ≤ Real.sin (θ / 2) ∧ Real.sin (θ / 2) ≤ θ / 2 := by
  -- `0 ≤ θ ≤ π` の各辺を `2 > 0` で割って `0 ≤ θ/2 ≤ π/2`
  have hh : (0:ℝ) ≤ θ / 2 := by linarith
  have hhπ : θ / 2 ≤ Real.pi / 2 := by linarith
  -- 準備: `0 < π/2`
  have h2ne : (2:ℝ) ≠ 0 := fun h => ((real_lt_iff_le_and_ne 0 2).1 real_zero_less_than_two).2 h.symm
                                        -- `real_zero_less_than_two` と `def_real_strict_order` の `≠` の側（`x → 0, y → 2`）
  have hinv2 : 0 < (2:ℝ)⁻¹ := real_inverse_of_positive_is_positive 2 real_zero_less_than_two
                                        -- `real_inverse_of_positive_is_positive`（`a → 2`）
  have hπhalf : 0 < Real.pi / 2 := by
    have h : 0 < Real.pi * (2:ℝ)⁻¹ :=
      real_product_of_positives_is_positive _ _ pi_is_positive hinv2
                                        -- `pi_is_positive` と `real_product_of_positives_is_positive`（`a → π, b → 2^{-1}`）
    rwa [← real_div_eq_mul_inv Real.pi 2 h2ne] at h
                                        -- `def_real_quotient`（`y → π, z → 2`）を右辺から左辺へ
  have hsq : (θ / 2) ^ 2 ≤ Real.pi ^ 2 / 4 :=
    calc (θ / 2) ^ 2
        = θ / 2 * (θ / 2) := sq _
      _ ≤ θ / 2 * (Real.pi / 2) := mul_le_mul_of_nonneg_left hhπ hh
                                        -- `θ/2 ≤ π/2` の両辺に `θ/2 ≥ 0` を掛ける
      _ ≤ Real.pi / 2 * (Real.pi / 2) := mul_le_mul_of_nonneg_right hhπ hπhalf.le
                                        -- `θ/2 ≤ π/2` の両辺に準備の `π/2 > 0` を掛ける
      _ = Real.pi ^ 2 / 4 := by ring    -- ℝ の四則
  -- `(θ/2)² ≤ π²/4` の両辺に `-1/6 < 0` を掛けると向きが反転する
  have hneg : -(1 / 6) * (Real.pi ^ 2 / 4) ≤ -(1 / 6) * (θ / 2) ^ 2 :=
    mul_le_mul_of_nonpos_left hsq (by norm_num)
  -- 直前の不等式の両辺に `1` を足す
  have hone : 1 + -(1 / 6) * (Real.pi ^ 2 / 4) ≤ 1 + -(1 / 6) * (θ / 2) ^ 2 :=
    add_le_add_right hneg 1
  refine ⟨?_, ?_⟩
  · -- 下からの評価
    calc Real.sin (θ / 2)
        = (θ / 2 - 1 / 6 * (θ / 2) ^ 3) + (Real.sin (θ / 2) - θ / 2 + (θ / 2) ^ 3 / 6) := by ring
                                        -- ℝ の四則
      _ ≥ θ / 2 - 1 / 6 * (θ / 2) ^ 3 + 0 := add_le_add_right (sine_cubic_lower_bound hh hhπ) _
                                        -- `sine_cubic_lower_bound` を `t = θ/2` に
      _ = θ / 2 * (1 + -(1 / 6) * (θ / 2) ^ 2) := by ring
                                        -- ℝ の分配律
      _ ≥ θ / 2 * (1 + -(1 / 6) * (Real.pi ^ 2 / 4)) := mul_le_mul_of_nonneg_left hone hh
                                        -- 上の `1 - (1/6)(θ/2)² ≥ 1 - (1/6)(π²/4)` の両辺に `θ/2 ≥ 0` を掛ける
      _ = θ / 2 * (1 - Real.pi ^ 2 / 24) := by ring
                                        -- ℝ の四則
      _ = c0 * (θ / 2) := by rw [c0, mul_comm]
                                        -- `def_sine_bound_constant` と ℝ の積の可換性
  · -- 上からの評価
    calc Real.sin (θ / 2)
        = θ / 2 - (θ / 2 - Real.sin (θ / 2)) := by ring
                                        -- ℝ の四則
      _ ≤ θ / 2 - 0 := sub_le_sub_left (argument_minus_sine_nonnegative hh hhπ) _
                                        -- `argument_minus_sine_nonnegative` を `t = θ/2` に
      _ = θ / 2 := real_minus_zero_is_self _
                                        -- `real_minus_zero_is_self`（`a → θ/2`）

end Ising2D

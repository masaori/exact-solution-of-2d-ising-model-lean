/-
# `cosh` は `ℝ_{≥0}` 上で単調増加（**具体版**）

人手証明（正本は `structured-latex/content/020_critical_point.ts`）:
- `critical_claim_cosh_monotone_on_nonnegative`（ラベル `cosh_monotone_on_nonnegative`）

人手の準備（`a := (t+u)/2`、`b := (t−u)/2`、`c ≥ 0` なら `sinh c ≥ 0`）、含意の鎖 3 行、差の鎖 4 行、
最後の含意 1 行と 1 対 1 に書く。
- `sinh_zero` は具体版 `real_sinh_zero`、`cosh_sinh_basic_properties` (3) は具体版 `cosh_sinh_basic_properties_3`、
  `cosh_addition_formula` の複号 `±` は具体版 `cosh_add_formula`・`cosh_sub_formula` で引く。
- mathlib の `Real.cosh_le_cosh` は使わない。

必要十分版は置かない。証明が使うのは実数の `cosh`・`sinh` の加法定理と `sinh` の符号だけで、取り除ける構造が無い。
-/
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimSinhZero
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimCoshSinhBasicProperties
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimCoshAdditionAndHalfAngle
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealZeroLessThanTwo

namespace Ising2D

/-- **人手 `cosh_monotone_on_nonnegative`**: `u, t ∈ ℝ` が `0 ≤ u ≤ t` を満たすなら `cosh u ≤ cosh t`。 -/
theorem cosh_monotone_on_nonnegative {u t : ℝ} (hu : 0 ≤ u) (hut : u ≤ t) :
    Real.cosh u ≤ Real.cosh t := by
  -- 準備: `a := (t+u)/2`、`b := (t−u)/2`。`a + b = t`、`a − b = u`、`a ≥ 0`、`b ≥ 0`
  obtain ⟨a, ha⟩ : ∃ a : ℝ, a = (t + u) / 2 := ⟨_, rfl⟩
  obtain ⟨b, hb⟩ : ∃ b : ℝ, b = (t - u) / 2 := ⟨_, rfl⟩
  have hab_add : a + b = t := by rw [ha, hb]; ring
  have hab_sub : a - b = u := by rw [ha, hb]; ring
  have ha0 : a ≥ 0 := by rw [ha]; linarith                -- `t + u ≥ 0`
  have hb0 : b ≥ 0 := by rw [hb]; linarith                -- `t − u ≥ 0`
  -- 準備: `c ∈ ℝ_{≥0}` なら `sinh c ≥ 0`（`c = 0` は `sinh_zero`、`c > 0` は `cosh_sinh_basic_properties` (3)）
  have hsinh : ∀ c : ℝ, c ≥ 0 → Real.sinh c ≥ 0 := by
    intro c hc
    rcases (show (0:ℝ) ≤ c from hc).eq_or_lt with h | h
    · rw [← h, real_sinh_zero]                            -- `sinh_zero`
    · exact (cosh_sinh_basic_properties_3 h).2.le         -- `cosh_sinh_basic_properties` (3)
  -- 含意の鎖
  have h1 : Real.sinh a ≥ 0 ∧ Real.sinh b ≥ 0 := ⟨hsinh a ha0, hsinh b hb0⟩
                                                          -- 準備
  have h2 : Real.sinh a * Real.sinh b ≥ 0 := mul_nonneg h1.1 h1.2
                                                          -- 非負の実数の積は非負
  have h3 : 2 * Real.sinh a * Real.sinh b ≥ 0 := by
    rw [mul_assoc]; exact mul_nonneg real_zero_less_than_two.le h2        -- 両辺に `2 > 0` を掛ける
  -- 差の鎖
  have hdiff : Real.cosh t - Real.cosh u ≥ 0 :=
    calc Real.cosh t - Real.cosh u
        = Real.cosh (a + b) - Real.cosh (a - b) := by rw [hab_add, hab_sub]
                                                          -- `a + b = t`、`a − b = u`
      _ = (Real.cosh a * Real.cosh b + Real.sinh a * Real.sinh b)
            - (Real.cosh a * Real.cosh b - Real.sinh a * Real.sinh b) := by
          rw [cosh_add_formula a b, cosh_sub_formula a b]
                                                          -- `cosh_addition_formula` の複号 `±` を 1 箇所ずつ
      _ = 2 * Real.sinh a * Real.sinh b := by ring        -- ℝ の四則
      _ ≥ 0 := h3                                         -- 上の含意の鎖
  -- `cosh t − cosh u ≥ 0 ⟹ cosh u ≤ cosh t`（両辺に `cosh u` を加える）
  exact sub_nonneg.mp hdiff

end Ising2D

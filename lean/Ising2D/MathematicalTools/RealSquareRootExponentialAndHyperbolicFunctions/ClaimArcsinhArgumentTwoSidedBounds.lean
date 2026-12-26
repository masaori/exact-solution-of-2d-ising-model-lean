/-
# `2y ≤ y + √(y²+1) ≤ 2y + 1/(2y)`（`y > 0`）（**具体版**）

正本: `structured-latex/content/020_critical_point.ts`
（`critical_claim_arcsinh_argument_two_sided_bounds`、ラベル **`arcsinh_argument_two_sided_bounds`**）

## 人手証明との対応

| 人手 | Lean |
| --- | --- |
| 準備の `y + s > 0`（`arcsinh_argument_is_positive`）と `(y+s)(s−y) = 1`（`arcsinh_argument_times_conjugate_is_one`） | `hys`・`hconj`（両方の具体版を引く。`ClaimCoshAdditionAndHalfAngle.lean`） |
| 準備の鎖 `s − y = 1/(y+s)` の 2 行 | `hsub` の `calc` の 2 段 |
| 下からの評価の 3 行 | `hlow` の `calc` の 3 段 |
| 上からの評価の `1/(y+s) ≤ 1/(2y)` の 3 行と `y + s ≤ 2y + 1/(2y)` の 3 行 | `hinv`・`hhigh` の `calc` の 3 段ずつ |

人手の平方根（`definition_of_sqrt_r_positive`）は Lean の `Real.sqrt` である。

必要十分版は置かない: `ℝ` の順序と四則だけを使い、取り除ける構造が無い。
-/
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimCoshAdditionAndHalfAngle
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealInverseOfPositiveIsPositive

namespace Ising2D

/-- **人手 `arcsinh_argument_two_sided_bounds`**: `y ∈ ℝ_{>0}` なら `2y ≤ y + √(y²+1) ≤ 2y + 1/(2y)`。
人手の準備の鎖 `s − y = 1/(y+s)`、下からの評価の 3 行、上からの評価の 3 行と 3 行の鎖と 1 対 1。 -/
theorem arcsinh_argument_two_sided_bounds {y : ℝ} (hy : 0 < y) :
    2 * y ≤ y + Real.sqrt (y ^ 2 + 1) ∧
      y + Real.sqrt (y ^ 2 + 1) ≤ 2 * y + 1 / (2 * y) := by
  set s := Real.sqrt (y ^ 2 + 1) with hs_def
  have hys : y + s > 0 := arcsinh_argument_is_positive y
                                                        -- 準備: `arcsinh_argument_is_positive` の `y + s > 0`
  have hconj : (y + s) * (s - y) = 1 := arcsinh_argument_times_conjugate_is_one y
                                                        -- 準備: `arcsinh_argument_times_conjugate_is_one`
  have hys0 : y + s ≠ 0 := ne_of_gt hys
  -- 準備の鎖
  have hsub : s - y = 1 / (y + s) :=
    calc s - y
        = (y + s) * (s - y) / (y + s) := by field_simp  -- `y + s ≠ 0` で約分の逆
      _ = 1 / (y + s) := by rw [hconj]                  -- `arcsinh_argument_times_conjugate_is_one`
  -- 下からの評価
  have hlow : y + s ≥ 2 * y :=
    calc y + s
        = 2 * y + (s - y) := by ring                    -- ℝ の四則
      _ = 2 * y + 1 / (y + s) := by rw [hsub]           -- 準備の鎖
      _ ≥ 2 * y := by
            have : 0 < 1 / (y + s) := one_div_real_pos hys
            linarith                                    -- `y + s > 0` より `1/(y+s) > 0`
  -- 上からの評価（`y + s ≥ 2y > 0`）
  have h2y : 0 < 2 * y := by linarith
  have hinv : 1 / (y + s) ≤ 1 / (2 * y) :=
    calc 1 / (y + s)
        = 2 * y * (1 / ((y + s) * (2 * y))) := by field_simp
                                                        -- ℝ の四則。`y+s ≠ 0`, `2y ≠ 0`
      _ ≤ (y + s) * (1 / ((y + s) * (2 * y))) :=
            mul_le_mul_of_nonneg_right hlow (le_of_lt (one_div_real_pos (real_product_of_positives_is_positive _ _ hys h2y)))
                                                        -- `2y ≤ y+s` の両辺に正の数を掛ける（`real_product_of_positives_is_positive`）
      _ = 1 / (2 * y) := by field_simp                  -- 約分
  have hhigh : y + s ≤ 2 * y + 1 / (2 * y) :=
    calc y + s
        = 2 * y + (s - y) := by ring                    -- ℝ の四則
      _ = 2 * y + 1 / (y + s) := by rw [hsub]           -- 準備の鎖
      _ ≤ 2 * y + 1 / (2 * y) := by linarith            -- `1/(y+s) ≤ 1/(2y)`
  exact ⟨hlow, hhigh⟩

end Ising2D

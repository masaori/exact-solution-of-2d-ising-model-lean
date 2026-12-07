/-
# 実数の exp の狭義単調増加（具体版）

対応する人手証明（正本は `structured-latex/content/003_exp_linear_map.ts`）:

* `exp_linear_map_011_claim_real_exp_strictly_increasing`（ラベル **`real_exp_strictly_increasing`**）

| 人手の段 | Lean |
| --- | --- |
| Step 1（`a > 0` なら `exp(a) > 1`） | `real_exp_gt_one_of_pos` |
| Step 2 の鎖 | `real_exp_strictly_increasing` |

人手の `exp : ℝ → ℝ` は `def_scalar_exp` で、Lean はこれを mathlib の `Real.exp` で表す（`def_scalar_exp` との一致は
`real_exp_eq_oneByOne_exp_entry`）。人手が引く `real_exp_series_converges` は具体版 `real_exp_series_converges`、
`scalar_exp_is_limit_of_partial_sums`（`K = ℝ`）は具体版 `real_exp_partial_sum_tendsto`、`scalar_exp_product` は具体版
`real_scalar_exp_product`、`real_exp_positive` は具体版 `real_exp_positive` で引く。
人手の Step 1 は、`E_N(a) → E(a)` と `E_N(a) → exp(a)` を 1 行 1 列の行列 `[·]_ℝ` の `def_matrix_norm` の収束に読み替え、
`‖[u]_ℝ − [v]_ℝ‖ = |u − v|` を経て `matrix_norm_triangle_inequality` (4)（極限の一意性）で `E(a) = exp(a)` を出す。
`‖[u]_ℝ − [v]_ℝ‖ = |u − v|` によりその収束は ℝ の列の収束そのものなので、Lean は ℝ の列の極限の一意性（mathlib の
`tendsto_nhds_unique`。`matrix_norm_triangle_inequality` は演算律の章の主張で、Lean の具体版は無い）で受ける。
-/
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimRealExpSeriesConverges
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimScalarExpIsLimitOfPartialSums
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimScalarExpProductAndZero
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimRealExpPositive

namespace Ising2D

open Filter Topology

/-- **`real_exp_strictly_increasing`** Step 1: `a > 0` なら `exp(a) > 1`。 -/
theorem real_exp_gt_one_of_pos (a : ℝ) (ha : 0 < a) : Real.exp a > 1 := by
  -- `E_N(a) → E(a)`（`real_exp_series_converges` (1)）と `E_N(a) → exp(a)`（`scalar_exp_is_limit_of_partial_sums` を
  -- `K = ℝ`、`x = a` で）と極限の一意性（`matrix_norm_triangle_inequality` (4)）から `E(a) = exp(a)`
  have hE : realExpSeriesSum a = Real.exp a :=
    tendsto_nhds_unique (real_exp_series_converges ha.le).1.2.2 (real_exp_partial_sum_tendsto a)
  calc Real.exp a
      = realExpSeriesSum a := hE.symm                 -- 上の `E(a) = exp(a)`
    _ ≥ realExpPartialSum a 1 := (real_exp_series_converges ha.le).2.1 1
                                                        -- `real_exp_series_converges` (2)
    _ = 1 + a := by simp [realExpPartialSum, Finset.sum_range_succ]
                                                        -- `E_1(a) = a^0/0! + a^1/1!`
    _ > 1 := by linarith                                -- `a > 0`

/-- **`real_exp_strictly_increasing`**: `x, y ∈ ℝ`、`x < y` なら `exp(x) < exp(y)`。Step 2 の鎖と 1 対 1。 -/
theorem real_exp_strictly_increasing (x y : ℝ) (h : x < y) : Real.exp x < Real.exp y := by
  have h1 : Real.exp (y - x) > 1 := real_exp_gt_one_of_pos (y - x) (sub_pos.2 h)
                                                        -- Step 1 を `a := y − x` に
  have h2 : Real.exp y > Real.exp x :=
    calc Real.exp y
        = Real.exp (x + (y - x)) := by rw [add_sub_cancel]
                                                        -- `x + (y − x) = y`
      _ = Real.exp x * Real.exp (y - x) := (real_scalar_exp_product x (y - x)).symm
                                                        -- `scalar_exp_product`
      _ > Real.exp x * 1 := mul_lt_mul_of_pos_left h1 (real_exp_positive x)
                                                        -- `exp(y−x) > 1` の両辺に `exp(x) > 0`（`real_exp_positive`）を掛ける
      _ = Real.exp x := mul_one _                       -- 1 は乗法の単位元
  exact h2

end Ising2D

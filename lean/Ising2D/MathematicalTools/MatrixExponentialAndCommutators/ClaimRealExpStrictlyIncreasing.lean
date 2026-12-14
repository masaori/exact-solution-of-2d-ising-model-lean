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
`‖[u]_ℝ − [v]_ℝ‖ = |u − v|` を平方根の一意性から示し、行列の極限の一意性を適用する。
-/
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimRealExpSeriesConverges
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimScalarExpIsLimitOfPartialSums
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimScalarExpProductAndZero
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimRealExpPositive
import Ising2D.MathematicalTools.VectorAndMatrixNormsAndConvergence.ClaimMatrixNormTriangleInequality
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimSqrtNonnegativeExistenceUniqueness

namespace Ising2D

open Filter Topology

attribute [local instance] Matrix.frobeniusNormedAddCommGroup

private def expOneByOneReal (u : ℝ) : Matrix (Fin 1) (Fin 1) ℝ := Matrix.of fun _ _ => u

private theorem expOneByOneReal_sub (u v : ℝ) :
    expOneByOneReal u - expOneByOneReal v = expOneByOneReal (u - v) := by
  ext i j
  rfl

private theorem expOneByOneReal_norm (u : ℝ) : ‖expOneByOneReal u‖ = |u| := by
  have hroot : Real.sqrt (|u| ^ 2) = |u| := by
    obtain ⟨y, hy, huniq⟩ := sqrt_nonnegative_existence_uniqueness (|u| ^ 2) (sq_nonneg _)
    have hsqrt : 0 ≤ Real.sqrt (|u| ^ 2) ∧ (Real.sqrt (|u| ^ 2)) ^ 2 = |u| ^ 2 :=
      ⟨Real.sqrt_nonneg _, Real.sq_sqrt (sq_nonneg _)⟩
    have habs : 0 ≤ |u| ∧ |u| ^ 2 = |u| ^ 2 := ⟨abs_nonneg _, rfl⟩
    exact (huniq _ hsqrt).trans (huniq _ habs).symm
  calc
    ‖expOneByOneReal u‖
        = Real.sqrt (∑ i, ∑ j, ‖expOneByOneReal u i j‖ ^ 2) :=
            matrix_norm_eq_sqrt_sum_sq _
    _ = Real.sqrt (|u| ^ 2) := by simp [expOneByOneReal, Real.norm_eq_abs]
    _ = |u| := hroot

/-- **`real_exp_strictly_increasing`** Step 1: `a > 0` なら `exp(a) > 1`。 -/
theorem real_exp_gt_one_of_pos (a : ℝ) (ha : 0 < a) : Real.exp a > 1 := by
  have hconv (b : ℝ) (hb : Tendsto (realExpPartialSum a) atTop (𝓝 b)) :
      Tendsto (fun N => ‖expOneByOneReal (realExpPartialSum a N) - expOneByOneReal b‖)
        atTop (𝓝 0) := by
    have hb' := tendsto_iff_norm_sub_tendsto_zero.mp hb
    convert hb' using 1
    funext N
    rw [expOneByOneReal_sub, expOneByOneReal_norm, Real.norm_eq_abs]
  have hmat := matrix_limit_unique (fun N => expOneByOneReal (realExpPartialSum a N))
    (expOneByOneReal (realExpSeriesSum a)) (expOneByOneReal (Real.exp a))
    (hconv _ (real_exp_series_converges ha.le).1.2.2)
    (hconv _ (real_exp_partial_sum_tendsto a))
  have hE : realExpSeriesSum a = Real.exp a :=
    congrArg (fun M : Matrix (Fin 1) (Fin 1) ℝ => M 0 0) hmat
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

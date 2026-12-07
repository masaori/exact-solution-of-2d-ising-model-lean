/-
# `log(1+x) ≤ x`（`x ≥ 0`）（**具体版**）

人手証明（正本は `structured-latex/content/020_critical_point.ts`）:
- `critical_claim_log_one_plus_at_most_argument`（ラベル `log_one_plus_at_most_argument`）

人手の準備の鎖（`log(1+0) = 0`）、`x = 0` の場合、`H(v) := v − log(1+v)` の導関数の鎖、被積分関数の符号の鎖、
`x − log(1+x) ≥ 0` の鎖、最後の鎖と 1 対 1 に書く。
- `scalar_exp_zero` は具体版 `real_scalar_exp_zero`、`real_minus_zero_is_self` は具体版で引く。
- `def_real_logarithm_positive` の `log(exp x) = x` は mathlib の `Real.log_exp` が定義の式の役を担う。
- 人手が `remark_real_analysis_facts_R3_R4` から持ち込む微分の公式（恒等関数・定数関数・和・差・`log'(w) = 1/w`・合成）は
  mathlib の `hasDerivAt_id'`・`hasDerivAt_const`・`HasDerivAt.add`・`HasDerivAt.sub`・`HasDerivAt.log`、
  (R4) は `intervalIntegral.integral_eq_sub_of_hasDerivAt`、(R3) の単調性は `intervalIntegral.integral_mono_on`、
  「微分可能な関数の差と商は連続」は `ContinuousAt.sub`・`ContinuousAt.div` である。
- mathlib の `Real.log_le_sub_one_of_pos`・`Real.add_one_le_exp` は使わない。

必要十分版は置かない。証明は実数の区間上の積分を使い、取り除ける構造が無い。
-/
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimScalarExpProductAndZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealMinusZeroIsSelf
import Mathlib.Analysis.SpecialFunctions.Log.Deriv
import Mathlib.MeasureTheory.Integral.IntervalIntegral.FundThmCalculus

namespace Ising2D

/-- **人手 `log_one_plus_at_most_argument`**: `x ∈ ℝ_{≥0}` なら `1 + x ∈ ℝ_{>0}` であり `log(1+x) ≤ x`。 -/
theorem log_one_plus_at_most_argument {x : ℝ} (hx : 0 ≤ x) :
    0 < 1 + x ∧ Real.log (1 + x) ≤ x := by
  have hpos : 0 < 1 + x := by linarith
  refine ⟨hpos, ?_⟩
  -- 準備: `log(1+0) = 0`
  have hprep : Real.log (1 + 0) = 0 :=
    calc Real.log (1 + 0)
        = Real.log 1 := by rw [add_zero]                -- ℝ の四則
      _ = Real.log (Real.exp 0) := by rw [real_scalar_exp_zero]
                                                        -- `scalar_exp_zero`
      _ = 0 := Real.log_exp 0                           -- `def_real_logarithm_positive` の `log(exp x) = x`
  rcases hx.eq_or_lt with h0 | hxpos
  · -- `x = 0`: `log(1+x) = log(1+0) = 0 = x`
    rw [← h0, hprep]
  · -- `x > 0`
    have hIcc : Set.uIcc 0 x = Set.Icc 0 x := Set.uIcc_of_le hxpos.le
    -- `H(v) := v − log(1+v)` は `[0,x]` 上微分可能で `H'(v) = 1 − 1/(1+v)`
    have hH : ∀ v ∈ Set.uIcc 0 x,
        HasDerivAt (fun w : ℝ => w - Real.log (1 + w)) (1 - 1 / (1 + v)) v := by
      intro v hv
      rw [hIcc] at hv
      have hpv : 0 < 1 + v := by linarith [hv.1]
      -- 微分の公式の和と、定数関数の導関数 `0`・恒等関数の導関数 `1`
      have h1 : HasDerivAt (fun w : ℝ => 1 + w) (0 + 1) v :=
        (hasDerivAt_const v (1:ℝ)).add (hasDerivAt_id' v)
      -- 微分の公式の合成と `log'(w) = 1/w`（`1 + v > 0`）
      have h2 : HasDerivAt (fun w : ℝ => Real.log (1 + w)) ((0 + 1) / (1 + v)) v :=
        h1.log (ne_of_gt hpv)
      -- 微分の公式の差: `H'(v) = 1 − log'(1+v)·(0+1)`
      have h3 : HasDerivAt (fun w : ℝ => w - Real.log (1 + w)) (1 - (0 + 1) / (1 + v)) v :=
        (hasDerivAt_id' v).sub h2
      -- `1 − log'(1+v)·(0+1) = 1 − 1/(1+v)·1 = 1 − 1/(1+v)`（ℝ の四則）
      have hval : (1:ℝ) - (0 + 1) / (1 + v) = 1 - 1 / (1 + v) := by rw [zero_add]
      rw [← hval]
      exact h3
    -- `H'` は微分可能な関数の差と商（分母 `1 + v ≠ 0`）なので連続
    have hcont : ContinuousOn (fun v : ℝ => 1 - 1 / (1 + v)) (Set.uIcc 0 x) := by
      intro v hv
      rw [hIcc] at hv
      have hpv : 0 < 1 + v := by linarith [hv.1]
      exact (continuousAt_const.sub (continuousAt_const.div (continuousAt_const.add continuousAt_id)
        (ne_of_gt hpv))).continuousWithinAt
    -- `v ∈ [0,x]` について `1 − 1/(1+v) ≥ 0`
    have hsign : ∀ v ∈ Set.Icc 0 x, (0:ℝ) ≤ 1 - 1 / (1 + v) := by
      intro v hv
      have hpv : 0 < 1 + v := by linarith [hv.1]
      have e : (1:ℝ) - 1 / (1 + v) ≥ 0 :=
        calc (1:ℝ) - 1 / (1 + v)
            = ((1 + v) - 1) / (1 + v) := by field_simp   -- 通分。`1 + v ≠ 0`
          _ = v / (1 + v) := by ring                      -- ℝ の四則
          _ ≥ 0 := div_nonneg hv.1 hpv.le                -- `v ≥ 0` と `1 + v > 0`
      exact e
    -- `x − log(1+x) ≥ 0`
    have hmain : x - Real.log (1 + x) ≥ 0 :=
      calc x - Real.log (1 + x)
          = (x - Real.log (1 + x)) - (0 - Real.log (1 + 0)) := by rw [hprep]; ring
                                                        -- 準備の鎖より `0 − log(1+0) = 0`
        _ = ∫ v in (0:ℝ)..x, (1 - 1 / (1 + v)) :=
            (intervalIntegral.integral_eq_sub_of_hasDerivAt hH hcont.intervalIntegrable).symm
                                                        -- (R4) を `H` に
        _ ≥ ∫ _v in (0:ℝ)..x, (0:ℝ) :=
            intervalIntegral.integral_mono_on hxpos.le intervalIntegrable_const
              hcont.intervalIntegrable hsign
                                                        -- (R3) の単調性と、直前の鎖の各点の評価
        _ = 0 - 0 :=
            intervalIntegral.integral_eq_sub_of_hasDerivAt (f := fun _ : ℝ => (0:ℝ))
              (fun v _ => hasDerivAt_const v (0:ℝ)) intervalIntegrable_const
                                                        -- (R4) を定数関数 `0` に。導関数は `0`
        _ = 0 := real_minus_zero_is_self 0              -- `real_minus_zero_is_self`（`a → 0`）
    calc Real.log (1 + x)
        = x - (x - Real.log (1 + x)) := by ring         -- ℝ の四則
      _ ≤ x - 0 := sub_le_sub_left hmain x              -- 直前の鎖
      _ = x := real_minus_zero_is_self x                -- `real_minus_zero_is_self`（`a → x`）

end Ising2D

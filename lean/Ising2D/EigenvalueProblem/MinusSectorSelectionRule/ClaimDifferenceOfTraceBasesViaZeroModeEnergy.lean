/-
# `2exp(−K_2)cosh K_1 − 2exp(K_2)sinh K_1 = 4cosh K_2·exp(−K_2^*)·sinh(e(0)/2)`（具体版）

正本: `structured-latex/content/eigenvalue_problem_minus_sector_selection_rule.ts`
（`minus_sector_selection_rule_claim_difference_of_trace_bases_via_zero_mode_energy`、
ラベル **`difference_of_trace_bases_via_zero_mode_energy`**）

## 人手証明との対応

| 人手 | Lean |
| --- | --- |
| 準備の `c, s, t, p, n` の置き方 | 冒頭の `obtain`（`c = cosh K_2` などの等式を持つ変数） |
| 準備の `0 < t`（`def_positive_coupling_tanh`） | `ht`（`tanh_pos`） |
| 準備の `c > 0`・`c ≠ 0`（`cosh_sinh_basic_properties` (1)、`x → K_2`） | `hc`・`hc0`（`cosh_sinh_basic_properties_1`） |
| Step 1 の 5 行 `exp(−2K_2^*) = ⋯ = t` | `hstep1` の `calc` の 5 段 |
| Step 2 の 4 行 `ct = ⋯ = s` | `hstep2` の `calc` の 4 段 |
| Step 3 の 5 行（左辺 `= ⋯ = 2cn − 2sp`） | `hstep3` の `calc` の 5 段 |
| Step 4 の 9 行（右辺 `= ⋯ = 2cn − 2sp`） | `hstep4` の `calc` の 9 段 |
| 結び（Step 3 と Step 4 の右端が等しい） | 最後の `hstep3.trans hstep4.symm` |

- 人手の `K_1, K_2 ∈ ℝ_{>0}` は `P : IsingParam`（`P.K1_pos`・`P.K2_pos`）、`K_2^*` は `P.K2star`（`def_second_dual_coupling_constant`。
  Lean の定義は `Kstar P.K2 = −(1/2)·log(tanh K_2)`）、`e(0)` は `zeroModeEnergy P`（`def_zero_mode_energy`）である。
- 人手の `cosh`・`sinh`・`exp`・`log` は mathlib の `Real.cosh`・`Real.sinh`・`Real.exp`・`Real.log` で、定義の式を引く段は
  `real_cosh_sinh_eq`（`def_cosh_sinh`）・`real_exp_log_and_log_exp`（`def_real_logarithm_positive`）で引く。
  `tanh K_2 = sinh K_2 / cosh K_2`（`def_positive_coupling_tanh`）は mathlib の `Real.tanh_eq_sinh_div_cosh` で引く（`tanh_pos` と同じ）。
- `scalar_exp_product`（`K → ℝ`）はその具体版 `real_scalar_exp_product` で引く。
- Step 4 の 4 行目の第 2 項の指数は、`real_scalar_exp_product` の形のまま `−K_2^* + (−(K_2^* − K_1))` と書く
  （人手の `−K_2^* − (K_2^* − K_1)` と同じ実数。差の定義 `def_real_difference` の読み）。
- 演算律（`set_and_algebra_notation`）の行（交換律・結合律・分配律・`x − x = 0`）は、一行ずつ `mul_comm`・`mul_assoc`・`ring` などで閉じる。

必要十分版は置かない。主張は具体的な実数の関数 `cosh`・`sinh`・`exp`・`log` の値の等式であり、
鍵の `exp(−2K_2^*) = tanh K_2` は `K_2^*` の定義そのもので、ほどく構造が無い。
-/
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealTwoIsNonzero
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimZeroModeEnergy
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimCoshSinhBasicProperties
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimScalarExpProductAndZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealNegationTimesNegationIsProduct
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealTwiceQuotientByTwoIsOriginal
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealSumOfTwoEqualTermsIsTwice
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealTimesHalfIsQuotientByTwo
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionRealQuotient
import Ising2D.PartitionFunction.TransferMatrixRepresentation.DefinitionSecondDualCouplingConstant
import Ising2D.PartitionFunction.TransferMatrixRepresentation.DefinitionRealLogarithmPositive

namespace Ising2D

/-- **人手本文 `difference_of_trace_bases_via_zero_mode_energy`**:
`K_1, K_2 ∈ ℝ_{>0}` について `2exp(−K_2)cosh K_1 − 2exp(K_2)sinh K_1 = 4cosh K_2·exp(−K_2^*)·sinh(e(0)/2)`
（`K_2^*` は `def_second_dual_coupling_constant`、`e(0) = 2(K_2^* − K_1)` は `def_zero_mode_energy`）。
人手の Step 1〜4 と結びに 1 対 1 の `calc`（対応はファイル冒頭の表）。 -/
theorem difference_of_trace_bases_via_zero_mode_energy (P : IsingParam) :
    2 * Real.exp (-P.K2) * Real.cosh P.K1 - 2 * Real.exp P.K2 * Real.sinh P.K1
      = 4 * Real.cosh P.K2 * Real.exp (-P.K2star) * Real.sinh (zeroModeEnergy P / 2) := by
  -- 準備: `c := cosh K_2, s := sinh K_2, t := tanh K_2, p := exp(K_1), n := exp(−K_1)`
  obtain ⟨c, hcdef⟩ : ∃ c : ℝ, c = Real.cosh P.K2 := ⟨_, rfl⟩
  obtain ⟨s, hsdef⟩ : ∃ s : ℝ, s = Real.sinh P.K2 := ⟨_, rfl⟩
  obtain ⟨t, htdef⟩ : ∃ t : ℝ, t = Real.tanh P.K2 := ⟨_, rfl⟩
  obtain ⟨p, hpdef⟩ : ∃ p : ℝ, p = Real.exp P.K1 := ⟨_, rfl⟩
  obtain ⟨n, hndef⟩ : ∃ n : ℝ, n = Real.exp (-P.K1) := ⟨_, rfl⟩
  -- 準備: `def_positive_coupling_tanh` より `0 < t`
  have ht : 0 < t := by rw [htdef]; exact tanh_pos P.K2_pos
  -- 準備: `cosh_sinh_basic_properties` (1)（`x → K_2`）より `c > 0`、特に `c ≠ 0`
  have hc : c > 0 := by rw [hcdef]; exact (cosh_sinh_basic_properties_1 P.K2).2.2.1
  have hc0 : c ≠ 0 := ne_of_gt hc
  -- Step 1: `exp(−2K_2^*) = t`
  have hstep1 : Real.exp (-2 * P.K2star) = t :=
    calc Real.exp (-2 * P.K2star)
        = Real.exp ((-2) * (-(1 / 2) * Real.log t)) := by
          rw [htdef]; rfl                               -- `def_second_dual_coupling_constant` の `K_2^* = −(1/2)log(tanh K_2)` と `t` の置き方
      _ = Real.exp (((-2) * (-(1 / 2))) * Real.log t) := by
          rw [mul_assoc]                                -- ℝ の乗法の結合律
      _ = Real.exp (1 * Real.log t) := by
          rw [real_negation_times_negation_is_product 2 (1 / 2), real_twice_quotient_by_two_is_original 1]
                                                        -- `(−2)(−1/2) = 2·(1/2) = 1`（`real_negation_times_negation_is_product`、`real_twice_quotient_by_two_is_original`）
      _ = Real.exp (Real.log t) := by
          rw [one_mul]                                  -- `1` は乗法の単位元
      _ = t := real_exp_log_and_log_exp.1 t ht          -- `def_real_logarithm_positive` の `exp(log y) = y`（`y → t`）
  -- Step 2: `ct = s`
  have hstep2 : c * t = s :=
    calc c * t
        = c * (s / c) := by
          rw [htdef, hsdef, hcdef, Real.tanh_eq_sinh_div_cosh]
                                                        -- `def_positive_coupling_tanh` の `tanh K_2 = sinh K_2 / cosh K_2`
      _ = c * (s * c⁻¹) := by
          rw [real_div_eq_mul_inv s c hc0]              -- `def_real_quotient`（`y → s, z → c`）
      _ = s * (c * c⁻¹) := mul_left_comm c s c⁻¹       -- ℝ の乗法の交換律・結合律
      _ = s := by
          rw [mul_inv_cancel₀ hc0, mul_one]             -- `c ≠ 0` の逆元の定義 `cc^{-1} = 1` と乗法の単位元
  -- Step 3: 左辺 `= 2cn − 2sp`
  have hstep3 :
      2 * Real.exp (-P.K2) * Real.cosh P.K1 - 2 * Real.exp P.K2 * Real.sinh P.K1
        = 2 * c * n - 2 * s * p :=
    calc 2 * Real.exp (-P.K2) * Real.cosh P.K1 - 2 * Real.exp P.K2 * Real.sinh P.K1
        = 2 * (c - s) * Real.cosh P.K1 - 2 * (c + s) * Real.sinh P.K1 := by
          rw [hcdef, hsdef, cosh_sub_sinh_eq_exp_neg, cosh_add_sinh_eq_exp]
                                                        -- `cosh_sinh_basic_properties` (1)（`x → K_2`）
      _ = 2 * (c - s) * ((p + n) / 2) - 2 * (c + s) * ((p - n) / 2) := by
          rw [(real_cosh_sinh_eq P.K1).1, (real_cosh_sinh_eq P.K1).2, hpdef, hndef]
                                                        -- `def_cosh_sinh`（`x → K_1`）と `p, n` の置き方
      _ = (c - s) * (p + n) - (c + s) * (p - n) := by
          rw [← real_times_half_is_quotient_by_two (p + n),
            ← real_times_half_is_quotient_by_two (p - n)]
          ring
                                                        -- ℝ の乗法の交換律・結合律と `real_twice_quotient_by_two_is_original` を各項へ
      _ = (c * p + c * n - s * p - s * n) - (c * p - c * n + s * p - s * n) := by
          ring                                          -- ℝ の分配律
      _ = (c * n + c * n) - (s * p + s * p) := by
          ring                                          -- ℝ の加法の交換律・結合律と `x − x = 0`
      _ = 2 * c * n - 2 * s * p := by
          rw [real_sum_of_two_equal_terms_is_twice (c * n),
            real_sum_of_two_equal_terms_is_twice (s * p)]
          ring
  -- Step 4: 右辺 `= 2cn − 2sp`
  have hstep4 :
      4 * Real.cosh P.K2 * Real.exp (-P.K2star) * Real.sinh (zeroModeEnergy P / 2)
        = 2 * c * n - 2 * s * p :=
    calc 4 * Real.cosh P.K2 * Real.exp (-P.K2star) * Real.sinh (zeroModeEnergy P / 2)
        = 4 * c * Real.exp (-P.K2star) * Real.sinh (P.K2star - P.K1) := by
          rw [← hcdef, zeroModeEnergy, mul_div_cancel_left₀ _ real_two_is_nonzero]
                                                        -- `def_zero_mode_energy` の `e(0) = 2(K_2^* − K_1)` と `2b/2 = b`
      _ = 4 * c * Real.exp (-P.K2star)
            * ((Real.exp (P.K2star - P.K1) - Real.exp (-(P.K2star - P.K1))) / 2) := by
          rw [(real_cosh_sinh_eq (P.K2star - P.K1)).2]  -- `def_cosh_sinh`（`x → K_2^* − K_1`）
      _ = 2 * c * (Real.exp (-P.K2star) * Real.exp (P.K2star - P.K1)
            - Real.exp (-P.K2star) * Real.exp (-(P.K2star - P.K1))) := by
          ring                                          -- ℝ で `4 = 2·2` と `2·(b/2) = b`、分配律
      _ = 2 * c * (Real.exp (-P.K2star + (P.K2star - P.K1))
            - Real.exp (-P.K2star + -(P.K2star - P.K1))) := by
          rw [real_scalar_exp_product, real_scalar_exp_product]
                                                        -- `scalar_exp_product`（`K → ℝ`）を 2 つの項へ
      _ = 2 * c * (Real.exp (-P.K1) - Real.exp (-2 * P.K2star + P.K1)) := by
          congr 3 <;> ring                              -- ℝ の加法の交換律・結合律と `x − x = 0` を指数へ
      _ = 2 * c * (Real.exp (-P.K1) - Real.exp (-2 * P.K2star) * Real.exp P.K1) := by
          rw [real_scalar_exp_product (-2 * P.K2star) P.K1]
                                                        -- `scalar_exp_product`（`K → ℝ`、`x → −2K_2^*`、`y → K_1`）を右辺から左辺へ
      _ = 2 * c * (n - t * p) := by
          rw [hstep1, hpdef, hndef]                     -- Step 1 と `p, n` の置き方
      _ = 2 * c * n - 2 * (c * t) * p := by
          ring                                          -- ℝ の分配律と乗法の結合律
      _ = 2 * c * n - 2 * s * p := by
          rw [hstep2]                                   -- Step 2
  -- 結び: Step 3 と Step 4 の右端が等しい
  exact hstep3.trans hstep4.symm

end Ising2D

/-
# 第一の結合定数と双対結合定数の双対関係

対応する人手証明（正本は `structured-latex/notes/blocks_unreached_from_final_theorems.ts`。2026-12-13 に、二つの最終定理の証明が使わないので本文から参照用ノートへ移した）:

* `transfer_matrix_000j_claim_first_dual_coupling_relation`
  （ラベル **`first_dual_coupling_relation`**）

本文でこの主張を引いていたのは記号の一覧 `def_transfer_matrix_symbols`（記号の出典）だけで、どの証明も根拠として引かなかった。

## 人手証明との対応

人手の `K_1^*` は `def_first_dual_coupling_constant` の `-(1/2) log(tanh K_1)` で、Lean では `Kstar K1` である。
人手の証明は `second_dual_coupling_relation` の証明と添字だけが違う同じ計算列なので、
`ClaimSecondDualCouplingRelation.lean` の各計算列の定理を `K_2 → K_1` で引く。

* 分母の非零性: `cosh_sinh_basic_properties` (3) の `cosh K_1 > sinh K_1 > 0` と「ℝ の正の元は零でない」。
* `exp(2K_1^*)=1/tanh K_1`・`exp(-2K_1^*)=tanh K_1`: `exp_two_Kstar_eq_inv_tanh`・`exp_neg_two_Kstar_eq_tanh`
  （`def_positive_coupling_tanh` の `tanh K_1 > 0`、`def_real_logarithm_positive` の `exp(log y)=y`、
  `scalar_exp_product`・`scalar_exp_zero`）。
* `sinh(2K_1^*)=(1/tanh K_1-tanh K_1)/2`: `sinh_two_Kstar_eq_half_inv_tanh_sub_tanh`（`def_cosh_sinh`）。
* `2 sinh K_1 cosh K_1 = sinh(2K_1)`: `sinh_two_eq_two_sinh_mul_cosh`（`def_cosh_sinh`・`scalar_exp_product`）。
* 最後の鎖: `tanh=sinh/cosh`、商の反転、通分、非零因子の消去、`cosh_sinh_basic_properties` (2) の順。

実数の順序は `K_1>0` から分母の非零性を得るためだけに使う。
-/
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.ClaimSecondDualCouplingRelation

namespace Ising2D

/-- **原文 `first_dual_coupling_relation`**:
`K₁>0` かつ `K₁*=-log(tanh K₁)/2` なら `sinh(2K₁)sinh(2K₁*)=1`。 -/
theorem first_dual_coupling_relation {K1 : ℝ} (hK1 : 0 < K1) :
    Real.sinh (2 * K1) * Real.sinh (2 * Kstar K1) = 1 := by
  -- 人手: `cosh_sinh_basic_properties` (3) の `cosh K_1 > sinh K_1 > 0` と「ℝ の正の元は零でない」「ℝ は体である」
  have h3 := cosh_sinh_basic_properties_3 hK1
  have hs : Real.sinh K1 ≠ 0 := ne_of_gt h3.2
  have hc : Real.cosh K1 ≠ 0 := ne_of_gt (h3.2.trans h3.1)
  have hsc : Real.sinh K1 * Real.cosh K1 ≠ 0 := mul_ne_zero hs hc
  calc
    Real.sinh (2 * K1) * Real.sinh (2 * Kstar K1) =
        (2 * Real.sinh K1 * Real.cosh K1) * Real.sinh (2 * Kstar K1) := by
          rw [sinh_two_eq_two_sinh_mul_cosh]          -- 人手: `sinh(2K_1)=2 sinh K_1 cosh K_1`
    _ = (2 * Real.sinh K1 * Real.cosh K1) *
        ((1 / 2 : ℝ) * (1 / Real.tanh K1 - Real.tanh K1)) := by
          rw [sinh_two_Kstar_eq_half_inv_tanh_sub_tanh hK1]
                                                        -- 人手: `sinh(2K_1^*)=(1/tanh K_1-tanh K_1)/2`
    _ = Real.sinh K1 * Real.cosh K1 *
        (1 / Real.tanh K1 - Real.tanh K1) := by ring     -- 人手: `2·(1/2)=1`
    _ = Real.sinh K1 * Real.cosh K1 *
        (1 / (Real.sinh K1 / Real.cosh K1) -
          Real.sinh K1 / Real.cosh K1) := by
            rw [Real.tanh_eq_sinh_div_cosh]             -- 人手: `def_positive_coupling_tanh`
    _ = Real.sinh K1 * Real.cosh K1 *
        (Real.cosh K1 / Real.sinh K1 -
          Real.sinh K1 / Real.cosh K1) := by
            congr 1
            field_simp                                  -- 人手: `sinh K_1 ≠ 0 ∧ cosh K_1 ≠ 0`
    _ = Real.sinh K1 * Real.cosh K1 *
        ((Real.cosh K1 ^ 2 - Real.sinh K1 ^ 2) /
          (Real.sinh K1 * Real.cosh K1)) := by
            congr 1
            field_simp                                  -- 人手: ℝ の分数の通分
    _ = (Real.sinh K1 * Real.cosh K1 *
        (Real.cosh K1 ^ 2 - Real.sinh K1 ^ 2)) /
          (Real.sinh K1 * Real.cosh K1) := by
            rw [mul_div_assoc]
    _ = Real.cosh K1 ^ 2 - Real.sinh K1 ^ 2 := by
      exact mul_div_cancel_left₀
        (Real.cosh K1 ^ 2 - Real.sinh K1 ^ 2) hsc      -- 人手: `sinh K_1 cosh K_1 ≠ 0`
    _ = 1 := cosh_sinh_basic_properties_2 K1          -- 人手: `cosh_sinh_basic_properties` (2)

end Ising2D

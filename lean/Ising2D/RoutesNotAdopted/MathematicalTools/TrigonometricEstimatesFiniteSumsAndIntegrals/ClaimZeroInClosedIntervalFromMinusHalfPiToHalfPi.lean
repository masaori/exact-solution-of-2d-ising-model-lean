/-
# `0 ∈ [-π/2, π/2]`（**具体版**）

参照用: `structured-latex/notes/trigonometry_and_polar_form_replaced_by_imported_properties.ts`。
（`critical_claim_zero_in_closed_interval_from_minus_half_pi_to_half_pi`、ラベル `zero_in_closed_interval_from_minus_half_pi_to_half_pi`）

- 人手の `π`（`arcsin_is_bijection` の `π`。`arcsin_of_one_is_half_pi` により `arcsin(1) = π/2`）は Lean の `Real.pi` で読む
  （`pi_squared_numerical_bounds` の具体版と同じ読み方）。
- `pi_is_positive` の `0 < π` は具体版 `pi_is_positive`（`ClaimPiIsPositive.lean`）を引く。
- 人手の 2 本の鎖（右側の不等号と左側の不等号）を `calc` で 1 行ずつ写す。

必要十分版は置かない。主張は特定の実数 `π` についての大小で、抽象度を上げる対象の構造を持たない。
-/
import Mathlib.Analysis.SpecialFunctions.Trigonometric.Basic
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimPiIsPositive
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealZeroLessThanTwo
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealInverseOfPositiveIsPositive
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealProductOfPositivesIsPositive
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionRealQuotient
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealTwoIsNonzero

namespace Ising2D

/-- **人手 `zero_in_closed_interval_from_minus_half_pi_to_half_pi`**: `0 ∈ [-π/2, π/2]`。 -/
theorem zero_in_closed_interval_from_minus_half_pi_to_half_pi :
    (0 : ℝ) ∈ Set.Icc (-(Real.pi / 2)) (Real.pi / 2) := by
  -- 準備: `real_zero_less_than_two` の `0 < 2` に `real_inverse_of_positive_is_positive`（`a → 2`）を当てて `0 < 2^{-1}`
  have hinv2 : 0 < (2 : ℝ)⁻¹ := real_inverse_of_positive_is_positive 2 real_zero_less_than_two
  -- 主張の右側の不等号の鎖
  have hhalf : 0 < Real.pi / 2 :=
    calc (0 : ℝ)
        < Real.pi * (2 : ℝ)⁻¹ :=
          real_product_of_positives_is_positive _ _ pi_is_positive hinv2
                                  -- `pi_is_positive` の `0 < π` と準備の `0 < 2^{-1}`、正の数どうしの積は正
      _ = Real.pi / 2 := (real_div_eq_mul_inv Real.pi 2 real_two_is_nonzero).symm
                                  -- `def_real_quotient`（`y → π, z → 2`）を右辺から左辺へ
  -- 主張の左側の不等号の鎖
  have hneg : -(Real.pi / 2) < 0 :=
    calc -(Real.pi / 2)
        = -(Real.pi / 2) + 0 := (add_zero _).symm
                                  -- `0` は ℝ の加法の単位元 `x + 0 = x`（`x → -π/2`）を右辺から左辺へ
      _ < -(Real.pi / 2) + Real.pi / 2 := add_lt_add_right hhalf _
                                  -- 上の `0 < π/2` と、ℝ の順序と加法の両立（`c → -π/2`）
      _ = Real.pi / 2 + -(Real.pi / 2) := add_comm _ _
                                  -- ℝ の加法の可換律（`a → -π/2, b → π/2`）
      _ = 0 := add_neg_cancel _   -- `def_real_difference` の加法の逆元 `z + (-z) = 0`（`z → π/2`）
  -- 狭義の不等号は等号を含まない不等号を含意する
  exact ⟨hneg.le, hhalf.le⟩

end Ising2D

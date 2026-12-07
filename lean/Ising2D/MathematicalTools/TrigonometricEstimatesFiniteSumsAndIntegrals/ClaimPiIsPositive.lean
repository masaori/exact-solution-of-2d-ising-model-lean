/-
# `0 < π`（具体版）

正本: `structured-latex/content/000_calculation_formulae_10_19.ts`
（`calc_formulae_claim_pi_is_positive`、ラベル **`pi_is_positive`**）

- 人手の `π`（`arcsin_is_bijection` の `π`。`arcsin_of_one_is_half_pi` により `arcsin(1) = π/2`）は Lean の `Real.pi` で、
  人手の `arcsin` は `Real.arcsin` で読む。mathlib の `Real.pi_pos` は使わない。
- 人手の準備の 2 本の鎖（`arcsin(-1) = -π/2` と `-π/2 < π/2`）と本体の 3 行を `calc` で 1 行ずつ写す。

必要十分版は置かない。主張は特定の実数 `π` の符号で、抽象度を上げる対象の構造を持たない。
-/
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimArcsinOfOneIsHalfPi

namespace Ising2D

/-- **人手 `pi_is_positive`**: `0 < π`。 -/
theorem pi_is_positive : 0 < Real.pi := by
  have hm1 : (-1 : ℝ) ∈ Set.Icc (-1 : ℝ) 1 := ⟨le_rfl, by norm_num⟩
  have hp1 : (1 : ℝ) ∈ Set.Icc (-1 : ℝ) 1 := ⟨by norm_num, le_rfl⟩
  -- 準備の第一の鎖
  have harc : Real.arcsin (-1) = -(Real.pi / 2) :=
    calc Real.arcsin (-1)
        = -Real.arcsin (-(-1)) :=
          real_arcsin_of_negative (-1) le_rfl (by norm_num)   -- `def_arcsin` の第二の式の `y' → -1`
      _ = -Real.arcsin 1 := by rw [neg_neg]                   -- ℝ で `-(-a) = a` の `a → 1`
      _ = -(Real.pi / 2) := by rw [arcsin_of_one_is_half_pi]  -- `arcsin_of_one_is_half_pi`
  -- 準備の第二の鎖
  have hlt : -(Real.pi / 2) < Real.pi / 2 :=
    calc -(Real.pi / 2)
        = Real.arcsin (-1) := harc.symm                       -- 上の `arcsin(-1)` の鎖
      _ < Real.arcsin 1 :=                                    -- `-1 < 1` と `arcsin_is_bijection` の狭義単調増加
          arcsin_is_bijection.2.1 (-1) hm1 1 hp1 (by norm_num)
      _ = Real.pi / 2 := arcsin_of_one_is_half_pi             -- `arcsin_of_one_is_half_pi`
  -- 本体
  calc (0 : ℝ)
      = -(Real.pi / 2) + Real.pi / 2 := (neg_add_cancel _).symm      -- ℝ で `-a + a = 0` の `a → π/2`
    _ < Real.pi / 2 + Real.pi / 2 := (add_lt_add_iff_right _).2 hlt        -- 順序と加法の両立の `c → π/2`
    _ = Real.pi := add_halves Real.pi                               -- ℝ で `a/2 + a/2 = a` の `a → π`

end Ising2D

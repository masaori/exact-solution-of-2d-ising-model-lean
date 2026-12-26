/-
# 非負実数の平方根の存在と一意性（具体版）

正本: `structured-latex/content/000_calculation_formulae_00_09.ts`
（`calc_formulae_000c_claim_sqrt_nonnegative_existence_uniqueness`、ラベル **`sqrt_nonnegative_existence_uniqueness`**）

## 人手証明との対応

| 人手 | Lean |
| --- | --- |
| 一意性の `x = 0` の場合（`y_1^2 = x = 0` の 2 行と、`ℝ` は整域なので `y_1 = 0`。`y_2` も同じ） | `huniq` の `x = 0` の節の `e₁`・`e₂` と `pow_eq_zero_iff` |
| 一意性の `x > 0` の場合（`y_1 = 0` なら `x = y_1^2 = 0^2 = 0` の 3 行で矛盾、`y_1^2 = x = y_2^2` の 2 行と `positive_real_square_injective`） | `huniq` の `x > 0` の節の `hpos` の `calc` と `e`、`positive_real_square_injective` |
| 存在の `x = 0` の場合（`y := 0` と `0^2 = 0 = x` の 3 行） | `hex` の `x = 0` の節の `calc` |
| `S := {s ∈ ℝ_{≥0} ∣ s^2 ≤ x}`、`0 ∈ S` の 2 行 | `S`・`h0S` |
| `1 + x` が `S` の上界（`s > 1` の 1 行と `s^2 = s·s > (1+x)·1 = 1+x > x` の 4 行） | `hbdd` の `calc` |
| 上限性質で `y := sup S`、`0 ∈ S` から `y ≥ 0` | `y := sSup S`、`real_supremum_is_least_upper_bound`（`set_and_algebra_notation`） |
| 三分律 | `lt_trichotomy` |
| (a) `y^2 < x`: `ε := min{1, (x−y^2)/(2y+1)}`、`ε^2 ≤ ε` の 3 行、`(y+ε)^2 ≤ x` の 6 行、`y + ε ∈ S` が上界であることに矛盾 | (a) の節の `ε`・`hεsq`・`hmem` の `calc`、`hupper` |
| (b) `y^2 > x`: `y^2 > 0`・`y > 0` の 2 行、`δ := (y^2−x)/(2y)`、`δ < y` の 4 行、`(y−δ)^2 ≥ x` の 5 行、`y − δ` が上界であることと最小上界であることの矛盾 | (b) の節の `hy2pos`・`hypos`・`δ`・`hδy`・`hsq` の `calc`、`hleast` |

- 人手の `ℝ` の上限性質（完備性）は `real_supremum_is_least_upper_bound`（`set_and_algebra_notation`）で読む。
  人手が完備性へ移行するのは存在の段だけで、一意性は順序体の代数だけで示す（`ℝ` の非可算性への移行は存在の段のこの二本に限る）。
- 人手の二乗は `def_power_of_real_number` の冪（`m = 2`）で Lean の `^ 2`、積へ開く行は `square_of_real_number_is_product`。
- 人手の「分配律」「約分」「加法の結合性と逆元」の行は、`ℝ` の四則（`ring`・`mul_div_cancel_left₀`）で一行ずつ受ける。
- 主張の「`y` がただ一つ存在する」は Lean の `∃! y, 0 ≤ y ∧ y ^ 2 = x` である。

必要十分版は置かない。存在は `ℝ` の上限性質を本質的に使い（`ℚ` では成り立たないことを人手が書く）、一意性は
`positive_real_square_injective`（必要十分版あり）を当てるだけなので、この主張に固有の、抽象度を上げて確かめる構造が無い。
-/
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionSetAndAlgebraNotation
import Mathlib.Tactic.Ring
import Mathlib.Tactic.Linarith
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimPositiveRealSquareInjective
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimSquareOfRealNumberIsProduct
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealZeroLessThanOne
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealInverseOfPositiveIsPositive

namespace Ising2D

/-- **人手 `sqrt_nonnegative_existence_uniqueness`**: `x ∈ ℝ_{≥0}` について、`y ∈ ℝ_{≥0} ∧ y^2 = x` を満たす `y` がただ一つ存在する。 -/
theorem sqrt_nonnegative_existence_uniqueness (x : ℝ) (hx : 0 ≤ x) :
    ∃! y : ℝ, 0 ≤ y ∧ y ^ 2 = x := by
  -- 一意性
  have huniq : ∀ y₁ y₂ : ℝ, (0 ≤ y₁ ∧ y₁ ^ 2 = x) → (0 ≤ y₂ ∧ y₂ ^ 2 = x) → y₁ = y₂ := by
    intro y₁ y₂ h₁ h₂
    rcases hx.eq_or_lt with hx0 | hxpos
    · -- `x = 0` のとき
      have e₁ : y₁ ^ 2 = 0 :=
        calc y₁ ^ 2
            = x := h₁.2                                                        -- `y_1` の仮定
          _ = 0 := hx0.symm                                                    -- いまの場合分け
      have e₂ : y₂ ^ 2 = 0 :=
        calc y₂ ^ 2
            = x := h₂.2                                                        -- `y_2` の仮定
          _ = 0 := hx0.symm                                                    -- いまの場合分け
      -- `ℝ` は整域だから `y_1 = 0`、`y_2 = 0`
      rw [(pow_eq_zero_iff two_ne_zero).1 e₁, (pow_eq_zero_iff two_ne_zero).1 e₂]
    · -- `x > 0` のとき。まず `y > 0`
      have hpos : ∀ y : ℝ, (0 ≤ y ∧ y ^ 2 = x) → 0 < y := by
        intro y h
        rcases h.1.eq_or_lt with hy0 | hy
        · -- `y = 0` と仮定する
          have hx' : x = 0 :=
            calc x
                = y ^ 2 := h.2.symm                                            -- `y` の仮定
              _ = 0 ^ 2 := by rw [← hy0]                                       -- 仮定 `y = 0`
              _ = 0 := zero_pow two_ne_zero                                    -- `0` の冪
          exact absurd hx' hxpos.ne'                                           -- `x > 0` に矛盾する
        · exact hy
      have e : y₁ ^ 2 = y₂ ^ 2 :=
        calc y₁ ^ 2
            = x := h₁.2                                                        -- `y_1` の仮定
          _ = y₂ ^ 2 := h₂.2.symm                                              -- `y_2` の仮定
      exact (positive_real_square_injective (hpos y₁ h₁) (hpos y₂ h₂)).1 e     -- `positive_real_square_injective`
  -- 存在
  have hex : ∃ y : ℝ, 0 ≤ y ∧ y ^ 2 = x := by
    rcases hx.eq_or_lt with hx0 | hxpos
    · -- `x = 0` のとき `y := 0`
      refine ⟨0, le_refl 0, ?_⟩
      calc (0 : ℝ) ^ 2
          = 0 := zero_pow two_ne_zero                                          -- `0` の冪
        _ = x := hx0                                                           -- いまの場合分け
    · -- `x > 0` のとき
      let S : Set ℝ := {s | 0 ≤ s ∧ s ^ 2 ≤ x}
      have h0S : (0 : ℝ) ∈ S := by
        refine ⟨le_refl 0, ?_⟩
        calc (0 : ℝ) ^ 2
            = 0 := zero_pow two_ne_zero                                        -- `0` の冪
          _ ≤ x := hx                                                          -- `x ∈ ℝ_{≥0}`
      -- `1 + x` は `S` の上界
      have hbdd : BddAbove S := by
        refine ⟨1 + x, fun s hs => ?_⟩
        by_contra hgt
        have hgt' : 1 + x < s := lt_of_not_ge hgt                              -- `s > 1 + x` と仮定する
        have h1x : 1 < 1 + x := by linarith                                    -- `1 + x > 1` は `x > 0` による
        have hs1 : 1 < s := lt_trans h1x hgt'                                  -- `ℝ` の順序の推移律
        have hsq : x < s ^ 2 :=
          calc s ^ 2
              = s * s := square_of_real_number_is_product s                    -- `square_of_real_number_is_product`（`r → s`）
            _ > (1 + x) * 1 :=
                mul_lt_mul hgt' hs1.le real_zero_less_than_one (by linarith)               -- `s > 1 + x > 0` と `s > 1 > 0`、順序体の乗法の単調性
            _ = 1 + x := mul_one (1 + x)                                       -- `1` は乗法の単位元
            _ > x := by linarith                                               -- `1 > 0`
        exact absurd hs.2 (not_le.mpr hsq)                                     -- `s^2 ≤ x` に矛盾する
      -- `ℝ` の上限性質により `y := sup S` が定まる
      have hne : S.Nonempty := ⟨0, h0S⟩
      let y : ℝ := sSup S
      obtain ⟨hupper, hleast⟩ := real_supremum_is_least_upper_bound S hne hbdd   -- `ℝ` の完備性（`set_and_algebra_notation`）
      have hy0 : 0 ≤ y := hupper 0 h0S                                           -- `0 ∈ S`
      refine ⟨y, hy0, ?_⟩
      rcases lt_trichotomy (y ^ 2) x with hlt | heq | hgt
      · -- (a) `y^2 < x` と仮定する
        exfalso
        have h2y1 : 0 < 2 * y + 1 := by linarith
        let ε : ℝ := min 1 ((x - y ^ 2) / (2 * y + 1))
        have hεpos : 0 < ε := lt_min real_zero_less_than_one (div_real_pos (by linarith) h2y1)
        have hε1 : ε ≤ 1 := min_le_left _ _
        have hε2 : ε ≤ (x - y ^ 2) / (2 * y + 1) := min_le_right _ _
        have hεsq : ε ^ 2 ≤ ε :=
          calc ε ^ 2
              = ε * ε := square_of_real_number_is_product ε                    -- `square_of_real_number_is_product`（`r → ε`）
            _ ≤ 1 * ε := mul_le_mul_of_nonneg_right hε1 hεpos.le               -- `ε ≤ 1`, `ε > 0`、順序体の乗法の単調性
            _ = ε := one_mul ε                                                 -- `1` は乗法の単位元
        have hmem : y + ε ∈ S := by
          refine ⟨by linarith, ?_⟩
          calc (y + ε) ^ 2
              = y ^ 2 + 2 * y * ε + ε ^ 2 := by ring                           -- 分配律
            _ ≤ y ^ 2 + 2 * y * ε + ε := by linarith                           -- `ε^2 ≤ ε`
            _ = y ^ 2 + (2 * y + 1) * ε := by ring                             -- 分配律
            _ ≤ y ^ 2 + (2 * y + 1) * ((x - y ^ 2) / (2 * y + 1)) :=
                add_le_add_right (mul_le_mul_of_nonneg_left hε2 h2y1.le) _     -- `ε ≤ (x−y^2)/(2y+1)`, `2y+1 > 0`
            _ = y ^ 2 + (x - y ^ 2) := by rw [mul_div_assoc', mul_div_cancel_left₀ _ h2y1.ne'] -- `2y+1 ≠ 0` による約分
            _ = x := by ring                                                   -- `ℝ` の加法の結合性と逆元
        have hle : y + ε ≤ y := hupper _ hmem                                  -- `y` は `S` の上界
        linarith                                                               -- `y + ε > y` に矛盾する
      · exact heq
      · -- (b) `y^2 > x` と仮定する
        exfalso
        have hy2pos : 0 < y ^ 2 := lt_trans hxpos hgt                          -- `ℝ` の順序の推移律
        have hypos : 0 < y := by                                               -- `y ≥ 0` と正実数の二乗の単射性
          rcases hy0.eq_or_lt with h | h
          · rw [← h, zero_pow two_ne_zero] at hy2pos
            exact absurd hy2pos (lt_irrefl 0)
          · exact h
        have h2y : 0 < 2 * y := by linarith
        let δ : ℝ := (y ^ 2 - x) / (2 * y)
        have hδpos : 0 < δ := div_real_pos (by linarith) h2y
        have hδy : δ < y :=
          calc δ
              = (y ^ 2 - x) / (2 * y) := rfl                                   -- `δ` の定め方
            _ < y ^ 2 / (2 * y) := div_lt_div_of_pos_right (by linarith) h2y   -- `y^2 − x < y^2` と `2y > 0`
            _ = y / 2 := by field_simp                                         -- `y ≠ 0` による約分
            _ < y := by linarith                                               -- `y > 0`
        have hyδ : 0 < y - δ := by linarith
        have hsq : x ≤ (y - δ) ^ 2 :=
          calc (y - δ) ^ 2
              = y ^ 2 - 2 * y * δ + δ ^ 2 := by ring                           -- 分配律
            _ ≥ y ^ 2 - 2 * y * δ := by nlinarith [sq_nonneg δ]                -- `δ^2 ≥ 0`
            _ = y ^ 2 - 2 * y * ((y ^ 2 - x) / (2 * y)) := rfl                 -- `δ` の定め方
            _ = y ^ 2 - (y ^ 2 - x) := by rw [mul_div_assoc', mul_div_cancel_left₀ _ h2y.ne'] -- `2y ≠ 0` による約分
            _ = x := by ring                                                   -- `ℝ` の加法の結合性と逆元
        -- `y − δ` は `S` の上界
        have hub : ∀ s ∈ S, s ≤ y - δ := by
          intro s hs
          by_contra hgt'
          have hlt' : y - δ < s := lt_of_not_ge hgt'
          have : (y - δ) ^ 2 < s ^ 2 := by nlinarith                           -- 正の数どうしの乗法の単調性
          linarith [hs.2]                                                      -- `s^2 ≤ x ≤ (y−δ)^2` に矛盾する
        have hle : y ≤ y - δ := hleast _ hub                                   -- `sup S` は最小の上界
        linarith                                                               -- `y − δ < y` に矛盾する
  -- 存在と一意性を合わせる
  obtain ⟨y, hy⟩ := hex
  exact ⟨y, hy, fun y' hy' => huniq y' y hy' hy⟩

end Ising2D

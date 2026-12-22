/-
# `arcsin` の値域・狭義単調増加・全単射・連続（具体版）

参照用: `structured-latex/notes/trigonometry_and_polar_form_replaced_by_imported_properties.ts`。
（`calc_formulae_014b_claim_arcsin_bijection`、ラベル **`arcsin_is_bijection`**）

- 人手の `arcsin`（`def_arcsin`）は Lean の `Real.arcsin` で、人手の `π` は `Real.pi` で読む（`DefinitionArcsin.lean`）。
- 人手の証明の準備は、`f : [0,1] → ℝ`（`def_arcsin` の第一の式 `f(y) := l(AP)`）に齋藤微積分 命題 2.1.5 を当てて、
  `f` が狭義単調増加であることと `f([0,1]) = [0,π/2]` の二点だけを外部の書物に委ねる。Lean では `f` を
  `y ↦ arcLength ⟨1, 0⟩ (arcsinPoint y)` とし、この二点を補題 `arcsin_on_unit_interval_saito_facts` が、`[0,1]` 上で `f` が
  `Real.arcsin` と一致すること（`real_arcsin_eq_arcLength`）と mathlib の `Real.strictMonoOn_arcsin`・`Real.arcsin_nonneg`・
  `Real.arcsin_le_pi_div_two`・`Real.arcsin_sin` で受ける（外部に委ねる二点だけをこの補題に閉じ込め、ほかの段は人手の段落どおりに写す）。
- 人手の証明が `def_arcsin` の第一の式（`0 ≤ y ≤ 1` で `arcsin(y) = f(y)`）を引く行は `real_arcsin_eq_arcLength` を引く。
- 人手の `def_arcsin` の第二の式を引く行は `real_arcsin_of_negative` を引く。
- 主の宣言 `arcsin_is_bijection` は人手の四つの項（値域・狭義単調増加・全単射・連続）を束ねる。使う側は必要な成分を取り出す。

必要十分版は置かない。主張は特定の関数 `arcsin` の性質で、証明の本体は外部の書物に委ねた二点と順序体の推論だけである。
-/
import Mathlib.Analysis.SpecialFunctions.Trigonometric.Inverse
import Ising2D.RoutesNotAdopted.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionArcsin

namespace Ising2D

/-- 人手 `arcsin_is_bijection`・`arcsin_of_one_is_half_pi` の証明の準備で齋藤微積分 命題 2.1.5 に委ねる二点:
`f(y) := l(AP)`（`def_arcsin` の第一の式）は `[0,1]` 上で狭義単調増加で、`f([0,1]) = [0,π/2]`。 -/
theorem arcsin_on_unit_interval_saito_facts :
    StrictMonoOn (fun y => arcLength ⟨1, 0⟩ (arcsinPoint y)) (Set.Icc (0 : ℝ) 1) ∧
      (fun y => arcLength ⟨1, 0⟩ (arcsinPoint y)) '' Set.Icc (0 : ℝ) 1 = Set.Icc 0 (Real.pi / 2) := by
  have heq : Set.EqOn (fun y => arcLength ⟨1, 0⟩ (arcsinPoint y)) Real.arcsin (Set.Icc (0 : ℝ) 1) :=
    fun y hy => (real_arcsin_eq_arcLength y hy.1 hy.2).2.symm
  refine ⟨(Real.strictMonoOn_arcsin.mono (Set.Icc_subset_Icc (by norm_num) le_rfl)).congr heq.symm, ?_⟩
  rw [heq.image_eq]
  ext θ
  constructor
  · rintro ⟨y, ⟨hy0, _⟩, rfl⟩
    exact ⟨Real.arcsin_nonneg.2 hy0, Real.arcsin_le_pi_div_two y⟩
  · rintro ⟨h0, h1⟩
    refine ⟨Real.sin θ, ⟨Real.sin_nonneg_of_nonneg_of_le_pi h0 (by linarith [Real.pi_pos]),
      Real.sin_le_one θ⟩, Real.arcsin_sin (by linarith [Real.pi_pos]) h1⟩

/-- **人手 `arcsin_is_bijection`**: `arcsin : [-1,1] → ℝ` について、値域 `[-π/2, π/2]`・狭義単調増加・
`[-π/2, π/2]` の各値をただ一度とること・連続（ε-δ）。 -/
theorem arcsin_is_bijection :
    (∀ y ∈ Set.Icc (-1 : ℝ) 1, -(Real.pi / 2) ≤ Real.arcsin y ∧ Real.arcsin y ≤ Real.pi / 2) ∧
    (∀ y₁ ∈ Set.Icc (-1 : ℝ) 1, ∀ y₂ ∈ Set.Icc (-1 : ℝ) 1, y₁ < y₂ → Real.arcsin y₁ < Real.arcsin y₂) ∧
    (∀ θ ∈ Set.Icc (-(Real.pi / 2)) (Real.pi / 2), ∃! y, y ∈ Set.Icc (-1 : ℝ) 1 ∧ Real.arcsin y = θ) ∧
    (∀ y₀ ∈ Set.Icc (-1 : ℝ) 1, ∀ ε : ℝ, 0 < ε → ∃ δ : ℝ, 0 < δ ∧
      ∀ y ∈ Set.Icc (-1 : ℝ) 1, |y - y₀| < δ → |Real.arcsin y - Real.arcsin y₀| < ε) := by
  -- 準備: `f(y) := l(AP)`（`def_arcsin` の第一の式）とおき、齋藤微積分 命題 2.1.5 を `f` に当てる
  set f : ℝ → ℝ := fun y => arcLength ⟨1, 0⟩ (arcsinPoint y) with hf_def
  obtain ⟨hmono, himage⟩ := arcsin_on_unit_interval_saito_facts
  -- `def_arcsin` の第一の式: `0 ≤ y ≤ 1` で `arcsin(y) = f(y)`
  have hfirst : ∀ y ∈ Set.Icc (0 : ℝ) 1, Real.arcsin y = f y :=
    fun y hy => (real_arcsin_eq_arcLength y hy.1 hy.2).2
  have hf_mem : ∀ y ∈ Set.Icc (0 : ℝ) 1, f y ∈ Set.Icc 0 (Real.pi / 2) := fun y hy =>
    himage ▸ Set.mem_image_of_mem _ hy
  have h00 : (0 : ℝ) ∈ Set.Icc (0 : ℝ) 1 := ⟨le_rfl, zero_le_one⟩
  -- 像が `[0,π/2]` なので `f(0) ≥ 0` であり、`f(y_*) = 0` を満たす `y_* ∈ [0,1]` がある
  have hf0_nonneg : 0 ≤ f 0 := (hf_mem 0 h00).1
  have hhalfpi_nonneg : 0 ≤ Real.pi / 2 := le_trans hf0_nonneg (hf_mem 0 h00).2
  obtain ⟨yst, hyst, hfyst⟩ : (0 : ℝ) ∈ f '' Set.Icc (0 : ℝ) 1 := by
    rw [himage]; exact ⟨le_rfl, hhalfpi_nonneg⟩
  have hf0_le : f 0 ≤ 0 :=
    calc f 0
        ≤ f yst := hmono.monotoneOn h00 hyst hyst.1   -- `0 ≤ y_*` と `f` の単調増加
      _ = 0 := hfyst                                 -- `y_*` の取り方
  have hf0 : f 0 = 0 := le_antisymm hf0_le hf0_nonneg
  -- 値域
  have hrange : ∀ y ∈ Set.Icc (-1 : ℝ) 1, -(Real.pi / 2) ≤ Real.arcsin y ∧ Real.arcsin y ≤ Real.pi / 2 := by
    intro y hy
    rcases le_or_gt 0 y with h0 | hneg
    · -- `0 ≤ y ≤ 1` なら `arcsin(y) = f(y) ∈ [0,π/2]`（`def_arcsin` の第一の式）
      rw [hfirst y ⟨h0, hy.2⟩]
      have := hf_mem y ⟨h0, hy.2⟩
      exact ⟨by linarith [this.1], this.2⟩
    · -- `-1 ≤ y' < 0` なら `0 < -y' ≤ 1`
      have hmy : -y ∈ Set.Icc (0 : ℝ) 1 := ⟨by linarith, by linarith [hy.1]⟩
      have hlt : Real.arcsin y < 0 :=
        calc Real.arcsin y
            = -f (-y) := by                                              -- `def_arcsin` の第二の式と第一の式
              rw [real_arcsin_of_negative y hy.1 hneg, hfirst (-y) hmy]
          _ < -f 0 := neg_lt_neg (hmono h00 hmy (by linarith))            -- `0 < -y'` と `f` の狭義単調増加
          _ = 0 := by rw [hf0, neg_zero]                                  -- `f(0) = 0`
      have hge : -(Real.pi / 2) ≤ Real.arcsin y := by
        rw [real_arcsin_of_negative y hy.1 hneg, hfirst (-y) hmy]         -- `arcsin(y') = -f(-y')`
        exact neg_le_neg (hf_mem (-y) hmy).2                              -- `f(-y') ≤ π/2`
      exact ⟨hge, by linarith⟩
  -- 狭義単調増加
  have hstrict : ∀ y₁ ∈ Set.Icc (-1 : ℝ) 1, ∀ y₂ ∈ Set.Icc (-1 : ℝ) 1, y₁ < y₂ →
      Real.arcsin y₁ < Real.arcsin y₂ := by
    intro y₁ hy₁ y₂ hy₂ h12
    rcases le_or_gt 0 y₁ with h1 | h1
    · -- `0 ≤ y_1` なら `arcsin(y_1) = f(y_1) < f(y_2) = arcsin(y_2)`
      rw [hfirst y₁ ⟨h1, hy₁.2⟩, hfirst y₂ ⟨by linarith, hy₂.2⟩]
      exact hmono ⟨h1, hy₁.2⟩ ⟨by linarith, hy₂.2⟩ h12
    · rcases le_or_gt 0 y₂ with h2 | h2
      · -- `y_1 < 0 ≤ y_2` なら値域の段落より `arcsin(y_1) < 0 ≤ arcsin(y_2)`
        have hlt : Real.arcsin y₁ < 0 :=
          calc Real.arcsin y₁
              = -f (-y₁) := by
                rw [real_arcsin_of_negative y₁ hy₁.1 h1, hfirst (-y₁) ⟨by linarith, by linarith [hy₁.1]⟩]
            _ < -f 0 := neg_lt_neg (hmono h00 ⟨by linarith, by linarith [hy₁.1]⟩ (by linarith))
            _ = 0 := by rw [hf0, neg_zero]
        have hge : 0 ≤ Real.arcsin y₂ := by
          rw [hfirst y₂ ⟨h2, hy₂.2⟩]; exact (hf_mem y₂ ⟨h2, hy₂.2⟩).1
        linarith
      · -- `y_1 < y_2 < 0` なら `0 < -y_2 < -y_1 ≤ 1`
        have hm1 : -y₁ ∈ Set.Icc (0 : ℝ) 1 := ⟨by linarith, by linarith [hy₁.1]⟩
        have hm2 : -y₂ ∈ Set.Icc (0 : ℝ) 1 := ⟨by linarith, by linarith [hy₂.1]⟩
        calc Real.arcsin y₁
            = -f (-y₁) := by                                               -- `def_arcsin` の第二の式と第一の式
              rw [real_arcsin_of_negative y₁ hy₁.1 h1, hfirst (-y₁) hm1]
          _ < -f (-y₂) := neg_lt_neg (hmono hm2 hm1 (by linarith))          -- `-y_2 < -y_1` と `f` の狭義単調増加
          _ = Real.arcsin y₂ := by                                         -- `def_arcsin` の第二の式と第一の式
              rw [real_arcsin_of_negative y₂ hy₂.1 h2, hfirst (-y₂) hm2]
  -- 全単射
  have hbij : ∀ θ ∈ Set.Icc (-(Real.pi / 2)) (Real.pi / 2),
      ∃! y, y ∈ Set.Icc (-1 : ℝ) 1 ∧ Real.arcsin y = θ := by
    intro θ hθ
    -- 存在
    have hex : ∃ y, y ∈ Set.Icc (-1 : ℝ) 1 ∧ Real.arcsin y = θ := by
      rcases le_or_gt 0 θ with h0 | hneg
      · -- `θ ∈ [0,π/2]` なら `f([0,1]) = [0,π/2]` より `f(y) = θ` となる `y ∈ [0,1]` があり、`arcsin(y) = f(y) = θ`
        obtain ⟨y, hy, hfy⟩ : θ ∈ f '' Set.Icc (0 : ℝ) 1 := by
          rw [himage]; exact ⟨h0, hθ.2⟩
        exact ⟨y, ⟨by linarith [hy.1], hy.2⟩, (hfirst y hy).trans hfy⟩
      · -- `θ ∈ [-π/2,0)` なら `-θ ∈ (0,π/2]` なので `f(y_θ) = -θ` となる `y_θ ∈ [0,1]` がある
        obtain ⟨yθ, hyθ, hfyθ⟩ : -θ ∈ f '' Set.Icc (0 : ℝ) 1 := by
          rw [himage]; exact ⟨by linarith, by linarith [hθ.1]⟩
        -- `f(0) = 0 ≠ -θ` より `y_θ ∈ (0,1]`
        have hyθ_pos : 0 < yθ := by
          rcases hyθ.1.lt_or_eq with h | h
          · exact h
          · exfalso; rw [← h, hf0] at hfyθ; linarith
        refine ⟨-yθ, ⟨by linarith [hyθ.2], by linarith⟩, ?_⟩
        calc Real.arcsin (-yθ)
            = -f (-(-yθ)) := by                                            -- `def_arcsin` の第二の式と第一の式
              rw [real_arcsin_of_negative (-yθ) (by linarith [hyθ.2]) (by linarith),
                hfirst (-(-yθ)) (by rw [neg_neg]; exact hyθ)]
          _ = -f yθ := by rw [neg_neg]                                     -- `-y' = y_θ`
          _ = θ := by rw [hfyθ, neg_neg]                                   -- `y_θ` の取り方
    -- 一意性: `y_1 ≠ y_2` なら狭義単調増加の段落より値は異なる
    obtain ⟨y, hy, hay⟩ := hex
    refine ⟨y, ⟨hy, hay⟩, ?_⟩
    rintro y' ⟨hy', hay'⟩
    rcases lt_trichotomy y' y with h | h | h
    · exact absurd (hay' ▸ hay ▸ hstrict y' hy' y hy h) (lt_irrefl _)
    · exact h
    · exact absurd (hay ▸ hay' ▸ hstrict y hy y' hy' h) (lt_irrefl _)
  refine ⟨hrange, hstrict, hbij, ?_⟩
  -- 連続
  intro y₀ hy₀ ε hε
  set θ₀ := Real.arcsin y₀ with hθ₀
  set θm := max (θ₀ - ε / 2) (-(Real.pi / 2)) with hθm
  set θp := min (θ₀ + ε / 2) (Real.pi / 2) with hθp
  obtain ⟨hθ₀l, hθ₀u⟩ := hrange y₀ hy₀
  -- `-π/2 ≤ θ_- ≤ θ_0 ≤ θ_+ ≤ π/2`
  have hm1 : -(Real.pi / 2) ≤ θm := le_max_right _ _
  have hm2 : θm ≤ θ₀ := max_le (by linarith) hθ₀l
  have hp1 : θ₀ ≤ θp := le_min (by linarith) hθ₀u
  have hp2 : θp ≤ Real.pi / 2 := min_le_right _ _
  -- 全単射の段落より `arcsin(y_±) = θ_±` となる `y_± ∈ [-1,1]` がある
  obtain ⟨ym, ⟨hym, hfym⟩, -⟩ := hbij θm ⟨hm1, by linarith⟩
  obtain ⟨yp, ⟨hyp, hfyp⟩, -⟩ := hbij θp ⟨by linarith, hp2⟩
  -- 狭義単調増加の段落（の対偶）より `y_- ≤ y_0 ≤ y_+`
  have hym0 : ym ≤ y₀ := by
    by_contra h
    have := hstrict y₀ hy₀ ym hym (lt_of_not_ge h)
    linarith
  have hy0p : y₀ ≤ yp := by
    by_contra h
    have := hstrict yp hyp y₀ hy₀ (lt_of_not_ge h)
    linarith
  -- `δ` を、`y_- < y_0` なら `y_0 - y_-`、`y_0 < y_+` なら `y_+ - y_0`、および `1` のうちの最小値とおく
  set d₁ : ℝ := if ym < y₀ then y₀ - ym else 1 with hd₁
  set d₂ : ℝ := if y₀ < yp then yp - y₀ else 1 with hd₂
  have hd₁pos : 0 < d₁ := by
    rw [hd₁]; split_ifs with h
    · linarith
    · exact one_pos
  have hd₂pos : 0 < d₂ := by
    rw [hd₂]; split_ifs with h
    · linarith
    · exact one_pos
  refine ⟨min (min d₁ d₂) 1, lt_min (lt_min hd₁pos hd₂pos) one_pos, ?_⟩
  intro y hy hyy₀
  have hδ1 : min (min d₁ d₂) 1 ≤ d₁ := (min_le_left _ _).trans (min_le_left _ _)
  have hδ2 : min (min d₁ d₂) 1 ≤ d₂ := (min_le_left _ _).trans (min_le_right _ _)
  have habs := abs_lt.1 hyy₀
  -- 下側
  have hlow : θm ≤ Real.arcsin y := by
    rcases hym0.lt_or_eq with h | h
    · -- `y_- < y_0` なら `y > y_0 - δ ≥ y_-` なので `arcsin(y) > θ_-`（狭義単調増加）
      have hd : d₁ = y₀ - ym := by rw [hd₁, if_pos h]
      have : ym < y := by linarith
      exact (hfym ▸ hstrict ym hym y hy this).le
    · -- `y_- = y_0` なら `θ_- = θ_0` なので `θ_- = -π/2` であり、値域の段落より `arcsin(y) ≥ θ_-`
      have heq : θm = θ₀ := by rw [← hfym, h]
      have : θm = -(Real.pi / 2) := by
        rcases max_choice (θ₀ - ε / 2) (-(Real.pi / 2)) with hc | hc
        · rw [← hθm] at hc; linarith
        · rw [← hθm] at hc; exact hc
      rw [this]; exact (hrange y hy).1
  -- 上側
  have hup : Real.arcsin y ≤ θp := by
    rcases hy0p.lt_or_eq with h | h
    · have hd : d₂ = yp - y₀ := by rw [hd₂, if_pos h]
      have : y < yp := by linarith
      exact (hfyp ▸ hstrict y hy yp hyp this).le
    · have heq : θp = θ₀ := by rw [← hfyp, ← h]
      have : θp = Real.pi / 2 := by
        rcases min_choice (θ₀ + ε / 2) (Real.pi / 2) with hc | hc
        · rw [← hθp] at hc; linarith
        · rw [← hθp] at hc; exact hc
      rw [this]; exact (hrange y hy).2
  have hθmge : θ₀ - ε / 2 ≤ θm := le_max_left _ _
  have hθple : θp ≤ θ₀ + ε / 2 := min_le_left _ _
  calc |Real.arcsin y - Real.arcsin y₀|
      = |Real.arcsin y - θ₀| := by rw [hθ₀]                          -- `θ_0` の定義
    _ ≤ ε / 2 := abs_le.2 ⟨by linarith, by linarith⟩                  -- `θ_0 - ε/2 ≤ arcsin(y) ≤ θ_0 + ε/2`
    _ < ε := by linarith                                              -- `ε > 0`

end Ising2D

/-
# `arcsin(1) = π/2`（具体版）

参照用: `structured-latex/notes/trigonometry_and_polar_form_replaced_by_imported_properties.ts`。
（`calc_formulae_claim_arcsin_of_one_is_half_pi`、ラベル **`arcsin_of_one_is_half_pi`**）

- 人手の `arcsin`（`def_arcsin`）は Lean の `Real.arcsin` で、人手の `π`（`arcsin_is_bijection` の `π`）は `Real.pi` で読む。
- 人手の準備が齋藤微積分 命題 2.1.5 に委ねる二点（`f(y) := l(AP)` の `[0,1]` 上の狭義単調増加と `f([0,1]) = [0,π/2]`）は、
  `arcsin_is_bijection` の準備と同じ補題 `arcsin_on_unit_interval_saito_facts`（`ClaimArcsinIsBijection.lean`）で受け、
  `[0,1]` 上の `arcsin(y) = f(y)`（`def_arcsin` の第一の式）は `real_arcsin_eq_arcLength` で受ける。
  mathlib の `Real.arcsin_one` は使わない。
- 人手の準備（`0 ≤ f(1) ≤ π/2`、`0 ≤ π/2`、`f(y_1) = π/2` となる `y_1`、`π/2 ≤ f(1)`）と本体の 2 行を `calc` で写す。

必要十分版は置かない。主張は特定の関数 `arcsin` の特定の点での値で、抽象度を上げる対象の構造を持たない。
-/
import Ising2D.RoutesNotAdopted.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimArcsinIsBijection

namespace Ising2D

/-- **人手 `arcsin_of_one_is_half_pi`**: `arcsin(1) = π/2`。 -/
theorem arcsin_of_one_is_half_pi : Real.arcsin 1 = Real.pi / 2 := by
  -- 準備: `f(y) := l(AP)`（`def_arcsin` の第一の式）とおき、齋藤微積分 命題 2.1.5 を `f` に当てる
  set f : ℝ → ℝ := fun y => arcLength ⟨1, 0⟩ (arcsinPoint y) with hf_def
  obtain ⟨hmono, himage⟩ := arcsin_on_unit_interval_saito_facts
  have h1 : (1 : ℝ) ∈ Set.Icc (0 : ℝ) 1 := ⟨zero_le_one, le_rfl⟩
  -- `1 ∈ [0,1]` なので `f(1) ∈ f([0,1]) = [0,π/2]`
  have hf1 : f 1 ∈ Set.Icc 0 (Real.pi / 2) := himage ▸ Set.mem_image_of_mem _ h1
  -- ℝ の順序の推移律より `0 ≤ π/2`
  have hhalf : 0 ≤ Real.pi / 2 := le_trans hf1.1 hf1.2
  -- `π/2 ∈ [0,π/2] = f([0,1])` なので `f(y_1) = π/2` を満たす `y_1 ∈ [0,1]` がある
  obtain ⟨y₁, hy₁, hfy₁⟩ : Real.pi / 2 ∈ f '' Set.Icc (0 : ℝ) 1 := by
    rw [himage]; exact ⟨hhalf, le_rfl⟩
  have hge : Real.pi / 2 ≤ f 1 :=
    calc Real.pi / 2
        = f y₁ := hfy₁.symm                              -- `y_1` の取り方
      _ ≤ f 1 := hmono.monotoneOn hy₁ h1 hy₁.2            -- `y_1 ≤ 1` と `f` の狭義単調増加
  -- 本体
  calc Real.arcsin 1
      = f 1 := (real_arcsin_eq_arcLength 1 zero_le_one le_rfl).2   -- `def_arcsin` の第一の式の `y → 1`
    _ = Real.pi / 2 := le_antisymm hf1.2 hge                       -- 準備の `f(1) ≤ π/2` と `π/2 ≤ f(1)`、順序の反対称律

end Ising2D

/-
# 集合と代数構造の記号: `ℝ` の体の公理・順序の公理・完備性と、実数の列の極限の性質（具体版）

正本: `structured-latex/content/000_calculation_formulae_00_09.ts`
（`calculation_formulae_definition_set_and_algebra_notation`、ラベル **`set_and_algebra_notation`**）

人手のこのブロックは記号の約束（`ℕ`・`ℤ`・`ℝ` を既知の集合として構成しないこと、演算の所属、添字を省いた略記、
`ℤ_{≥k}`・`ℝ_{≥0}` の部分集合の略記）と、`ℝ` について証明せずに用いる事実の一覧（体の公理、順序の公理、完備性、
実数の列の極限の性質）からなる。
本文の証明が「`ℝ` の加法の交換律（`set_and_algebra_notation`）」のように引くのは、この一覧の行である。

Lean で 1 対 1 に述べられる中身は、この一覧だけである。記号の約束は Lean では型（`ℕ`・`ℤ`・`ℝ`）と
その上の演算（`+`・`*`・`0`・`1`・`-`・`⁻¹`・`≤`）の選び方そのもので、主張を持たない。

- 人手の `ℝ` は構成しない既知の集合であり、Lean では mathlib の `ℝ` を人手の `ℝ` として使う。
  人手の `+_ℝ`・`·_ℝ`・`0_ℝ`・`1_ℝ`・`-_ℝ`・`(·)^{-1}_ℝ` は Lean の `+`・`*`・`0`・`1`・`-`・`⁻¹` である。
- 体の公理の一覧の各行を、本文の並びどおりに連言の成分として `real_field_axioms` に述べる。
  `ℝ` は本文で構成されないので、各行は mathlib の `ℝ` の体の構造の補題（`add_assoc` など）でそのまま受ける。
  人手の逆数 `(·)^{-1}_ℝ` は `ℝ ∖ {0}` の上でだけ定まり、Lean の `0⁻¹ = 0` は人手の逆数に対応しない。
- 順序の公理の各行を `real_order_axioms`、完備性（上限の存在）を `real_supremum_is_least_upper_bound`、
  極限の性質の各項を `real_sequence_limit_properties` に、本文の並びどおりに述べる。
- 本文の「`a_N → a`」は `Filter.Tendsto _ Filter.atTop (nhds a)` で書く。mathlib の `Metric.tendsto_atTop` により、
  本文の `ε` と `N_0` による条件と同じである。

定義（記号の約束）であり、述べる中身は `ℝ` の既知の構造の列挙だけなので、必要十分版は置かない。
-/
import Mathlib.Analysis.SpecificLimits.Basic

open Filter Topology

namespace Ising2D

/-- **`set_and_algebra_notation`**: `ℝ` の体の公理。本文の一覧の順に、加法の結合律、加法の交換律、
`0_ℝ` は加法の単位元（右・左）、加法の逆元（右・左）、乗法の結合律、乗法の可換律、`1_ℝ` は乗法の単位元（右・左）、
`x ≠ 0_ℝ` の乗法の逆元（右・左）、分配律（左・右）、零元と単位元の相違。 -/
theorem real_field_axioms :
    (∀ x y t : ℝ, (x + y) + t = x + (y + t)) ∧
      (∀ x y : ℝ, x + y = y + x) ∧
      (∀ x : ℝ, x + 0 = x ∧ 0 + x = x) ∧
      (∀ x : ℝ, x + (-x) = 0 ∧ (-x) + x = 0) ∧
      (∀ x y t : ℝ, (x * y) * t = x * (y * t)) ∧
      (∀ x y : ℝ, x * y = y * x) ∧
      (∀ x : ℝ, x * 1 = x ∧ 1 * x = x) ∧
      (∀ x : ℝ, x ≠ 0 → x * x⁻¹ = 1 ∧ x⁻¹ * x = 1) ∧
      (∀ x y t : ℝ, x * (y + t) = x * y + x * t ∧ (x + y) * t = x * t + y * t) ∧
      (0 : ℝ) ≠ 1 :=
  ⟨add_assoc, add_comm, fun x => ⟨add_zero x, zero_add x⟩,
    fun x => ⟨add_neg_cancel x, neg_add_cancel x⟩, mul_assoc, mul_comm,
    fun x => ⟨mul_one x, one_mul x⟩, fun _ hx => ⟨mul_inv_cancel₀ hx, inv_mul_cancel₀ hx⟩,
    fun x y t => ⟨mul_add x y t, add_mul x y t⟩, zero_ne_one⟩

/-- **`set_and_algebra_notation`**: `ℝ` の順序の公理。本文の一覧の順に、反射律、反対称律、推移律、全順序性、
和が順序を保つこと、非負の数の積が非負であること。 -/
theorem real_order_axioms :
    (∀ x : ℝ, x ≤ x) ∧
      (∀ x y : ℝ, x ≤ y ∧ y ≤ x → x = y) ∧
      (∀ x y t : ℝ, x ≤ y ∧ y ≤ t → x ≤ t) ∧
      (∀ x y : ℝ, x ≤ y ∨ y ≤ x) ∧
      (∀ x y t : ℝ, x ≤ y → x + t ≤ y + t) ∧
      (∀ x y : ℝ, 0 ≤ x ∧ 0 ≤ y → 0 ≤ x * y) :=
  ⟨le_refl, fun _ _ h => le_antisymm h.1 h.2, fun _ _ _ h => le_trans h.1 h.2, le_total,
    fun _ _ t h => add_le_add_left h t, fun _ _ h => mul_nonneg h.1 h.2⟩

/-- **`set_and_algebra_notation`**: `ℝ` の完備性。空でなく上に有界な部分集合は上限（最小の上界）をもつ。 -/
theorem real_supremum_is_least_upper_bound (S : Set ℝ) (hne : S.Nonempty) (hbdd : BddAbove S) :
    (∀ s ∈ S, s ≤ sSup S) ∧ ∀ u : ℝ, (∀ s ∈ S, s ≤ u) → sSup S ≤ u :=
  ⟨fun _ hs => le_csSup hbdd hs, fun _ hu => csSup_le hne hu⟩

/-- **`set_and_algebra_notation`**: 実数の列の極限の性質。本文の一覧の順に、アルキメデスの原理と `c/N → 0`、
極限の一意性と収束する列の有界性、和・差・積・定数の列、極限と順序、はさみうち、単調非減少で上に有界な列の収束、
コーシー列の収束、部分列の収束。 -/
theorem real_sequence_limit_properties :
    (∀ c : ℝ, (∃ N : ℕ, c ≤ N) ∧ Tendsto (fun N : ℕ => c / (N : ℝ)) atTop (𝓝 0)) ∧
      ((∀ (a : ℕ → ℝ) (x y : ℝ), Tendsto a atTop (𝓝 x) → Tendsto a atTop (𝓝 y) → x = y) ∧
        ∀ (a : ℕ → ℝ) (x : ℝ), Tendsto a atTop (𝓝 x) → ∃ C : ℝ, ∀ N, |a N| ≤ C) ∧
      ((∀ (a b : ℕ → ℝ) (x y : ℝ), Tendsto a atTop (𝓝 x) → Tendsto b atTop (𝓝 y) →
          Tendsto (fun N => a N + b N) atTop (𝓝 (x + y)) ∧
            Tendsto (fun N => a N - b N) atTop (𝓝 (x - y)) ∧
              Tendsto (fun N => a N * b N) atTop (𝓝 (x * y))) ∧
        ∀ c : ℝ, Tendsto (fun _ : ℕ => c) atTop (𝓝 c)) ∧
      (∀ (a b : ℕ → ℝ) (x y : ℝ), Tendsto a atTop (𝓝 x) → Tendsto b atTop (𝓝 y) →
        (∀ᶠ N in atTop, a N ≤ b N) → x ≤ y) ∧
      (∀ (a b c : ℕ → ℝ) (x : ℝ), Tendsto a atTop (𝓝 x) → Tendsto b atTop (𝓝 x) →
        (∀ᶠ N in atTop, a N ≤ c N) → (∀ᶠ N in atTop, c N ≤ b N) → Tendsto c atTop (𝓝 x)) ∧
      (∀ a : ℕ → ℝ, Monotone a → BddAbove (Set.range a) → Tendsto a atTop (𝓝 (sSup (Set.range a)))) ∧
      (∀ a : ℕ → ℝ, (∀ ε > 0, ∃ N₀, ∀ N ≥ N₀, ∀ M ≥ N₀, |a N - a M| < ε) → ∃ x, Tendsto a atTop (𝓝 x)) ∧
      ∀ (a : ℕ → ℝ) (x : ℝ) (k : ℕ → ℕ), Tendsto a atTop (𝓝 x) → Tendsto k atTop atTop →
        Tendsto (fun j => a (k j)) atTop (𝓝 x) :=
  ⟨fun c => ⟨exists_nat_ge c, tendsto_const_div_atTop_nhds_zero_nat c⟩,
    ⟨fun _ _ _ => tendsto_nhds_unique, fun _ _ h =>
      let ⟨C, hC⟩ := (Metric.isBounded_iff_subset_closedBall 0).1 (Metric.isBounded_range_of_tendsto _ h)
      ⟨C, fun N => (Real.dist_0_eq_abs _).symm.trans_le (hC ⟨N, rfl⟩)⟩⟩,
    ⟨fun _ _ _ _ ha hb => ⟨ha.add hb, ha.sub hb, ha.mul hb⟩, fun _ => tendsto_const_nhds⟩,
    fun _ _ _ _ => le_of_tendsto_of_tendsto,
    fun _ _ _ _ => tendsto_of_tendsto_of_tendsto_of_le_of_le',
    fun _ => tendsto_atTop_ciSup,
    fun _ h => cauchySeq_tendsto_of_complete (Metric.cauchySeq_iff.2 h),
    fun _ _ _ ha hk => ha.comp hk⟩

end Ising2D

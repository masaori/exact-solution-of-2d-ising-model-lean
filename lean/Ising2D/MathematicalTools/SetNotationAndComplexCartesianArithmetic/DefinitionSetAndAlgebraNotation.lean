/-
# 集合と代数構造の記号: `ℝ` の体の公理（具体版）

正本: `structured-latex/content/000_calculation_formulae_00_09.ts`
（`calculation_formulae_definition_set_and_algebra_notation`、ラベル **`set_and_algebra_notation`**）

人手のこのブロックは記号の約束（`ℕ`・`ℤ`・`ℝ` を既知の集合として構成しないこと、演算の所属、添字を省いた略記、
`ℤ_{≥k}`・`ℝ_{≥0}` の部分集合の略記）と、`ℝ` が体であることの等式と条件の一覧からなる。
本文の証明が「`ℝ` の加法の交換律（`set_and_algebra_notation`）」のように引くのは、この一覧の行である。

Lean で 1 対 1 に述べられる中身は、この一覧だけである。記号の約束は Lean では型（`ℕ`・`ℤ`・`ℝ`）と
その上の演算（`+`・`*`・`0`・`1`・`-`・`⁻¹`・`≤`）の選び方そのもので、主張を持たない。

- 人手の `ℝ` は構成しない既知の集合であり、Lean では mathlib の `ℝ` を人手の `ℝ` として使う。
  人手の `+_ℝ`・`·_ℝ`・`0_ℝ`・`1_ℝ`・`-_ℝ`・`(·)^{-1}_ℝ` は Lean の `+`・`*`・`0`・`1`・`-`・`⁻¹` である。
- 体の公理の一覧の各行を、本文の並びどおりに連言の成分として `real_field_axioms` に述べる。
  `ℝ` は本文で構成されないので、各行は mathlib の `ℝ` の体の構造の補題（`add_assoc` など）でそのまま受ける。
  人手の逆数 `(·)^{-1}_ℝ` は `ℝ ∖ {0}` の上でだけ定まり、Lean の `0⁻¹ = 0` は人手の逆数に対応しない。
- 順序体であることのうち、本文が一覧として並べるのは体の等式と条件だけで、順序の公理は並べていない。順序の性質は、
  引く側がそれぞれの行で名前を書いて使う。

定義（記号の約束）であり、述べる中身は `ℝ` の既知の構造の列挙だけなので、必要十分版は置かない。
-/
import Mathlib.Data.Real.Basic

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

end Ising2D

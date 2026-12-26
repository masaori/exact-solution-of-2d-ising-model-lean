/-
# ℂ の乗法群（具体版）

正本: `structured-latex/content/000_calculation_formulae_20_29.ts`
（`calculation_formulae_024_claim_multiplicative_group_of_complex_numbers`、ラベル **`multiplicative_group_of_cc`**）

## 人手証明との対応

人手は証明を独立した中間目標に分けて名前を付けて示す。Lean では中間目標ごとに定理を一つ置き（名前に `chain` を含む）、
主張 `multiplicative_group_of_cc` がそれらをまとめる。

| 人手 | Lean |
| --- | --- |
| 積の結合律（`complex_multiplication_is_associative`）・積の単位元（`complex_one_is_multiplicative_identity`） | 主張の 2 つ目・3 つ目の組（その具体版） |
| 零でないことと平方和が正であることの同値（`a^2+b^2 ≥ 0` の 3 行、`a^2+b^2 = 0` から `a^2 ≤ 0` の 6 行と `a = 0`、`a`・`b` の入れ替え、`a = b = 0` の 4 行） | `multiplicative_group_of_cc_chain_ne_zero_iff` |
| `ℂ^×` が積について閉じること（`product_of_sums_of_two_squares_identity`） | `multiplicative_group_of_cc_chain_mul_ne_zero` |
| `1_ℂ ∈ ℂ^×` の 5 行 | `multiplicative_group_of_cc_chain_one_ne_zero` |
| 逆元の存在（`w := (a/(a^2+b^2), −b/(a^2+b^2))`、`z·w` の 8 行、`w·z` の 2 行、`w ≠ (0,0)`） | `multiplicative_group_of_cc_chain_inverse` |
| 逆元の一意性の 5 行 | `multiplicative_group_of_cc_chain_inverse_unique` |
| `z^{-1}` の記法と `z^{-1} = (a/(a^2+b^2), −b/(a^2+b^2))` | `multiplicative_group_of_cc_chain_inv_eq` |
| `1/z = z^{-1}` の 2 行 | `multiplicative_group_of_cc_chain_one_div` |

- 人手の `ℂ = ℝ^2` の元 `(a, b)` は Lean の `⟨a, b⟩ : ℂ`、`(0,0) = 0_ℂ`・`(1,0) = 1_ℂ` は `inclusion_rr_to_cc` の略記で、
  Lean の `0`・`1` と定義として等しい（`DefinitionComplexNumbers.lean`）。
- 人手の逆元の記号 `z^{-1}` は、Lean の `z⁻¹`（`def_complex_inverse` の具体版の読み方）である。`z ≠ 0` で Lean の `z⁻¹` が
  逆元の二つの式を満たすことは `complex_mul_inv_cancel`・`complex_inv_mul_cancel` で、それが本文の式の `w` に等しいことは、
  人手の逆元の一意性で示す。商 `w/z := w·z^{-1}` は `def_complex_quotient` の具体版 `complex_div_eq_mul_inv`。
- `ℝ` の演算律（`set_and_algebra_notation`）は `real_field_axioms` の成分で受ける。人手の「平方は非負」「和が順序を保つ」
  「和の逆元が順序を反転する」「`x ≠ 0` なら `x^2 > 0`」「分数と積の関係」「分母の等しい分数の和と差」「約分」は、
  `ℝ` の順序体の性質として mathlib の補題（`sq_nonneg`・`add_le_add` など）か、その行の両辺の等号の `ring` で受ける。

必要十分版は置かない。主張は `ℂ = ℝ^2` に入れた特定の積の性質で、逆元の式 `(a/(a^2+b^2), −b/(a^2+b^2))` と
平方和の正値性（`ℝ` の順序）を使う。抽象度を上げると、群であることの一般論へ丸投げする形になるか、ここで使う `ℝ` の順序体の構造を
そのまま仮定に書き写すかのどちらかで、何が効いているかを新しく示さない。
-/
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealProductOfPositivesIsPositive
import Mathlib.Tactic.Ring
import Mathlib.Tactic.Linarith
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexNumbers
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionNonzeroComplexNumbers
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexInverse
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexQuotient
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionSetAndAlgebraNotation
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealZeroTimesIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexMultiplicationIsCommutative
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexMultiplicationIsAssociative
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexOneIsMultiplicativeIdentity
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimProductOfSumsOfTwoSquaresIdentity
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimSquareOfRealNumberIsProduct
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealZeroLessThanOne

namespace Ising2D

/-- **`multiplicative_group_of_cc`** の証明の「零でないことと平方和が正であることの同値」:
`z = (a, b) ∈ ℂ` について `z ≠ (0,0) ⟺ a^2 + b^2 > 0`。 -/
theorem multiplicative_group_of_cc_chain_ne_zero_iff (a b : ℝ) :
    (⟨a, b⟩ : ℂ) ≠ ⟨0, 0⟩ ↔ 0 < a ^ 2 + b ^ 2 := by
  have hA0 := real_field_axioms.2.2.1
  have hAN := real_field_axioms.2.2.2.1
  have hAA := real_field_axioms.1
  -- `a^2 + b^2 ≥ 0`
  have hnonneg : ∀ p q : ℝ, p ^ 2 + q ^ 2 ≥ 0 := fun p q =>
    calc p ^ 2 + q ^ 2
        ≥ 0 + q ^ 2 := add_le_add_left (sq_nonneg p) _              -- 平方は非負、和は順序を保つ
      _ ≥ 0 + 0 := add_le_add_right (sq_nonneg q) _                -- 平方は非負、和は順序を保つ
      _ = 0 := (hA0 0).2                                           -- `0 + x = x`（`x → 0`。`set_and_algebra_notation`）
  -- `p^2 + q^2 = 0` なら `p = 0`
  have hfirst : ∀ p q : ℝ, p ^ 2 + q ^ 2 = 0 → p = 0 := by
    intro p q h
    have hle : p ^ 2 ≤ 0 :=
      calc p ^ 2
          = p ^ 2 + 0 := ((hA0 (p ^ 2)).1).symm                    -- `x + 0 = x`（`x → p^2`）を右辺から左辺へ
        _ = p ^ 2 + (q ^ 2 + -(q ^ 2)) := by rw [(hAN (q ^ 2)).1]  -- `−q^2` は `q^2` の和の逆元
        _ = (p ^ 2 + q ^ 2) + -(q ^ 2) := (hAA _ _ _).symm         -- 和の結合律
        _ = 0 + -(q ^ 2) := by rw [h]                              -- 仮定 `p^2 + q^2 = 0`
        _ = -(q ^ 2) := (hA0 _).2                                  -- `0 + x = x`（`x → −q^2`）
        _ ≤ 0 := neg_nonpos.mpr (sq_nonneg q)                      -- `q^2 ≥ 0` と、和の逆元が順序を反転すること
    have hsq : p ^ 2 = 0 := le_antisymm hle (sq_nonneg p)          -- `p^2 ≥ 0` と併せて
    exact (pow_eq_zero_iff two_ne_zero).1 hsq                       -- `x ≠ 0` なら `x^2 > 0`
  constructor
  · intro hz
    rcases (hnonneg a b).lt_or_eq with hlt | heq
    · exact hlt
    · -- `a^2 + b^2 = 0` なら `a = b = 0`（`a` と `b` を入れ替えて同じ議論）
      have ha : a = 0 := hfirst a b heq.symm
      have hb : b = 0 := hfirst b a (by rw [real_field_axioms.2.1]; exact heq.symm)
      exact absurd (by rw [ha, hb]) hz
  · intro hpos hz
    -- `a = b = 0` なら `a^2 + b^2 = 0`
    have ha : a = 0 := ((complex_mk_eq_mk_iff a b 0 0).1 hz).1
    have hb : b = 0 := ((complex_mk_eq_mk_iff a b 0 0).1 hz).2
    have h0 : a ^ 2 + b ^ 2 = 0 :=
      calc a ^ 2 + b ^ 2
          = 0 ^ 2 + 0 ^ 2 := by rw [ha, hb]                        -- 仮定 `a = b = 0`
        _ = 0 * 0 + 0 * 0 := by rw [square_of_real_number_is_product 0]  -- `square_of_real_number_is_product`（`r → 0`）を 2 箇所へ
        _ = 0 + 0 := by rw [real_zero_times_is_zero 0]             -- `real_zero_times_is_zero`（`x → 0`）を 2 箇所へ
        _ = 0 := (hA0 0).2                                         -- `0 + x = x`（`x → 0`）
    exact absurd h0 hpos.ne'

/-- **`multiplicative_group_of_cc`** の証明の「`ℂ^×` が積について閉じること」。 -/
theorem multiplicative_group_of_cc_chain_mul_ne_zero (z w : ℂ) (hz : z ≠ 0) (hw : w ≠ 0) : z * w ≠ 0 := by
  obtain ⟨a, b⟩ := z
  obtain ⟨c, d⟩ := w
  have h1 : 0 < a ^ 2 + b ^ 2 := (multiplicative_group_of_cc_chain_ne_zero_iff a b).1 hz
  have h2 : 0 < c ^ 2 + d ^ 2 := (multiplicative_group_of_cc_chain_ne_zero_iff c d).1 hw
  have h12 : 0 < (a ^ 2 + b ^ 2) * (c ^ 2 + d ^ 2) :=
    real_product_of_positives_is_positive _ _ h1 h2                -- `ℝ` では正の元どうしの積は正
  have hsum : 0 < (a * c - b * d) ^ 2 + (a * d + b * c) ^ 2 := by
    rw [product_of_sums_of_two_squares_identity a b c d]; exact h12  -- `product_of_sums_of_two_squares_identity`
  rw [complex_mk_mul_mk]                                           -- `z w = (ac − bd, ad + bc)`（`definition_of_cc` の積）
  exact (multiplicative_group_of_cc_chain_ne_zero_iff _ _).2 hsum   -- 再び上の同値

/-- `ℂˣ` が複素数の積について閉じることを、定義した集合の上で述べる。 -/
theorem multiplicative_group_of_cc_chain_mul_mem (z w : ℂ)
    (hz : z ∈ nonzeroComplexNumbers) (hw : w ∈ nonzeroComplexNumbers) :
    z * w ∈ nonzeroComplexNumbers :=
  (mem_nonzeroComplexNumbers _).2
    (multiplicative_group_of_cc_chain_mul_ne_zero z w
      ((mem_nonzeroComplexNumbers z).1 hz) ((mem_nonzeroComplexNumbers w).1 hw))

/-- **`multiplicative_group_of_cc`** の証明の `1_ℂ ∈ ℂ^×`。 -/
theorem multiplicative_group_of_cc_chain_one_ne_zero : (1 : ℂ) ≠ 0 := by
  have hpos : (0 : ℝ) < 1 ^ 2 + 0 ^ 2 :=
    calc (1 : ℝ) ^ 2 + 0 ^ 2
        = 1 * 1 + 0 * 0 := by
          rw [square_of_real_number_is_product 1, square_of_real_number_is_product 0]  -- `square_of_real_number_is_product` を 2 箇所へ
      _ = 1 + 0 * 0 := by rw [(real_field_axioms.2.2.2.2.2.2.1 (1 : ℝ)).1]  -- `x·1 = x`（`x → 1`）
      _ = 1 + 0 := by rw [real_zero_times_is_zero 0]               -- `real_zero_times_is_zero`（`x → 0`）
      _ = 1 := (real_field_axioms.2.2.1 (1 : ℝ)).1                 -- `x + 0 = x`（`x → 1`）
      _ > 0 := real_zero_less_than_one                                         -- `ℝ` の順序
  exact (multiplicative_group_of_cc_chain_ne_zero_iff 1 0).2 hpos   -- `1_ℂ = (1, 0)` と上の同値

/-- **`multiplicative_group_of_cc`** の証明の「逆元の存在」: `z = (a, b) ∈ ℂ^×` について
`w := (a/(a^2+b^2), −b/(a^2+b^2))` は `z w = 1_ℂ`、`w z = 1_ℂ`、`w ≠ (0,0)` を満たす。 -/
theorem multiplicative_group_of_cc_chain_inverse (a b : ℝ) (hz : (⟨a, b⟩ : ℂ) ≠ 0) :
    (⟨a, b⟩ : ℂ) * ⟨a / (a ^ 2 + b ^ 2), -b / (a ^ 2 + b ^ 2)⟩ = 1 ∧
      (⟨a / (a ^ 2 + b ^ 2), -b / (a ^ 2 + b ^ 2)⟩ : ℂ) * ⟨a, b⟩ = 1 ∧
      (⟨a / (a ^ 2 + b ^ 2), -b / (a ^ 2 + b ^ 2)⟩ : ℂ) ≠ 0 := by
  have hs : 0 < a ^ 2 + b ^ 2 := (multiplicative_group_of_cc_chain_ne_zero_iff a b).1 hz
  have hs0 : a ^ 2 + b ^ 2 ≠ 0 := hs.ne'
  have hzw : (⟨a, b⟩ : ℂ) * ⟨a / (a ^ 2 + b ^ 2), -b / (a ^ 2 + b ^ 2)⟩ = 1 :=
    calc (⟨a, b⟩ : ℂ) * ⟨a / (a ^ 2 + b ^ 2), -b / (a ^ 2 + b ^ 2)⟩
        = ⟨a * (a / (a ^ 2 + b ^ 2)) - b * (-b / (a ^ 2 + b ^ 2)),
            a * (-b / (a ^ 2 + b ^ 2)) + b * (a / (a ^ 2 + b ^ 2))⟩ :=
          complex_mk_mul_mk _ _ _ _                                -- `definition_of_cc` の積
      _ = ⟨a ^ 2 / (a ^ 2 + b ^ 2) - (-(b ^ 2)) / (a ^ 2 + b ^ 2),
            (-(a * b)) / (a ^ 2 + b ^ 2) + (a * b) / (a ^ 2 + b ^ 2)⟩ := by
          rw [complex_mk_eq_mk_iff]; constructor <;> ring           -- `ℝ` の分数と積の関係を 4 箇所へ
      _ = ⟨(a ^ 2 - (-(b ^ 2))) / (a ^ 2 + b ^ 2), ((-(a * b)) + a * b) / (a ^ 2 + b ^ 2)⟩ := by
          rw [complex_mk_eq_mk_iff]; constructor <;> ring           -- `ℝ` の分母の等しい分数の差と和
      _ = ⟨(a ^ 2 + b ^ 2) / (a ^ 2 + b ^ 2), 0 / (a ^ 2 + b ^ 2)⟩ := by
          rw [sub_neg_eq_add, (real_field_axioms.2.2.2.1 (a * b)).2]  -- `−(−b^2) = b^2` と、`−ab` が `ab` の和の逆元
      _ = ⟨1, 0 / (a ^ 2 + b ^ 2)⟩ := by rw [div_self hs0]          -- `a^2+b^2 ≠ 0` による約分
      _ = ⟨1, 0⟩ := by rw [zero_div]                               -- `0` を分子にもつ分数は `0`
      _ = 1 := rfl                                                 -- `inclusion_rr_to_cc` の `1_ℂ = (1,0)` を右辺から左辺へ
  refine ⟨hzw, ?_, ?_⟩
  · calc (⟨a / (a ^ 2 + b ^ 2), -b / (a ^ 2 + b ^ 2)⟩ : ℂ) * ⟨a, b⟩
        = ⟨a, b⟩ * ⟨a / (a ^ 2 + b ^ 2), -b / (a ^ 2 + b ^ 2)⟩ :=
          complex_multiplication_is_commutative _ _                -- `complex_multiplication_is_commutative`
      _ = 1 := hzw                                                 -- 上の計算
  · -- `w = (0,0)` なら `definition_of_cc` の積の定義より `z w = (0,0)` で、`z w = 1_ℂ ≠ (0,0)` に矛盾する
    intro hw0
    have h00 : (⟨a, b⟩ : ℂ) * ⟨a / (a ^ 2 + b ^ 2), -b / (a ^ 2 + b ^ 2)⟩ = 0 := by
      rw [hw0, complex_zero_eq_ofReal_zero, complex_ofReal_eq_mk, complex_mk_mul_mk, complex_mk_eq_mk_iff]
      constructor <;> ring
    exact multiplicative_group_of_cc_chain_one_ne_zero (hzw.symm.trans h00)

/-- **`multiplicative_group_of_cc`** の証明の「逆元の一意性」: `s t = t s = 1_ℂ`、`s t' = t' s = 1_ℂ` なら `t = t'`。 -/
theorem multiplicative_group_of_cc_chain_inverse_unique (s t t' : ℂ) (h : s * t = 1 ∧ t * s = 1)
    (h' : s * t' = 1 ∧ t' * s = 1) : t = t' :=
  calc t
      = t * 1 := ((complex_one_is_multiplicative_identity t).1).symm  -- `1_ℂ` は単位元
    _ = t * (s * t') := by rw [h'.1]                                -- `s t' = 1_ℂ`
    _ = (t * s) * t' := (complex_multiplication_is_associative t s t').symm  -- 結合律
    _ = 1 * t' := by rw [h.2]                                       -- `t s = 1_ℂ`
    _ = t' := (complex_one_is_multiplicative_identity t').2          -- `1_ℂ` は単位元

/-- **`multiplicative_group_of_cc`** の証明の `z^{-1} = (a/(a^2+b^2), −b/(a^2+b^2))`（`z = (a, b) ∈ ℂ^×`）。 -/
theorem multiplicative_group_of_cc_chain_inv_eq (a b : ℝ) (hz : (⟨a, b⟩ : ℂ) ≠ 0) :
    (⟨a, b⟩ : ℂ)⁻¹ = ⟨a / (a ^ 2 + b ^ 2), -b / (a ^ 2 + b ^ 2)⟩ :=
  multiplicative_group_of_cc_chain_inverse_unique (⟨a, b⟩ : ℂ) _ _
    ⟨complex_mul_inv_cancel _ hz, complex_inv_mul_cancel _ hz⟩
    ⟨(multiplicative_group_of_cc_chain_inverse a b hz).1, (multiplicative_group_of_cc_chain_inverse a b hz).2.1⟩

/-- **人手 `multiplicative_group_of_cc`** の逆元を、複素数の任意の表示で使う。 -/
theorem multiplicative_group_of_cc_mul_inv_cancel (z : ℂ) (hz : z ≠ 0) :
    z * z⁻¹ = 1 := by
  obtain ⟨a, b⟩ := z
  rw [multiplicative_group_of_cc_chain_inv_eq a b hz]
  exact (multiplicative_group_of_cc_chain_inverse a b hz).1

/-- **`multiplicative_group_of_cc`** の証明の「`1/z = z^{-1}`」の 2 行。 -/
theorem multiplicative_group_of_cc_chain_one_div (z : ℂ) (hz : z ≠ 0) : z⁻¹ = 1 / z :=
  (calc 1 / z
      = 1 * z⁻¹ := complex_div_eq_mul_inv 1 z hz                      -- 商の定め方
    _ = z⁻¹ := (complex_one_is_multiplicative_identity z⁻¹).2).symm   -- `complex_one_is_multiplicative_identity`（`z → z^{-1}`）

/-- **人手 `multiplicative_group_of_cc`**: `ℂ^× := ℂ ∖ {(0,0)}` は群をなす。組は順に、積について閉じること、
積の結合律、単位元 `1_ℂ ∈ ℂ^×`、逆元がただ一つ存在すること、逆元 `z^{-1}` の式、`z^{-1} = 1/z`。 -/
theorem multiplicative_group_of_cc :
    (∀ z w : ℂ, z ≠ 0 → w ≠ 0 → z * w ≠ 0) ∧
      (∀ z w u : ℂ, (z * w) * u = z * (w * u)) ∧
      ((1 : ℂ) ≠ 0 ∧ ∀ z : ℂ, z * 1 = z ∧ 1 * z = z) ∧
      (∀ z : ℂ, z ≠ 0 → ∃! w : ℂ, w ≠ 0 ∧ z * w = 1 ∧ w * z = 1) ∧
      (∀ a b : ℝ, (⟨a, b⟩ : ℂ) ≠ 0 →
        (⟨a, b⟩ : ℂ)⁻¹ = ⟨a / (a ^ 2 + b ^ 2), -b / (a ^ 2 + b ^ 2)⟩) ∧
      (∀ z : ℂ, z ≠ 0 → z⁻¹ = 1 / z) := by
  refine ⟨(fun z w hz hw => (mem_nonzeroComplexNumbers _).1
      (multiplicative_group_of_cc_chain_mul_mem z w
        ((mem_nonzeroComplexNumbers z).2 hz) ((mem_nonzeroComplexNumbers w).2 hw))),
    complex_multiplication_is_associative,
    ⟨multiplicative_group_of_cc_chain_one_ne_zero, complex_one_is_multiplicative_identity⟩, ?_,
    multiplicative_group_of_cc_chain_inv_eq, multiplicative_group_of_cc_chain_one_div⟩
  intro z hz
  obtain ⟨a, b⟩ := z
  have hinv := multiplicative_group_of_cc_chain_inverse a b hz
  exact ⟨_, ⟨hinv.2.2, hinv.1, hinv.2.1⟩, fun t ht =>
    multiplicative_group_of_cc_chain_inverse_unique _ _ _ ⟨ht.2.1, ht.2.2⟩ ⟨hinv.1, hinv.2.1⟩⟩

end Ising2D

/-
# `Π_{j=1}^{m} a − Π_{j=1}^{m} b = (a − b)S`、`S > 0`（具体版）

正本: `structured-latex/content/eigenvalue_problem_minus_sector_selection_rule.ts`
（`minus_sector_selection_rule_claim_difference_of_real_powers_factors_through_difference`、
ラベル **`difference_of_real_powers_factors_through_difference`**）

## 人手証明との対応

| 人手 | Lean |
| --- | --- |
| `m` についての帰納法 | `difference_of_real_powers_factors_through_difference` の `m` についての再帰（人手の `m` は Lean の `m + 1`） |
| `m = 1` の段（`Π_{j=1}^{1} a = a`、`Π_{j=1}^{1} b = b`、`S := 1 > 0`、`a − b = (a − b)·1`） | `0` の節の `ha1`・`hb1`・`zero_lt_one` と `calc` の 3 段 |
| `m → m+1` の前置き（帰納法の仮定の `S_m`、`A, B` の置き方） | `m + 1` の節の `obtain`（`S_m`・`hS`・`hSm`）と `A, B` |
| `m → m+1` の 4 行の鎖 | `m + 1` の節の `calc` の 4 段 |
| `S_{m+1} := aS_m + B > 0`（`aS_m > 0`、`finite_product_of_positive_reals_is_positive` で `B > 0`、和は正） | `haS`・`hB`・`add_pos` |

- 人手の有限積（`def_finite_product_of_real_numbers`、`r_j → a`）は Lean の `∏ _j : Fin (m + 1), a`（`Finset.prod`）で、帰納の二つの式は
  定義の具体版 `finset_prod_fin_real_eq_finite_product_of_real_numbers` の二つの式で受ける。人手の添字 `1`・`m+1` に当たる Lean の添字が
  `0 : Fin 1`・`Fin.last` であることは `finIndexToZZ_one_zero_of_real_powers`・`finIndexToZZ_last_of_real_powers`
  （`finite_product_of_positive_reals_is_positive` の同名の補題と同じ）。
- 人手が引く `finite_product_of_positive_reals_is_positive`（`r_j → b`）は同じ名前の具体版で引く。
- 「正の数どうしの積は正」「正の数どうしの和は正」（順序体 `ℝ` の性質、`set_and_algebra_notation`）は `real_product_of_positives_is_positive`・`add_pos` で引く。
- 分配律・交換律の行（`set_and_algebra_notation`）は、一行ずつ `ring` で閉じる。

必要十分版は置かない。帰納の段は具体的な実数の積と差の計算で、使う性質は順序体 `ℝ` の演算律と正の数の積・和の正値性だけであり、
ほどく構造が無い。
-/
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealProductOfPositivesIsPositive
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimFiniteProductOfPositiveRealsIsPositive
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealZeroLessThanOne

namespace Ising2D

/-- Lean の添字 `0 : Fin 1` の像は人手の添字 `1`。 -/
private theorem finIndexToZZ_one_zero_of_real_powers : finIndexToZZ 1 0 = 1 := by
  simp [finIndexToZZ, inclusionNNtoZZ_eq_natCast]

/-- Lean の添字 `Fin.last m : Fin (m+1)` の像は人手の添字 `ι_{ℕ→ℤ}(m+1)`。 -/
private theorem finIndexToZZ_last_of_real_powers (m : ℕ) :
    finIndexToZZ (m + 1) (Fin.last m) = inclusionNNtoZZ (m + 1) :=
  (finIndexToZZ_eq_iff_val_add_one_eq (m + 1) (Fin.last m)).2 (by simp)

/-- `def_finite_product_of_real_numbers` の帰納の段を定数の族に当てた形: `Π_{j=1}^{m+1} r = (Π_{j=1}^{m} r)·r`
（人手の `m ≥ 1` は Lean の `m + 1`）。 -/
private theorem finite_product_const_succ_of_real_powers (m : ℕ) (r : ℝ) :
    ∏ _j : Fin (m + 1 + 1), r = (∏ _j : Fin (m + 1), r) * r :=
  finset_prod_fin_real_eq_finite_product_of_real_numbers.2 (m + 1) (Nat.le_add_left 1 m)
    (fun _ => r) (fun _ => r) (fun _ _ _ => rfl)
    (Fin.last (m + 1)) (finIndexToZZ_last_of_real_powers (m + 1))

/-- **人手本文 `difference_of_real_powers_factors_through_difference`**: `a, b ∈ ℝ_{>0}`、`m ∈ ℤ_{≥1}` について
`Π_{j=1}^{m} a − Π_{j=1}^{m} b = (a − b)S` を満たす `S ∈ ℝ_{>0}` が存在する（人手の `m` は Lean の `m + 1`）。
人手の帰納法と 1 対 1（対応はファイル冒頭の表）。 -/
theorem difference_of_real_powers_factors_through_difference (a b : ℝ) (ha : 0 < a) (hb : 0 < b) :
    ∀ m : ℕ, ∃ S : ℝ, 0 < S ∧ ∏ _j : Fin (m + 1), a - ∏ _j : Fin (m + 1), b = (a - b) * S
  | 0 => by
    -- `def_finite_product_of_real_numbers` の帰納の始まり: `Π_{j=1}^{1} a = a`、`Π_{j=1}^{1} b = b`
    have ha1 : ∏ _j : Fin 1, a = a :=
      finset_prod_fin_real_eq_finite_product_of_real_numbers.1 (fun _ => a) 0 finIndexToZZ_one_zero_of_real_powers
    have hb1 : ∏ _j : Fin 1, b = b :=
      finset_prod_fin_real_eq_finite_product_of_real_numbers.1 (fun _ => b) 0 finIndexToZZ_one_zero_of_real_powers
    -- `S := 1 > 0`（順序体 `ℝ` で `0 < 1`）
    refine ⟨1, real_zero_less_than_one, ?_⟩
    calc ∏ _j : Fin 1, a - ∏ _j : Fin 1, b
        = a - ∏ _j : Fin 1, b := by rw [ha1]            -- `Π_{j=1}^{1} a = a`
      _ = a - b := by rw [hb1]                          -- `Π_{j=1}^{1} b = b`
      _ = (a - b) * 1 := (mul_one (a - b)).symm         -- `1` は乗法の単位元
  | m + 1 => by
    -- 帰納法の仮定: `Π_{j=1}^{m} a − Π_{j=1}^{m} b = (a − b)S_m`、`S_m > 0`
    obtain ⟨Sm, hSm, hS⟩ := difference_of_real_powers_factors_through_difference a b ha hb m
    -- `A := Π_{j=1}^{m} a`、`B := Π_{j=1}^{m} b`
    obtain ⟨A, hA⟩ : ∃ A : ℝ, A = ∏ _j : Fin (m + 1), a := ⟨_, rfl⟩
    obtain ⟨B, hB⟩ : ∃ B : ℝ, B = ∏ _j : Fin (m + 1), b := ⟨_, rfl⟩
    have hAB : A - B = (a - b) * Sm := by rw [hA, hB]; exact hS
    -- `S_{m+1} := aS_m + B > 0`
    have haS : 0 < a * Sm := real_product_of_positives_is_positive _ _ ha hSm             -- ℝ で正の数どうしの積は正
    have hBpos : 0 < B := by
      rw [hB]
      exact finite_product_of_positive_reals_is_positive m (fun _ => b) (fun _ => hb)
                                                        -- `finite_product_of_positive_reals_is_positive`（`r_j → b`）
    refine ⟨a * Sm + B, add_pos haS hBpos, ?_⟩         -- ℝ で正の数どうしの和は正
    calc ∏ _j : Fin (m + 1 + 1), a - ∏ _j : Fin (m + 1 + 1), b
        = A * a - B * b := by
          rw [finite_product_const_succ_of_real_powers m a, finite_product_const_succ_of_real_powers m b, ← hA, ← hB]
                                                        -- `def_finite_product_of_real_numbers` の帰納の段と `A, B` の置き方
      _ = a * (A - B) + B * (a - b) := by
          ring                                          -- ℝ の分配律・交換律と `aB − aB = 0`
      _ = a * ((a - b) * Sm) + B * (a - b) := by
          rw [hAB]                                      -- 帰納法の仮定
      _ = (a - b) * (a * Sm + B) := by
          ring                                          -- ℝ の乗法の交換律・結合律と分配律

end Ising2D

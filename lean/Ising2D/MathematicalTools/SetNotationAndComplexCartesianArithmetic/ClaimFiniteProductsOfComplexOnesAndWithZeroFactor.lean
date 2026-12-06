/-
# 1 の有限積・0 の因子を持つ有限積（**具体版**）

正本: `structured-latex/content/000_calculation_formulae_20_29.ts` の
`calculation_formulae_claim_finite_product_of_complex_ones`（ラベル **`finite_product_of_complex_ones`**）・
`calculation_formulae_claim_finite_product_with_zero_factor_is_zero`（ラベル **`finite_product_with_zero_factor_is_zero`**）

## 人手証明との対応

人手の `m ∈ ℤ_{≥1}` は `1 ≤ m` の `m : ℕ`、人手の `m` についての帰納法は `Nat.le_induction`（`m = 1` から始まる帰納法）、
人手の添字 `{1,…,m}` は `Fin m`、人手の有限積（`def_finite_product_of_complex_numbers`）は `Finset.prod` である。
本文の帰納の式 `Π_{j=1}^{1} z_j = z_1`・`Π_{j=1}^{m+1} z_j = (Π_{j=1}^{m} z_j) z_{m+1}` は、定義の具体版
`finset_prod_fin_complex_eq_finite_product_of_complex_numbers`（`DefinitionFiniteProductOverIndexSet.lean`）の二つの式で受ける。

| 人手 | Lean |
| --- | --- |
| `finite_product_of_complex_ones` の `m = 1` の 1 行と `m + 1` の 3 行 | `finite_product_of_complex_ones` の `base` と `succ` の `calc` |
| `finite_product_with_zero_factor_is_zero` の `m = 1` の 2 行、`n = m+1` の 3 行、`n ∈ {1,…,m}` の 3 行 | 同名の定理の `base` と `succ` の二つの場合の `calc` |

必要十分版は置かない: どれも `ℂ` の単位元・零元の性質を帰納法で積み重ねるだけで、主張に固有の構造が無い。
-/
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionFiniteProductOverIndexSet
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexTimesZeroIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexZeroTimesIsZero

namespace Ising2D

/-- Lean の添字 `0 : Fin 1` の像は人手の添字 `1`。 -/
private theorem finIndexToZZ_one_zero : finIndexToZZ 1 0 = 1 := by
  simp [finIndexToZZ, inclusionNNtoZZ_eq_natCast]

/-- Lean の添字 `Fin.last m : Fin (m+1)` の像は人手の添字 `ι_{ℕ→ℤ}(m+1)`。 -/
private theorem finIndexToZZ_last (m : ℕ) : finIndexToZZ (m + 1) (Fin.last m) = inclusionNNtoZZ (m + 1) :=
  (finIndexToZZ_eq_iff_val_add_one_eq (m + 1) (Fin.last m)).2 (by simp)

/-- **人手 `finite_product_of_complex_ones`**: `m ∈ ℤ_{≥1}` について `Π_{j=1}^{m} 1_ℂ = 1_ℂ`（`m` についての帰納法）。 -/
theorem finite_product_of_complex_ones (m : ℕ) (hm : 1 ≤ m) : ∏ _j : Fin m, (1 : ℂ) = 1 := by
  induction m, hm using Nat.le_induction with
  | base =>
    calc ∏ _j : Fin 1, (1 : ℂ)
        = 1 := finset_prod_fin_complex_eq_finite_product_of_complex_numbers.1
                (fun _ => 1) 0 finIndexToZZ_one_zero      -- `def_finite_product_of_complex_numbers`
  | succ m hm ih =>
    calc ∏ _j : Fin (m + 1), (1 : ℂ)
        = (∏ _i : Fin m, (1 : ℂ)) * 1 :=
          finset_prod_fin_complex_eq_finite_product_of_complex_numbers.2 m hm (fun _ => 1) (fun _ => 1)
            (fun _ _ _ => rfl) (Fin.last m) (finIndexToZZ_last m) -- `def_finite_product_of_complex_numbers`
      _ = 1 * 1 := by rw [ih]                                     -- 帰納法の仮定
      _ = 1 := complex_numbers_form_a_field_mul_one 1             -- `complex_numbers_form_a_field` の乗法の単位元

/-- **人手 `finite_product_with_zero_factor_is_zero`**: `m ∈ ℤ_{≥1}`、`z_1,…,z_m ∈ ℂ`、`n ∈ {1,…,m}`、`z_n = 0_ℂ` なら
`Π_{j=1}^{m} z_j = 0_ℂ`（`m` についての帰納法。`m + 1` では `n = m+1` と `n ∈ {1,…,m}` に分ける）。 -/
theorem finite_product_with_zero_factor_is_zero (m : ℕ) (hm : 1 ≤ m) (z : Fin m → ℂ) (n : Fin m)
    (hn : z n = 0) : ∏ j, z j = 0 := by
  induction m, hm using Nat.le_induction with
  | base =>
    -- `m = 1` のとき `n = 1`
    have hn1 : n = 0 := Subsingleton.elim n 0
    calc ∏ j, z j
        = z 0 := finset_prod_fin_complex_eq_finite_product_of_complex_numbers.1 z 0 finIndexToZZ_one_zero
                                                                  -- `def_finite_product_of_complex_numbers`
      _ = 0 := by rw [← hn1, hn]                                  -- `n = 1` と `z_n = 0_ℂ`
  | succ m hm ih =>
    -- 人手の `Π_{j=1}^{m+1} z_j = (Π_{j=1}^{m} z_j) z_{m+1}`（`z_1,…,z_m` は `Fin m` の上の族 `i ↦ z i.castSucc`）
    have hdef : ∏ j, z j = (∏ i : Fin m, z i.castSucc) * z (Fin.last m) :=
      finset_prod_fin_complex_eq_finite_product_of_complex_numbers.2 m hm z (fun i => z i.castSucc)
        (fun i j hij => congrArg z (Fin.ext (by
          simp only [finIndexToZZ, inclusionNNtoZZ_eq_natCast] at hij
          simp only [Fin.coe_castSucc]; omega)))
        (Fin.last m) (finIndexToZZ_last m)
    rcases Fin.eq_castSucc_or_eq_last n with ⟨n', rfl⟩ | rfl
    · -- `n ∈ {1,…,m}` のとき
      calc ∏ j, z j
          = (∏ i : Fin m, z i.castSucc) * z (Fin.last m) := hdef  -- `def_finite_product_of_complex_numbers`
        _ = 0 * z (Fin.last m) := by rw [ih (fun i => z i.castSucc) n' hn]
                                                                  -- 帰納法の仮定を `z_1,…,z_m` と `n` へ
        _ = 0 := complex_zero_times_is_zero _                     -- `complex_zero_times_is_zero`
    · -- `n = m+1` のとき
      calc ∏ j, z j
          = (∏ i : Fin m, z i.castSucc) * z (Fin.last m) := hdef  -- `def_finite_product_of_complex_numbers`
        _ = (∏ i : Fin m, z i.castSucc) * 0 := by rw [hn]         -- `n = m+1` と `z_n = 0_ℂ`
        _ = 0 := complex_times_zero_is_zero _                     -- `complex_times_zero_is_zero`

end Ising2D

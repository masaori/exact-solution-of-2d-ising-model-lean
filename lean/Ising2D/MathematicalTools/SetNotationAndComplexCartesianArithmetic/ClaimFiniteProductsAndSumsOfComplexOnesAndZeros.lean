/-
# 1 の有限積・0 の因子を持つ有限積・0 の有限和（**具体版**）

正本:
- `structured-latex/content/000_calculation_formulae_20_29.ts` の
  `calculation_formulae_claim_finite_product_of_complex_ones`（ラベル **`finite_product_of_complex_ones`**）・
  `calculation_formulae_claim_finite_product_with_zero_factor_is_zero`（ラベル **`finite_product_with_zero_factor_is_zero`**）
- `structured-latex/content/000_calculation_formulae_00_09.ts` の
  `calc_formulae_claim_finite_sum_of_complex_zeros`（ラベル **`finite_sum_of_complex_zeros`**）

## 人手証明との対応

人手の `m ∈ ℤ_{≥1}` は `1 ≤ m` の `m : ℕ`、人手の `m` についての帰納法は `Nat.le_induction`（`m = 1` から始まる帰納法）、
人手の添字 `{1,…,m}` は `Fin m`、人手の有限積・有限和（`def_finite_product_of_complex_numbers`・`def_finite_sum_of_complex_numbers`）は
`Finset.prod`・`Finset.sum` である。本文の帰納の式 `Π_{j=1}^{1} z_j = z_1`・`Π_{j=1}^{m+1} z_j = (Π_{j=1}^{m} z_j) z_{m+1}`
（和も同じ形）は、`Fin` の上では mathlib の `Fin.prod_univ_one`・`Fin.prod_univ_castSucc`（`Fin.sum_univ_one`・`Fin.sum_univ_castSucc`）の
形で受ける（二つの定義の一致は `DefinitionFiniteProductOverIndexSet.lean`・`DefinitionFiniteSumOverIndexSet.lean`）。

| 人手 | Lean |
| --- | --- |
| `finite_product_of_complex_ones` の `m = 1` の 1 行と `m + 1` の 3 行 | `finite_product_of_complex_ones` の `base` と `succ` の `calc` |
| `finite_product_with_zero_factor_is_zero` の `m = 1` の 2 行、`n = m+1` の 3 行、`n ∈ {1,…,m}` の 3 行 | 同名の定理の `base` と `succ` の二つの場合の `calc` |
| `finite_sum_of_complex_zeros` の `m = 1` の 1 行と `m + 1` の 6 行 | 同名の定理の `base` と `succ` の `calc` |

必要十分版は置かない: どれも `ℂ` の単位元・零元の性質を帰納法で積み重ねるだけで、主張に固有の構造が無い。
-/
import Mathlib.Algebra.BigOperators.Fin
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexTimesZeroIsZero
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexZeroTimesIsZero

namespace Ising2D

/-- **人手 `finite_product_of_complex_ones`**: `m ∈ ℤ_{≥1}` について `Π_{j=1}^{m} 1_ℂ = 1_ℂ`（`m` についての帰納法）。 -/
theorem finite_product_of_complex_ones (m : ℕ) (hm : 1 ≤ m) : ∏ _j : Fin m, (1 : ℂ) = 1 := by
  induction m, hm using Nat.le_induction with
  | base =>
    calc ∏ _j : Fin 1, (1 : ℂ)
        = 1 := Fin.prod_univ_one _                                -- `def_finite_product_of_complex_numbers`
  | succ m _ ih =>
    calc ∏ _j : Fin (m + 1), (1 : ℂ)
        = (∏ _i : Fin m, (1 : ℂ)) * 1 := Fin.prod_univ_castSucc _ -- `def_finite_product_of_complex_numbers`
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
        = z 0 := Fin.prod_univ_one z                              -- `def_finite_product_of_complex_numbers`
      _ = 0 := by rw [← hn1, hn]                                  -- `n = 1` と `z_n = 0_ℂ`
  | succ m _ ih =>
    rcases Fin.eq_castSucc_or_eq_last n with ⟨n', rfl⟩ | rfl
    · -- `n ∈ {1,…,m}` のとき
      calc ∏ j, z j
          = (∏ i : Fin m, z i.castSucc) * z (Fin.last m) := Fin.prod_univ_castSucc z
                                                                  -- `def_finite_product_of_complex_numbers`
        _ = 0 * z (Fin.last m) := by rw [ih (fun i => z i.castSucc) n' hn]
                                                                  -- 帰納法の仮定を `z_1,…,z_m` と `n` へ
        _ = 0 := complex_zero_times_is_zero _                     -- `complex_zero_times_is_zero`
    · -- `n = m+1` のとき
      calc ∏ j, z j
          = (∏ i : Fin m, z i.castSucc) * z (Fin.last m) := Fin.prod_univ_castSucc z
                                                                  -- `def_finite_product_of_complex_numbers`
        _ = (∏ i : Fin m, z i.castSucc) * 0 := by rw [hn]         -- `n = m+1` と `z_n = 0_ℂ`
        _ = 0 := complex_times_zero_is_zero _                     -- `complex_times_zero_is_zero`

/-- **人手 `finite_sum_of_complex_zeros`**: `m ∈ ℤ_{≥1}` について `Σ_{j=1}^{m} 0_ℂ = 0_ℂ`（`m` についての帰納法）。 -/
theorem finite_sum_of_complex_zeros (m : ℕ) (hm : 1 ≤ m) : ∑ _j : Fin m, (0 : ℂ) = 0 := by
  induction m, hm using Nat.le_induction with
  | base =>
    calc ∑ _j : Fin 1, (0 : ℂ)
        = 0 := Fin.sum_univ_one _                                 -- `def_finite_sum_of_complex_numbers`
  | succ m _ ih =>
    calc ∑ _j : Fin (m + 1), (0 : ℂ)
        = (∑ _i : Fin m, (0 : ℂ)) + 0 := Fin.sum_univ_castSucc _  -- `def_finite_sum_of_complex_numbers`
      _ = 0 + 0 := by rw [ih]                                     -- 帰納法の仮定
      _ = (⟨0, 0⟩ : ℂ) + ⟨0, 0⟩ := by
            rw [complex_zero_eq_ofReal_zero, complex_ofReal_eq_mk] -- `inclusion_rr_to_cc`
      _ = ⟨0 + 0, 0 + 0⟩ := complex_mk_add_mk 0 0 0 0             -- `definition_of_cc` の和
      _ = ⟨0, 0⟩ := by rw [add_zero (0 : ℝ)]                      -- `ℝ` で `0 + 0 = 0`
      _ = 0 := by
            rw [complex_zero_eq_ofReal_zero, complex_ofReal_eq_mk] -- `inclusion_rr_to_cc`

end Ising2D

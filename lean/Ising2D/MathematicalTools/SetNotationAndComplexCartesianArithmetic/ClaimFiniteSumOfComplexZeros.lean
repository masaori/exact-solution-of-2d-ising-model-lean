/-
# 複素数の零の有限和は零（具体版）

正本: `structured-latex/content/000_calculation_formulae_00_09.ts`
（`calc_formulae_claim_finite_sum_of_complex_zeros`、ラベル **`finite_sum_of_complex_zeros`**）

## 人手証明との対応

| 人手 | Lean |
| --- | --- |
| `m = 1` の 1 行（`def_finite_sum_of_complex_numbers`） | `finite_sum_of_complex_zeros` の `0` の節の `calc` の 1 段 |
| `m → m+1` の 6 行（和の定義 → 帰納法の仮定 → `inclusion_rr_to_cc` → `definition_of_cc` の和 → `ℝ` で `0 + 0 = 0` → `inclusion_rr_to_cc`） | `m + 1` の節の `calc` の 6 段 |

- 人手の `m ∈ ℤ_{≥1}` は Lean の `m + 1`、添字 `{1, …, m}` は `Fin (m + 1)` である。
- 人手の有限和（`def_finite_sum_of_complex_numbers`）は Lean の `∑ j, z j`（`Finset.sum`）で、定義の 2 つの式は
  `Fin.sum_univ_one`・`Fin.sum_univ_castSucc` で読む（`ClaimFiniteSumWithSingleNonzeroTerm.lean` と同じ読み替え）。
- 人手の `0_ℂ = (0, 0)`（`inclusion_rr_to_cc`）は、Lean の `ℂ` の `0` が `⟨0, 0⟩` と定義として等しいこと
  （`complex_zero_eq_ofReal_zero`・`complex_ofReal_eq_mk`、どちらも `rfl`）で、`(0,0) + (0,0) = (0+0, 0+0)` は `complex_mk_add_mk` で読む。

必要十分版は置かない。主張は `ℂ` の加法の単位元を帰納法で積み重ねるだけで、使うのは `0 + 0 = 0` だけであり、
抽象度を上げる対象の構造を持たない（`Ising2D/NecSuf/FiniteSumWithSingleNonzeroTerm.lean` の冒頭の注も同じ見方をしている）。
-/
import Mathlib.Algebra.BigOperators.Fin
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexNumbers

namespace Ising2D

/-- **人手 `finite_sum_of_complex_zeros`**: `m ∈ ℤ_{≥1}` について `Σ_{j=1}^{m} 0_ℂ = 0_ℂ`（人手の `m` は Lean の `m + 1`）。
`m` についての帰納法。 -/
theorem finite_sum_of_complex_zeros : ∀ m : ℕ, ∑ _j : Fin (m + 1), (0 : ℂ) = 0
  | 0 =>                                                                       -- 人手の `m = 1`
    calc ∑ _j : Fin 1, (0 : ℂ)
        = 0 := Fin.sum_univ_one (fun _ => (0 : ℂ))                             -- `def_finite_sum_of_complex_numbers`
  | m + 1 =>                                                                   -- 人手の `m → m + 1`
    calc ∑ _j : Fin (m + 2), (0 : ℂ)
        = (∑ _j : Fin (m + 1), (0 : ℂ)) + 0 :=
          Fin.sum_univ_castSucc (fun _ => (0 : ℂ))                             -- `def_finite_sum_of_complex_numbers`
      _ = 0 + 0 := by rw [finite_sum_of_complex_zeros m]                       -- 帰納法の仮定
      _ = (⟨0, 0⟩ : ℂ) + ⟨0, 0⟩ := rfl                                         -- `inclusion_rr_to_cc`（`0_ℂ = (0, 0)`）
      _ = ⟨0 + 0, 0 + 0⟩ := complex_mk_add_mk 0 0 0 0                          -- `definition_of_cc` の和
      _ = ⟨0, 0⟩ := by rw [add_zero]                                           -- `ℝ` で `0 + 0 = 0`
      _ = 0 := rfl                                                             -- `inclusion_rr_to_cc`（`(0, 0) = 0_ℂ`）

/-- **人手 `finite_sum_of_complex_zeros`**（添字が有限型 `κ` で、各項が `0_ℂ` に等しい和）。
`κ` に固定した番号を付けて `Fin (m + 1)` の上の和へ移す。`κ` が空なら和の値は定義により `0_ℂ` である。 -/
theorem finite_sum_of_complex_zeros_fintype {κ : Type*} [Fintype κ] (z : κ → ℂ) (hz : ∀ j, z j = 0) :
    ∑ j, z j = 0 := by
  rcases Nat.eq_zero_or_eq_succ_pred (Fintype.card κ) with h0 | hm
  · haveI : IsEmpty κ := Fintype.card_eq_zero_iff.1 h0
    exact Fintype.sum_empty z
  · let e : κ ≃ Fin ((Fintype.card κ).pred + 1) := (Fintype.equivFin κ).trans (finCongr hm)
    calc ∑ j, z j = ∑ i : Fin ((Fintype.card κ).pred + 1), z (e.symm i) := (e.symm.sum_comp z).symm
                                                                               -- `κ` に番号を付ける
      _ = ∑ _i : Fin ((Fintype.card κ).pred + 1), (0 : ℂ) := Finset.sum_congr rfl fun i _ => hz _
      _ = 0 := finite_sum_of_complex_zeros _                                   -- `finite_sum_of_complex_zeros`

end Ising2D

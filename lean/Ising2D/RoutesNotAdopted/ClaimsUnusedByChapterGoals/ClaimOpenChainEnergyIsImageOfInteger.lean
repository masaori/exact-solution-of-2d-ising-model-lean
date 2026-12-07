/-
# 1 次元開鎖のエネルギーは整数の像である（参照用）

この主張は現行本文に無く、他の具体版もこの宣言を使わないため、参照用に置く。
参照用ノート `structured-latex/notes/claims_unused_by_chapter_goals_not_adopted.ts` の
`note_closing_005_definition_open_chain_spin_energy_integrality_unused_by_chapter_goals`
（もと本文の定義 `def_open_chain_spin_energy` の式に書いていた「`E(s) ∈ ℤ`」）に対応する。

主張: `M_col ∈ ℤ_{≥2}`、`s ∈ 𝔐` について、`ι_{ℤ→ℝ}(n) = E(s)` となる `n ∈ ℤ` がある
（`ι_{ℤ→ℝ}` は `inclusion_zz_to_rr`。Lean では `Int.cast`。一致は `inclusionZZtoRR_eq_intCast`）。

## 人手証明との対応

| 人手 | Lean |
| --- | --- |
| `z_m := ±1_ℤ` と `ι(z_m) = s(m)`（`inclusion_zz_to_rr_of_one` と `ι(-n) := -ι(n)`） | `hz`（`inclusion_zz_to_rr_of_one_intCast`・`inclusion_zz_to_rr_neg`） |
| `n := Σ_m z_m z_{m+1}` | `refine ⟨…, ?_⟩` の証人 |
| 鎖の 1 行目 `E(s) = Σ s(m)s(m+1)`（`def_open_chain_spin_energy`） | `calc` の 1 段目（`openChainEnergy` を開く） |
| 2 行目 `ι(z_m) = s(m)` を各項へ | 2 段目 |
| 3 行目 `inclusion_zz_to_rr_preserves_product` を各項へ | 3 段目 |
| 4 行目 `inclusion_zz_to_rr_preserves_sum` を項の数についての帰納法で | 4 段目（`Finset.induction_on`） |

必要十分版は置かない（`ι` が和と積を保つことを当てるだけで、新しく効く性質は無い）。
-/
import Ising2D.EigenvalueProblem.EigenvectorOfMaxEigenvalue.ClaimOpenChainSpinSums
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimInclusionOfIntegersIntoRealNumbers

namespace Ising2D

open Finset

variable {M : ℕ}

/-- 人手の鎖の 4 行目: `ι_{ℤ→ℝ}` は有限和を保つ（`inclusion_zz_to_rr_preserves_sum` を項の数についての帰納法で）。 -/
theorem inclusion_zz_to_rr_preserves_finset_sum {ι' : Type*} (S : Finset ι') (f : ι' → ℤ) :
    ((∑ j ∈ S, f j : ℤ) : ℝ) = ∑ j ∈ S, ((f j : ℤ) : ℝ) := by
  classical
  induction S using Finset.induction_on with
  | empty => simp
  | insert a S ha ih =>
    rw [Finset.sum_insert ha, Finset.sum_insert ha, inclusion_zz_to_rr_preserves_sum, ih]

/-- **ノート `note_closing_005_definition_open_chain_spin_energy_integrality_unused_by_chapter_goals`**:
`ι_{ℤ→ℝ}(n) = E(s)` となる `n ∈ ℤ` がある（人手の範囲 `M_col ∈ ℤ_{≥2}` を仮定 `2 ≤ M` に置く。証明は使わない）。 -/
theorem openChainEnergy_mem_int (_hM : 2 ≤ M) (s : SpinConf M) : ∃ n : ℤ, (n : ℝ) = openChainEnergy s := by
  -- 人手の `z_m := ±1_ℤ` と `ι(z_m) = s(m)`
  have h : ∀ a : SpinVal, ∃ z : ℤ, (z : ℝ) = (a : ℝ) := fun a => by
    rcases a.2 with h | h
    · exact ⟨1, by rw [h, inclusion_zz_to_rr_of_one_intCast]⟩                  -- `ι(1_ℤ) = 1_ℝ`
    · exact ⟨-1, by rw [h, inclusion_zz_to_rr_neg 1 le_rfl, inclusion_zz_to_rr_of_one_intCast]⟩
                                                                              -- `ι(-1_ℤ) := -ι(1_ℤ) = -1_ℝ`
  choose z hz using h
  refine ⟨∑ j : Fin (M - 1),
    z (s (Fin.castLE (Nat.sub_le M 1) j)) * z (s (nextSite (Fin.castLE (Nat.sub_le M 1) j))), ?_⟩
  symm
  calc openChainEnergy s
      = ∑ j : Fin (M - 1), (s (Fin.castLE (Nat.sub_le M 1) j) : ℝ)
          * (s (nextSite (Fin.castLE (Nat.sub_le M 1) j)) : ℝ) := rfl   -- `def_open_chain_spin_energy`
    _ = ∑ j : Fin (M - 1), ((z (s (Fin.castLE (Nat.sub_le M 1) j)) : ℤ) : ℝ)
          * ((z (s (nextSite (Fin.castLE (Nat.sub_le M 1) j))) : ℤ) : ℝ) := by
        simp only [hz]                                                  -- `ι(z_m) = s(m)` を各項へ
    _ = ∑ j : Fin (M - 1), ((z (s (Fin.castLE (Nat.sub_le M 1) j))
          * z (s (nextSite (Fin.castLE (Nat.sub_le M 1) j))) : ℤ) : ℝ) := by
        simp only [inclusion_zz_to_rr_preserves_product]                -- `inclusion_zz_to_rr_preserves_product` を各項へ
    _ = ((∑ j : Fin (M - 1), z (s (Fin.castLE (Nat.sub_le M 1) j))
          * z (s (nextSite (Fin.castLE (Nat.sub_le M 1) j))) : ℤ) : ℝ) :=
        (inclusion_zz_to_rr_preserves_finset_sum _ _).symm              -- `inclusion_zz_to_rr_preserves_sum` を帰納法で

end Ising2D

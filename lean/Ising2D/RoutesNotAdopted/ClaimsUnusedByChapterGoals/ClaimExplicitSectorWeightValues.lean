/-
本文から参照用ノートへ移した `explicit_values_of_sector_weights` の具体版。
主張と証明は元の本文のまま保持する。
-/
import Ising2D.EigenvalueProblem.FullSpectrumOfTransferMatrix.ClaimSectorWeightCounts

namespace Ising2D

/-- **参照用ノート `explicit_values_of_sector_weights` (1)**。 -/
theorem explicit_plus_sector_weight_values {M : ℕ} (P : IsingParam) (hM : 2 ≤ M)
    (T : Finset (Fin M)) :
    let F := checkFermiOf P (by omega : M ≠ 0)
    (plusSectorWeight F T = 1 ↔ (-1 : ℂ) ^ (M - T.card) = 1) ∧
      ((-1 : ℂ) ^ (M - T.card) ≠ 1 → plusSectorWeight F T = 0) := by
  dsimp
  let F := checkFermiOf P (by omega : M ≠ 0)
  have hηall : F.eta Finset.univ = 1 := (max_eigenvector_in_even_sector P hM).1
  have hη : F.eta T = (-1 : ℂ) ^ (M - T.card) := by
    calc
      F.eta T = F.eta Finset.univ * (-1 : ℂ) ^ (M - T.card) :=
        F.eta_eq_eta_univ_mul T
      _ = (-1 : ℂ) ^ (M - T.card) := by rw [hηall, one_mul]
  have hval := plus_sector_weight_by_value_of_eta F T
  constructor
  · constructor
    · intro hw
      rcases F.eta_mem T with hp | hm
      · simpa [hη] using hp
      · have hz := hval.2 hm
        rw [hz] at hw
        norm_num at hw
    · intro hp
      exact hval.1 (hη.trans hp)
  · intro hp
    rcases F.eta_mem T with hpos | hneg
    · exact False.elim (hp (hη ▸ hpos))
    · exact hval.2 hneg

/-- **参照用ノート `explicit_values_of_sector_weights` (2)**。 -/
theorem explicit_minus_sector_weight_values_off_critical {M : ℕ} (F : HatFermiSetup M)
    (h0 : zeroModeEnergy F.P ≠ 0) (T : Finset (HatIdx M)) :
    (minusSectorWeight F T = 1 ↔ (-1 : ℂ) ^ (M - T.card) = -1) ∧
      ((-1 : ℂ) ^ (M - T.card) ≠ -1 → minusSectorWeight F T = 0) := by
  have hηall : F.eta Finset.univ = 1 := by
    obtain ⟨r, hr⟩ : ∃ r : ℕ, M = r + 2 := ⟨M - 2, by have := F.hM; omega⟩
    subst M
    exact F.eta_univ_eq_one_of_zeroModeEnergy_ne_zero h0
  have hη : F.eta T = (-1 : ℂ) ^ (M - T.card) :=
    F.eta_eq_neg_one_pow_of_eta_univ hηall T
  have hval := minus_sector_weight_by_value_of_hat_eta F T
  constructor
  · constructor
    · intro hw
      rcases F.eta_mem T with hp | hm
      · have hz := hval.2 hp
        rw [hz] at hw
        norm_num at hw
      · simpa [hη] using hm
    · intro hm
      exact hval.1 (hη.trans hm)
  · intro hm
    rcases F.eta_mem T with hp | hn
    · exact hval.2 hp
    · exact False.elim (hm (hη ▸ hn))

/-- **参照用ノート `explicit_values_of_sector_weights` (3)**。 -/
theorem explicit_minus_sector_weight_values_at_critical {M : ℕ} (F : HatFermiSetup M)
    (h0 : zeroModeEnergy F.P = 0) (T : Finset (HatIdx M)) (hT : F.zeroIdx ∉ T) :
    ((minusSectorWeight F T = 0 ∧ minusSectorWeight F (insert F.zeroIdx T) = 1) ∨
      (minusSectorWeight F T = 1 ∧ minusSectorWeight F (insert F.zeroIdx T) = 0)) ∧
      F.minusLambda F.P.K2 (insert F.zeroIdx T) = F.minusLambda F.P.K2 T := by
  have hflip : F.eta (insert F.zeroIdx T) = -F.eta T := F.eta_insert_zeroIdx hT
  have hLambda := F.minusLambda_insert_zeroIdx_eq h0 F.P.K2 hT
  constructor
  · rcases F.eta_mem T with hp | hm
    · left
      constructor
      · exact (minus_sector_weight_by_value_of_hat_eta F T).2 hp
      · exact (minus_sector_weight_by_value_of_hat_eta F (insert F.zeroIdx T)).1
          (by rw [hflip, hp])
    · right
      constructor
      · exact (minus_sector_weight_by_value_of_hat_eta F T).1 hm
      · exact (minus_sector_weight_by_value_of_hat_eta F (insert F.zeroIdx T)).2
          (by simp [hflip, hm])
  · exact hLambda


end Ising2D

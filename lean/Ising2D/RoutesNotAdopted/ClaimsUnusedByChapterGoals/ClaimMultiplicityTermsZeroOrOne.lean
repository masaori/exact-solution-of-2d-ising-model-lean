import Ising2D.EigenvalueProblem.FullSpectrumOfTransferMatrix.ClaimMultiplicityBySectorWeights

namespace Ising2D

private theorem zero_or_one_product {a b : ℂ}
    (ha : a = 0 ∨ a = 1) (hb : b = 0 ∨ b = 1) : a * b = 0 ∨ a * b = 1 := by
  rcases ha with ha | ha
  · rcases hb with hb | hb
    · left
      calc a * b = 0 * b := by rw [ha]
        _ = 0 * 0 := by rw [hb]
        _ = 0 := by norm_num
    · left
      calc a * b = 0 * b := by rw [ha]
        _ = 0 * 1 := by rw [hb]
        _ = 0 := by norm_num
  · rcases hb with hb | hb
    · left
      calc a * b = 1 * b := by rw [ha]
        _ = 1 * 0 := by rw [hb]
        _ = 0 := by norm_num
    · right
      calc a * b = 1 * b := by rw [ha]
        _ = 1 * 1 := by rw [hb]
        _ = 1 := by norm_num

theorem indicatorComplexValue_zero_or_one (lam z : ℂ) :
    indicatorComplexValue lam z = 0 ∨ indicatorComplexValue lam z = 1 := by
  by_cases h : z = lam
  · right; exact indicatorComplexValue_eq_one h
  · left; exact indicatorComplexValue_eq_zero h

/-- **参照用ノート `terms_of_multiplicity_of_W_eigenvalue_are_zero_or_one`**。 -/
theorem terms_of_multiplicity_of_W_eigenvalue_are_zero_or_one {M : ℕ}
    (F : CheckFermi M) (lam : ℂ)
    (T : Finset (Fin M)) (z : ℂ) :
    plusSectorWeight F T * indicatorComplexValue lam z = 0 ∨
      plusSectorWeight F T * indicatorComplexValue lam z = 1 := by
  have hweight : plusSectorWeight F T = 0 ∨ plusSectorWeight F T = 1 := by
    rcases F.eta_mem T with h | h
    · right; exact (plus_sector_weight_by_value_of_eta F T).1 h
    · left; exact (plus_sector_weight_by_value_of_eta F T).2 h
  exact zero_or_one_product hweight (indicatorComplexValue_zero_or_one lam z)

/-- **参照用ノート `minus_terms_of_multiplicity_of_W_eigenvalue_are_zero_or_one`**。 -/
theorem minus_terms_of_multiplicity_of_W_eigenvalue_are_zero_or_one {M : ℕ}
    (F : HatFermiSetup M) (lam z : ℂ) (T : Finset (HatIdx M)) :
    minusSectorWeight F T * indicatorComplexValue lam z = 0 ∨
      minusSectorWeight F T * indicatorComplexValue lam z = 1 := by
  have hweight : minusSectorWeight F T = 0 ∨ minusSectorWeight F T = 1 := by
    rcases F.eta_mem T with h | h
    · left; exact (minus_sector_weight_by_value_of_hat_eta F T).2 h
    · right; exact (minus_sector_weight_by_value_of_hat_eta F T).1 h
  exact zero_or_one_product hweight (indicatorComplexValue_zero_or_one lam z)

end Ising2D

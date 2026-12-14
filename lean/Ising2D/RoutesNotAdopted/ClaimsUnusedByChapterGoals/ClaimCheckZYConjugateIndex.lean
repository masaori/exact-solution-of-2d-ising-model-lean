/-
本文から参照用へ移した `conjugate_index_of_check_Z_Y` (3) の具体版。
対応するノート: `note_evensector_003b_claim_conjugate_index_of_check_Z_Y_unused_item_conjugate_index_matrices`
-/
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimConjugateIndex
import Ising2D.RoutesNotAdopted.ClaimsUnusedByChapterGoals.ClaimHalfIntegerModePeriodicity

namespace Ising2D

variable {M : ℕ}

/-- `check(Z)_{M+1-μ} = check(Z)_{1-μ}`。 -/
theorem checkZ_conj (hM : M ≠ 0) (μ : ℤ) : checkZ M ((M : ℤ) + 1 - μ) = checkZ M (1 - μ) := by
  calc
    checkZ M ((M : ℤ) + 1 - μ) = checkZ M ((1 - μ) + inclusionNNtoZZ M) := by
      rw [inclusionNNtoZZ_eq_natCast]
      rw [show (M : ℤ) + 1 - μ = (1 - μ) + (M : ℤ) by ring]
    _ = checkZ M (1 - μ) := checkZ_period hM (1 - μ)

/-- `check(Y)_{M+1-μ} = check(Y)_{1-μ}`。 -/
theorem checkY_conj (hM : M ≠ 0) (μ : ℤ) : checkY M ((M : ℤ) + 1 - μ) = checkY M (1 - μ) := by
  calc
    checkY M ((M : ℤ) + 1 - μ) = checkY M ((1 - μ) + inclusionNNtoZZ M) := by
      rw [inclusionNNtoZZ_eq_natCast]
      rw [show (M : ℤ) + 1 - μ = (1 - μ) + (M : ℤ) by ring]
    _ = checkY M (1 - μ) := checkY_period hM (1 - μ)

end Ising2D

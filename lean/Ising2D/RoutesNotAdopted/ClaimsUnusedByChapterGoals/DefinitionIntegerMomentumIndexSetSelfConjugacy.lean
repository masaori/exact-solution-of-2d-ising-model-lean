import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.DefinitionIntegerMomentumIndexSet

namespace Ising2D

/-- 本文の自己共役な添字の判定。 -/
theorem integerMomentum_self_conjugate_iff {M : ℕ} {μ : ℤ}
    (_hμ : IntegerMomentumIndex M μ) :
    integerMomentumConjugateIndex M μ = μ ↔
      μ = (M : ℤ) ∨ 2 * μ = (M : ℤ) := by
  by_cases h : μ = (M : ℤ)
  · simp [integerMomentumConjugateIndex, h]
  · rw [integerMomentumConjugateIndex, if_neg h]
    have hcalc : (M : ℤ) - μ = μ ↔ (M : ℤ) = 2 * μ := by
      constructor
      · intro heq
        omega
      · intro heq
        omega
    constructor
    · intro hc
      right
      exact hcalc.mp hc |>.symm
    · rintro (hm | hm)
      · exact False.elim (h hm)
      · exact hcalc.mpr hm.symm


end Ising2D

/-
本文 `def_hat_index_set` の具体版。整数運動量の添字集合と共役添字。
-/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimIntegerMomentumPhasePeriodicity
import Ising2D.EigenvalueProblem.ReductionToATheta.ClaimExpSum

namespace Ising2D

/-- 本文の `μ ∈ 𝓜̂ = {1,...,M}`。 -/
def IntegerMomentumIndex (M : ℕ) (μ : ℤ) : Prop := 1 ≤ μ ∧ μ ≤ (M : ℤ)

/-- 本文の `μ ∈ 𝓜̂° = {1,...,M-1}`。 -/
def IntegerMomentumNonzeroIndex (M : ℕ) (μ : ℤ) : Prop :=
  1 ≤ μ ∧ μ ≤ (M : ℤ) - 1

/-- 本文の共役添字。零モード `M` は自身へ戻す。 -/
def integerMomentumConjugateIndex (M : ℕ) (μ : ℤ) : ℤ :=
  if μ = (M : ℤ) then (M : ℤ) else (M : ℤ) - μ

theorem integerMomentumNonzeroIndex_subset {M : ℕ} {μ : ℤ}
    (hμ : IntegerMomentumNonzeroIndex M μ) : IntegerMomentumIndex M μ := by
  exact ⟨hμ.1, by dsimp [IntegerMomentumNonzeroIndex] at hμ; omega⟩

/-- 本文の「共役添字の閉性」、零モードの場合。 -/
theorem integerMomentumConjugateIndex_zero {M : ℕ} :
    integerMomentumConjugateIndex M (M : ℤ) = (M : ℤ) := by
  simp [integerMomentumConjugateIndex]

/-- 本文の「共役添字の閉性」、非零モードの場合。 -/
theorem integerMomentumConjugateIndex_nonzero {M : ℕ} {μ : ℤ}
    (hμ : IntegerMomentumNonzeroIndex M μ) :
    IntegerMomentumNonzeroIndex M (integerMomentumConjugateIndex M μ) := by
  have hbounds : 1 ≤ μ ∧ μ ≤ (M : ℤ) - 1 := hμ
  have hnegated : -((M : ℤ) - 1) ≤ -μ ∧ -μ ≤ -1 := by
    constructor <;> omega
  have hshifted : 1 ≤ (M : ℤ) - μ ∧ (M : ℤ) - μ ≤ (M : ℤ) - 1 := by
    constructor <;> omega
  have hne : μ ≠ (M : ℤ) := by
    omega
  rw [integerMomentumConjugateIndex, if_neg hne]
  exact hshifted

/-- 本文の「共役添字の閉性」、添字集合全体。 -/
theorem integerMomentumConjugateIndex_closed {M : ℕ} {μ : ℤ}
    (hμ : IntegerMomentumIndex M μ) :
    IntegerMomentumIndex M (integerMomentumConjugateIndex M μ) := by
  by_cases h : μ = (M : ℤ)
  · subst μ
    rw [integerMomentumConjugateIndex_zero]
    exact hμ
  · have hμ' : IntegerMomentumNonzeroIndex M μ := by
      dsimp [IntegerMomentumIndex] at hμ
      dsimp [IntegerMomentumNonzeroIndex]
      omega
    exact integerMomentumNonzeroIndex_subset (integerMomentumConjugateIndex_nonzero hμ')

/-- 本文の「対の判定」: 合同式を整数の等式に戻す。 -/
theorem integerMomentum_pair_iff {M : ℕ} (hM : 2 ≤ M) {μ ν : ℤ}
    (hμ : IntegerMomentumIndex M μ) (hν : IntegerMomentumIndex M ν) :
    ((M : ℤ) ∣ μ + ν) ↔ ν = integerMomentumConjugateIndex M μ := by
  have hMpos : (0 : ℤ) < (M : ℤ) := by exact_mod_cast (by omega : 0 < M)
  constructor
  · rintro ⟨l, hl⟩
    have hμ1 := hμ.1
    have hμ2 := hμ.2
    have hν1 := hν.1
    have hν2 := hν.2
    have hsum : 2 ≤ μ + ν ∧ μ + ν ≤ 2 * (M : ℤ) := by
      constructor <;> omega
    have hl12 : l = 1 ∨ l = 2 := by
      by_contra hn
      have hn1 : l ≤ 0 ∨ 3 ≤ l := by omega
      rcases hn1 with hlo | hhi
      · have hle : (M : ℤ) * l ≤ 0 :=
          mul_nonpos_of_nonneg_of_nonpos (le_of_lt hMpos) hlo
        have hcontradiction : μ + ν ≤ 0 := by omega
        omega
      · have hge : (M : ℤ) * 3 ≤ (M : ℤ) * l :=
          mul_le_mul_of_nonneg_left hhi (le_of_lt hMpos)
        have hthree : 2 * (M : ℤ) < 3 * (M : ℤ) := by omega
        have hcontradiction : 2 * (M : ℤ) < μ + ν := by omega
        omega
    rcases hl12 with h1 | h2
    · rw [h1, mul_one] at hl
      have hμupper : μ ≤ (M : ℤ) - 1 := by omega
      have hne : μ ≠ (M : ℤ) := by omega
      simp [integerMomentumConjugateIndex, hne]
      omega
    · rw [h2] at hl
      have hboth : μ = (M : ℤ) ∧ ν = (M : ℤ) := by
        constructor <;> omega
      rw [hboth.1]
      simp [integerMomentumConjugateIndex]
      exact hboth.2
  · intro h
    by_cases hμM : μ = (M : ℤ)
    · rw [integerMomentumConjugateIndex, if_pos hμM] at h
      rw [hμM, h]
      exact ⟨2, by ring⟩
    · rw [integerMomentumConjugateIndex, if_neg hμM] at h
      rw [h]
      exact ⟨1, by ring⟩

/-- 本文のデルタの等式。 -/
theorem integerMomentum_delta_pair {M : ℕ} (hM : 2 ≤ M) {μ ν : ℤ}
    (hμ : IntegerMomentumIndex M μ) (hν : IntegerMomentumIndex M ν) :
    deltaMod M (μ + ν) 0 =
      if ν = integerMomentumConjugateIndex M μ then 1 else 0 := by
  classical
  rw [deltaMod]
  simp only [sub_zero]
  by_cases h : ν = integerMomentumConjugateIndex M μ
  · rw [if_pos ((integerMomentum_pair_iff hM hμ hν).2 h), if_pos h]
  · rw [if_neg (fun hd => h ((integerMomentum_pair_iff hM hμ hν).1 (by simpa using hd))), if_neg h]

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

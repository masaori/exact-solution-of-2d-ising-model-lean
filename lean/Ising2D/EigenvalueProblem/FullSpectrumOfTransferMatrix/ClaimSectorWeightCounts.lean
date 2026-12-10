import Ising2D.EigenvalueProblem.FullSpectrumOfTransferMatrix.ClaimBinaryWordFiniteSums
import Ising2D.EigenvalueProblem.FullSpectrumOfTransferMatrix.ClaimEpsilonProjectorsOnEigenmatrix
import Ising2D.EigenvalueProblem.MinusSectorSelectionRule.ClaimSelectionRuleOfVMinusAtCriticalPoint
import Ising2D.EigenvalueProblem.MinusSectorSelectionRule.TheoremSelectionRuleOfVMinusOffCriticalPoint
import Ising2D.EigenvalueProblem.EigenvectorOfMaxEigenvalue.TheoremMaxEigenvectorInEvenSector
import Ising2D.EigenvalueProblem.EigenvectorOfMaxEigenvalue.ClaimEpsilonEigenvalueOnCheckQ
import Ising2D.EigenvalueProblem.MinusSectorSelectionRule.ClaimEpsilonEigenvalueOnHatQ
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimRealInclusionPreservesSumOverBinaryWords

namespace Ising2D

private theorem word_ones_snoc_one {r : ℕ} (ε' : Fin (r + 1) → Fin 2) :
    (Finset.univ.filter fun j : Fin (r + 2) => Fin.snoc (α := fun _ => Fin 2) ε' 1 j = 1) =
      insert (Fin.last (r + 1))
        (Finset.univ.filter fun j : Fin (r + 2) => Fin.snoc (α := fun _ => Fin 2) ε' 0 j = 1) := by
  ext j
  cases j using Fin.lastCases with
  | last => simp [Fin.snoc_last]
  | cast i => simp [Fin.snoc_castSucc, Fin.castSucc_ne_last]

private theorem plus_weight_pair {r : ℕ} (F : CheckFermi (r + 2))
    (ε' : Fin (r + 1) → Fin 2) :
    plusSectorWeight F (CheckFermi.finsetOfWord (Fin.snoc (α := fun _ => Fin 2) ε' 1)) +
      plusSectorWeight F (CheckFermi.finsetOfWord (Fin.snoc (α := fun _ => Fin 2) ε' 0)) = 1 := by
  let T0 := CheckFermi.finsetOfWord (Fin.snoc (α := fun _ => Fin 2) ε' 0)
  have hnot : Fin.last (r + 1) ∉ T0 := by
    simp [T0, CheckFermi.finsetOfWord, Fin.snoc_last]
  have hword : CheckFermi.finsetOfWord (Fin.snoc (α := fun _ => Fin 2) ε' 1) =
      insert (Fin.last (r + 1)) T0 := by
    exact word_ones_snoc_one ε'
  have heta : F.eta (CheckFermi.finsetOfWord (Fin.snoc (α := fun _ => Fin 2) ε' 1)) = -F.eta T0 := by
    calc
      _ = F.eta (insert (Fin.last (r + 1)) T0) := by rw [hword]
      _ = -F.eta T0 := F.eta_insert hnot
  calc
    plusSectorWeight F (CheckFermi.finsetOfWord (Fin.snoc (α := fun _ => Fin 2) ε' 1)) + plusSectorWeight F T0
        = (1 / 2 : ℂ) * (1 + F.eta (CheckFermi.finsetOfWord (Fin.snoc (α := fun _ => Fin 2) ε' 1))) +
          (1 / 2 : ℂ) * (1 + F.eta T0) := rfl
    _ = (1 / 2 : ℂ) * (1 + -F.eta T0) + (1 / 2 : ℂ) * (1 + F.eta T0) := by rw [heta]
    _ = 1 := by ring

private theorem minus_weight_pair {r : ℕ} (F : HatFermiSetup (r + 2))
    (ε' : Fin (r + 1) → Fin 2) :
    minusSectorWeight F (HatFermiSetup.finsetOfBinWord (Fin.snoc (α := fun _ => Fin 2) ε' 1)) +
      minusSectorWeight F (HatFermiSetup.finsetOfBinWord (Fin.snoc (α := fun _ => Fin 2) ε' 0)) = 1 := by
  let T0 := HatFermiSetup.finsetOfBinWord (Fin.snoc (α := fun _ => Fin 2) ε' 0)
  have hnot : HatFermiSetup.hatIdxOfFin (Fin.last (r + 1)) ∉ T0 := by
    simp [T0, HatFermiSetup.hatIdxOfFin_mem_finsetOfBinWord, Fin.snoc_last]
  have hword : HatFermiSetup.finsetOfBinWord (Fin.snoc (α := fun _ => Fin 2) ε' 1) =
      insert (HatFermiSetup.hatIdxOfFin (Fin.last (r + 1))) T0 := by
    simp only [HatFermiSetup.finsetOfBinWord, word_ones_snoc_one,
      Finset.image_insert, T0]
  have heta : F.eta (HatFermiSetup.finsetOfBinWord (Fin.snoc (α := fun _ => Fin 2) ε' 1)) = -F.eta T0 := by
    calc
      _ = F.eta (insert (HatFermiSetup.hatIdxOfFin (Fin.last (r + 1))) T0) := by rw [hword]
      _ = -F.eta T0 := F.eta_insert hnot
  calc
    minusSectorWeight F (HatFermiSetup.finsetOfBinWord (Fin.snoc (α := fun _ => Fin 2) ε' 1)) + minusSectorWeight F T0
        = (1 / 2 : ℂ) * (1 - F.eta (HatFermiSetup.finsetOfBinWord (Fin.snoc (α := fun _ => Fin 2) ε' 1))) +
          (1 / 2 : ℂ) * (1 - F.eta T0) := rfl
    _ = (1 / 2 : ℂ) * (1 - -F.eta T0) + (1 / 2 : ℂ) * (1 - F.eta T0) := by rw [heta]
    _ = 1 := by ring

/-- **本文 `count_of_plus_sector_weights`**。 -/
theorem count_of_plus_sector_weights {r : ℕ} (F : CheckFermi (r + 2)) :
    binaryWordComplexSum (r + 1)
      (fun ε => plusSectorWeight F (CheckFermi.finsetOfWord ε)) = ((2 : ℝ) ^ (r + 1) : ℂ) := by
  calc
    binaryWordComplexSum (r + 1) (fun ε => plusSectorWeight F (CheckFermi.finsetOfWord ε))
      = binaryWordComplexSum r (fun ε' =>
          plusSectorWeight F (CheckFermi.finsetOfWord (Fin.snoc (α := fun _ => Fin 2) ε' 1)) +
            plusSectorWeight F (CheckFermi.finsetOfWord (Fin.snoc (α := fun _ => Fin 2) ε' 0))) :=
            binaryWordComplexSum_succ r _
    _ = binaryWordComplexSum r (fun _ => (1 : ℂ)) := by
      congr 1
      funext ε'
      exact plus_weight_pair F ε'
    _ = ((binaryWordRealSum r (fun _ => (1 : ℝ)) : ℝ) : ℂ) := binaryWordComplexSum_ofReal r _
    _ = ((2 : ℝ) ^ (r + 1) : ℂ) := by rw [sum_over_binary_words_of_real_ones r]; norm_cast

/-- **本文 `count_of_plus_sector_weights`** の和を語の個数と読むための重みの値。 -/
theorem count_of_plus_sector_weights_values {r : ℕ} (F : CheckFermi (r + 2))
    (ε : Fin (r + 2) → Fin 2) :
    plusSectorWeight F (CheckFermi.finsetOfWord ε) = 0 ∨
      plusSectorWeight F (CheckFermi.finsetOfWord ε) = 1 := by
  rcases F.eta_mem (CheckFermi.finsetOfWord ε) with h | h
  · exact Or.inr ((plus_sector_weight_by_value_of_eta F _).1 h)
  · exact Or.inl ((plus_sector_weight_by_value_of_eta F _).2 h)

/-- **本文 `count_of_minus_sector_weights`**。 -/
theorem count_of_minus_sector_weights {r : ℕ} (F : HatFermiSetup (r + 2)) :
    binaryWordComplexSum (r + 1)
      (fun ε => minusSectorWeight F (HatFermiSetup.finsetOfBinWord ε)) = ((2 : ℝ) ^ (r + 1) : ℂ) := by
  calc
    binaryWordComplexSum (r + 1) (fun ε => minusSectorWeight F (HatFermiSetup.finsetOfBinWord ε))
      = binaryWordComplexSum r (fun ε' =>
          minusSectorWeight F (HatFermiSetup.finsetOfBinWord (Fin.snoc (α := fun _ => Fin 2) ε' 1)) +
            minusSectorWeight F (HatFermiSetup.finsetOfBinWord (Fin.snoc (α := fun _ => Fin 2) ε' 0))) :=
            binaryWordComplexSum_succ r _
    _ = binaryWordComplexSum r (fun _ => (1 : ℂ)) := by
      congr 1
      funext ε'
      exact minus_weight_pair F ε'
    _ = ((binaryWordRealSum r (fun _ => (1 : ℝ)) : ℝ) : ℂ) := binaryWordComplexSum_ofReal r _
    _ = ((2 : ℝ) ^ (r + 1) : ℂ) := by rw [sum_over_binary_words_of_real_ones r]; norm_cast

/-- **本文 `sum_of_plus_and_minus_sector_weights`**。 -/
theorem sum_of_plus_and_minus_sector_weights {r : ℕ} (Fplus : CheckFermi (r + 2))
    (Fminus : HatFermiSetup (r + 2)) :
    binaryWordComplexSum (r + 1) (fun ε => plusSectorWeight Fplus (CheckFermi.finsetOfWord ε)) +
      binaryWordComplexSum (r + 1) (fun ε => minusSectorWeight Fminus (HatFermiSetup.finsetOfBinWord ε)) =
        ((2 : ℝ) ^ (r + 2) : ℂ) := by
  calc
    _ = ((2 : ℝ) ^ (r + 1) : ℂ) +
        binaryWordComplexSum (r + 1) (fun ε => minusSectorWeight Fminus (HatFermiSetup.finsetOfBinWord ε)) := by
          rw [count_of_plus_sector_weights Fplus]
    _ = ((2 : ℝ) ^ (r + 1) : ℂ) + ((2 : ℝ) ^ (r + 1) : ℂ) := by
      rw [count_of_minus_sector_weights Fminus]
    _ = (((2 : ℝ) ^ (r + 1) + (2 : ℝ) ^ (r + 1) : ℝ) : ℂ) := by norm_cast
    _ = ((2 * (2 : ℝ) ^ (r + 1) : ℝ) : ℂ) := by rw [two_mul]
    _ = (((2 : ℝ) ^ (r + 1) * 2 : ℝ) : ℂ) := by rw [mul_comm]
    _ = ((2 : ℝ) ^ (r + 2) : ℂ) := by
      norm_cast


/-- **本文 `explicit_values_of_sector_weights` (1)**。 -/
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

/-- **本文 `explicit_values_of_sector_weights` (2)**。 -/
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

/-- **本文 `explicit_values_of_sector_weights` (3)**。 -/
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

import Ising2D.EigenvalueProblem.FullSpectrumOfTransferMatrix.ClaimBinaryWordFiniteSums
import Ising2D.EigenvalueProblem.FullSpectrumOfTransferMatrix.ClaimEpsilonProjectorsOnEigenmatrix
import Ising2D.EigenvalueProblem.MinusSectorSelectionRule.ClaimSelectionRuleOfVMinusAtCriticalPoint
import Ising2D.EigenvalueProblem.MinusSectorSelectionRule.TheoremSelectionRuleOfVMinusOffCriticalPoint
import Ising2D.EigenvalueProblem.EigenvectorOfMaxEigenvalue.TheoremMaxEigenvectorInEvenSector
import Ising2D.EigenvalueProblem.EigenvectorOfMaxEigenvalue.ClaimEpsilonEigenvalueOnCheckQ
import Ising2D.EigenvalueProblem.MinusSectorSelectionRule.ClaimEpsilonEigenvalueOnHatQ
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimRealInclusionPreservesSumOverBinaryWords
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesSum
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealSumOfTwoEqualTermsIsTwice
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesPower
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionPowerOfRealNumber
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ComplexScalarVectorMatrixCalculationsByComponents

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
    _ = (1 / 2 : ℂ) * 1 + (1 / 2 : ℂ) * (-F.eta T0) +
          ((1 / 2 : ℂ) * 1 + (1 / 2 : ℂ) * F.eta T0) := by
      rw [complex_numbers_form_a_field_mul_add, complex_numbers_form_a_field_mul_add]
    _ = 1 := by rw [← real_inclusion_half_by_components]; complex_by_components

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
    _ = (1 / 2 : ℂ) * (1 + -(-F.eta T0)) + (1 / 2 : ℂ) * (1 - F.eta T0) := by
      rw [sub_eq_add_neg (1 : ℂ) (-F.eta T0)]
    _ = (1 / 2 : ℂ) * (1 + F.eta T0) + (1 / 2 : ℂ) * (1 - F.eta T0) := by
      rw [complex_double_negation]
    _ = (1 / 2 : ℂ) * (1 + F.eta T0) + (1 / 2 : ℂ) * (1 + -F.eta T0) := by
      rw [sub_eq_add_neg]
    _ = (1 / 2 : ℂ) * 1 + (1 / 2 : ℂ) * F.eta T0 +
          ((1 / 2 : ℂ) * 1 + (1 / 2 : ℂ) * (-F.eta T0)) := by
      rw [complex_numbers_form_a_field_mul_add, complex_numbers_form_a_field_mul_add]
    _ = 1 := by rw [← real_inclusion_half_by_components]; complex_by_components

/-- **本文 `count_of_plus_sector_weights`**。 -/
theorem count_of_plus_sector_weights {r : ℕ} (F : CheckFermi (r + 2)) :
    binaryWordComplexSum (r + 1)
      (fun ε => plusSectorWeight F (CheckFermi.finsetOfWord ε)) = (((2 : ℝ) ^ (r + 1) : ℝ) : ℂ) ∧
    ∀ ε : Fin (r + 2) → Fin 2,
      plusSectorWeight F (CheckFermi.finsetOfWord ε) = 0 ∨
      plusSectorWeight F (CheckFermi.finsetOfWord ε) = 1 := by
  constructor
  · calc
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
    _ = (((2 : ℝ) ^ (r + 1) : ℝ) : ℂ) := by
      rw [sum_over_binary_words_of_real_ones r]
  · intro ε
    rcases F.eta_mem (CheckFermi.finsetOfWord ε) with h | h
    · exact Or.inr ((plus_sector_weight_by_value_of_eta F _).1 h)
    · exact Or.inl ((plus_sector_weight_by_value_of_eta F _).2 h)

/-- **本文 `count_of_minus_sector_weights`**。 -/
theorem count_of_minus_sector_weights {r : ℕ} (F : HatFermiSetup (r + 2)) :
    binaryWordComplexSum (r + 1)
      (fun ε => minusSectorWeight F (HatFermiSetup.finsetOfBinWord ε)) = (((2 : ℝ) ^ (r + 1) : ℝ) : ℂ) := by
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
    _ = (((2 : ℝ) ^ (r + 1) : ℝ) : ℂ) := by
      rw [sum_over_binary_words_of_real_ones r]

/-- **本文 `sum_of_plus_and_minus_sector_weights`**。 -/
theorem sum_of_plus_and_minus_sector_weights {r : ℕ} (Fplus : CheckFermi (r + 2))
    (Fminus : HatFermiSetup (r + 2)) :
    binaryWordComplexSum (r + 1) (fun ε => plusSectorWeight Fplus (CheckFermi.finsetOfWord ε)) +
      binaryWordComplexSum (r + 1) (fun ε => minusSectorWeight Fminus (HatFermiSetup.finsetOfBinWord ε)) =
        (((2 : ℝ) ^ (r + 2) : ℝ) : ℂ) := by
  calc
    _ = (((2 : ℝ) ^ (r + 1) : ℝ) : ℂ) +
        binaryWordComplexSum (r + 1) (fun ε => minusSectorWeight Fminus (HatFermiSetup.finsetOfBinWord ε)) := by
          rw [(count_of_plus_sector_weights Fplus).1]
    _ = (((2 : ℝ) ^ (r + 1) : ℝ) : ℂ) + (((2 : ℝ) ^ (r + 1) : ℝ) : ℂ) := by
      rw [count_of_minus_sector_weights Fminus]
    _ = (((2 : ℝ) ^ (r + 1) + (2 : ℝ) ^ (r + 1) : ℝ) : ℂ) :=
      real_inclusion_add ((2 : ℝ) ^ (r + 1)) ((2 : ℝ) ^ (r + 1))
    _ = ((2 * (2 : ℝ) ^ (r + 1) : ℝ) : ℂ) := by
      rw [real_sum_of_two_equal_terms_is_twice]
    _ = (((2 : ℝ) ^ (r + 1) * 2 : ℝ) : ℂ) := by rw [mul_comm]
    _ = (((2 : ℝ) ^ (r + 2) : ℝ) : ℂ) := by
      rw [← (real_pow_zero_and_succ (2 : ℝ)).2]



end Ising2D

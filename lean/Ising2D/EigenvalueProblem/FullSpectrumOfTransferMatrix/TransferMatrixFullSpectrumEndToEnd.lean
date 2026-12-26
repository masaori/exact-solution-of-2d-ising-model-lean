import Ising2D.EigenvalueProblem.FullSpectrumOfTransferMatrix.TheoremFullSpectrumOfSymmetrizedTransferMatrix
import Ising2D.EigenvalueProblem.FullSpectrumOfTransferMatrix.TraceFormula
import Ising2D.EigenvalueProblem.MinusSectorSelectionRule.TheoremValueOfMaxOddSectorEigenvalueOfVMinus

namespace Ising2D

open Matrix

/-- 有限格子の分配関数の四項式、転送行列の全固有値・重複度・固有射影、負セクターの固有値集合・最大値。 -/
theorem transfer_matrix_full_spectrum_end_to_end (P : IsingParam) (r Nrow : ℕ)
    (hN : 1 ≤ Nrow) :
    (∀ lam : ℂ,
      IsEigenvalue (physicalSymTransferC (r + 2) P.K1 P.K2) lam ↔
        (∃ ε : Fin (r + 2) → Fin 2,
          plusSectorWeight (checkFermiOf P (by omega : r + 2 ≠ 0))
              (CheckFermi.finsetOfWord ε) = 1 ∧
          lam = ((checkLambda
            (vPlusDataOf P (by omega : r + 2 ≠ 0) (by omega)).C
            (vPlusDataOf P (by omega : r + 2 ≠ 0) (by omega)).gam
            (CheckFermi.finsetOfWord ε) : ℝ) : ℂ)) ∨
        (∃ ε : Fin (r + 2) → Fin 2,
          minusSectorWeight (⟨P, by omega⟩ : HatFermiSetup (r + 2))
              (HatFermiSetup.finsetOfBinWord ε) = 1 ∧
          lam = (((⟨P, by omega⟩ : HatFermiSetup (r + 2)).minusLambda P.K2
            (HatFermiSetup.finsetOfBinWord ε) : ℝ) : ℂ)))
    ∧ (∀ lam : ℂ,
      (eigenprojectorOfW r (⟨P, by omega⟩ : HatFermiSetup (r + 2)) lam).trace =
        multiplicityOfWEigenvalueBySectorWeights
          (checkFermiOf P (by omega : r + 2 ≠ 0))
          (⟨P, by omega⟩ : HatFermiSetup (r + 2))
          (fun ε => checkLambda
            (vPlusDataOf P (by omega : r + 2 ≠ 0) (by omega)).C
            (vPlusDataOf P (by omega : r + 2 ≠ 0) (by omega)).gam
            (CheckFermi.finsetOfWord ε))
          (fun ε => (⟨P, by omega⟩ : HatFermiSetup (r + 2)).minusLambda P.K2
            (HatFermiSetup.finsetOfBinWord ε)) lam)
    ∧ (∀ lam : ℂ,
      {x : Conf (r + 2) → ℂ |
        physicalSymTransferC (r + 2) P.K1 P.K2 *ᵥ x = lam • x} =
      Set.range (fun x : Conf (r + 2) → ℂ =>
        eigenprojectorOfW r (⟨P, by omega⟩ : HatFermiSetup (r + 2)) lam *ᵥ x))
    ∧ (∀ lam : ℂ,
      eigenprojectorOfW r (⟨P, by omega⟩ : HatFermiSetup (r + 2)) lam *
          eigenprojectorOfW r (⟨P, by omega⟩ : HatFermiSetup (r + 2)) lam =
        eigenprojectorOfW r (⟨P, by omega⟩ : HatFermiSetup (r + 2)) lam)
    ∧ (∃ s : Finset ℂ,
        s.Nonempty ∧
        (∀ lam : ℂ, lam ∈ s ↔
          IsEigenvalue (physicalSymTransferC (r + 2) P.K1 P.K2) lam) ∧
        (∑ lam ∈ s,
          multiplicityOfWEigenvalueBySectorWeights
            (checkFermiOf P (by omega : r + 2 ≠ 0))
            (⟨P, by omega⟩ : HatFermiSetup (r + 2))
            (fun ε => checkLambda
              (vPlusDataOf P (by omega : r + 2 ≠ 0) (by omega)).C
              (vPlusDataOf P (by omega : r + 2 ≠ 0) (by omega)).gam
              (CheckFermi.finsetOfWord ε))
            (fun ε => (⟨P, by omega⟩ : HatFermiSetup (r + 2)).minusLambda P.K2
              (HatFermiSetup.finsetOfBinWord ε)) lam) =
          ((2 : ℝ) ^ (r + 2) : ℂ))
    ∧ partitionFunction Nrow (r + 2) P.K1 P.K2 =
      fourTermValue (r + 2) Nrow
        ((2 * Real.sinh (2 * P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2))
        (checkGam P (r + 2))
        (fun j => hatEpsilon P (r + 2) (HatFermiSetup.hatIdxOfFin j).1)
    ∧ (let F : HatFermiSetup (r + 2) := ⟨P, by omega⟩;
      (oddSectorEigenvaluesOfVMinus (r + 2) F.hM F.P.K1 F.P.K2
        = {lam | ∃ T : Finset (HatIdx (r + 2)), F.eta T = -1 ∧ lam = ((F.minusLambda F.P.K2 T : ℝ) : ℂ)} ∧
    (zeroModeEnergy F.P ≠ 0 →
      oddSectorEigenvaluesOfVMinus (r + 2) F.hM F.P.K1 F.P.K2
        = {lam | ∃ T : Finset (HatIdx (r + 2)),
            (-1 : ℂ) ^ ((r + 2) - T.card) = -1 ∧ lam = ((F.minusLambda F.P.K2 T : ℝ) : ℂ)}) ∧
    (zeroModeEnergy F.P = 0 →
      oddSectorEigenvaluesOfVMinus (r + 2) F.hM F.P.K1 F.P.K2
        = {lam | ∃ T : Finset (HatIdx (r + 2)), lam = ((F.minusLambda F.P.K2 T : ℝ) : ℂ)})) ∧
      (((F.minusLambda F.P.K2 (hatOddSectorMaxWord r) : ℝ) : ℂ)
        ∈ oddSectorEigenvaluesOfVMinus (r + 2) F.hM F.P.K1 F.P.K2 ∧
    ∀ lam ∈ oddSectorEigenvaluesOfVMinus (r + 2) F.hM F.P.K1 F.P.K2,
      ∃ T : Finset (HatIdx (r + 2)), F.eta T = -1 ∧ lam = ((F.minusLambda F.P.K2 T : ℝ) : ℂ) ∧
        F.minusLambda F.P.K2 T ≤ F.minusLambda F.P.K2 (hatOddSectorMaxWord r)) ∧
      (F.minusLambda F.P.K2 (hatOddSectorMaxWord r)
        = LambdaM F.P 0 (r + 2) * Real.exp (-(1 / 2 * (zeroModeEnergy F.P + |zeroModeEnergy F.P|))) ∧
    (zeroModeEnergy F.P ≤ 0 → F.minusLambda F.P.K2 (hatOddSectorMaxWord r) = LambdaM F.P 0 (r + 2)) ∧
    (0 ≤ zeroModeEnergy F.P →
      F.minusLambda F.P.K2 (hatOddSectorMaxWord r) = LambdaM F.P 0 (r + 2) * Real.exp (-zeroModeEnergy F.P)) ∧
    (((LambdaM F.P 0 (r + 2) * Real.exp (-(1 / 2 * (zeroModeEnergy F.P + |zeroModeEnergy F.P|))) : ℝ) : ℂ)
        ∈ oddSectorEigenvaluesOfVMinus (r + 2) F.hM F.P.K1 F.P.K2 ∧
      ∀ lam ∈ oddSectorEigenvaluesOfVMinus (r + 2) F.hM F.P.K1 F.P.K2,
        ∃ t : ℝ, lam = (t : ℂ) ∧
          t ≤ LambdaM F.P 0 (r + 2) * Real.exp (-(1 / 2 * (zeroModeEnergy F.P + |zeroModeEnergy F.P|))))))
    ∧ (let F : HatFermiSetup (r + 2) := ⟨P, by omega⟩;
      (∀ lam ∈ oddSectorEigenvaluesOfVMinus (r + 2) F.hM F.P.K1 F.P.K2,
        IsEigenvalue (VMinusOfTransfer (r + 2) F.P.K1 F.P.K2) lam) ∧
      (zeroModeEnergy F.P = 0 → ∀ (T : Finset (HatIdx (r + 2))) (_ : F.zeroIdx ∉ T),
        F.minusLambda F.P.K2 (insert F.zeroIdx T) = F.minusLambda F.P.K2 T ∧
        F.eta (insert F.zeroIdx T) = -F.eta T ∧
        Xor ({y : Conf (r + 2) → ℂ | ∃ x, y = F.Qproj T *ᵥ x} ⊆ oddEigenvectors (r + 2) F.one_le)
          ({y : Conf (r + 2) → ℂ | ∃ x, y = F.Qproj (insert F.zeroIdx T) *ᵥ x} ⊆ oddEigenvectors (r + 2) F.one_le) ∧
        ∀ T' : Finset (HatIdx (r + 2)), ∃ T'' : Finset (HatIdx (r + 2)),
          (∀ μ : HatIdx (r + 2), μ ≠ F.zeroIdx → (μ ∈ T'' ↔ μ ∈ T')) ∧
          F.minusLambda F.P.K2 T'' = F.minusLambda F.P.K2 T' ∧
          {y : Conf (r + 2) → ℂ | ∃ x, y = F.Qproj T'' *ᵥ x} ⊆ oddEigenvectors (r + 2) F.one_le)) := by
  let F : HatFermiSetup (r + 2) := ⟨P, by omega⟩
  have hspectral : ∀ lam : ℂ, IsEigenvalue (physicalSymTransferC (r + 2) P.K1 P.K2) lam ↔
      (∃ ε : Fin (r + 2) → Fin 2,
        plusSectorWeight (checkFermiOf P (by omega : r + 2 ≠ 0))
          (CheckFermi.finsetOfWord ε) = 1 ∧
        lam = ((checkLambda
          (vPlusDataOf P (by omega : r + 2 ≠ 0) (by omega)).C
          (vPlusDataOf P (by omega : r + 2 ≠ 0) (by omega)).gam
          (CheckFermi.finsetOfWord ε) : ℝ) : ℂ)) ∨
      (∃ ε : Fin (r + 2) → Fin 2,
        minusSectorWeight F (HatFermiSetup.finsetOfBinWord ε) = 1 ∧
        lam = ((F.minusLambda P.K2 (HatFermiSetup.finsetOfBinWord ε) : ℝ) : ℂ)) := by
    intro lam
    exact full_spectrum_of_symmetrized_transfer_matrix r F lam
  refine ⟨hspectral, ?_, ?_, ?_, ?_, partition_function_four_term_formula r Nrow P hN, ?_, ?_⟩
  · intro lam
    exact trace_of_eigenprojector_of_W_is_multiplicity r F lam
  · intro lam
    exact eigenspace_of_W_is_image_of_eigenprojector r F lam
  · intro lam
    exact eigenprojector_of_W_is_idempotent r F lam
  · obtain ⟨s, hne, hmem, hsum⟩ := sum_of_multiplicities_over_distinct_eigenvalues_of_W r F
    exact ⟨s, hne, hmem, hsum.trans (real_inclusion_of_power 2 (r + 2))⟩
  · exact ⟨F.odd_sector_eigenvalues_of_V_minus,
      F.max_odd_sector_eigenvalue_of_V_minus,
      F.value_of_max_odd_sector_eigenvalue_of_V_minus⟩
  · exact ⟨fun lam hlam => oddSectorEigenvalue_isEigenvalue_of_VMinus F.hM F.P.K1 F.P.K2 hlam,
      fun h0 T hT => F.selection_rule_of_V_minus_at_critical_point h0 F.P.K2 hT⟩

end Ising2D

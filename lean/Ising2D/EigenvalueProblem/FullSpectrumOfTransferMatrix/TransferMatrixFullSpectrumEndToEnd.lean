import Ising2D.EigenvalueProblem.FullSpectrumOfTransferMatrix.TheoremFullSpectrumOfSymmetrizedTransferMatrix
import Ising2D.EigenvalueProblem.FullSpectrumOfTransferMatrix.TraceFormula

namespace Ising2D

open Matrix

/-- 有限格子の分配関数の四項式と転送行列の全固有値・重複度・固有射影。 -/
theorem transfer_matrix_full_spectrum_end_to_end (P : IsingParam) (r Nrow : ℕ)
    (hN : 1 ≤ Nrow) :
    (∀ lam : ℂ,
      IsEigenvalue (physicalSymTransferC (r + 2) P.K1 P.K2) lam ↔
        (∃ ε : Fin (r + 2) → Fin 2,
          plusSectorWeight (checkFermiOf P (by omega : r + 2 ≠ 0))
              (CheckFermi.finsetOfWord ε) = 1 ∧
          lam = ((checkLambda
            (vPlusDataOf P (by omega : r + 2 ≠ 0)).C
            (vPlusDataOf P (by omega : r + 2 ≠ 0)).gam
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
            (vPlusDataOf P (by omega : r + 2 ≠ 0)).C
            (vPlusDataOf P (by omega : r + 2 ≠ 0)).gam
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
              (vPlusDataOf P (by omega : r + 2 ≠ 0)).C
              (vPlusDataOf P (by omega : r + 2 ≠ 0)).gam
              (CheckFermi.finsetOfWord ε))
            (fun ε => (⟨P, by omega⟩ : HatFermiSetup (r + 2)).minusLambda P.K2
              (HatFermiSetup.finsetOfBinWord ε)) lam) =
          ((2 : ℝ) ^ (r + 2) : ℂ))
    ∧ partitionFunction Nrow (r + 2) P.K1 P.K2 =
      fourTermValue (r + 2) Nrow
        ((2 * Real.sinh (2 * P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2))
        (checkGam P (r + 2))
        (fun j => hatEpsilon P (r + 2) (HatFermiSetup.hatIdxOfFin j).1) := by
  let F : HatFermiSetup (r + 2) := ⟨P, by omega⟩
  have hspectral : ∀ lam : ℂ, IsEigenvalue (physicalSymTransferC (r + 2) P.K1 P.K2) lam ↔
      (∃ ε : Fin (r + 2) → Fin 2,
        plusSectorWeight (checkFermiOf P (by omega : r + 2 ≠ 0))
          (CheckFermi.finsetOfWord ε) = 1 ∧
        lam = ((checkLambda
          (vPlusDataOf P (by omega : r + 2 ≠ 0)).C
          (vPlusDataOf P (by omega : r + 2 ≠ 0)).gam
          (CheckFermi.finsetOfWord ε) : ℝ) : ℂ)) ∨
      (∃ ε : Fin (r + 2) → Fin 2,
        minusSectorWeight F (HatFermiSetup.finsetOfBinWord ε) = 1 ∧
        lam = ((F.minusLambda P.K2 (HatFermiSetup.finsetOfBinWord ε) : ℝ) : ℂ)) := by
    intro lam
    exact full_spectrum_of_symmetrized_transfer_matrix r F lam
  refine ⟨hspectral, ?_, ?_, ?_, ?_, partition_function_four_term_formula r Nrow P hN⟩
  · intro lam
    exact trace_of_eigenprojector_of_W_is_multiplicity r F lam
  · intro lam
    exact eigenspace_of_W_is_image_of_eigenprojector r F lam
  · intro lam
    exact eigenprojector_of_W_is_idempotent r F lam
  · exact sum_of_multiplicities_over_distinct_eigenvalues_of_W r F

end Ising2D

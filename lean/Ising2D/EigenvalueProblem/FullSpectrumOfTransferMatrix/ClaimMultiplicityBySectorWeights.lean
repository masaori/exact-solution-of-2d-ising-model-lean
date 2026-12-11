import Ising2D.EigenvalueProblem.FullSpectrumOfTransferMatrix.ClaimEpsilonProjectorsOnEigenmatrix
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.DefinitionSumOverBinaryWords

namespace Ising2D

/-- **本文 `def_indicator_of_complex_value`**。 -/
noncomputable def indicatorComplexValue (lam z : ℂ) : ℂ :=
  if z = lam then 1 else 0

theorem indicatorComplexValue_eq_one {lam z : ℂ} (h : z = lam) :
    indicatorComplexValue lam z = 1 := by simp [indicatorComplexValue, h]

theorem indicatorComplexValue_eq_zero {lam z : ℂ} (h : z ≠ lam) :
    indicatorComplexValue lam z = 0 := by simp [indicatorComplexValue, h]

/-- **本文 `def_multiplicity_of_W_eigenvalue_by_sector_weights`**。 -/
noncomputable def multiplicityOfWEigenvalueBySectorWeights {r : ℕ}
    (Fplus : CheckFermi (r + 1)) (Fminus : HatFermiSetup (r + 1))
    (lamPlus lamMinus : (Fin (r + 1) → Fin 2) → ℝ) (lam : ℂ) : ℂ :=
  binaryWordComplexSum r (fun e =>
    plusSectorWeight Fplus (CheckFermi.finsetOfWord e) *
      indicatorComplexValue lam (lamPlus e : ℂ)) +
  binaryWordComplexSum r (fun e =>
    minusSectorWeight Fminus (HatFermiSetup.finsetOfBinWord e) *
      indicatorComplexValue lam (lamMinus e : ℂ))


end Ising2D

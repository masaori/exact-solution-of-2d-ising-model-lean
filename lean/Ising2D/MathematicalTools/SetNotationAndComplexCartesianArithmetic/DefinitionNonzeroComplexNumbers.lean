import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexNumbers

namespace Ising2D

/-- 人手 `def_nonzero_complex_numbers`: `ℂˣ := ℂ ∖ {(0,0)}`。 -/
def nonzeroComplexNumbers : Set ℂ := Set.univ \ {⟨0, 0⟩}

/-- `ℂˣ` の元であることを、複素数の零との不一致で読む。 -/
theorem mem_nonzeroComplexNumbers (z : ℂ) :
    z ∈ nonzeroComplexNumbers ↔ z ≠ 0 := by
  have hzero : (⟨0, 0⟩ : ℂ) = 0 := rfl
  simp [nonzeroComplexNumbers, hzero]

end Ising2D

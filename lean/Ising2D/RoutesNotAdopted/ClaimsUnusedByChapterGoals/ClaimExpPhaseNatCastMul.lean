import Ising2D.EigenvalueProblem.ReductionToATheta.DefinitionExpPhase
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimComplexExpOfNaturalNumberMultipleIsPower

/-!
整数運動量の位相を必要十分版の原始単位根へ結びつける導出だけで用いる式。
本文から最終定理への具体版の経路では用いない。
-/

namespace Ising2D

/-- `expPhase M (n k) = (expPhase M k)^n`（`n : ℕ`）。 -/
theorem expPhase_natCast_mul (M : ℕ) (n : ℕ) (k : ℤ) :
    expPhase M ((n : ℤ) * k) = expPhase M k ^ n := by
  unfold expPhase
  have harg : -(2 * (Real.pi : ℂ) * Complex.I * (((n : ℤ) * k : ℤ) : ℂ)) / (M : ℂ) =
      (((((n : ℤ) : ℝ) : ℂ)) * (-(2 * (Real.pi : ℂ) * Complex.I * (k : ℂ)) / (M : ℂ))) := by
    push_cast
    ring
  rw [harg]
  exact complex_exp_of_natural_number_multiple_is_power n _

end Ising2D

/-
本文 `def_theta_integer_momentum`・`def_integer_momentum_hatZ`・
`def_integer_momentum_hatY` の具体版。
-/
import Ising2D.EigenvalueProblem.ReductionToATheta.DefinitionHalfIntegerModes
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionIndexSetFromOneToN

namespace Ising2D

/-- 本文 `def_theta_integer_momentum`: `θ_μ = 2π μ / M`。 -/
noncomputable def thetaInteger (M : ℕ) (μ : ℤ) : ℝ :=
  2 * Real.pi * (μ : ℝ) / (((inclusionNNtoZZ M : ℤ) : ℝ))

/-- 本文 `def_integer_momentum_hatZ`: 整数運動量での `Z_j` の Fourier 和。 -/
noncomputable def integerHatZ (M : ℕ) (μ : ℤ) : TensorPow M :=
  ∑ j : Fin M,
    Complex.exp ((-Complex.I) *
      ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) • Z j

/-- 本文 `def_integer_momentum_hatY`: 整数運動量での `Y_j` の Fourier 和。 -/
noncomputable def integerHatY (M : ℕ) (μ : ℤ) : TensorPow M :=
  ∑ j : Fin M,
    Complex.exp ((-Complex.I) *
      ((((finIndexToZZ M j : ℤ) : ℝ) * thetaInteger M μ : ℝ) : ℂ)) • Y j

end Ising2D

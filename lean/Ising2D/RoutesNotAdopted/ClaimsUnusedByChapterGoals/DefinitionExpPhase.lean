/-
# 負の虚指数の位相因子 `exp(-√-1 · 2π k / M)`

参照用に退避した整数運動量の経路（`DefinitionHatZHatY.lean`）と、必要十分版からの導出が共通に使う定義である。
本文の具体版は位相を `Complex.exp` で直接書くので、この定義を使わない。
-/
import Mathlib.RingTheory.RootsOfUnity.Complex
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimComplexExpOfNaturalNumberMultipleIsPower
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexTimesZeroIsZero
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimScalarExpProductAndZero

namespace Ising2D

/-- 位相因子 `exp(-√-1 · 2π k / M)`（`k ∈ ℤ`）。

`M = 0` のときは `ℂ` の規約 `x / 0 = 0` により `expPhase 0 k = 1` になるが、
以降の主張はすべて `M ≠ 0` を仮定するので影響しない。 -/
noncomputable def expPhase (M : ℕ) (k : ℤ) : ℂ :=
  Complex.exp (-(2 * (Real.pi : ℂ) * Complex.I * (k : ℂ)) / (M : ℂ))

@[simp]
theorem expPhase_zero (M : ℕ) : expPhase M 0 = 1 := by
  rw [expPhase, Int.cast_zero, complex_times_zero_is_zero, neg_zero, zero_div, complex_scalar_exp_zero]

end Ising2D

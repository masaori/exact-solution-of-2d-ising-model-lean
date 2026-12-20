import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimCommutatorViaAnticommutators

namespace Ising2D

/-- **人手 `def_iterated_commutator`**: 非空の有限添字型をもつ複素正方行列の
`m` 重交換子。非空性は本文の行列の次数 `d ≥ 1` に対応する。 -/
noncomputable def iteratedMatrixCommutator {n : Type*} [Fintype n] [Nonempty n]
    (X : Matrix n n ℂ) : ℕ → Matrix n n ℂ → Matrix n n ℂ
  | 0, Y => Y
  | m + 1, Y => matrixCommutatorOnIndex X (iteratedMatrixCommutator X m Y)

end Ising2D

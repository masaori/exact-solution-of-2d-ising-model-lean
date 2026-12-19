import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimCommutatorViaAnticommutators

namespace Ising2D

/-- **人手 `def_iterated_commutator`**: 複素正方行列の m 重交換子。 -/
def iteratedMatrixCommutator (d : {d : ℕ // 1 ≤ d})
    (X : Matrix (Fin d.val) (Fin d.val) ℂ) :
    ℕ → Matrix (Fin d.val) (Fin d.val) ℂ → Matrix (Fin d.val) (Fin d.val) ℂ
  | 0, Y => Y
  | m + 1, Y => matrixCommutatorComplex d X (iteratedMatrixCommutator d X m Y)

end Ising2D

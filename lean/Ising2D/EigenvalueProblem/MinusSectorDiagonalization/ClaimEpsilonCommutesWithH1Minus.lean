/-
本文 `epsilon_commutes_with_H1_minus` の具体版。
各項の二つの反交換、有限和、境界項、分配法則を本文と同じ順に使う。
-/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.DefinitionH1Minus
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.ClaimEpsilonCommutes
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultDistributesOverSum

namespace Ising2D

/-- 本文 `epsilon_commutes_with_jordan_wigner_Y_Z_product`。 -/
theorem epsilon_commute_jordanWigner_YZ (M : ℕ) (a b : Fin M) :
    Commute (epsilon M) (Y a * Z b) :=
  commute_of_two_anticomm (epsilon_anticomm_Y a) (epsilon_anticomm_Z b)

/-- 本文 `epsilon_commutes_with_open_chain_Y_Z_bond_sum`。 -/
theorem epsilon_commute_open_chain_YZ_sum (r : ℕ) :
    Commute (epsilon (r + 2))
      (∑ m : Fin (r + 1), Y (Fin.castSucc m) * Z (Fin.succ m)) := by
  exact commuting_with_finite_sum_tensorPow r (epsilon (r + 2))
      (fun m => Y (Fin.castSucc m) * Z (Fin.succ m))
      (fun m => (epsilon_commute_jordanWigner_YZ (r + 2) (Fin.castSucc m) (Fin.succ m)).eq)

/-- 本文 `epsilon_commutes_with_H1_minus`: `ε H₁⁽⁻⁾ = H₁⁽⁻⁾ ε`。 -/
theorem epsilon_commute_H1minus (r : ℕ) :
    epsilon (r + 2) * H1minus (r + 2) = H1minus (r + 2) * epsilon (r + 2) := by
  let S : TensorPow (r + 2) :=
    ∑ m : Fin (r + 1), Y (Fin.castSucc m) * Z (Fin.succ m)
  let R : TensorPow (r + 2) := Y (Fin.last (r + 1)) * Z 0
  have hR : epsilon (r + 2) * R = R * epsilon (r + 2) :=
    (epsilon_commute_jordanWigner_YZ (r + 2) (Fin.last (r + 1)) 0).eq
  have hS : epsilon (r + 2) * S = S * epsilon (r + 2) :=
    (epsilon_commute_open_chain_YZ_sum r).eq
  calc
    epsilon (r + 2) * H1minus (r + 2)
        = epsilon (r + 2) * (S + R) := by rw [H1minus_eq_add]
    _ = epsilon (r + 2) * S + epsilon (r + 2) * R :=
      mul_add_matrix_tensorPow _ _ _
    _ = S * epsilon (r + 2) + epsilon (r + 2) * R := by rw [hS]
    _ = S * epsilon (r + 2) + R * epsilon (r + 2) := by rw [hR]
    _ = (S + R) * epsilon (r + 2) :=
      (add_mul_matrix_tensorPow _ _ _).symm
    _ = H1minus (r + 2) * epsilon (r + 2) := by rw [H1minus_eq_add]

end Ising2D

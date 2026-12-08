/-
本文の `(V₁⁽⁻⁾)¹ᐟ²`、`V⁽⁻⁾`、および `ε` と `(V₁⁽⁻⁾)¹ᐟ²` の可換性。
正本: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`。
-/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimEpsilonCommutesWithH1Minus
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowCommutingWithScalarMultiple
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimCommutingMatrixCommutesWithExp

namespace Ising2D

/-- 本文 `def_V1_minus_square_root`: `(V₁⁽⁻⁾)¹ᐟ² := exp((i/2) K₁ H₁⁽⁻⁾)`。 -/
noncomputable def V1minusHalf (M : ℕ) (K1 : ℝ) : TensorPow M :=
  matExp (((Complex.I / 2) * (K1 : ℂ)) • H1minus M)

/-- 本文 `def_V_minus`: `V⁽⁻⁾ := ((V₁⁽⁻⁾)¹ᐟ² V₂)(V₁⁽⁻⁾)¹ᐟ²`。 -/
noncomputable def VMinusOfTransfer (M : ℕ) (K1 K2 : ℝ) : TensorPow M :=
  (V1minusHalf M K1 * V2 M K2) * V1minusHalf M K1

/-- 本文 `epsilon_commutes_with_V1_minus_square_root`。
`εH₁⁽⁻⁾ = H₁⁽⁻⁾ε`、スカラー倍、指数行列の順に適用する。 -/
theorem epsilon_commute_V1minusHalf (r : ℕ) (K1 : ℝ) :
    epsilon (r + 2) * V1minusHalf (r + 2) K1 =
      V1minusHalf (r + 2) K1 * epsilon (r + 2) := by
  let c : ℂ := (Complex.I / 2) * (K1 : ℂ)
  have hc : epsilon (r + 2) * (c • H1minus (r + 2)) =
      (c • H1minus (r + 2)) * epsilon (r + 2) :=
    mul_smul_comm_of_commute_tensorPow c (epsilon (r + 2))
      (H1minus (r + 2)) (epsilon_commute_H1minus r)
  calc
    epsilon (r + 2) * V1minusHalf (r + 2) K1
        = epsilon (r + 2) * matExp (c • H1minus (r + 2)) := rfl
    _ = matExp (c • H1minus (r + 2)) * epsilon (r + 2) :=
      (commuting_matrix_commutes_with_exp (show Commute (epsilon (r + 2))
        (c • H1minus (r + 2)) from hc)).eq
    _ = V1minusHalf (r + 2) K1 * epsilon (r + 2) := rfl

end Ising2D

/-
本文の `P⁽⁻⁾` と `(V₁⁽⁻⁾)¹ᐟ²`・`V⁽⁻⁾` の可換性。
正本: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`。
-/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimMinusProjectorCommutes
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultAssociative
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.DefinitionV1MinusSquareRoot

namespace Ising2D

/-- 本文 `epsilon_minus_projector_commutes_with_V1_minus_square_root`。 -/
theorem epsProjMinus_commute_V1minusHalf (r : ℕ) (K1 : ℝ) :
    Commute (epsProjMinus (r + 2)) (V1minusHalf (r + 2) K1) :=
  commute_epsProjMinus_of_commute_epsilon
    (show Commute (epsilon (r + 2)) (V1minusHalf (r + 2) K1) from
      epsilon_commute_V1minusHalf r K1)

/-- 本文 `epsilon_minus_projector_commutes_with_V_minus`。
`C := (V₁⁽⁻⁾)¹ᐟ²`、`P := P⁽⁻⁾` として、本文の積の鎖を辿る。 -/
theorem epsProjMinus_commute_VMinusOfTransfer (r : ℕ) (K1 : ℝ)
    {K2 : ℝ} (hK2 : 0 < K2) :
    Commute (epsProjMinus (r + 2)) (VMinusOfTransfer (r + 2) K1 K2) := by
  let C := V1minusHalf (r + 2) K1
  let P := epsProjMinus (r + 2)
  have hPC : Commute P C := epsProjMinus_commute_V1minusHalf r K1
  have hPV : Commute P (V2 (r + 2) K2) := epsProjMinus_commute_V2 hK2
  show P * VMinusOfTransfer (r + 2) K1 K2 =
    VMinusOfTransfer (r + 2) K1 K2 * P
  calc
    P * VMinusOfTransfer (r + 2) K1 K2
        = P * ((C * V2 (r + 2) K2) * C) := rfl
    _ = (P * (C * V2 (r + 2) K2)) * C :=
      (mat_mult_associative_tensorPow P (C * V2 (r + 2) K2) C).symm
    _ = ((P * C) * V2 (r + 2) K2) * C :=
      congrArg (fun Z : TensorPow (r + 2) => Z * C)
        ((mat_mult_associative_tensorPow P C (V2 (r + 2) K2)).symm)
    _ = ((C * P) * V2 (r + 2) K2) * C := by rw [hPC.eq]
    _ = (C * (P * V2 (r + 2) K2)) * C := by
      rw [mat_mult_associative_tensorPow C P (V2 (r + 2) K2)]
    _ = (C * (V2 (r + 2) K2 * P)) * C := by rw [hPV.eq]
    _ = ((C * V2 (r + 2) K2) * P) * C := by
      rw [← mat_mult_associative_tensorPow C (V2 (r + 2) K2) P]
    _ = (C * V2 (r + 2) K2) * (P * C) :=
      mat_mult_associative_tensorPow (C * V2 (r + 2) K2) P C
    _ = (C * V2 (r + 2) K2) * (C * P) := by rw [hPC.eq]
    _ = ((C * V2 (r + 2) K2) * C) * P :=
      (mat_mult_associative_tensorPow (C * V2 (r + 2) K2) C P).symm
    _ = VMinusOfTransfer (r + 2) K1 K2 * P := rfl

end Ising2D

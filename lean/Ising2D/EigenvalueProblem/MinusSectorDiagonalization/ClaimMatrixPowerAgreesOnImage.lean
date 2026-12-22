/-
本文 `matrix_power_agrees_on_image_of_commuting_idempotent` の具体版。
本文の帰納法の等式を、同じ順序の `calc` の各段で示す。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimMatMultAssociative
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.DefinitionMatrixOperationsOverMultiIndices

namespace Ising2D

/-- **本文 `matrix_power_agrees_on_image_of_commuting_idempotent`**。
`X`, `Y`, `P` は複素正方行列である。 -/
theorem matrix_power_agrees_on_image_of_commuting_idempotent
    {d : ℕ} (_hd : 0 < d) (X Y P : Matrix (Fin d) (Fin d) ℂ)
    (hPP : P * P = P) (hPY : P * Y = Y * P) (hXP : X * P = Y * P)
    (k : ℕ) : X ^ k * P = Y ^ k * P := by
  induction k with
  | zero =>
      calc
        X ^ 0 * P = (1 : Matrix (Fin d) (Fin d) ℂ) * P := by
          rw [(matrix_fin_pow_zero_and_succ X).1]
        _ = Y ^ 0 * P := by rw [(matrix_fin_pow_zero_and_succ Y).1]
  | succ k ih =>
      calc
        X ^ (k + 1) * P = (X ^ k * X) * P := by
          rw [(matrix_fin_pow_zero_and_succ X).2 k]
        _ = X ^ k * (X * P) := mat_mult_associative _ _ _
        _ = X ^ k * (Y * P) := by rw [hXP]
        _ = X ^ k * (Y * (P * P)) := by rw [hPP]
        _ = X ^ k * ((Y * P) * P) := by rw [mat_mult_associative Y P P]
        _ = X ^ k * ((P * Y) * P) := by rw [hPY]
        _ = X ^ k * (P * (Y * P)) := by rw [mat_mult_associative P Y P]
        _ = (X ^ k * P) * (Y * P) := by rw [mat_mult_associative]
        _ = (Y ^ k * P) * (Y * P) := by rw [ih]
        _ = Y ^ k * (P * (Y * P)) := mat_mult_associative _ _ _
        _ = Y ^ k * ((P * Y) * P) := by rw [mat_mult_associative P Y P]
        _ = Y ^ k * ((Y * P) * P) := by rw [hPY]
        _ = Y ^ k * (Y * (P * P)) := by rw [mat_mult_associative Y P P]
        _ = Y ^ k * (Y * P) := by rw [hPP]
        _ = (Y ^ k * Y) * P := by rw [mat_mult_associative]
        _ = Y ^ (k + 1) * P := by rw [(matrix_fin_pow_zero_and_succ Y).2 k]

end Ising2D

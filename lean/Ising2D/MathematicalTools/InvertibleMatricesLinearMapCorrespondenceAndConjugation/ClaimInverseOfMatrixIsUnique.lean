/- The inverse of a complex square matrix is unique by the five equalities in the text. -/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityAndScalarMultipleInMatrixProduct
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimMatMultAssociative

namespace Ising2D

/-- **人手 `inverse_of_matrix_is_unique`**: 左逆元 `h` と右逆元 `k` は等しい。 -/
theorem inverse_of_matrix_is_unique {n : ℕ} (_hn : 0 < n) (g h k : Matrix (Fin n) (Fin n) ℂ)
    (hhg : h * g = 1) (hgk : g * k = 1) : h = k :=
  calc
    h = h * (1 : Matrix (Fin n) (Fin n) ℂ) := (mul_identity_matrix h).symm
    _ = h * (g * k) := by rw [hgk]
    _ = (h * g) * k := (mat_mult_associative h g k).symm
    _ = (1 : Matrix (Fin n) (Fin n) ℂ) * k := by rw [hhg]
    _ = k := identity_matrix_mul k

/-- **人手 `def_invertible_matrix`**: 両側逆元を持つ複素正方行列。 -/
def invertibleMatrix {n : ℕ} (_hn : 0 < n) (g : Matrix (Fin n) (Fin n) ℂ) : Prop :=
  ∃ h : Matrix (Fin n) (Fin n) ℂ, g * h = 1 ∧ h * g = 1

/-- **人手 `def_invertible_matrix`**: 正則な複素正方行列全体。 -/
def invertibleMatricesSet (n : ℕ) (hn : 0 < n) : Set (Matrix (Fin n) (Fin n) ℂ) :=
  {g | invertibleMatrix hn g}

/-- **人手 `def_invertible_matrix`**: 正則行列の逆行列。 -/
noncomputable def inverseMatrix {n : ℕ} (hn : 0 < n) (g : Matrix (Fin n) (Fin n) ℂ)
    (hg : invertibleMatrix hn g) : Matrix (Fin n) (Fin n) ℂ :=
  Classical.choose hg

/-- 両側逆元の定め方と逆行列の一意性。 -/
theorem inverseMatrix_eq {n : ℕ} (hn : 0 < n) (g h : Matrix (Fin n) (Fin n) ℂ)
    (hg : invertibleMatrix hn g) (hgh : g * h = 1) (_hhg : h * g = 1) :
    inverseMatrix hn g hg = h := by
  obtain ⟨_, hgi⟩ := Classical.choose_spec hg
  exact inverse_of_matrix_is_unique hn g (inverseMatrix hn g hg) h hgi hgh

/-- Lean の単元は本文の意味で正則である。 -/
theorem unitMatrixInvertible {n : ℕ} (hn : 0 < n) (B : (Matrix (Fin n) (Fin n) ℂ)ˣ) :
    (B : Matrix (Fin n) (Fin n) ℂ) ∈ invertibleMatricesSet n hn :=
  ⟨((B⁻¹ : (Matrix (Fin n) (Fin n) ℂ)ˣ) : Matrix (Fin n) (Fin n) ℂ), B.mul_inv, B.inv_mul⟩

/-- 単元の逆元は、本文の両側逆元から選んだ逆行列と一致する。 -/
theorem inverseMatrix_of_unit {n : ℕ} (hn : 0 < n) (B : (Matrix (Fin n) (Fin n) ℂ)ˣ) :
    inverseMatrix hn (B : Matrix (Fin n) (Fin n) ℂ) (unitMatrixInvertible hn B) =
      ((B⁻¹ : (Matrix (Fin n) (Fin n) ℂ)ˣ) : Matrix (Fin n) (Fin n) ℂ) :=
  inverseMatrix_eq hn (B : Matrix (Fin n) (Fin n) ℂ)
    ((B⁻¹ : (Matrix (Fin n) (Fin n) ℂ)ˣ) : Matrix (Fin n) (Fin n) ℂ)
    (unitMatrixInvertible hn B) B.mul_inv B.inv_mul

end Ising2D

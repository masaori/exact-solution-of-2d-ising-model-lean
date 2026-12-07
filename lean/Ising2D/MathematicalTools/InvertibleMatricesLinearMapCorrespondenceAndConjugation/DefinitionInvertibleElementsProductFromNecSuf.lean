/-
# 可逆元の積は可逆（具体版を必要十分版から導く）

具体版 `DefinitionTensorPowInvertibleElementsProduct.lean` の 2 本の鎖（`R = Mat(2^M, ℂ)`、添字 `Conf M` の `TensorPow M`）と
`(ii)` の結論 `g_1g_2 ∈ R^×` を、必要十分版 `Ising2D/NecSuf/InvertibleElementsProduct.lean` の `α := TensorPow M`
（右単位元は `identity_matrix_is_right_unit_of_mat_mult` の具体版 `mul_identity_matrix_tensorPow`）の特殊化として得る。
人手のラベルは `def_invertible_elements_of_R` (ii)。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityAndScalarMultipleInTensorPowProduct
import Ising2D.NecSuf.InvertibleElementsProduct

namespace Ising2D

/-- `invertible_product_right_inverse_tensorPow` を `NecSuf.invertible_product_right_inverse'`（`α := TensorPow M`）の特殊化として得る。 -/
theorem invertible_product_right_inverse_tensorPow_of_necSuf {M : ℕ} {g1 g2 h1 h2 : TensorPow M}
    (hg1 : g1 * h1 = 1) (hg2 : g2 * h2 = 1) : (g1 * g2) * (h2 * h1) = 1 :=
  NecSuf.invertible_product_right_inverse' mul_identity_matrix_tensorPow hg1 hg2

/-- `invertible_product_left_inverse_tensorPow` を `NecSuf.invertible_product_left_inverse'`（`α := TensorPow M`）の特殊化として得る。 -/
theorem invertible_product_left_inverse_tensorPow_of_necSuf {M : ℕ} {g1 g2 h1 h2 : TensorPow M}
    (hh1 : h1 * g1 = 1) (hh2 : h2 * g2 = 1) : (h2 * h1) * (g1 * g2) = 1 :=
  NecSuf.invertible_product_left_inverse' mul_identity_matrix_tensorPow hh1 hh2

/-- `def_invertible_elements_of_R` (ii) の結論: `g_1, g_2 ∈ R^×` なら `g_1g_2 ∈ R^×`（`R = Mat(2^M, ℂ)`。
`h := g_2^{-1}g_1^{-1}` の 2 本の鎖は上の二つの特殊化）。 -/
theorem invertible_product_isUnit_tensorPow {M : ℕ} {g1 g2 : TensorPow M}
    (hg1 : IsUnit g1) (hg2 : IsUnit g2) : IsUnit (g1 * g2) := by
  obtain ⟨u1, rfl⟩ := hg1
  obtain ⟨u2, rfl⟩ := hg2
  exact ⟨⟨(u1 : TensorPow M) * u2, ((u2⁻¹ : (TensorPow M)ˣ) : TensorPow M) * ((u1⁻¹ : (TensorPow M)ˣ) : TensorPow M),
    invertible_product_right_inverse_tensorPow_of_necSuf u1.mul_inv u2.mul_inv,
    invertible_product_left_inverse_tensorPow_of_necSuf u1.inv_mul u2.inv_mul⟩, rfl⟩

end Ising2D

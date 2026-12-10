/-
本文 `V1_minus_half_invertible`、`def_T_V_minus`、
`V_minus_factors_invertible`、`T_V_minus_is_conjugation` の具体版。
正本: `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`。
-/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.DefinitionV1MinusSquareRoot
import Ising2D.EigenvalueProblem.ReductionToATheta.DefinitionVPlus
import Ising2D.MathematicalTools.InvertibleMatricesLinearMapCorrespondenceAndConjugation.DefinitionTensorPowInvertibleElementsProduct

namespace Ising2D

/-- 本文 `V1_minus_half_invertible`。指数の負を左右に掛けた二つの積で逆元を作る。 -/
theorem isUnit_V1minusHalf {M : ℕ} (K1 : ℝ) : IsUnit (V1minusHalf M K1) := by
  let X : TensorPow M := ((Complex.I / 2) * (K1 : ℂ)) • H1minus M
  let h : TensorPow M := matExp (-X)
  have hright : V1minusHalf M K1 * h = 1 := by
    calc
      V1minusHalf M K1 * h = V1minusHalf M K1 * matExp (-X) := rfl
      _ = matExp (((Complex.I / 2) * (K1 : ℂ)) • H1minus M) * matExp (-X) := rfl
      _ = matExp X * matExp (-X) := rfl
      _ = matExp (-(-X)) * matExp (-X) := by rw [neg_neg_tensorPow]
      _ = 1 := matExp_neg_mul_matExp_tensorPow (-X)
  have hleft : h * V1minusHalf M K1 = 1 := by
    calc
      h * V1minusHalf M K1 = matExp (-X) * V1minusHalf M K1 := rfl
      _ = matExp (-X) * matExp (((Complex.I / 2) * (K1 : ℂ)) • H1minus M) := rfl
      _ = matExp (-X) * matExp X := rfl
      _ = 1 := matExp_neg_mul_matExp_tensorPow X
  exact ⟨⟨V1minusHalf M K1, h, hright, hleft⟩, rfl⟩

/-- `V1_minus_half_invertible` の二つの積から得る単元。 -/
noncomputable def V1minusHalfUnits (M : ℕ) (K1 : ℝ) : (TensorPow M)ˣ :=
  (isUnit_V1minusHalf (M := M) K1).unit

/-- 本文 `def_invertible_elements_of_R` (ii) の積への適用。 -/
private theorem isUnit_mul_tensorPow_minus {M : ℕ} {g1 g2 : TensorPow M}
    (hg1 : IsUnit g1) (hg2 : IsUnit g2) : IsUnit (g1 * g2) := by
  obtain ⟨u1, hu1⟩ := hg1
  obtain ⟨u2, hu2⟩ := hg2
  rw [← hu1, ← hu2]
  exact ⟨⟨(u1 : TensorPow M) * u2,
      ((u2⁻¹ : (TensorPow M)ˣ) : TensorPow M) * ((u1⁻¹ : (TensorPow M)ˣ) : TensorPow M),
      invertible_product_right_inverse_tensorPow u1.mul_inv u2.mul_inv,
      invertible_product_left_inverse_tensorPow u1.inv_mul u2.inv_mul⟩, rfl⟩

/-- 本文 `V_minus_factors_invertible`: 二つの因子の積、次にその積と半指数の積。 -/
theorem isUnit_VMinus {M : ℕ} {K2 : ℝ} (hK2 : 0 < K2) (K1 : ℝ) :
    IsUnit (VMinusOfTransfer M K1 K2) := by
  have hB : IsUnit (V1minusHalf M K1) := isUnit_V1minusHalf K1
  have hV2 : IsUnit (V2 M K2) := isUnit_V2 hK2
  have hBV2 : IsUnit (V1minusHalf M K1 * V2 M K2) :=
    isUnit_mul_tensorPow_minus hB hV2
  change IsUnit ((V1minusHalf M K1 * V2 M K2) * V1minusHalf M K1)
  exact isUnit_mul_tensorPow_minus hBV2 hB

/-- `V_minus_factors_invertible` の単元。 -/
noncomputable def VMinusOfTransferUnits (M : ℕ) {K2 : ℝ} (hK2 : 0 < K2)
    (K1 : ℝ) : (TensorPow M)ˣ :=
  (isUnit_VMinus (M := M) hK2 K1).unit

/-- 本文 `def_T_V_minus`: 三つの因子による共役を内側から合成する。 -/
noncomputable def TVMinus (M : ℕ) {K2 : ℝ} (hK2 : 0 < K2) (K1 : ℝ) :
    TensorPow M → TensorPow M :=
  TV (V1minusHalfUnits M K1) (V2Units M hK2)

/-- 本文 `T_V_minus_is_conjugation`: 二度の具体的な共役合成則による。 -/
theorem TVMinus_eq_TConj {M : ℕ} {K2 : ℝ} (hK2 : 0 < K2) (K1 : ℝ) :
    TVMinus M hK2 K1 = TConj (VMinusOfTransferUnits M hK2 K1) := by
  let uB := V1minusHalfUnits M K1
  let uV2 := V2Units M hK2
  have hB : IsUnit (V1minusHalf M K1) := isUnit_V1minusHalf K1
  have hV2 : IsUnit (V2 M K2) := isUnit_V2 hK2
  have hBV2 : IsUnit (V1minusHalf M K1 * V2 M K2) :=
    isUnit_mul_tensorPow_minus hB hV2
  have hV : IsUnit (VMinusOfTransfer M K1 K2) := isUnit_VMinus hK2 K1
  have hBV2_eq : hBV2.unit = uB * uV2 :=
    Units.ext (by rw [hBV2.unit_spec]; rfl)
  have hV_eq : hV.unit = hBV2.unit * uB :=
    Units.ext (by rw [hV.unit_spec, Units.val_mul, hBV2.unit_spec]; rfl)
  funext X
  calc
    TVMinus M hK2 K1 X = TConj uB (TConj uV2 (TConj uB X)) := rfl
    _ = (TConj uB ∘ TConj uV2) (TConj uB X) := rfl
    _ = TConj hBV2.unit (TConj uB X) := by
      rw [hBV2_eq]
      exact Conjugation.conj_comp_tensorPow (uB : TensorPow M)
        ((uB⁻¹ : (TensorPow M)ˣ) : TensorPow M) (uV2 : TensorPow M)
        ((uV2⁻¹ : (TensorPow M)ˣ) : TensorPow M)
        uB.mul_inv uB.inv_mul uV2.mul_inv uV2.inv_mul _
    _ = (TConj hBV2.unit ∘ TConj uB) X := rfl
    _ = TConj hV.unit X := by
      rw [hV_eq]
      exact Conjugation.conj_comp_tensorPow (hBV2.unit : TensorPow M)
        ((hBV2.unit⁻¹ : (TensorPow M)ˣ) : TensorPow M) (uB : TensorPow M)
        ((uB⁻¹ : (TensorPow M)ˣ) : TensorPow M)
        hBV2.unit.mul_inv hBV2.unit.inv_mul uB.mul_inv uB.inv_mul _
    _ = TConj (VMinusOfTransferUnits M hK2 K1) X := by
      rw [show hV.unit = VMinusOfTransferUnits M hK2 K1 from
        Units.ext (by rw [hV.unit_spec]; rfl)]

end Ising2D

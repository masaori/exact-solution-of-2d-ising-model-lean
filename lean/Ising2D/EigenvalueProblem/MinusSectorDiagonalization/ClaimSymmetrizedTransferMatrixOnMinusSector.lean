/-
本文 `symmetrized_transfer_matrix_on_minus_sector` の具体版。
半指数の作用、射影後の行列等式、対称化行列の積の鎖を本文の順に示す。
-/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimV1RestrictionToOddEigenspace
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimMinusProjectorCommutesWithVMinus
import Ising2D.PartitionFunction.ProjectionAndJordanWigner.PhysicalSymTransferBridge
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesProduct
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionOfOneHalfIsInverseOfTwo
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexNumbersFormAField
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexQuotient

namespace Ising2D

open Matrix

/-- `2_ℂ ≠ 0_ℂ`（第 1 成分が実数 `2 ≠ 0`）。 -/
private theorem minus_sector_two_ne_zero : (2 : ℂ) ≠ 0 := by
  intro h
  have hre : (2 : ℝ) = 0 := congrArg Complex.re h
  norm_num at hre

/-- 本文 `symmetrized_transfer_matrix_on_minus_sector`: `W P⁽⁻⁾ = V⁽⁻⁾ P⁽⁻⁾`。 -/
theorem symmetrized_transfer_matrix_on_minus_sector (r : ℕ) (K1 : ℝ)
    {K2 : ℝ} (hK2 : 0 < K2) :
    physicalSymTransferC (r + 2) K1 K2 * epsProjMinus (r + 2) =
      VMinusOfTransfer (r + 2) K1 K2 * epsProjMinus (r + 2) := by
  let B : TensorPow (r + 2) := physicalV1halfC (r + 2) K1
  let C : TensorPow (r + 2) := V1minusHalf (r + 2) K1
  let V : TensorPow (r + 2) := V2 (r + 2) K2
  let P : TensorPow (r + 2) := epsProjMinus (r + 2)
  let D : TensorPow (r + 2) :=
    ∑ m : Fin (r + 2), sigmaZ m * sigmaZ (nextSite m)
  have hreal : (((K1 / 2 : ℝ) : ℂ)) =
      ((1 / 2 : ℝ) : ℂ) * (K1 : ℂ) := by
    calc
      (((K1 / 2 : ℝ) : ℂ)) = (((1 / 2 : ℝ) * K1 : ℝ) : ℂ) := by
        congr 1
        ring
      _ = ((1 / 2 : ℝ) : ℂ) * (K1 : ℂ) := (real_inclusion_mul _ _).symm
  have hBf : ∀ f : Conf (r + 2) → ℂ,
      f ∈ oddEigenvectors (r + 2) (by omega) → B *ᵥ f = C *ᵥ f := by
    intro f hf
    calc
      B *ᵥ f = (matExp ((((K1 / 2 : ℝ) : ℂ)) • D)) *ᵥ f := rfl
      _ = V1 (r + 2) (K1 / 2) *ᵥ f := by
        change V1PauliForm (r + 2) ((K1 / 2 : ℝ) : ℂ) *ᵥ f = _
        rw [← first_transfer_matrix_pauli_form]
      _ = (matExp ((Complex.I * (((K1 / 2 : ℝ) : ℂ))) • H1minus (r + 2))) *ᵥ f := by
        rw [V1_restriction_to_odd_eigenspace r (K1 / 2) hf]
        rfl
      _ = (matExp ((Complex.I * (((1 / 2 : ℝ) : ℂ) * (K1 : ℂ))) •
          H1minus (r + 2))) *ᵥ f := by rw [hreal]
      _ = (matExp (((Complex.I * ((1 / 2 : ℝ) : ℂ)) * (K1 : ℂ)) •
          H1minus (r + 2))) *ᵥ f := by rw [complex_numbers_form_a_field_mul_assoc]
      _ = (matExp (((Complex.I * (2 : ℂ)⁻¹) * (K1 : ℂ)) •
          H1minus (r + 2))) *ᵥ f := by
        rw [real_inclusion_half_eq_inv_two, Complex.ofReal_ofNat]
      _ = (matExp (((Complex.I / 2) * (K1 : ℂ)) • H1minus (r + 2))) *ᵥ f := by
        rw [complex_div_eq_mul_inv Complex.I 2 minus_sector_two_ne_zero]
      _ = V1minusHalf (r + 2) K1 *ᵥ f := rfl
      _ = C *ᵥ f := rfl
  have hBP : B * P = C * P := by
    apply (end_is_algebra_isomorphism (r + 2)).1.2.2.1
    funext x
    calc
      endMap (B * P) x = (B * P) *ᵥ x := endMap_eq_mulVec _ _
      _ = B *ᵥ (P *ᵥ x) := mat_mult_associative_mulVec_tensorPow _ _ _
      _ = C *ᵥ (P *ᵥ x) := hBf _ (by
        change epsilon (r + 2) *ᵥ (P *ᵥ x) = -(P *ᵥ x)
        have hRange : P *ᵥ x ∈ Set.range
            (fun y : Conf (r + 2) → ℂ => epsProjMinus (r + 2) *ᵥ y) := ⟨x, rfl⟩
        rw [epsProjMinus_image] at hRange
        change epsilon (r + 2) *ᵥ (P *ᵥ x) = -(P *ᵥ x) at hRange
        exact hRange)
      _ = (C * P) *ᵥ x := (mat_mult_associative_mulVec_tensorPow _ _ _).symm
      _ = endMap (C * P) x := (endMap_eq_mulVec _ _).symm
  have hCP : C * P = P * C := (epsProjMinus_commute_V1minusHalf r K1).symm.eq
  have hVP : V * P = P * V := (epsProjMinus_commute_V2 hK2).symm.eq
  calc
    physicalSymTransferC (r + 2) K1 K2 * epsProjMinus (r + 2)
        = ((B * V) * B) * P := rfl
    _ = (B * V) * (B * P) := mat_mult_associative_tensorPow _ _ _
    _ = (B * V) * (C * P) := by rw [hBP]
    _ = (B * V) * (P * C) := by rw [hCP]
    _ = ((B * V) * P) * C := (mat_mult_associative_tensorPow _ _ _).symm
    _ = (B * (V * P)) * C := by rw [mat_mult_associative_tensorPow B V P]
    _ = (B * (P * V)) * C := by rw [hVP]
    _ = ((B * P) * V) * C := by rw [mat_mult_associative_tensorPow B P V]
    _ = ((C * P) * V) * C := by rw [hBP]
    _ = (C * (P * V)) * C := by rw [mat_mult_associative_tensorPow C P V]
    _ = (C * (V * P)) * C := by rw [hVP]
    _ = ((C * V) * P) * C := by rw [mat_mult_associative_tensorPow C V P]
    _ = (C * V) * (P * C) := mat_mult_associative_tensorPow _ _ _
    _ = (C * V) * (C * P) := by rw [hCP]
    _ = ((C * V) * C) * P := (mat_mult_associative_tensorPow _ _ _).symm
    _ = VMinusOfTransfer (r + 2) K1 K2 * epsProjMinus (r + 2) := rfl

end Ising2D

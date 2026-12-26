/- 本文 `constant_c_value_odd_sector` の Step 3。 -/
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexInverse
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimConstantCOddSectorPreparations
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimTraceHatVprime

namespace Ising2D
open Matrix

variable {M : ℕ} {K2 : ℝ}

/-- 本文の `W = c⁻¹(V̂′)⁻¹`。 -/
noncomputable def constantCWOdd (F : HatFermiSetup M) (c : ℂ) : TensorPow M :=
  c⁻¹ • (((F.VprimeUnits)⁻¹ : (TensorPow M)ˣ) : TensorPow M)

/-- 本文 Step 3 の第一の積の鎖。 -/
theorem VMinus_mul_constantCWOdd (F : HatFermiSetup M) (K1 : ℝ) (hc : c ≠ 0)
    (hVeq : VMinusOfTransfer M K1 K2 = c • F.Vprime) :
    VMinusOfTransfer M K1 K2 * constantCWOdd F c = 1 := by
  let u := F.VprimeUnits
  calc VMinusOfTransfer M K1 K2 * constantCWOdd F c
      = (c • (u : TensorPow M)) * (c⁻¹ • ((u⁻¹ : (TensorPow M)ˣ) : TensorPow M)) := by
          rw [hVeq, constantCWOdd, F.VprimeUnits_val]
    _ = c • ((u : TensorPow M) * (c⁻¹ • ((u⁻¹ : (TensorPow M)ˣ) : TensorPow M))) :=
          smul_mul_matrix_tensorPow _ _ _
    _ = c • (c⁻¹ • ((u : TensorPow M) * ((u⁻¹ : (TensorPow M)ˣ) : TensorPow M))) := by
          rw [mul_smul_matrix_tensorPow]
    _ = (c * c⁻¹) • ((u : TensorPow M) * ((u⁻¹ : (TensorPow M)ˣ) : TensorPow M)) := by
          rw [scalar_multiple_is_associative_tensorPow]
    _ = (1 : ℂ) • ((u : TensorPow M) * ((u⁻¹ : (TensorPow M)ˣ) : TensorPow M)) := by
          rw [complex_mul_inv_cancel _ hc]
    _ = (1 : ℂ) • (1 : TensorPow M) := by rw [Units.mul_inv]
    _ = 1 := one_smul_tensorPow _

/-- 本文 Step 3 の第二の積の鎖。 -/
theorem constantCWOdd_mul_VMinus (F : HatFermiSetup M) (K1 : ℝ) (hc : c ≠ 0)
    (hVeq : VMinusOfTransfer M K1 K2 = c • F.Vprime) :
    constantCWOdd F c * VMinusOfTransfer M K1 K2 = 1 := by
  let u := F.VprimeUnits
  calc constantCWOdd F c * VMinusOfTransfer M K1 K2
      = (c⁻¹ • ((u⁻¹ : (TensorPow M)ˣ) : TensorPow M)) * (c • (u : TensorPow M)) := by
          rw [hVeq, constantCWOdd, F.VprimeUnits_val]
    _ = c⁻¹ • (((u⁻¹ : (TensorPow M)ˣ) : TensorPow M) * (c • (u : TensorPow M))) :=
          smul_mul_matrix_tensorPow _ _ _
    _ = c⁻¹ • (c • (((u⁻¹ : (TensorPow M)ˣ) : TensorPow M) * (u : TensorPow M))) := by
          rw [mul_smul_matrix_tensorPow]
    _ = (c⁻¹ * c) • (((u⁻¹ : (TensorPow M)ˣ) : TensorPow M) * (u : TensorPow M)) := by
          rw [scalar_multiple_is_associative_tensorPow]
    _ = (1 : ℂ) • (((u⁻¹ : (TensorPow M)ˣ) : TensorPow M) * (u : TensorPow M)) := by
          rw [complex_inv_mul_cancel _ hc]
    _ = (1 : ℂ) • (1 : TensorPow M) := by rw [Units.inv_mul]
    _ = 1 := one_smul_tensorPow _

/-- 本文 Step 3 の逆元の一意性。 -/
theorem VMinusExplicitInv_eq_constantCWOdd (F : HatFermiSetup M) (K1 : ℝ)
    (hK2 : 0 < K2) (hc : c ≠ 0)
    (hVeq : VMinusOfTransfer M K1 K2 = c • F.Vprime) :
    VMinusExplicitInv M K1 K2 = constantCWOdd F c := by
  obtain ⟨u, hu, huinv⟩ := VMinus_isUnit_and_inv_eq (M := M) (K2 := K2) K1 hK2
  let w : (TensorPow M)ˣ :=
    ⟨VMinusOfTransfer M K1 K2, constantCWOdd F c,
      VMinus_mul_constantCWOdd F K1 hc hVeq,
      constantCWOdd_mul_VMinus F K1 hc hVeq⟩
  have huw : u = w := tensorPow_units_correspond_to_invertible_elements.2.2.1 u w hu
  calc VMinusExplicitInv M K1 K2
      = ((u⁻¹ : (TensorPow M)ˣ) : TensorPow M) := huinv.symm
    _ = ((w⁻¹ : (TensorPow M)ˣ) : TensorPow M) := by rw [huw]
    _ = constantCWOdd F c := rfl

/-- 本文 Step 3 の `tr(V^{(-)}) = c t_C` の鎖。 -/
theorem trace_VMinus_eq_c_mul (F : HatFermiSetup M) (K1 : ℝ)
    (hVeq : VMinusOfTransfer M K1 K2 = c • F.Vprime)
    (ht : F.Vprime.trace = (t : ℂ)) :
    (VMinusOfTransfer M K1 K2).trace = c * (t : ℂ) :=
  calc (VMinusOfTransfer M K1 K2).trace
      = (c • F.Vprime).trace := by rw [hVeq]
    _ = c * F.Vprime.trace := trace_smul_tensorPow (card_conf_is_at_least_one M) _ _
    _ = c * (t : ℂ) := by rw [ht]

/-- 本文 Step 3 の `tr((V^{(-)})⁻¹) = c⁻¹ t_C` の鎖。 -/
theorem trace_VMinusInv_eq_cinv_mul (F : HatFermiSetup M) (K1 : ℝ)
    (hK2 : 0 < K2) (hc : c ≠ 0)
    (hVeq : VMinusOfTransfer M K1 K2 = c • F.Vprime)
    (htinv : ((((F.VprimeUnits)⁻¹ : (TensorPow M)ˣ) : TensorPow M)).trace = (t : ℂ)) :
    (VMinusExplicitInv M K1 K2).trace = c⁻¹ * (t : ℂ) :=
  calc (VMinusExplicitInv M K1 K2).trace
      = (constantCWOdd F c).trace := by rw [VMinusExplicitInv_eq_constantCWOdd F K1 hK2 hc hVeq]
    _ = c⁻¹ * ((((F.VprimeUnits)⁻¹ : (TensorPow M)ˣ) : TensorPow M)).trace :=
          trace_smul_tensorPow (card_conf_is_at_least_one M) _ _
    _ = c⁻¹ * (t : ℂ) := by rw [htinv]

end Ising2D

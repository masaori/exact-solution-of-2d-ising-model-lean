/-
本文 `V_minus_eq_c_hat_Vprime` の具体版。
二つの共役の一致から `W := (V̂′)⁻¹ V⁽⁻⁾` が中心にあることを示し、
複素行列の中心がスカラーである具体版を適用する。
-/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimTVMinusEqTHatVprime
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimVPlusEqCCheckVprime
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.LemmaCentralizerIsScalar
import Ising2D.MathematicalTools.InvertibleMatricesLinearMapCorrespondenceAndConjugation.DefinitionTensorPowInvertibleElementsProduct
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowZeroMatrixProductAndSumEquations
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowZeroScalarMultipleAndMatrixSumCommutative

namespace Ising2D
namespace HatFermiSetup

variable {M : ℕ} (F : HatFermiSetup M)

/-- 本文 Step 1: `V̂′ W = V⁽⁻⁾`。 -/
theorem Vprime_mul_comparisonUnit :
    F.Vprime * (((F.VprimeUnits)⁻¹ * VMinusOfTransferUnits M F.P.K2_pos F.P.K1 :
      (TensorPow M)ˣ) : TensorPow M) = VMinusOfTransfer M F.P.K1 F.P.K2 := by
  let v := F.VprimeUnits
  let u := VMinusOfTransferUnits M F.P.K2_pos F.P.K1
  change (v : TensorPow M) * ((v⁻¹ * u : (TensorPow M)ˣ) : TensorPow M) =
    (u : TensorPow M)
  calc
    (v : TensorPow M) * ((v⁻¹ * u : (TensorPow M)ˣ) : TensorPow M)
        = (v : TensorPow M) * (((v⁻¹ : (TensorPow M)ˣ) : TensorPow M) * (u : TensorPow M)) := rfl
    _ = ((v : TensorPow M) * (((v⁻¹ : (TensorPow M)ˣ) : TensorPow M))) * (u : TensorPow M) := by
          rw [← mat_mult_associative_tensorPow]
    _ = (1 : TensorPow M) * (u : TensorPow M) := by rw [Units.mul_inv]
    _ = (u : TensorPow M) := identity_matrix_mul_tensorPow _

/-- 本文 Step 2: 比較行列 `W` は全ての複素行列と可換。 -/
theorem comparisonUnit_commutes (x : TensorPow M) :
    (((F.VprimeUnits)⁻¹ * VMinusOfTransferUnits M F.P.K2_pos F.P.K1 :
      (TensorPow M)ˣ) : TensorPow M) * x =
      x * (((F.VprimeUnits)⁻¹ * VMinusOfTransferUnits M F.P.K2_pos F.P.K1 :
        (TensorPow M)ˣ) : TensorPow M) := by
  let u := VMinusOfTransferUnits M F.P.K2_pos F.P.K1
  let v := F.VprimeUnits
  let W : (TensorPow M)ˣ := v⁻¹ * u
  have hconj (y : TensorPow M) : TConj u y = TConj v y := by
    rw [← TVMinus_eq_TConj F.P.K2_pos F.P.K1]
    exact F.TVMinus_eq_TVprime y
  have hu : (u : TensorPow M) = (v : TensorPow M) * (W : TensorPow M) :=
    (F.Vprime_mul_comparisonUnit).symm
  have huInv : ((u⁻¹ : (TensorPow M)ˣ) : TensorPow M) =
      ((W⁻¹ : (TensorPow M)ˣ) : TensorPow M) *
        ((v⁻¹ : (TensorPow M)ˣ) : TensorPow M) := by
    have hprod : ((v : TensorPow M) * (W : TensorPow M)) *
        (((W⁻¹ : (TensorPow M)ˣ) : TensorPow M) *
          ((v⁻¹ : (TensorPow M)ˣ) : TensorPow M)) = 1 :=
      invertible_product_right_inverse_tensorPow v.mul_inv W.mul_inv
    calc
      ((u⁻¹ : (TensorPow M)ˣ) : TensorPow M)
          = ((u⁻¹ : (TensorPow M)ˣ) : TensorPow M) * 1 := by
              rw [mul_identity_matrix_tensorPow]
      _ = ((u⁻¹ : (TensorPow M)ˣ) : TensorPow M) *
          (((v : TensorPow M) * (W : TensorPow M)) *
            (((W⁻¹ : (TensorPow M)ˣ) : TensorPow M) *
              ((v⁻¹ : (TensorPow M)ˣ) : TensorPow M))) := by rw [hprod]
      _ = (((u⁻¹ : (TensorPow M)ˣ) : TensorPow M) *
          ((v : TensorPow M) * (W : TensorPow M))) *
            (((W⁻¹ : (TensorPow M)ˣ) : TensorPow M) *
              ((v⁻¹ : (TensorPow M)ˣ) : TensorPow M)) :=
                (mat_mult_associative_tensorPow _ _ _).symm
      _ = (1 : TensorPow M) *
          (((W⁻¹ : (TensorPow M)ˣ) : TensorPow M) *
            ((v⁻¹ : (TensorPow M)ˣ) : TensorPow M)) := by
              rw [← hu, u.inv_mul]
      _ = ((W⁻¹ : (TensorPow M)ˣ) : TensorPow M) *
          ((v⁻¹ : (TensorPow M)ˣ) : TensorPow M) := by
              rw [identity_matrix_mul_tensorPow]
  have hconjMat : ((u : TensorPow M) * x) * ((u⁻¹ : (TensorPow M)ˣ) : TensorPow M) =
      ((v : TensorPow M) * x) * ((v⁻¹ : (TensorPow M)ˣ) : TensorPow M) := hconj x
  have hsandwich : ((v : TensorPow M) * ((W : TensorPow M) * x *
      ((W⁻¹ : (TensorPow M)ˣ) : TensorPow M))) *
      ((v⁻¹ : (TensorPow M)ˣ) : TensorPow M) =
      ((v : TensorPow M) * x) * ((v⁻¹ : (TensorPow M)ˣ) : TensorPow M) := by
    calc
      ((v : TensorPow M) * ((W : TensorPow M) * x *
          ((W⁻¹ : (TensorPow M)ˣ) : TensorPow M))) *
          ((v⁻¹ : (TensorPow M)ˣ) : TensorPow M)
          = (((v : TensorPow M) * (W : TensorPow M)) * x) *
              (((W⁻¹ : (TensorPow M)ˣ) : TensorPow M) *
                ((v⁻¹ : (TensorPow M)ˣ) : TensorPow M)) := by
                  simp only [mat_mult_associative_tensorPow]
      _ = ((u : TensorPow M) * x) * ((u⁻¹ : (TensorPow M)ˣ) : TensorPow M) := by
            rw [← hu, ← huInv]
      _ = ((v : TensorPow M) * x) * ((v⁻¹ : (TensorPow M)ˣ) : TensorPow M) := hconjMat
  have hfix : ((W : TensorPow M) * x) *
      ((W⁻¹ : (TensorPow M)ˣ) : TensorPow M) = x := by
    have hright := congrArg (fun z : TensorPow M => z * (v : TensorPow M)) hsandwich
    have hright' : (v : TensorPow M) *
        (((W : TensorPow M) * x) * ((W⁻¹ : (TensorPow M)ˣ) : TensorPow M)) =
        (v : TensorPow M) * x := by
      simpa only [mat_mult_associative_tensorPow, Units.inv_mul,
        mul_identity_matrix_tensorPow] using hright
    calc
      ((W : TensorPow M) * x) * ((W⁻¹ : (TensorPow M)ˣ) : TensorPow M)
          = (((v⁻¹ : (TensorPow M)ˣ) : TensorPow M) * (v : TensorPow M)) *
              (((W : TensorPow M) * x) * ((W⁻¹ : (TensorPow M)ˣ) : TensorPow M)) := by
                rw [Units.inv_mul, identity_matrix_mul_tensorPow]
      _ = ((v⁻¹ : (TensorPow M)ˣ) : TensorPow M) *
          ((v : TensorPow M) * (((W : TensorPow M) * x) *
            ((W⁻¹ : (TensorPow M)ˣ) : TensorPow M))) :=
              mat_mult_associative_tensorPow _ _ _
      _ = ((v⁻¹ : (TensorPow M)ˣ) : TensorPow M) * ((v : TensorPow M) * x) := by
            rw [hright']
      _ = (((v⁻¹ : (TensorPow M)ˣ) : TensorPow M) * (v : TensorPow M)) * x :=
            (mat_mult_associative_tensorPow _ _ _).symm
      _ = x := by rw [Units.inv_mul, identity_matrix_mul_tensorPow]
  calc
    (W : TensorPow M) * x =
        (((W : TensorPow M) * x) *
          ((W⁻¹ : (TensorPow M)ˣ) : TensorPow M)) * (W : TensorPow M) := by
            rw [mat_mult_associative_tensorPow, Units.inv_mul,
              mul_identity_matrix_tensorPow]
    _ = x * (W : TensorPow M) := by rw [hfix]

/-- 本文 Step 3〜5: `V⁽⁻⁾` は `V̂′` の零でない複素数倍。 -/
theorem VMinus_eq_smul_Vprime :
    ∃ c : ℂ, c ≠ 0 ∧
      VMinusOfTransfer M F.P.K1 F.P.K2 = c • F.Vprime := by
  let u := VMinusOfTransferUnits M F.P.K2_pos F.P.K1
  let v := F.VprimeUnits
  let W : (TensorPow M)ˣ := v⁻¹ * u
  obtain ⟨c, hc⟩ := centralizer_is_scalar (W : TensorPow M) (F.comparisonUnit_commutes)
  have hWne : (W : TensorPow M) ≠ 0 := by
    intro hzero
    have hone : (1 : TensorPow M) = 0 := by
      have h := W.mul_inv
      rw [hzero, zero_matrix_mul_tensorPow] at h
      exact h.symm
    have hentry := congrArg
      (fun A : TensorPow M => A (fun _ => 0) (fun _ => 0)) hone
    have hentry' : (1 : ℂ) = 0 :=
      (Matrix.one_apply_eq (α := ℂ) (fun _ => 0 : Conf M)).symm.trans hentry
    exact one_ne_zero (α := ℝ) (congrArg Complex.re hentry')
  have hc0 : c ≠ 0 := by
    intro hzero
    apply hWne
    rw [hc, hzero, zero_smul_tensorPow]
  refine ⟨c, hc0, ?_⟩
  calc
    VMinusOfTransfer M F.P.K1 F.P.K2 = F.Vprime * (W : TensorPow M) :=
      (F.Vprime_mul_comparisonUnit).symm
    _ = F.Vprime * (c • (1 : TensorPow M)) := by rw [hc]
    _ = c • (F.Vprime * (1 : TensorPow M)) := mul_smul_matrix_tensorPow _ _ _
    _ = c • F.Vprime := by rw [mul_identity_matrix_tensorPow]

end HatFermiSetup
end Ising2D

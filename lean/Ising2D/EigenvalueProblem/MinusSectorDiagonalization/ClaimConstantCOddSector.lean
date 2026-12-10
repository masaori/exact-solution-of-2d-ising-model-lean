/- 本文 `constant_c_value_odd_sector` の具体版。 -/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimConstantCOddSectorStep3
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimVMinusEqCHatVprime

namespace Ising2D

/-- `V^{(-)} = cV̂′` の係数は、トレースの二つの鎖と正値性から決まる。 -/
theorem constant_c_value_odd_sector_of_eq {r : ℕ} (F : HatFermiSetup (r + 2))
    (K1 : ℝ) {K2 : ℝ} (hK2 : 0 < K2) {c : ℂ}
    (hVeq : VMinusOfTransfer (r + 2) K1 K2 = c • F.Vprime) :
    c = (((2 * Real.sinh (2 * K2)) ^ (((r + 2 : ℕ) : ℝ) / 2) : ℝ) : ℂ) := by
  have hcne : c ≠ 0 := by
    intro h0
    have h := VMinus_mul_explicitInv (M := r + 2) (K2 := K2) K1 hK2
    rw [hVeq, h0, zero_smul_tensorPow, zero_matrix_mul_tensorPow] at h
    have hentry := congrArg
      (fun A : TensorPow (r + 2) => A (fun _ => 0) (fun _ => 0)) h
    norm_num at hentry
  let a : ℝ := (2 * Real.sinh (2 * K2)) ^ (((r + 2 : ℕ) : ℝ) / 2)
  let t : ℝ := ∏ j : Fin (r + 2),
    2 * Real.cosh (hatEpsilon F.P (r + 2) (HatFermiSetup.hatIdxOfFin j).1 / 2)
  have ha : 0 < a := V2_prefactor_pos hK2 (r + 2)
  have ht : 0 < t ∧ F.Vprime.trace = (t : ℂ) ∧
      ((((F.VprimeUnits)⁻¹ : (TensorPow (r + 2))ˣ) : TensorPow (r + 2))).trace = (t : ℂ) :=
    F.trace_of_hat_Vprime (r := r + 1)
  obtain ⟨q, hqpos, hq⟩ := trace_VMinus_pos K1 hK2 F.hM
  exact constant_c_steps_four_five hcne
    (trace_VMinus_eq_tauMinus (r + 2) K1 hK2)
    (trace_VMinusInv_eq_tauMinusPrime (r + 2) K1 K2)
    (tauMinusPrime_eq_tauMinus (r + 2) (by omega) K1 K2)
    (trace_VMinus_eq_c_mul F K1 hVeq ht.2.1)
    (trace_VMinusInv_eq_cinv_mul F K1 hK2 hcne hVeq ht.2.2)
    hq ha hqpos ht.1

/-- 本文 `constant_c_value_odd_sector`: 係数の一意性と代入後の等式。 -/
theorem constant_c_value_odd_sector {r : ℕ} (F : HatFermiSetup (r + 2)) :
    (∀ c : ℂ, VMinusOfTransfer (r + 2) F.P.K1 F.P.K2 = c • F.Vprime →
      c = (((2 * Real.sinh (2 * F.P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2) : ℝ) : ℂ)) ∧
    VMinusOfTransfer (r + 2) F.P.K1 F.P.K2 =
      ((((2 * Real.sinh (2 * F.P.K2)) ^ (((r + 2 : ℕ) : ℝ) / 2) : ℝ) : ℂ)) • F.Vprime := by
  constructor
  · intro c hVeq
    exact constant_c_value_odd_sector_of_eq F F.P.K1 F.P.K2_pos hVeq
  · obtain ⟨c, _, hVeq⟩ := F.VMinus_eq_smul_Vprime
    have hc := constant_c_value_odd_sector_of_eq F F.P.K1 F.P.K2_pos hVeq
    rw [hc] at hVeq
    exact hVeq

end Ising2D

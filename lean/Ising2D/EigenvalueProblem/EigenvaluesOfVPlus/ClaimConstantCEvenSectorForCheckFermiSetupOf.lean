/-
# 定数 `c` の決定（偶セクター）を具体的な `V^{(+)}` について述べた形（**具体版**）

対応する人手証明（`structured-latex/content/eigenvalue_problem_eigenvalues_of_V_plus.ts`）:
`constant_c_value_even_sector`（`evenEigen_009_claim_constant_c_value_even_sector`）。

人手の主張は、`V_plus_eq_c_check_Vprime` の `V^{(+)} = cV̌'` を満たす `c ∈ ℂ^×` が `((2s_2)^{M/2})_ℂ` であり、すなわち
`V^{(+)} = ((2 sinh 2K_2)^{M/2})_ℂ V̌'` であることを、具体的な `V^{(+)}` と `V̌'` について述べる。`constant_c_value_even_sector_checkFermiSetupOf` は
その形で、`c` を `V_plus_eq_c_check_Vprime` の具体版 `VPlus_eq_smul_checkVprime_of_dual` から、準備の `r` を
`trace_V_plus_is_positive` の具体版 `trace_VPlusOfTransfer_pos` から取り、準備・Step 1〜5 を `CheckFermiSetup` の
一般の `V̌'` について書いた `constant_c_value_even_sector_of_trace_pos`（`ClaimConstantCEvenSector.lean`）を当てて `c = ((2s_2)^{M/2})_ℂ` を得たあと、
人手の最後の第二の鎖（`V^{(+)} = cV̌' = ((2 sinh 2K_2)^{M/2})_ℂ V̌'`）を書く。

`V̌'` は章「`A(θ~_μ)` の対角化と `V^{(+)}` の指数表示」の `ψ̌` から作った `CheckFermiSetup`（`checkFermiSetupOf`）の `Vprime` で、
`VPlus_eq_smul_checkVprime_of_dual` の `checkVprime` と同じ行列であること（`checkFermiSetupOf_Vprime`）で付け替える（運ぶ段。人手の証明の行ではない）。
人手の `s_2 = sinh 2K_2` は、Lean の `VPlus`・`V̌'` の引数 `s2` に `Real.sinh (2 * P.K2)` を渡すことで受け持つ。
`s_2 > 0` は `def_second_transfer_matrix_prefactor` の底の正値性 `secondTransferPrefactor_base_pos` から取る。

`checkFermiSetupOf`・`checkFermiSetupOf_Xop`・`checkFermiSetupOf_Vprime` と、添字の付け替え `finCheckIdxEquiv`、`star_ofReal_self` も
このファイルに置く。`eigenvalues_of_V_plus` を具体的な `V^{(+)}` について述べた `VPlus_mul_Qproj_checkFermiSetupOf`
（`TheoremEigenvaluesVPlusForCheckFermiSetupOf.lean`）がこれらを使い、その定理を `Ising2D.VPlusData`
（`EigenvalueProblem/EigenvectorOfMaxEigenvalue/ClaimTraceEpsilonVPlusViaCheckEigenvalues.lean`）が使うためである。
-/
import Ising2D.EigenvalueProblem.EigenvaluesOfVPlus.ClaimCheckJointEigenspace
import Ising2D.EigenvalueProblem.EigenvaluesOfVPlus.ClaimConstantCEvenSector
import Ising2D.EigenvalueProblem.EigenvaluesOfVPlus.ClaimVPlusPositiveDefinite
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimCheckFermiResultsUnconditional
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimEigenvaluesCheckVprime
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimCheckFermiActionsUnconditional
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.DefinitionCheckVprime
import Ising2D.EigenvalueProblem.ReductionToATheta.DefinitionVPlus
import Ising2D.PartitionFunction.TransferMatrixRepresentation.ClaimSecondTransferMatrixPauliForm

namespace Ising2D

variable {M : ℕ}

/-- `Fin M` と章「`V^{(+)}` の固有値」の添字型 `CheckIdx M = 𝓜̌` の間の全単射（`j` を写像の像 `finIndexToZZ M j` へ送る
`CheckFermiSetup.checkIdxOfFin`。`def_index_set_from_one_to_n`）。 -/
noncomputable def finCheckIdxEquiv (M : ℕ) : Fin M ≃ CheckIdx M :=
  Equiv.ofBijective CheckFermiSetup.checkIdxOfFin
    ⟨CheckFermiSetup.checkIdxOfFin_injective, CheckFermiSetup.checkIdxOfFin_surjective⟩

theorem star_ofReal_self (r : ℝ) : star ((r : ℝ) : ℂ) = ((r : ℝ) : ℂ) := by
  rw [Complex.star_def, Complex.conj_ofReal]

/-! ## 章 016 の `ψ̌` から章 017 の `CheckFermiSetup` を作る -/

/-- **章 016 から `Ising2D.CheckFermiSetup` を構成する**（仮定は `M ≠ 0` だけ）。 -/
noncomputable def checkFermiSetupOf (P : IsingParam) {M : ℕ} (hM : M ≠ 0) :
    CheckFermiSetup M where
  P := P
  hM := hM

/-- 章 017 の `X̌` は章 016 の `checkX`（`EigenvalueProblem/DiagonalizationAndExponentialForm/DefinitionCheckVprime.lean`）と同じ行列。 -/
theorem checkFermiSetupOf_Xop (P : IsingParam) (hM : M ≠ 0) :
    (checkFermiSetupOf P hM).Xop (fun i => gammaTilde P M i.1)
      = checkX P.const M (gammaTildeC P M) := by
  rw [CheckFermiSetup.Xop, checkX]
  exact (Fintype.sum_bijective (finCheckIdxEquiv M) (finCheckIdxEquiv M).bijective _ _
    (fun _ => rfl)).symm

/-- 章 017 の `V̌' = exp(X̌)` は章 016 の `checkVprime` と同じ行列。 -/
theorem checkFermiSetupOf_Vprime (P : IsingParam) (hM : M ≠ 0) :
    (checkFermiSetupOf P hM).Vprime (fun i => gammaTilde P M i.1)
      = checkVprime P.const M (gammaTildeC P M) := by
  rw [CheckFermiSetup.Vprime, checkVprime, checkFermiSetupOf_Xop]

/-- **人手 `constant_c_value_even_sector`** を具体的な `V^{(+)}` について述べた形: `V^{(+)} = ((2 sinh 2K_2)^{M/2})_ℂ V̌'`。 -/
theorem constant_c_value_even_sector_checkFermiSetupOf (P : IsingParam)
    (hM : M ≠ 0) (hM2 : 2 ≤ M) :
    VPlus M (Real.sinh (2 * P.K2)) (P.K1 : ℂ) (P.K2star : ℂ)
      = ((((2 * Real.sinh (2 * P.K2)) ^ ((M : ℝ) / 2) : ℝ) : ℂ))
          • (checkFermiSetupOf P hM).Vprime (fun i => gammaTilde P M i.1) := by
  -- `s_2 > 0`（`def_second_transfer_matrix_prefactor` の底 `2s_2 > 0`）
  have hs2 : 0 < Real.sinh (2 * P.K2) := by
    have h := secondTransferPrefactor_base_pos P.K2_pos
    linarith
  -- 主張の `c`: `V_plus_eq_c_check_Vprime` の `V^{(+)} = cV̌'` を満たす `c ∈ ℂ^×`
  obtain ⟨c, -, hc⟩ := VPlus_eq_smul_checkVprime_of_dual P hM hM2
  have hVeq : VPlus M (Real.sinh (2 * P.K2)) (P.K1 : ℂ) (P.K2star : ℂ)
      = c • (checkFermiSetupOf P hM).Vprime (fun i => gammaTilde P M i.1) := by
    rw [hc, checkFermiSetupOf_Vprime]                   -- 運ぶ段（二つの `V̌'` は同じ行列）
  -- 準備の `r`: `tr(V^{(+)}) = r_ℂ`（`trace_V_plus_is_positive`。人手 `def_V_plus` の `V^{(+)}` について述べた
  -- `trace_VPlusOfTransfer_pos` を、`VPlusOfTransfer_eq_VPlus`（`def_V_plus`）と `K_2^*` の定め方で `VPlus` の形へ運ぶ）
  have hr : ∃ r : ℝ, 0 < r
      ∧ tensorPowTrace (card_conf_is_at_least_one M) (VPlus M (Real.sinh (2 * P.K2)) (P.K1 : ℂ) (P.K2star : ℂ)) = (r : ℂ) := by
    rw [IsingParam.K2star, ← VPlusOfTransfer_eq_VPlus P.K2_pos]
    exact trace_VPlusOfTransfer_pos P.K1 P.K2_pos
  -- 準備・Step 1〜5: `c = ((2s_2)^{M/2})_ℂ`
  let R := VPlusInvOfTransfer M hM2 P.K1 P.K2_pos
  have hR : R = VPlusInv M (P.K1 : ℂ) (Real.sinh (2 * P.K2)) (P.K2star : ℂ) := by
    rw [IsingParam.K2star]
    exact VPlusInvOfTransfer_eq_VPlusInv M hM2 P.K1 P.K2_pos
  have hcne : c ≠ 0 := c_ne_zero_of_VPlus_eq_smul
    (checkFermiSetupOf P hM) (fun i => gammaTilde P M i.1) hs2 hVeq
  have hapos : 0 < (2 * Real.sinh (2 * P.K2)) ^ ((M : ℝ) / 2) :=
    Real.rpow_pos_of_pos (by linarith) _
  obtain ⟨t, htpos, ht⟩ :=
    (checkFermiSetupOf P hM).trace_Vprime_pos (fun i => gammaTilde P M i.1)
  obtain ⟨r, hrpos, hr⟩ := hr
  have hT' : tensorPowTrace (card_conf_is_at_least_one M) R =
      (((((2 * Real.sinh (2 * P.K2)) ^ ((M : ℝ) / 2))⁻¹ : ℝ) : ℂ)) *
        tauPlusPrime M (P.K1 : ℂ) (P.K2star : ℂ) := by
    rw [hR]
    exact trace_VPlusInv_eq_tauPlusPrime (P.K1 : ℂ) (Real.sinh (2 * P.K2)) (P.K2star : ℂ)
  have hT'c : tensorPowTrace (card_conf_is_at_least_one M) R = c⁻¹ * (t : ℂ) := by
    rw [hR]
    exact trace_VPlusInv_eq_cinv_mul (checkFermiSetupOf P hM)
      (fun i => gammaTilde P M i.1) hs2 hcne hVeq ht
  have hca : c = ((((2 * Real.sinh (2 * P.K2)) ^ ((M : ℝ) / 2) : ℝ) : ℂ)) :=
    constant_c_steps_four_five hcne
      (trace_VPlus_eq_tauPlus (P.K1 : ℂ) (Real.sinh (2 * P.K2)) (P.K2star : ℂ))
      hT' (tauPlusPrime_eq_tauPlus (P.K1 : ℂ) (P.K2star : ℂ))
      (trace_VPlus_eq_c_mul (checkFermiSetupOf P hM) (fun i => gammaTilde P M i.1) hVeq ht)
      hT'c hr hapos hrpos htpos
  calc VPlus M (Real.sinh (2 * P.K2)) (P.K1 : ℂ) (P.K2star : ℂ)
      = c • (checkFermiSetupOf P hM).Vprime (fun i => gammaTilde P M i.1) := hVeq
                                                        -- `V_plus_eq_c_check_Vprime`
    _ = ((((2 * Real.sinh (2 * P.K2)) ^ ((M : ℝ) / 2) : ℝ) : ℂ))
          • (checkFermiSetupOf P hM).Vprime (fun i => gammaTilde P M i.1) := by
        rw [hca]                                        -- 上の鎖（`c = ((2 sinh 2K_2)^{M/2})_ℂ`）

end Ising2D

/- 無条件の転送行列のフェルミ作用と、その重みの具体版。 -/
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.DefinitionGammaTildeMu
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimGamma2TildeNonzero
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimCommutationVPlusCheckPsi
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimActionTCheckVprime
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimExpOfDiagonalMatrix
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimComplexExpOfRealArgument
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesProduct
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexNegationAndDifference
import Ising2D.EigenvalueProblem.ReductionToATheta.ClaimTVPlusAction
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimCoshSinhBasicProperties

namespace Ising2D

variable {M : ℕ}
variable (P : IsingParam)

/-! ## 重み `γ(θ̃_μ)`（`def_gamma_theta` の `θ = θ̃_μ` での値）を `ℤ → ℂ` の形で -/

variable (P : IsingParam)

/-- 原文 `def_check_Vprime` の重み `γ(θ̃_μ)` を `Ising2D.checkX` へ渡す形にしたもの。 -/
noncomputable def gammaTildeC (P : IsingParam) (M : ℕ) : ℤ → ℂ :=
  fun μ => ((gammaTilde P M μ : ℝ) : ℂ)

/-- **原文 `periodicity_of_check_fermi` (3) の `γ` 版**: `γ(θ̃_{M+1-μ}) = γ(θ̃_μ)`。

`γ = arcosh ∘ γ_1` は `γ_1` の値だけで決まるので、`γ_1` の共役添字不変性から従う。 -/
theorem gammaTilde_conj (hM : M ≠ 0) (μ : ℤ) :
    gammaTilde P M ((M : ℤ) + 1 - μ) = gammaTilde P M μ := by
  rw [gammaTilde, gammaTilde, gammaFn, gammaFn, gamma1R_thetaTilde_conj P.const hM]

theorem gammaTildeC_conj (hM : M ≠ 0) (μ : ℤ) :
    gammaTildeC P M ((M : ℤ) + 1 - μ) = gammaTildeC P M μ := by
  show ((gammaTilde P M ((M : ℤ) + 1 - μ) : ℝ) : ℂ) = ((gammaTilde P M μ : ℝ) : ℂ)
  rw [gammaTilde_conj P hM]

/-! ## 015 章由来の仮定の解消 -/

/-- 本文 `anticommutator_of_check_psi` の無条件の三式。 -/
theorem checkPsi_car' (hM : M ≠ 0) {μ ν : ℤ}
    (hμ : CheckIndex M μ) (hν : CheckIndex M ν) :
    acomm (checkPsiDag P.const M μ) (checkPsiDag P.const M ν) = 0
      ∧ acomm (checkPsiDag P.const M μ) (checkPsi P.const M ν)
          = (if ν = (M : ℤ) + 1 - μ then (1 : ℂ) else 0) • (1 : TensorPow M)
      ∧ acomm (checkPsi P.const M μ) (checkPsi P.const M ν) = 0 :=
  ⟨acomm_checkPsiDag_checkPsiDag P.const hM hμ hν
      (gamma2_thetaTilde_ne_zero_checkIndex P hM hμ),
    acomm_checkPsiDag_checkPsi P.const hM hμ hν
      (gamma2_thetaTilde_ne_zero_checkIndex P hM hμ),
    acomm_checkPsi_checkPsi P.const hM hμ hν
      (gamma2_thetaTilde_ne_zero_checkIndex P hM hμ)⟩

/-- 015 章 `lambda_eq_exp_gamma_theta_tilde`: 本章の仮定 `hlamPlus`（`λ_{+,μ} = e^{+γ(θ̃_μ)}`）は無条件に成り立つ。 -/
theorem lambdaPlusR_eq_exp_gammaTildeC (hM : M ≠ 0) (μ : ℤ) :
    ((lambdaPlusR P.const (thetaTilde M μ) : ℝ) : ℂ) = Complex.exp (gammaTildeC P M μ) := by
  rw [lambdaPlusR_eq_exp P hM μ, Complex.ofReal_exp]
  rfl

/-- 015 章 `lambda_eq_exp_gamma_theta_tilde`: 本章の仮定 `hlamMinus`（`λ_{-,μ} = e^{-γ(θ̃_μ)}`）は無条件に成り立つ。 -/
theorem lambdaMinusR_eq_exp_gammaTildeC (hM : M ≠ 0) (μ : ℤ) :
    ((lambdaMinusR P.const (thetaTilde M μ) : ℝ) : ℂ) = Complex.exp (-gammaTildeC P M μ) := by
  rw [lambdaMinusR_eq_exp P hM μ, Complex.ofReal_exp, Complex.ofReal_neg]
  rfl


/-- `s_2 = sinh 2K_2 > 0`（`K_2 > 0` から）。 -/
theorem sinh_two_K2_pos (P : IsingParam) : 0 < Real.sinh (2 * P.K2) :=
  real_sinh_pos_of_pos (by linarith [P.K2_pos])

/-- 014 章 `T_V_plus_check_Z_Y`: 本章の仮定 `hT` は無条件に成り立つ。 -/
theorem TVPlus_actsBy_checkZY (P : IsingParam) {M : ℕ} (hM : M ≠ 0) (μ : ℤ) :
    ActsBy (TConj (VPlusOfTransferUnits M P.K2_pos (P.K1 : ℂ)))
      (checkZ M μ) (checkY M μ) (AMat P.const (thetaTilde M μ)) := by
  have h : ActsBy (TV (V1plusHalfUnits M P.K1) (V2Units M P.K2_pos))
      (checkZ M μ) (checkY M μ) (AMat P.const (thetaTilde M μ)) :=
    TVPlus_checkZ_checkY_components (M := M) hM P.const μ P.K1 P.K2_pos
    (by simp [IsingParam.const, IsingParam.K2star, Complex.ofReal_cosh])
    (by simp [IsingParam.const, IsingParam.K2star, Complex.ofReal_sinh])
    (by simp [IsingParam.const, IsingParam.K2star, Complex.ofReal_cosh])
    (by simp [IsingParam.const, IsingParam.K2star, Complex.ofReal_sinh])
    (by simp [IsingParam.const, Complex.ofReal_cosh])
  have hgeneral : ActsBy
      (TConj (VPlusUnits M (sinh_two_K2_pos P) (P.K1 : ℂ) (P.K2star : ℂ)))
      (checkZ M μ) (checkY M μ) (AMat P.const (thetaTilde M μ)) := by
    rw [TV_V1plusHalfUnits_V2Units P.K2_pos (P.K1 : ℂ)] at h
    rwa [TVPlus_eq_TConj_general] at h
  have hmaps :
      TConj (VPlusUnits M (sinh_two_K2_pos P) (P.K1 : ℂ) (P.K2star : ℂ)) =
        TConj (VPlusOfTransferUnits M P.K2_pos (P.K1 : ℂ)) := by
    calc
      TConj (VPlusUnits M (sinh_two_K2_pos P) (P.K1 : ℂ) (P.K2star : ℂ))
          = TVPlus M (sinh_two_K2_pos P) (P.K1 : ℂ) (P.K2star : ℂ) :=
            (TVPlus_eq_TConj_general (sinh_two_K2_pos P) (P.K1 : ℂ) (P.K2star : ℂ)).symm
      _ = TV (V1plusHalfUnits M (P.K1 : ℂ)) (V2Units M P.K2_pos) := by
            exact (TV_V1plusHalfUnits_V2Units P.K2_pos (P.K1 : ℂ)).symm
      _ = TConj (VPlusOfTransferUnits M P.K2_pos (P.K1 : ℂ)) :=
            TVPlus_eq_TConj P.K2_pos (P.K1 : ℂ)
  rwa [hmaps] at hgeneral


/-- **人手 `commutation_V_plus_check_psi`（仮定なし）**:
`T_{(V^{(+)})}(ψ̌_μ^†) = e^{+γ(θ̃_μ)} ψ̌_μ^†`、`T_{(V^{(+)})}(ψ̌_μ) = e^{-γ(θ̃_μ)} ψ̌_μ`。
`hT` を `TVPlus_actsBy_checkZY`、`λ_{±,μ}` の指数表示を `lambdaPlusR_eq_exp_gammaTildeC`・`lambdaMinusR_eq_exp_gammaTildeC` で埋める。 -/
theorem TVPlus_checkPsiDag_checkPsi (hM : M ≠ 0) (μ : ℤ) :
    TConj (VPlusOfTransferUnits M P.K2_pos (P.K1 : ℂ)) (checkPsiDag P.const M μ)
        = Complex.exp (gammaTildeC P M μ) • checkPsiDag P.const M μ
      ∧ TConj (VPlusOfTransferUnits M P.K2_pos (P.K1 : ℂ)) (checkPsi P.const M μ)
        = Complex.exp (-gammaTildeC P M μ) • checkPsi P.const M μ := by
  let hunit : IsUnit (VPlusOfTransfer M (P.K1 : ℂ) P.K2) :=
    isUnit_VPlus P.K2_pos (P.K1 : ℂ)
  have hunit_eq : hunit.unit = VPlusOfTransferUnits M P.K2_pos (P.K1 : ℂ) := by
    apply Units.ext
    rw [hunit.unit_spec, VPlusOfTransferUnits_val]
  rw [← hunit_eq]
  exact TVPlus_checkPsiDag_psi_of_action P M hM μ
    (lambdaPlusR_eq_exp_gammaTildeC P hM μ)
    (lambdaMinusR_eq_exp_gammaTildeC P hM μ)
    (TConj_preservesLinComb hunit.unit)
    (by simpa [hunit_eq] using TVPlus_actsBy_checkZY P hM μ)


/-- **`action_of_T_check_Vprime_on_check_psi`（015 章の仮定なし）**:
`T_{(V̌')}(ψ̌_μ^†) = (exp(+γ(θ̃_μ)))_ℂ ψ̌_μ^†`、`T_{(V̌')}(ψ̌_μ) = (exp(-γ(θ̃_μ)))_ℂ ψ̌_μ`。
Step 6 の一般形は `TCheckVprime_checkPsiDag`・`TCheckVprime_checkPsi`（`W → ψ̌_μ^†, c → g_μ` と `W → ψ̌_μ, c → -g_μ`）で、
結論の鎖の最後の行は `complex_exp_of_real_argument`（`x → ±γ(θ̃_μ)`）である。 -/
theorem TCheckVprime_checkPsi_pair (hM : M ≠ 0) (j : Fin M) :
    TConj (checkVprimeUnits P.const M (gammaTildeC P M)) (checkPsiDag P.const M (finIndexToZZ M j))
        = ((Real.exp (gammaTilde P M (finIndexToZZ M j)) : ℝ) : ℂ)
          • checkPsiDag P.const M (finIndexToZZ M j)
      ∧ TConj (checkVprimeUnits P.const M (gammaTildeC P M)) (checkPsi P.const M (finIndexToZZ M j))
        = ((Real.exp (-gammaTilde P M (finIndexToZZ M j)) : ℝ) : ℂ)
          • checkPsi P.const M (finIndexToZZ M j) := by
  have hcar : CheckPsiCAR P.const M := fun μ ν hμ hν => checkPsi_car' P hM hμ hν
  -- Step 6（`W → ψ̌_μ^†`、`c → g_μ`）
  have hDag : TConj (checkVprimeUnits P.const M (gammaTildeC P M)) (checkPsiDag P.const M (finIndexToZZ M j))
      = Complex.exp (gammaTildeC P M (finIndexToZZ M j)) • checkPsiDag P.const M (finIndexToZZ M j) := by
    exact TCheckVprime_checkPsiDag P.const (gammaTildeC P M)
      hcar j
  -- Step 6（`W → ψ̌_μ`、`c → -g_μ`）
  have hPsi : TConj (checkVprimeUnits P.const M (gammaTildeC P M)) (checkPsi P.const M (finIndexToZZ M j))
      = Complex.exp (-gammaTildeC P M (finIndexToZZ M j)) • checkPsi P.const M (finIndexToZZ M j) := by
    exact TCheckVprime_checkPsi P.const (gammaTildeC P M)
      hcar
      (fun μ _ => gammaTildeC_conj P hM μ) j
  -- `-g_μ = (-γ(θ̃_μ))_ℂ` の鎖
  have hneg : -gammaTildeC P M (finIndexToZZ M j) = ((-gammaTilde P M (finIndexToZZ M j) : ℝ) : ℂ) :=
    calc -gammaTildeC P M (finIndexToZZ M j)
        = -((gammaTilde P M (finIndexToZZ M j) : ℝ) : ℂ) := rfl
                                        -- `g_μ` の定め方
      _ = ((-1 : ℝ) : ℂ) * ((gammaTilde P M (finIndexToZZ M j) : ℝ) : ℂ) :=
          complex_neg_eq_ofReal_neg_one_mul _
                                        -- `multiply_by_minus_one`（`-1_ℂ = (-1)_ℂ` は `inclusion_rr_to_cc`）
      _ = (((-1) * gammaTilde P M (finIndexToZZ M j) : ℝ) : ℂ) := real_inclusion_mul _ _
                                        -- `real_inclusion_preserves_product`
      _ = ((-gammaTilde P M (finIndexToZZ M j) : ℝ) : ℂ) := by rw [neg_one_mul]
                                        -- `ℝ` の `(-1)x = -x`
  refine ⟨?_, ?_⟩
  · calc TConj (checkVprimeUnits P.const M (gammaTildeC P M)) (checkPsiDag P.const M (finIndexToZZ M j))
        = Complex.exp (gammaTildeC P M (finIndexToZZ M j)) • checkPsiDag P.const M (finIndexToZZ M j) := hDag
                                        -- Step 6（`W → ψ̌_μ^†`、`c → g_μ`）
      _ = Complex.exp ((gammaTilde P M (finIndexToZZ M j) : ℝ) : ℂ)
            • checkPsiDag P.const M (finIndexToZZ M j) := rfl
                                        -- `g_μ` の定め方
      _ = ((Real.exp (gammaTilde P M (finIndexToZZ M j)) : ℝ) : ℂ)
            • checkPsiDag P.const M (finIndexToZZ M j) := by rw [complex_exp_of_real_argument]
                                        -- `complex_exp_of_real_argument`（`x → γ(θ̃_μ)`）
  · calc TConj (checkVprimeUnits P.const M (gammaTildeC P M)) (checkPsi P.const M (finIndexToZZ M j))
        = Complex.exp (-gammaTildeC P M (finIndexToZZ M j)) • checkPsi P.const M (finIndexToZZ M j) := hPsi
                                        -- Step 6（`W → ψ̌_μ`、`c → -g_μ`）
      _ = Complex.exp ((-gammaTilde P M (finIndexToZZ M j) : ℝ) : ℂ)
            • checkPsi P.const M (finIndexToZZ M j) := by rw [hneg]
                                        -- 直前の等式
      _ = ((Real.exp (-gammaTilde P M (finIndexToZZ M j)) : ℝ) : ℂ)
            • checkPsi P.const M (finIndexToZZ M j) := by rw [complex_exp_of_real_argument]
                                        -- `complex_exp_of_real_argument`（`x → -γ(θ̃_μ)`）


end Ising2D

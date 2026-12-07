/-
# `γ(θ~_μ) > 0`（**具体版**）

対応する人手証明のラベル: `gamma1_gt_1_theta_tilde`（`γ_1(θ~_μ) > 1`、`μ ∈ 𝓜̌`）と
`gamma_theta_tilde_mu_positive`（`γ(θ~_μ) > 0`、`μ ∈ 𝓜̌`）
（`structured-latex/content/eigenvalue_problem_diagonalization_and_exponential_form.ts`）。

`eigenvalues_of_V_plus` (2) の大小の比較（`TheoremEigenvaluesVPlus.lean`）と
`trace_of_epsilon_V_plus_via_check_eigenvalues` の Step 6（`ClaimTraceEpsilonVPlusViaCheckEigenvalues.lean`）が
`γ(θ~_μ) > 0` を引くので、その二つが import できるよう、ほかの章の主張に依らないこのファイルに置く。

## 半整数運動量に固有の点

章 009 は `γ(θ_μ) ≥ 0` しか持てず（臨界点で `γ(θ_M) = 0` になりうる）、
最大固有値の単純性を言えなかった。半整数運動量では

  `cos θ~_μ < 1`（`0 < θ~_μ < 2π` による）  かつ  `sinh 2K_1 · sinh 2K_2^* > 0`

から `γ_1(θ~_μ) > cosh(2K_1 - 2K_2^*) ≥ 1` が**すべての `μ ∈ 𝓜̌`、
すべての `K_1, K_2 > 0`（臨界点を含む）で**成り立ち、人手 `gamma_theta_tilde_mu_positive` の背理法の鎖
（`gammaFn_thetaTilde_pos`）により `γ(θ~_μ) > 0` が従う。
必要十分版 `NecSuf.arcosh_pos_of_one_lt` も同じ手順で、その特殊化は `ClaimGammaThetaTildeMuPositiveFromNecSuf.lean`。

`Ising2D.gammaFn`（`ClaimGamma1LowerBound.lean`）が `def_gamma_theta` の `γ(θ) = arccosh(γ_1(θ))` である。
-/
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimGamma1LowerBound
import Ising2D.EigenvalueProblem.ReductionToATheta.DefinitionCheckIndexSet
import Ising2D.MathematicalTools.RealSquareRootExponentialAndHyperbolicFunctions.ClaimCoshAtLeastOne
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealNegationOfZeroIsZero
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimScalarExpProductAndZero
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimArccoshProperties

namespace Ising2D

section GammaPos

variable {M : ℕ}

/-- `μ ∈ 𝓜̌` なら `cos θ~_μ < 1`（`0 < θ~_μ < 2π` による）。 -/
theorem cos_thetaTilde_lt_one (hM : M ≠ 0) {μ : ℤ} (hμ : CheckIndex M μ) :
    Real.cos (thetaTilde M μ) < 1 := by
  have h1 := thetaTilde_pos hM hμ
  have h2 := thetaTilde_lt_two_pi hM hμ
  have hpi := Real.pi_pos
  rcases lt_or_eq_of_le (Real.cos_le_one (thetaTilde M μ)) with h | h
  · exact h
  · exfalso
    have hz := (Real.cos_eq_one_iff_of_lt_of_lt (by linarith) h2).1 h
    linarith

/-- **章 015 `gamma1_gt_1_theta_tilde`**: `γ_1(θ~_μ) > 1`（`μ ∈ 𝓜̌`）。 -/
theorem one_lt_gamma1R_thetaTilde_checkIndex (P : IsingParam) (hM : M ≠ 0) {μ : ℤ}
    (hμ : CheckIndex M μ) : 1 < gamma1R P.const (thetaTilde M μ) := by
  have hcos := cos_thetaTilde_lt_one hM hμ
  have hsinh1 : 0 < Real.sinh (2 * P.K1) := by
    have := P.s1_pos; simpa [IsingParam.const] using this
  have hsinh2 : 0 < Real.sinh (2 * P.K2star) := by
    have := P.s2star_pos; simpa [IsingParam.const] using this
  have hcs : Real.cosh (2 * P.K1 - 2 * P.K2star)
      = Real.cosh (2 * P.K1) * Real.cosh (2 * P.K2star)
        - Real.sinh (2 * P.K1) * Real.sinh (2 * P.K2star) := Real.cosh_sub _ _
  have hone : (1 : ℝ) ≤ Real.cosh (2 * P.K1 - 2 * P.K2star) := cosh_at_least_one _
  have hpos : 0 < Real.sinh (2 * P.K1) * Real.sinh (2 * P.K2star)
      * (1 - Real.cos (thetaTilde M μ)) :=
    mul_pos (mul_pos hsinh1 hsinh2) (by linarith)
  simp only [gamma1R, IsingParam.const]
  nlinarith [hcs, hone, hpos]

/-- **章「A(θ~_μ) の対角化と V^{(+)} の指数表示」の `gamma_theta_tilde_mu_positive`**: `γ(θ~_μ) > 0`（`μ ∈ 𝓜̌`）。

章 009 の `γ(θ_μ) ≥ 0` との違いがここにあり、単純性の根拠である。
人手の準備（`g := γ_1(θ~_μ)`、`t := γ(θ~_μ)`、`g > 1`、`t = arccosh g`、`t ≥ 0`、`cosh t = g`）と、
背理の鎖 `g = cosh t = cosh 0 = (exp 0 + exp(−0))/2 = (exp 0 + exp 0)/2 = (1 + 1)/2 = 1` の 6 行と、
`1 > 1` の矛盾から `t ≠ 0`、`t ≥ 0` と合わせて `t > 0` とする結論に 1 対 1 に対応する。
`arccosh_properties` (1)・(2) は具体版 `arccosh_properties_1`・`arccosh_properties_2` で引く。`def_cosh_sinh` は本文に具体版の宣言が無く、
mathlib の `Real.cosh_eq` で受け取る。`scalar_exp_zero` は具体版 `real_scalar_exp_zero` で引く。
必要十分版 `NecSuf.arcosh_pos_of_one_lt` は同じ手順で、その特殊化は
`ClaimGammaThetaTildeMuPositiveFromNecSuf.lean` の `gammaFn_thetaTilde_pos_of_necSuf`。 -/
theorem gammaFn_thetaTilde_pos (P : IsingParam) (hM : M ≠ 0) {μ : ℤ}
    (hμ : CheckIndex M μ) : 0 < gammaFn P (thetaTilde M μ) := by
  -- 準備: `g := γ_1(θ~_μ)`、`t := γ(θ~_μ)`
  have hg : 1 < gamma1R P.const (thetaTilde M μ) := one_lt_gamma1R_thetaTilde_checkIndex P hM hμ
    -- `gamma1_gt_1_theta_tilde`
  have hg1 : 1 ≤ gamma1R P.const (thetaTilde M μ) := hg.le
    -- とくに `g ≥ 1`
  have ht : gammaFn P (thetaTilde M μ) = Real.arcosh (gamma1R P.const (thetaTilde M μ)) := rfl
    -- `def_gamma_theta`
  have ht0 : 0 ≤ gammaFn P (thetaTilde M μ) := by rw [ht]; exact arccosh_properties_1 hg1
    -- `arccosh_properties` (1)（`y = g`）
  have hcosh : Real.cosh (gammaFn P (thetaTilde M μ)) = gamma1R P.const (thetaTilde M μ) := by
    rw [ht]; exact arccosh_properties_2 hg1
    -- `arccosh_properties` (2)（`y = g`）
  -- `t = 0` と仮定すると `g = 1`
  have hne : gammaFn P (thetaTilde M μ) ≠ 0 := by
    intro h0
    have hchain : gamma1R P.const (thetaTilde M μ) = 1 :=
      calc gamma1R P.const (thetaTilde M μ)
          = Real.cosh (gammaFn P (thetaTilde M μ)) := hcosh.symm  -- 準備の `cosh t = g`
        _ = Real.cosh 0 := by rw [h0]                            -- 仮定 `t = 0`
        _ = (Real.exp 0 + Real.exp (-0)) / 2 := Real.cosh_eq 0   -- `def_cosh_sinh`
        _ = (Real.exp 0 + Real.exp 0) / 2 := by
            rw [real_negation_of_zero_is_zero]                    -- `real_negation_of_zero_is_zero`
        _ = (1 + 1) / 2 := by rw [real_scalar_exp_zero]         -- `scalar_exp_zero`（`K = ℝ`）
        _ = 1 := by norm_num                                     -- ℝ の四則
    -- 準備の `g > 1` と合わせて `1 > 1`（ℝ の順序に矛盾）
    have h11 : (1 : ℝ) < 1 := by rw [hchain] at hg; exact hg
    exact lt_irrefl (1 : ℝ) h11
  -- `t ≠ 0` と準備の `t ≥ 0` から `t > 0`
  exact lt_of_le_of_ne ht0 (Ne.symm hne)

end GammaPos

end Ising2D

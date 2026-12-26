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
`gamma1_lower_bound_all_theta` から `g := γ_1(θ~_μ) ≥ 1`、
`gamma_2_theta_tilde_nonzero` と `det_A_theta_tilde` から `g² > 1` を得る。
`g ≤ 1` を仮定した背理法により、すべての `μ ∈ 𝓜̌`、
すべての `K_1, K_2 > 0`（臨界点を含む）で `g > 1` となる。
人手 `gamma_theta_tilde_mu_positive` の背理法の鎖（`gammaFn_thetaTilde_pos`）により
`γ(θ~_μ) > 0` が従う。
必要十分版 `NecSuf.arcosh_pos_of_one_lt` も同じ手順で、その特殊化は `ClaimGammaThetaTildeMuPositiveFromNecSuf.lean`。

`Ising2D.gammaFn`（`ClaimGamma1LowerBound.lean`）が `def_gamma_theta` の `γ(θ) = arccosh(γ_1(θ))` である。
-/
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimGamma1LowerBound
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimDetATilde
import Ising2D.EigenvalueProblem.ReductionToATheta.DefinitionCheckIndexSet
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealNegationOfZeroIsZero
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimScalarExpProductAndZero
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimArccoshProperties
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimRealZeroLessThanOne

namespace Ising2D

section GammaPos

variable {M : ℕ}

/-- **章 015 `gamma1_gt_1_theta_tilde`**: `γ_1(θ~_μ) > 1`（`μ ∈ 𝓜̌`）。 -/
theorem one_lt_gamma1R_thetaTilde_checkIndex (P : IsingParam) (hM : M ≠ 0) {μ : ℤ}
    (_hμ : CheckIndex M μ) : 1 < gamma1R P.const (thetaTilde M μ) := by
  -- 準備: `gamma1_lower_bound_all_theta` から `g ≥ 1`、さらに `g > 0`。
  have hg_ge : 1 ≤ gamma1R P.const (thetaTilde M μ) :=
    (gamma1_lower_bound_all_theta P (thetaTilde M μ)).2
  have hg_pos : 0 < gamma1R P.const (thetaTilde M μ) :=
    lt_of_lt_of_le real_zero_less_than_one hg_ge
  -- `gamma_2_theta_tilde_nonzero`、`det_A_theta_tilde` から `g² > 1`。
  have hsq_gt : 1 < gamma1R P.const (thetaTilde M μ) ^ 2 :=
    one_lt_gamma1R_sq_thetaTilde P hM μ
  -- 背理: `g ≤ 1` なら人手の乗法の鎖から `g² ≤ 1`。
  by_contra hnot
  have hg_le : gamma1R P.const (thetaTilde M μ) ≤ 1 := le_of_not_gt hnot
  have hsq_le : gamma1R P.const (thetaTilde M μ) ^ 2 ≤ 1 :=
    gamma1R_thetaTilde_sq_le_one_of_le_one P M μ hg_pos hg_le
  exact (not_lt_of_ge hsq_le) hsq_gt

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

/-
本文 `lambda_eq_exp_gamma_theta_tilde` から参照用ノートへ移した固有値の分離。
正本: `structured-latex/notes/claim_items_unused_by_final_theorems.ts` の
`note_Athetatilde_009_claim_lambda_eq_exp_gamma_unused_separation`。
-/
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.DefinitionGammaTildeMu
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimRealExpPositive
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimRealExpStrictlyIncreasing

namespace Ising2D

variable (P : IsingParam)

/-- **人手証明 Step 3（固有値の分離）**: `λ_{+,μ} > 1 > λ_{-,μ} > 0`。

008 章（整数運動量）では臨界点で `λ_+ = λ_- = 1` が起こりうるのに対し、
半整数運動量では `γ(θ~_μ) > 0` が確定しているので**必ず分離する**。 -/
theorem lambda_separation {M : ℕ} (hM : M ≠ 0) (μ : ℤ) :
    1 < lambdaPlusR P.const (thetaTilde M μ)
      ∧ lambdaMinusR P.const (thetaTilde M μ) < 1
      ∧ 0 < lambdaMinusR P.const (thetaTilde M μ) := by
  -- 準備 (b) の `0 < t`（`t = γ(θ~_μ)`）
  have hγ : 0 < gammaTilde P M μ := gammaTilde_pos P hM μ
  -- Step 3 の `-t < 0` の鎖: `0 < t ⟹ 0 + (-t) < t + (-t) ⟹ -t < 0`
  have hneg : -gammaTilde P M μ < 0 :=
    have h1 : 0 + -gammaTilde P M μ < gammaTilde P M μ + -gammaTilde P M μ :=
      add_lt_add_left hγ _              -- ℝ の順序は両辺に同じ数を足しても保たれる
    by rwa [zero_add, add_neg_cancel] at h1
                                        -- ℝ の四則
  refine ⟨?_, ?_, ?_⟩
  · -- Step 3 の 1 本目の鎖: `λ_{+,μ} = exp(t) > exp(0) = 1`
    show lambdaPlusR P.const (thetaTilde M μ) > 1
    calc lambdaPlusR P.const (thetaTilde M μ)
        = Real.exp (gammaTilde P M μ) := lambdaPlusR_eq_exp P hM μ
                                        -- Step 2
      _ > Real.exp 0 := real_exp_strictly_increasing 0 _ hγ
                                        -- `real_exp_strictly_increasing` を `0 < t` に適用
      _ = 1 := real_scalar_exp_zero     -- `scalar_exp_zero`（`K = ℝ`）
  · -- Step 3 の 2 本目の鎖: `1 = exp(0) > exp(-t) = λ_{-,μ}`
    show 1 > lambdaMinusR P.const (thetaTilde M μ)
    calc (1 : ℝ)
        = Real.exp 0 := real_scalar_exp_zero.symm
                                        -- `scalar_exp_zero`（`K = ℝ`）
      _ > Real.exp (-gammaTilde P M μ) := real_exp_strictly_increasing _ 0 hneg
                                        -- `real_exp_strictly_increasing` を `-t < 0` に適用
      _ = lambdaMinusR P.const (thetaTilde M μ) := (lambdaMinusR_eq_exp P hM μ).symm
                                        -- Step 2
  · -- Step 3 の 3 本目の鎖: `λ_{-,μ} = exp(-t) > 0`
    show lambdaMinusR P.const (thetaTilde M μ) > 0
    calc lambdaMinusR P.const (thetaTilde M μ)
        = Real.exp (-gammaTilde P M μ) := lambdaMinusR_eq_exp P hM μ
                                        -- Step 2
      _ > 0 := real_exp_positive _      -- `real_exp_positive` を `x = -t` に適用

end Ising2D

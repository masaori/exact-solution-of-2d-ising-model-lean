/-
# 実指数を複素指数へ移す補助形

最終定理の証明が使う指数表示は実指数の複素数への包含であり、この補助形は使わない。
参照用の具体的な計算として残す。
-/
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimCheckFermiActionsUnconditional

namespace Ising2D

variable {M : ℕ}
variable (P : IsingParam)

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

end Ising2D

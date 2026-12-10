/- 本文 `gamma_theta_integer_momentum_positive` の具体版。 -/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimGamma2IntegerMomentumNonzero
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimGammaPositiveGeneralTheta

namespace Ising2D

/-- 零モード以外の整数運動量では `γ(θμ) > 0`。 -/
theorem gammaFn_thetaInteger_pos
    (P : IsingParam) (M : ℕ) (hM : 2 ≤ M) (μ : ℤ)
    (hμ : IntegerMomentumNonzeroIndex M μ) :
    0 < gammaFn P (thetaInteger M μ) := by
  have hgamma2 : gamma2 P.const (thetaInteger M μ) ≠ 0 :=
    gamma2_thetaInteger_ne_zero P M hM μ hμ
  exact gamma_positive_general_theta P (thetaInteger M μ) hgamma2

end Ising2D

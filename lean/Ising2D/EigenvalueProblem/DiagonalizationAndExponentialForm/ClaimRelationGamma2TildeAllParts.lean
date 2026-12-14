/-
# 半整数角の γ₂ の共役、積、絶対値の正値と非零性（具体版）

本文 `relation_of_gamma_2_theta_tilde` に対応する。
各成分は `ClaimRelationGamma2Tilde.lean` の証明を使う。
-/
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimRelationGamma2Tilde

namespace Ising2D

/-- 本文 `relation_of_gamma_2_theta_tilde` の (1) 共役、(2) 積、(3) 絶対値の正値と、負角での非零性。 -/
theorem relation_of_gamma_2_theta_tilde (P : IsingParam) {M : ℕ} (hM : M ≠ 0) (μ : ℤ) :
    gamma2 P.const (-thetaTilde M μ) = -star (gamma2 P.const (thetaTilde M μ)) ∧
    gamma2 P.const (thetaTilde M μ) * gamma2 P.const (-thetaTilde M μ)
      = ((-(absGamma2 P.const (thetaTilde M μ) ^ 2) : ℝ) : ℂ) ∧
    0 < absGamma2 P.const (thetaTilde M μ) ∧
    gamma2 P.const (-thetaTilde M μ) ≠ 0 := by
  have hpos := absGamma2_thetaTilde_pos P hM μ
  exact ⟨gamma2_neg_thetaTilde_eq P.const M μ, gamma2_mul_gamma2_neg_eq_neg_absSq P.const (thetaTilde M μ),
    hpos, gamma2_neg_thetaTilde_ne_zero P hM μ⟩

end Ising2D

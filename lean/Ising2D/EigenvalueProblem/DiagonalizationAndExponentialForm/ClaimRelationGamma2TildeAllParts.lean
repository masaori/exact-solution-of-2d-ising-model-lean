/-
`relation_of_gamma_2_theta_tilde` の本文に残る主張の具体版。

正本: `structured-latex/content/eigenvalue_problem_diagonalization_and_exponential_form.ts`。
-/
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimRelationGamma2Tilde

namespace Ising2D

/-- **原文 `relation_of_gamma_2_theta_tilde` の主張**:
(1) 負角での複素共役、(2) 二つの係数の積、(3) 絶対値の正値性、および負角での非零性。 -/
theorem relation_of_gamma_2_theta_tilde (P : IsingParam) {M : ℕ} (hM : M ≠ 0) (μ : ℤ) :
    gamma2 P.const (-thetaTilde M μ) = -star (gamma2 P.const (thetaTilde M μ)) ∧
    gamma2 P.const (thetaTilde M μ) * gamma2 P.const (-thetaTilde M μ)
      = ((-(absGamma2 P.const (thetaTilde M μ) ^ 2) : ℝ) : ℂ) ∧
    0 < absGamma2 P.const (thetaTilde M μ) ∧
    gamma2 P.const (-thetaTilde M μ) ≠ 0 :=
  ⟨gamma2_neg_thetaTilde_eq P.const M μ,
    gamma2_mul_gamma2_neg_eq_neg_absSq P.const (thetaTilde M μ),
    absGamma2_thetaTilde_pos P hM μ,
    gamma2_neg_thetaTilde_ne_zero P hM μ⟩

/-- **原文 `relation_of_gamma_2_theta_tilde` (3)** の絶対値の正値性。 -/
theorem relation_of_gamma_2_theta_tilde_abs_pos (P : IsingParam) {M : ℕ} (hM : M ≠ 0) (μ : ℤ) :
    0 < absGamma2 P.const (thetaTilde M μ) :=
  (relation_of_gamma_2_theta_tilde P hM μ).2.2.1

end Ising2D

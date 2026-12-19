import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimRelationGamma2Tilde

namespace Ising2D

/-- **原文 `def_v_pm_theta_tilde` の `v_{+,μ}`**: `c(-|γ₂(θ̃_μ)|, γ₂(-θ̃_μ))ᵀ`。 -/
noncomputable def vPlusThetaTilde (P : IsingParam) (M : ℕ) (_hM2 : 2 ≤ M)
    (μ : ℤ) (_hμ : CheckIndex M μ) (c : ℂˣ) : Fin 2 → ℂ :=
  (c : ℂ) • ![-((absGamma2 P.const (thetaTilde M μ) : ℝ) : ℂ), gamma2 P.const (-thetaTilde M μ)]

/-- **原文 `def_v_pm_theta_tilde` の `v_{-,μ}`**: `c(|γ₂(θ̃_μ)|, γ₂(-θ̃_μ))ᵀ`。 -/
noncomputable def vMinusThetaTilde (P : IsingParam) (M : ℕ) (_hM2 : 2 ≤ M)
    (μ : ℤ) (_hμ : CheckIndex M μ) (c : ℂˣ) : Fin 2 → ℂ :=
  (c : ℂ) • ![((absGamma2 P.const (thetaTilde M μ) : ℝ) : ℂ), gamma2 P.const (-thetaTilde M μ)]

end Ising2D

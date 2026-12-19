/-
`def_v_pm_theta_tilde` の具体版。本文の 2 行 1 列の複素行列を、唯一の列である
`Fin 2 → ℂ` として表す。`c ∈ ℂˣ` は `c : ℂˣ` で表す。
-/
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimRelationGamma2Tilde

namespace Ising2D

/-- 本文の `v_{+,μ} := c(-|γ₂(θ̃_μ)|, γ₂(-θ̃_μ))ᵀ`。 -/
noncomputable def vPlusThetaTilde (K : IsingConst) (M : ℕ) (μ : ℤ) (c : ℂˣ) : Fin 2 → ℂ :=
  (c : ℂ) • ![-((absGamma2 K (thetaTilde M μ) : ℝ) : ℂ), gamma2 K (-thetaTilde M μ)]

/-- 本文の `v_{-,μ} := c(|γ₂(θ̃_μ)|, γ₂(-θ̃_μ))ᵀ`。 -/
noncomputable def vMinusThetaTilde (K : IsingConst) (M : ℕ) (μ : ℤ) (c : ℂˣ) : Fin 2 → ℂ :=
  (c : ℂ) • ![((absGamma2 K (thetaTilde M μ) : ℝ) : ℂ), gamma2 K (-thetaTilde M μ)]

end Ising2D

/-
`def_v_pm_theta_tilde` の具体版。本文の 2 行 1 列の複素行列を、唯一の列である
`Fin 2 → ℂ` として表す。本文の `K₁,K₂ > 0` は `IsingParam`、
`M_col ≥ 2` と `μ ∈ check M` はそれぞれ証明引数で受ける。`c ∈ ℂˣ` は `c : ℂˣ` で表す。
-/
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.ClaimRelationGamma2Tilde

namespace Ising2D

/-- 本文の `v_{+,μ} := c(-|γ₂(θ̃_μ)|, γ₂(-θ̃_μ))ᵀ`。 -/
noncomputable def vPlusThetaTilde (P : IsingParam) (M : ℕ) (_hM2 : 2 ≤ M)
    (μ : ℤ) (_hμ : CheckIndex M μ) (c : ℂˣ) : Fin 2 → ℂ :=
  (c : ℂ) • ![-((absGamma2 P.const (thetaTilde M μ) : ℝ) : ℂ), gamma2 P.const (-thetaTilde M μ)]

/-- 本文の `v_{-,μ} := c(|γ₂(θ̃_μ)|, γ₂(-θ̃_μ))ᵀ`。 -/
noncomputable def vMinusThetaTilde (P : IsingParam) (M : ℕ) (_hM2 : 2 ≤ M)
    (μ : ℤ) (_hμ : CheckIndex M μ) (c : ℂˣ) : Fin 2 → ℂ :=
  (c : ℂ) • ![((absGamma2 P.const (thetaTilde M μ) : ℝ) : ℂ), gamma2 P.const (-thetaTilde M μ)]

end Ising2D

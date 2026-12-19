/-
# `ǧ(ε)` の定義

正本: `structured-latex/content/eigenvalue_problem_eigenvalues_of_V_plus.ts` の `def_check_g`。
-/
import Ising2D.EigenvalueProblem.EigenvaluesOfVPlus.DefinitionCheckNumberOperator
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.DefinitionGammaTildeMu

namespace Ising2D

/-- 本文 `def_check_g`: `K₁,K₂ > 0` は `P` が持ち、`ε` は `𝓜̌` 上の二進語。 -/
noncomputable def checkG {M : ℕ} (P : IsingParam) (_hM2 : 2 ≤ M)
    (ε : CheckIdx M → Fin 2) : ℝ :=
  ∑ μ : CheckIdx M, gammaTilde P M μ.1 * (((ε μ).val : ℝ) - 1 / 2)

end Ising2D

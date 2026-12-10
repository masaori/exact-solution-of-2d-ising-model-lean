/-
本文 `def_hat_epsilon` の具体版。

対応する人手証明（正本は `structured-latex/content/eigenvalue_problem_minus_sector_diagonalization.ts`）:
`minus_sector_definition_hat_epsilon`。

* `ε̂_μ` は `μ ∈ 𝓜̂° = {1,…,M-1}` で `γ(θ_μ)`、零モード `μ = M_col` で符号つきの `e(0)` である。
  Lean では添字を `ℤ` に置き、`μ = M` かどうかで場合を分けた関数として定める。本文が `μ ∈ 𝓜̂` で述べる
  二つの場合の値は、`hatEpsilon_of_nonzero`・`hatEpsilon_zero_mode` が述べる。
* 本文の「二つの場合は重ならないので、ただ一つに定まる」は `nonzero_index_ne_zero_mode`
  （`μ ∈ 𝓜̂°` なら `μ ≠ M_col`）である。
-/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimZeroModeEnergy
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.DefinitionIntegerMomentumIndexSet

namespace Ising2D

/-- 本文 `def_hat_epsilon`: `ε̂_μ := γ(θ_μ)`（`μ ∈ 𝓜̂°`）、`ε̂_{M_col} := e(0)`。 -/
noncomputable def hatEpsilon (P : IsingParam) (M : ℕ) (μ : ℤ) : ℝ :=
  if μ = (M : ℤ) then zeroModeEnergy P else gammaFn P (thetaInteger M μ)

/-- 本文 `def_hat_epsilon` の「二つの場合は重ならない」: `μ ∈ 𝓜̂°` なら `μ ≠ M_col`。 -/
theorem nonzero_index_ne_zero_mode {M : ℕ} {μ : ℤ} (hμ : IntegerMomentumNonzeroIndex M μ) :
    μ ≠ (M : ℤ) := by
  have hle : μ ≤ (M : ℤ) - 1 := hμ.2
  omega

/-- 本文 `def_hat_epsilon` の第一の場合: `μ ∈ 𝓜̂°` なら `ε̂_μ = γ(θ_μ)`。 -/
theorem hatEpsilon_of_nonzero (P : IsingParam) {M : ℕ} {μ : ℤ}
    (hμ : IntegerMomentumNonzeroIndex M μ) :
    hatEpsilon P M μ = gammaFn P (thetaInteger M μ) := by
  rw [hatEpsilon, if_neg (nonzero_index_ne_zero_mode hμ)]

/-- 本文 `def_hat_epsilon` の第二の場合: `ε̂_{M_col} = e(0)`。 -/
theorem hatEpsilon_zero_mode (P : IsingParam) (M : ℕ) :
    hatEpsilon P M (M : ℤ) = zeroModeEnergy P := by
  rw [hatEpsilon, if_pos rfl]

end Ising2D

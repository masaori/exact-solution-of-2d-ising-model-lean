/-
# 採用しなかった平方の補助等式

採用した反交換関係の証明は、`relation_of_gamma_2_theta_tilde` の実数の平方の式と、平方根の定義を本文の等号鎖の順に使う。
ここに置く二つの等式は、その鎖を複素数の冪へ先にまとめる別経路であり、最終定理の依存には入らない。
-/
import Ising2D.EigenvalueProblem.DiagonalizationAndExponentialForm.DefinitionCheckFermi
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionSqrtOfNonnegativeReal
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.ClaimRealInclusionPreservesPower
import Ising2D.RoutesNotAdopted.ClaimsUnusedByChapterGoals.DefinitionInclusionOfNaturalNumbersIntoComplexNumbers

namespace Ising2D

/-- **分枝の議論が要らないことの核**: `(r : ℂ)^2 = -(γ_2(θ̃_μ) γ_2(-θ̃_μ))` が**無条件**に成り立つ。

008 章では `t^2 = γ_2(θ_μ)γ_2(-θ_μ)` を満たす `t` を仮定として受け取るため
`t = ±r i` の自由度が残り、`μ` と `ν` で同じ分枝を選ぶ仮定 `hbr` が必要だった。 -/
theorem checkR_sq (K : IsingConst) (M : ℕ) (μ : ℤ) :
    ((checkR K M μ : ℝ) : ℂ) ^ 2
      = -(gamma2 K (thetaTilde M μ) * gamma2 K (-thetaTilde M μ)) := by
  rw [gamma2_mul_gamma2_neg_eq_neg_absSq]
  simp only [Complex.ofReal_neg, neg_neg]
  change ((absGamma2 K (thetaTilde M μ) : ℝ) : ℂ) ^ 2
    = ((absGamma2 K (thetaTilde M μ) ^ 2 : ℝ) : ℂ)
  exact (real_inclusion_of_power _ 2).symm

/-- `σ^2 = (M_col)_ℂ`（人手 `anticommutator_of_check_psi` の `s := √((M_col)_ℝ)`、`σ := s_ℂ`。`(M_col)_ℂ` は
`antiperiodic_exp_sum` の ℤ の元の略記 `a_ℂ := (ι_{ℤ→ℝ}(a))_ℂ` である）。Lean は `M_col` を `ι_{ℕ→ℤ}(M)`（`M ∈ ℕ`）と書くので、
`inclusion_nn_to_cc` の定義によりこれは `ι_{ℕ→ℂ}(M)` であり、一致の補題で `Nat.cast` の形へ移す。 -/
@[simp]
theorem sqrtM_sq (M : ℕ) : sqrtM M ^ 2 = (M : ℂ) :=
  calc sqrtM M ^ 2 = ((Real.sqrt M ^ 2 : ℝ) : ℂ) := (real_inclusion_of_power _ 2).symm
                                      -- `s` の定義と、`(·)_ℂ` が冪を保つこと
    _ = ((M : ℝ) : ℂ) := by rw [(real_sqrt_nonneg_and_sq _ (Nat.cast_nonneg M)).2]
                                      -- `definition_of_sqrt_r_positive` の `y^2 = x`（`x → M_col`。根号の中 `ι_{ℤ→ℝ}(M_col) ≥ 0`）
    _ = inclusionNNtoCC M := by
          rw [inclusionNNtoCC, inclusionNNtoZZ_eq_natCast, inclusionZZtoRR_eq_intCast, Int.cast_natCast]
                                      -- `inclusion_nn_to_cc`: `(ι_{ℤ→ℝ}(ι_{ℕ→ℤ}(M)))_ℂ = ι_{ℕ→ℂ}(M)`（Lean の `(M : ℝ)` は `ι_{ℤ→ℝ}(ι_{ℕ→ℤ}(M))`）
    _ = (M : ℂ) := inclusionNNtoCC_eq_natCast M
                                      -- `ι_{ℕ→ℂ}` と Lean の `Nat.cast`（ℕ → ℂ）の一致

end Ising2D

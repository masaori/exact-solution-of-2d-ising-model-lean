/-
# `Q̂_ε` の列に `Q̂_ε q = q` を満たす零でない `q` がある（具体版）

正本: `structured-latex/content/eigenvalue_problem_minus_sector_selection_rule.ts`
（`minus_sector_selection_rule_claim_hat_Q_has_nonzero_fixed_column`、ラベル **`hat_Q_has_nonzero_fixed_column`**）

具体版は本文の証明を、`HatFermiSetup`（`Q̂_ε` は `Qproj`）の上に置く。人手の `ε ∈ {0,1}^{𝓜̂}` は Lean の `T`
（`ε_μ = 1` となる `μ ∈ 𝓜̂` の集合）、`M_col ∈ ℤ_{≥2}` は `HatFermiSetup` の `M_col ≥ 2` である。
数ベクトル `ℂ^{2^{M_col}}`（`mat_mult` の `2^{M_col}` 行 1 列の行列）は `Conf M → ℂ`、行列とベクトルの積は `*ᵥ`、零ベクトル `O`
（`def_zero_matrix`）は `0` である。`Q̂_ε` の第 `k` 列 `q_k`（`(q_k)_{i1} := (Q̂_ε)_{ik}`）は `fun i => F.Qproj T i k` である
（`idempotent_with_trace_one_has_nonzero_fixed_column` の具体版と同じ書き方）。

## 人手証明との対応

| 人手証明 | 本ファイル |
| --- | --- |
| `hat_joint_eigenspace_decomposition` (1) の `Q̂_εQ̂_ε = Q̂_ε` と同 (4) の `tr(Q̂_ε) = 1_ℂ` を仮定に、`idempotent_with_trace_one_has_nonzero_fixed_column`（`Q → Q̂_ε`）を当てて、`q_k ≠ O` と `Q̂_εq_k = q_k` を満たす `k` を取る | `hat_Q_has_nonzero_fixed_column` の 1 行目（`Ising2D.idempotent_with_trace_one_has_nonzero_fixed_column` に `Qproj_mul_self`・`trace_Qproj` を渡す） |
| `q := q_k` とおく。`q = Q̂_ε q` なので `q ∈ im Q̂_ε` | `hat_Q_has_nonzero_fixed_column` の 2 行目 |
| 主張の全部（`q ≠ O`、`Q̂_ε q = q`、`q` は `Q̂_ε` の列、`q ∈ im Q̂_ε`） | `Ising2D.HatFermiSetup.hat_Q_has_nonzero_fixed_column`（主の宣言） |

- `idempotent_with_trace_one_has_nonzero_fixed_column` の前置き `M_col ≥ 1` は、`HatFermiSetup` の `M_col ≥ 2` から渡す。

必要十分版は置かない。
-/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimHatJointEigenspace
import Ising2D.EigenvalueProblem.MinusSectorSelectionRule.ClaimIdempotentWithTraceOneHasNonzeroFixedColumn

namespace Ising2D

open Matrix

namespace HatFermiSetup

variable {M : ℕ} (F : HatFermiSetup M)

/-- **本文 `hat_Q_has_nonzero_fixed_column`**（主の宣言）: `M_col ≥ 2`（`HatFermiSetup`）、`ε ∈ {0,1}^{𝓜̂}`（`T`）について、
`q ≠ O` かつ `Q̂_ε q = q` を満たす `q ∈ ℂ^{2^{M_col}}` がある。`q` は `Q̂_ε` の列の一つ（`q = q_k`、`(q_k)_{i1} := (Q̂_ε)_{ik}`）に取れ、
`q = Q̂_ε q` なので `q ∈ im Q̂_ε`（`Q̂_ε x = q` を満たす `x`、`x → q`）である。 -/
theorem hat_Q_has_nonzero_fixed_column (T : Finset (HatIdx M)) :
    ∃ q : Conf M → ℂ, q ≠ 0 ∧ F.Qproj T *ᵥ q = q ∧
      (∃ k : Conf M, q = fun i => F.Qproj T i k) ∧ (∃ x : Conf M → ℂ, F.Qproj T *ᵥ x = q) := by
  have hdecomposition := F.hat_joint_eigenspace_decomposition
  obtain ⟨k, hk0, hkfix⟩ := idempotent_with_trace_one_has_nonzero_fixed_column
    (le_trans (by norm_num) F.hM) (F.Qproj T)
    (hdecomposition.1.2 T) ((hdecomposition.2.2.2 T).1)
                                                        -- `idempotent_with_trace_one_has_nonzero_fixed_column`（`Q → Q̂_ε`）の仮定は
                                                        -- `hat_joint_eigenspace_decomposition` (1) の `Q̂_εQ̂_ε = Q̂_ε` と同 (4) の `tr(Q̂_ε) = 1_ℂ`
  exact ⟨fun i => F.Qproj T i k, hk0, hkfix, ⟨k, rfl⟩, ⟨fun i => F.Qproj T i k, hkfix⟩⟩
                                                        -- `q := q_k`。`q = Q̂_ε q` なので `q ∈ im Q̂_ε`

end HatFermiSetup

end Ising2D

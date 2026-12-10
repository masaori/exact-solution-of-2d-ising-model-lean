/-
# `𝓕^{(−)}` に固有ベクトルを持つ `V^{(−)}` の固有値の集合 `𝓔^{(−)}`（具体版）

正本: `structured-latex/content/eigenvalue_problem_minus_sector_selection_rule.ts`
（`minus_sector_selection_rule_definition_odd_sector_eigenvalues_of_V_minus`、
ラベル **`def_odd_sector_eigenvalues_of_V_minus`**）

## 人手の定義との対応

| 人手 | Lean |
| --- | --- |
| `𝓔^{(−)} := {λ ∈ ℂ ∣ ∃x ∈ 𝓕^{(−)}: x ≠ O かつ V^{(−)}x = λx}` | `oddSectorEigenvaluesOfVMinus` |
| 「`def_eigenvalue` より、`𝓔^{(−)}` の元はどれも `V^{(−)}` の固有値である」 | `oddSectorEigenvalue_isEigenvalue_of_VMinus` |

- 人手の `V^{(−)}`（`def_V_minus`）は `VMinusOfTransfer M K1 K2`、`𝓕^{(−)}`（`def_odd_eigenvectors_of_epsilon`）は `oddEigenvectors M _`、
  固有値（`def_eigenvalue`）は `IsEigenvalue` である。零ベクトル `O`（`def_zero_matrix`）は `0`、スカラー倍 `λx`（`def_matrix_scalar_multiple`）は `lam • x`、
  行列とベクトルの積は `*ᵥ` である。
- 人手の前置き `M_col ∈ ℤ_{≥2}` は仮定 `2 ≤ M` で置く（`oddEigenvectors` が求める `1 ≤ M` はここから出す）。
  人手の前置き `K_1, K_2 ∈ ℝ_{>0}` は、集合を定めるのに使わないので仮定に置かない（`VMinusOfTransfer` と同じ）。

定義であり、主張に固有の構造は定義の式だけなので、必要十分版は置かない。
-/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.DefinitionOddEigenvectors
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.DefinitionV1MinusSquareRoot
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimNonzeroKernelIffDetZeroTwoByTwo

namespace Ising2D

open Matrix

/-- **本文 `def_odd_sector_eigenvalues_of_V_minus`**: `𝓕^{(−)}` に固有ベクトルを持つ `V^{(−)}` の固有値の集合
`𝓔^{(−)} := {λ ∈ ℂ ∣ ∃x ∈ 𝓕^{(−)}: x ≠ O かつ V^{(−)}x = λx} ⊆ ℂ`（`M_col ≥ 2`）。 -/
def oddSectorEigenvaluesOfVMinus (M : ℕ) (hM : 2 ≤ M) (K1 K2 : ℝ) : Set ℂ :=
  {lam | ∃ x ∈ oddEigenvectors M (le_trans (by norm_num) hM), x ≠ 0 ∧ VMinusOfTransfer M K1 K2 *ᵥ x = lam • x}

/-- **本文 `def_odd_sector_eigenvalues_of_V_minus` の結び**: `def_eigenvalue` より、`𝓔^{(−)}` の元はどれも `V^{(−)}` の固有値である。 -/
theorem oddSectorEigenvalue_isEigenvalue_of_VMinus {M : ℕ} (hM : 2 ≤ M) (K1 K2 : ℝ) {lam : ℂ}
    (h : lam ∈ oddSectorEigenvaluesOfVMinus M hM K1 K2) : IsEigenvalue (VMinusOfTransfer M K1 K2) lam := by
  obtain ⟨x, _, hx0, hx⟩ := h
  exact ⟨x, hx0, hx⟩                                    -- `def_eigenvalue`（`def_eigenvector` の `x ≠ O` かつ `V^{(−)}x = λx`）

end Ising2D

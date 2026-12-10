/-
# `Λ̂_ε` は `im Q̂_ε` に固有ベクトルを持つ `V^{(−)}` の固有値（具体版）

正本: `structured-latex/content/eigenvalue_problem_minus_sector_selection_rule.ts`
（`minus_sector_selection_rule_claim_each_hat_Lambda_is_eigenvalue_of_V_minus`、ラベル **`each_hat_Lambda_is_eigenvalue_of_V_minus`**）

具体版は本文の鎖を、`HatFermiSetup`（`Q̂_ε` は `Qproj`、`Λ̂_ε` は `minusLambda`）の上に一行ずつ置く。人手の `ε ∈ {0,1}^{𝓜̂}` は Lean の `T`
（`ε_μ = 1` となる `μ ∈ 𝓜̂` の集合）である。人手の `V^{(−)}`（`def_V_minus`）は `VMinusOfTransfer (r + 2) K1 K2` で、結合定数 `K_1, K_2 ∈ ℝ_{>0}` は
`HatFermiSetup` の `P`（`P.K1`・`P.K2`）、`M_col ∈ ℤ_{≥2}` は Lean の `r + 2` である（`eigenvalues_of_V_minus` の具体版と同じ置き方）。
数ベクトル `ℂ^{2^{M_col}}` は `Conf (r + 2) → ℂ`、行列とベクトルの積は `*ᵥ`、零ベクトル `O`（`def_zero_matrix`）は `0`、
固有値・固有ベクトル（`def_eigenvalue`・`def_eigenvector`）は `IsEigenvalue`・`IsEigenvector` である。

## 人手証明との対応

| 人手証明 | 本ファイル |
| --- | --- |
| 冒頭の段落（`hat_Q_has_nonzero_fixed_column` より `q ≠ O` と `Q̂_ε q = q` を満たす `q` が取れ、`q = Q̂_ε q` なので `q ∈ im Q̂_ε`） | `each_hat_Lambda_is_eigenvalue_of_V_minus` の 1 行目（`hat_Q_has_nonzero_fixed_column` の具体版の主の宣言 `Ising2D.HatFermiSetup.hat_Q_has_nonzero_fixed_column` を呼ぶ） |
| `V^{(−)}q = (Λ̂_ε)_ℂ q` の 5 行の鎖 | `VMinus_mulVec_of_Qproj_mulVec_eq_self` |
| 結びの段落（`def_eigenvector` の条件を満たし、`def_eigenvalue` より固有値） | `each_hat_Lambda_is_eigenvalue_of_V_minus`（主の宣言） |

- `eigenvalues_of_V_minus` の具体版の主の宣言 `eigenvalues_VMinus` は、`V^{(−)} = cV̂'` を満たす `c` を仮定に取る形である。本文の
  `eigenvalues_of_V_minus` は仮定なしに `V^{(−)}Q̂_ε = (Λ̂_ε)_ℂQ̂_ε` を述べ、その証明の 1 行目で `constant_c_value_odd_sector` を引くので、
  その形を `HatFermiSetup` の結合定数について仮定なしで述べた `eigenvalues_VMinus_of_setup`（`eigenvalues_of_V_minus` の欄の宣言。`ClaimEigenvaluesVMinusOfSetup.lean`）を使う。

必要十分版は置かない。
-/
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimEigenvaluesVMinusOfSetup
import Ising2D.EigenvalueProblem.MinusSectorDiagonalization.ClaimHatJointEigenspace
import Ising2D.EigenvalueProblem.MinusSectorSelectionRule.ClaimHatQHasNonzeroFixedColumn
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimNonzeroKernelIffDetZeroTwoByTwo
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultAssociative
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowIdentityScalarMultipleAndDifferenceOnVectors

namespace Ising2D

open Matrix

namespace HatFermiSetup

variable {r : ℕ} (F : HatFermiSetup (r + 2))

/-- **本文 `each_hat_Lambda_is_eigenvalue_of_V_minus`** の `V^{(−)}q = (Λ̂_ε)_ℂ q` の 5 行の鎖。 -/
theorem VMinus_mulVec_of_Qproj_mulVec_eq_self {T : Finset (HatIdx (r + 2))} {q : Conf (r + 2) → ℂ}
    (hqfix : F.Qproj T *ᵥ q = q) :
    VMinusOfTransfer (r + 2) F.P.K1 F.P.K2 *ᵥ q = ((F.minusLambda F.P.K2 T : ℝ) : ℂ) • q :=
  calc VMinusOfTransfer (r + 2) F.P.K1 F.P.K2 *ᵥ q
      = VMinusOfTransfer (r + 2) F.P.K1 F.P.K2 *ᵥ (F.Qproj T *ᵥ q) := by rw [hqfix]
                                                        -- `Q̂_ε q = q` を右辺から左辺へ
    _ = (VMinusOfTransfer (r + 2) F.P.K1 F.P.K2 * F.Qproj T) *ᵥ q :=
          (mat_mult_associative_mulVec_tensorPow _ _ _).symm
                                                        -- `mat_mult_associative`
    _ = (((F.minusLambda F.P.K2 T : ℝ) : ℂ) • F.Qproj T) *ᵥ q := by
          rw [(F.eigenvalues_VMinus_of_setup T).1]      -- `eigenvalues_of_V_minus` の `V^{(−)}Q̂_ε = (Λ̂_ε)_ℂQ̂_ε`
    _ = ((F.minusLambda F.P.K2 T : ℝ) : ℂ) • (F.Qproj T *ᵥ q) := smul_mulVec_tensorPow _ _ _
                                                        -- `scalar_multiple_factors_out_of_left_factor`（`a → (Λ̂_ε)_ℂ, A → Q̂_ε, B → q`）
    _ = ((F.minusLambda F.P.K2 T : ℝ) : ℂ) • q := by rw [hqfix]
                                                        -- `Q̂_ε q = q`

/-- **本文 `each_hat_Lambda_is_eigenvalue_of_V_minus`**（主の宣言）: `K_1, K_2 ∈ ℝ_{>0}`（`F.P`）、`M_col = r + 2 ≥ 2`、
`ε ∈ {0,1}^{𝓜̂}`（`T`）について、`q ≠ O`、`Q̂_ε q = q`、`V^{(−)}q = (Λ̂_ε)_ℂ q` を満たす `q ∈ ℂ^{2^{M_col}}` があり、`q ∈ im Q̂_ε` である。
とくに `(Λ̂_ε)_ℂ` は `V^{(−)}` の固有値（`def_eigenvalue`）で、`q` はそれに属する固有ベクトル（`def_eigenvector`）である。 -/
theorem each_hat_Lambda_is_eigenvalue_of_V_minus (T : Finset (HatIdx (r + 2))) :
    ∃ q : Conf (r + 2) → ℂ,
      (q ≠ 0 ∧ F.Qproj T *ᵥ q = q ∧
        VMinusOfTransfer (r + 2) F.P.K1 F.P.K2 *ᵥ q = ((F.minusLambda F.P.K2 T : ℝ) : ℂ) • q) ∧
      IsEigenvalue (VMinusOfTransfer (r + 2) F.P.K1 F.P.K2) ((F.minusLambda F.P.K2 T : ℝ) : ℂ) ∧
      (∃ x : Conf (r + 2) → ℂ, F.Qproj T *ᵥ x = q) ∧
      IsEigenvector (VMinusOfTransfer (r + 2) F.P.K1 F.P.K2) ((F.minusLambda F.P.K2 T : ℝ) : ℂ) q := by
  -- 冒頭の段落: `hat_Q_has_nonzero_fixed_column` より `q ≠ O` と `Q̂_ε q = q` を満たす `q` が取れる
  -- （`q = Q̂_ε q` なので `q ∈ im Q̂_ε`。`Q̂_ε x = q` を満たす `x` は `x → q`）
  obtain ⟨q, hq0, hqfix, _, hx⟩ := F.hat_Q_has_nonzero_fixed_column T
  -- `V^{(−)}q = (Λ̂_ε)_ℂ q` の 5 行の鎖
  have hVq := F.VMinus_mulVec_of_Qproj_mulVec_eq_self hqfix
  -- 結び: `def_eigenvector` の条件 `q ≠ O`・`V^{(−)}q = (Λ̂_ε)_ℂ q` と、`def_eigenvalue`
  have hvec : IsEigenvector (VMinusOfTransfer (r + 2) F.P.K1 F.P.K2) ((F.minusLambda F.P.K2 T : ℝ) : ℂ) q :=
    ⟨hq0, hVq⟩
  exact ⟨q, ⟨hq0, hqfix, hVq⟩, ⟨q, hvec⟩, hx, hvec⟩

end HatFermiSetup

end Ising2D

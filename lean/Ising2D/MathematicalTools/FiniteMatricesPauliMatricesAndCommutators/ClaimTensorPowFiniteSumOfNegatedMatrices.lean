/-
# `Mat(2^M, ℂ)` の符号反転した行列の有限和は有限和の符号反転に等しい（**具体版**）

対応する人手証明のラベル: `finite_sum_of_negated_matrices`
（`structured-latex/content/002_linear_space_general.ts`）の、行列が `Mat(2^M, ℂ)`（Lean の `TensorPow M`）の場合。
`Mat(m, n, ℂ)`（添字 `Fin m`・`Fin n`）の場合の具体版は `ClaimNegationDistributesOverMatrixSum.lean` の `neg_finite_sum_of_matrices`。

**必要十分版**: `Ising2D/NecSuf/NegMatrixSum.lean` の `NecSuf.neg_finite_sum_matrix'`。
この具体版をその特殊化として得るのは `ClaimNegationDistributesOverMatrixSumFromNecSuf.lean` の `neg_finite_sum_tensorPow_of_necSuf`。

## 人手証明との対応

* 帰納法は、Lean では `r + 1` 項の和（`Fin (r + 1)` の上の和）について `r` の帰納法で書く。人手の `r ∈ ℤ_{≥1}` が Lean の `r + 1` に当たる。
  `def_finite_sum_of_matrices` の 2 つの式は `Fin.sum_univ_one`・`Fin.sum_univ_castSucc` で出す。
* `r = 1` の 2 行 ↔ `| 0` の `calc` の 2 段、帰納法の段の 4 行（有限和の定義 → 帰納法の仮定 → `negation_distributes_over_matrix_sum`
  → 有限和の定義）↔ `| r + 1` の `calc` の 4 段。`negation_distributes_over_matrix_sum` は `Mat(2^M, ℂ)` の具体版 `neg_add_tensorPow`
  （`ClaimNegationDistributesOverTensorPowSum.lean`）。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimNegationDistributesOverTensorPowSum

namespace Ising2D

/-- **`finite_sum_of_negated_matrices`**（`Mat(2^M, ℂ)`）: `Σ_{j=1}^{r+1} (-X_j) = -Σ_{j=1}^{r+1} X_j`
（人手の `r` は Lean の `r + 1`）。`r` についての帰納法。 -/
theorem neg_finite_sum_tensorPow {M : ℕ} :
    ∀ (r : ℕ) (X : Fin (r + 1) → TensorPow M), ∑ j, -X j = -∑ j, X j
  | 0, X =>
    calc ∑ j : Fin 1, -X j
        = -X 0 := Fin.sum_univ_one (fun j => -X j)                           -- `def_finite_sum_of_matrices`（項 `-X_j`）
      _ = -∑ j : Fin 1, X j := by rw [Fin.sum_univ_one]                      -- `def_finite_sum_of_matrices`
  | r + 1, X =>
    calc ∑ j : Fin (r + 2), -X j
        = (∑ j : Fin (r + 1), -X j.castSucc) + -X (Fin.last _) :=
          Fin.sum_univ_castSucc (fun j => -X j)                              -- `def_finite_sum_of_matrices`（項 `-X_j`）
      _ = (-∑ j : Fin (r + 1), X j.castSucc) + -X (Fin.last _) := by
          rw [neg_finite_sum_tensorPow r (fun j => X j.castSucc)]            -- 帰納法の仮定
      _ = -((∑ j : Fin (r + 1), X j.castSucc) + X (Fin.last _)) :=
          (neg_add_tensorPow _ _).symm                                       -- `negation_distributes_over_matrix_sum`
      _ = -∑ j : Fin (r + 2), X j := by rw [Fin.sum_univ_castSucc X]          -- `def_finite_sum_of_matrices`

end Ising2D

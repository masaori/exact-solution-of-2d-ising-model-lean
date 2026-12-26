/-
# 可換な行列の有限和とも可換（**具体版**）

対応する人手証明のラベル: `commuting_with_finite_sum`
（`structured-latex/content/002_linear_space_general.ts` の `linear_space_general_claim_commuting_with_finite_sum`）。

## 人手証明との対応

* 人手の `n ∈ ℤ_{≥1}` の `Mat(n, ℂ)` は Lean の `Matrix (Fin n) (Fin n) ℂ`、人手の `r ∈ ℤ_{≥1}` が Lean の `r + 1` に当たる
  （`Fin (r + 1)` の上の和）。人手の帰納法の `r = 1` の 3 行と `r → r + 1` の 6 行は、`commuting_with_finite_sum` の 2 つの節の
  `calc` と 1 対 1 である。
* 行列の有限和 `def_finite_sum_of_matrices` の 2 つの式は、`Fin` の上の `Finset.sum` の `Fin.sum_univ_one` と `finset_sum_fin_matrix_succ`
  で引く。
* `mat_mult_distributes_over_sum_in_right_factor`・`mat_mult_distributes_over_sum_in_left_factor` は `mul_add_matrix`・`add_mul_matrix`。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.DefinitionFiniteSumOfMatrices
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimMatMultDistributesOverSum
import Mathlib.Algebra.BigOperators.Fin

namespace Ising2D

/-- **`commuting_with_finite_sum`**: `G, X_1, …, X_{r+1} ∈ Mat(n, ℂ)` が全ての `j` で `GX_j = X_jG` を満たすなら
`G(Σ_{j=1}^{r+1} X_j) = (Σ_{j=1}^{r+1} X_j)G`（人手の `r` は Lean の `r + 1`）。 -/
theorem commuting_with_finite_sum {n : ℕ} :
    ∀ (r : ℕ) (G : Matrix (Fin n) (Fin n) ℂ) (X : Fin (r + 1) → Matrix (Fin n) (Fin n) ℂ),
      (∀ j, G * X j = X j * G) → G * (∑ j, X j) = (∑ j, X j) * G
  | 0, G, X, h =>
    calc G * (∑ j, X j)
        = G * X 0 := by rw [Fin.sum_univ_one]                  -- `def_finite_sum_of_matrices`
      _ = X 0 * G := h 0                                      -- 仮定 `GX_1 = X_1G`
      _ = (∑ j, X j) * G := by rw [Fin.sum_univ_one]           -- `def_finite_sum_of_matrices`
  | r + 1, G, X, h =>
    calc G * (∑ j, X j)
        = G * ((∑ j : Fin (r + 1), X (Fin.castSucc j)) + X (Fin.last (r + 1))) := by
          rw [finset_sum_fin_matrix_succ _ X]                        -- `def_finite_sum_of_matrices`
      _ = G * (∑ j : Fin (r + 1), X (Fin.castSucc j)) + G * X (Fin.last (r + 1)) :=
          mul_add_matrix _ _ _                                -- `mat_mult_distributes_over_sum_in_right_factor`
      _ = (∑ j : Fin (r + 1), X (Fin.castSucc j)) * G + G * X (Fin.last (r + 1)) := by
          rw [commuting_with_finite_sum r G (fun j => X (Fin.castSucc j)) (fun j => h (Fin.castSucc j))]
                                                              -- 帰納法の仮定
      _ = (∑ j : Fin (r + 1), X (Fin.castSucc j)) * G + X (Fin.last (r + 1)) * G := by
          rw [h (Fin.last (r + 1))]                           -- 仮定 `GX_{r+1} = X_{r+1}G`
      _ = ((∑ j : Fin (r + 1), X (Fin.castSucc j)) + X (Fin.last (r + 1))) * G :=
          (add_mul_matrix _ _ _).symm                         -- `mat_mult_distributes_over_sum_in_left_factor`
      _ = (∑ j, X j) * G := by rw [finset_sum_fin_matrix_succ _ X]    -- `def_finite_sum_of_matrices`

end Ising2D

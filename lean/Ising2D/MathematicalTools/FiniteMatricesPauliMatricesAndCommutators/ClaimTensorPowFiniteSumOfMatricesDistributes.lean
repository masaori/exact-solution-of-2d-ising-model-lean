/-
# `Mat(2^M, ℂ)` の行列の有限和を左・右の因子とする積は各項の積の有限和（**具体版**）

対応する人手証明のラベル: `finite_sum_of_matrices_distributes_in_left_factor`, `finite_sum_of_matrices_distributes_in_right_factor`
（`structured-latex/content/002_linear_space_general.ts`）の、行列が `Mat(2^M, ℂ)` の場合（`m = n = p = 2^M`）。

## 人手証明との対応

* 人手の `r ∈ ℤ_{≥1}` が Lean の `r + 1` に当たる（`Fin (r + 1)` の上の和）。人手どおり `r` の帰納法で書く。
* `r = 1` の 2 行と、帰納の段の 4 行は、下の 2 つの定理の `calc` の 2 段・4 段と 1 対 1 である。
  `def_finite_sum_of_matrices` の 2 つの式は `Fin.sum_univ_one`・`Fin.sum_univ_castSucc` で出す（mathlib の `Finset.sum` を
  人手の左から足す和の定義へ読み替える段）。`mat_mult_distributes_over_sum_in_left_factor`・`…_in_right_factor` は、
  `Mat(2^M, ℂ)` の場合の具体版 `add_mul_matrix_tensorPow`・`mul_add_matrix_tensorPow` を引く。

必要十分版は `NecSuf.finite_sum_mul_matrix'`・`NecSuf.mul_finite_sum_matrix'`（`Ising2D/NecSuf/FiniteSumMulMatrix.lean`・
`MatrixMulFiniteSum.lean`）。この具体版をその添字 `Conf M` の特殊化として得る導出は
`ClaimFiniteSumOfMatricesDistributesInLeftFactorFromNecSuf.lean`・`…InRightFactorFromNecSuf.lean` に置く。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultDistributesOverSum
import Mathlib.Algebra.BigOperators.Fin

namespace Ising2D

/-- **`finite_sum_of_matrices_distributes_in_left_factor`**（`Mat(2^M, ℂ)`）: `(Σ_{j=1}^{r+1} X_j)C = Σ_{j=1}^{r+1} (X_jC)`
（人手の `r` は Lean の `r + 1`）。`r` についての帰納法。 -/
theorem finite_sum_mul_of_matrices_tensorPow {M : ℕ} (C : TensorPow M) :
    ∀ (r : ℕ) (X : Fin (r + 1) → TensorPow M), (∑ j, X j) * C = ∑ j, X j * C
  | 0, X =>
    calc (∑ j : Fin 1, X j) * C
        = X 0 * C := by rw [Fin.sum_univ_one]                                 -- `def_finite_sum_of_matrices`
      _ = ∑ j : Fin 1, X j * C := (Fin.sum_univ_one (fun j => X j * C)).symm  -- `def_finite_sum_of_matrices`（項 `X_jC`）を右辺から左辺へ
  | r + 1, X =>
    calc (∑ j : Fin (r + 2), X j) * C
        = ((∑ j : Fin (r + 1), X j.castSucc) + X (Fin.last _)) * C := by
          rw [Fin.sum_univ_castSucc X]                                        -- `def_finite_sum_of_matrices`
      _ = (∑ j : Fin (r + 1), X j.castSucc) * C + X (Fin.last _) * C :=
          add_mul_matrix_tensorPow _ _ _                                      -- `mat_mult_distributes_over_sum_in_left_factor`
      _ = (∑ j : Fin (r + 1), X j.castSucc * C) + X (Fin.last _) * C := by
          rw [finite_sum_mul_of_matrices_tensorPow C r (fun j => X j.castSucc)]  -- 帰納法の仮定
      _ = ∑ j : Fin (r + 2), X j * C :=
          (Fin.sum_univ_castSucc (fun j => X j * C)).symm                     -- `def_finite_sum_of_matrices`（項 `X_jC`）を右辺から左辺へ

/-- **`finite_sum_of_matrices_distributes_in_right_factor`**（`Mat(2^M, ℂ)`）: `C(Σ_{j=1}^{r+1} X_j) = Σ_{j=1}^{r+1} (CX_j)`
（人手の `r` は Lean の `r + 1`）。`r` についての帰納法。 -/
theorem mul_finite_sum_of_matrices_tensorPow {M : ℕ} (C : TensorPow M) :
    ∀ (r : ℕ) (X : Fin (r + 1) → TensorPow M), C * (∑ j, X j) = ∑ j, C * X j
  | 0, X =>
    calc C * (∑ j : Fin 1, X j)
        = C * X 0 := by rw [Fin.sum_univ_one]                                 -- `def_finite_sum_of_matrices`
      _ = ∑ j : Fin 1, C * X j := (Fin.sum_univ_one (fun j => C * X j)).symm  -- `def_finite_sum_of_matrices`（項 `CX_j`）を右辺から左辺へ
  | r + 1, X =>
    calc C * (∑ j : Fin (r + 2), X j)
        = C * ((∑ j : Fin (r + 1), X j.castSucc) + X (Fin.last _)) := by
          rw [Fin.sum_univ_castSucc X]                                        -- `def_finite_sum_of_matrices`
      _ = C * (∑ j : Fin (r + 1), X j.castSucc) + C * X (Fin.last _) :=
          mul_add_matrix_tensorPow _ _ _                                      -- `mat_mult_distributes_over_sum_in_right_factor`
      _ = (∑ j : Fin (r + 1), C * X j.castSucc) + C * X (Fin.last _) := by
          rw [mul_finite_sum_of_matrices_tensorPow C r (fun j => X j.castSucc)]  -- 帰納法の仮定
      _ = ∑ j : Fin (r + 2), C * X j :=
          (Fin.sum_univ_castSucc (fun j => C * X j)).symm                     -- `def_finite_sum_of_matrices`（項 `CX_j`）を右辺から左辺へ

end Ising2D

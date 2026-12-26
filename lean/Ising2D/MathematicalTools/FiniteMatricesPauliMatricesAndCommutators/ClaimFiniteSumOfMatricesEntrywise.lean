/-
# 行列の有限和の成分は成分の有限和（**具体版**）

対応する人手証明のラベル: `finite_sum_of_matrices_entrywise`
（`structured-latex/content/002_linear_space_general.ts` の `linear_space_general_claim_finite_sum_of_matrices_entrywise`）。

## 人手証明との対応

* 人手の `r ∈ ℤ_{≥1}` が Lean の `r + 1` に当たる（`Fin (r + 1)` の上の和）。人手の帰納法の `r = 1` の 2 行と `r → r + 1` の 4 行は、
  `finite_sum_of_matrices_entrywise` の 2 つの節の `calc` と 1 対 1 である。
* 行列の有限和 `def_finite_sum_of_matrices` と複素数の有限和 `def_finite_sum_of_complex_numbers` の 2 つの式は、
  `Fin` の上の `Finset.sum` の `Fin.sum_univ_one`（`Σ_{j=1}^{1} := 1 項目`）と `finset_sum_fin_matrix_succ`（`Σ_{j=1}^{r+1} := (Σ_{j=1}^{r}) + (r+1) 項目`）
  で引く（`numberedMatrix_finite_sum` と同じ読み方）。`def_matrix_sum` は `Matrix.add_apply` で成分の定義を開く。
* 人手の `m, n ∈ ℤ_{≥1}` に対し、Lean は任意の行・列添字型を許す（成分が無い場合も主張はそのまま成り立つ）。
  有限和の添字は `Fintype.equivFin` で番号付けし、同じ帰納法を適用する。

必要十分版は置かない。有限和と和の定義を開いて帰納法を回すだけで、取り除ける構造が無い。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.DefinitionFiniteSumOfMatrices
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimAddAndSubtractZeroMatrix
import Mathlib.Algebra.BigOperators.Fin

namespace Ising2D

open Matrix

/-- **`finite_sum_of_matrices_entrywise`**: `(Σ_{j=1}^{r+1} X_j)_{ik} = Σ_{j=1}^{r+1} (X_j)_{ik}`（人手の `r` は Lean の `r + 1`）。 -/
theorem finite_sum_of_matrices_entrywise {m n : Type*} :
    ∀ (r : ℕ) (X : Fin (r + 1) → Matrix m n ℂ) (i : m) (k : n),
      (∑ j, X j) i k = ∑ j, X j i k
  | 0, X, i, k =>
    calc (∑ j, X j) i k
        = X 0 i k := by rw [Fin.sum_univ_one]                  -- `def_finite_sum_of_matrices`
      _ = ∑ j, X j i k := (Fin.sum_univ_one (fun j => X j i k)).symm
                                                              -- `def_finite_sum_of_complex_numbers`
  | r + 1, X, i, k =>
    calc (∑ j, X j) i k
        = ((∑ j : Fin (r + 1), X (Fin.castSucc j)) + X (Fin.last (r + 1))) i k := by
          rw [finset_sum_fin_matrix_succ]                     -- `def_finite_sum_of_matrices`
      _ = (∑ j : Fin (r + 1), X (Fin.castSucc j)) i k + X (Fin.last (r + 1)) i k :=
          Matrix.add_apply _ _ _ _                            -- `def_matrix_sum`
      _ = (∑ j : Fin (r + 1), X (Fin.castSucc j) i k) + X (Fin.last (r + 1)) i k := by
          rw [finite_sum_of_matrices_entrywise r (fun j => X (Fin.castSucc j)) i k]
                                                              -- 帰納法の仮定
      _ = ∑ j, X j i k := (Fin.sum_univ_castSucc (fun j => X j i k)).symm
                                                              -- `def_finite_sum_of_complex_numbers`

/-- 有限添字型を番号付けし、上の帰納法による成分公式を適用する。 -/
theorem finite_sum_of_matrices_entrywise_fintype {κ m n : Type*}
    [Fintype κ]
    (X : κ → Matrix m n ℂ) (i : m) (k : n) :
    (∑ j, X j) i k = ∑ j, X j i k := by
  classical
  cases isEmpty_or_nonempty κ with
  | inl => simp
  | inr _ =>
    obtain ⟨r, hr⟩ : ∃ r, Fintype.card κ = r + 1 :=
      Nat.exists_eq_succ_of_ne_zero (Nat.ne_of_gt Fintype.card_pos)
    let e : κ ≃ Fin (r + 1) := (Fintype.equivFin κ).trans (Equiv.cast (congrArg Fin hr))
    calc
      (∑ j, X j) i k = (∑ j : Fin (r + 1), X (e.symm j)) i k := by
        exact congrArg (fun A : Matrix m n ℂ => A i k)
          ((Fintype.sum_equiv e.symm
            (fun j : Fin (r + 1) => X (e.symm j)) X (fun j => rfl)).symm)
      _ = ∑ j : Fin (r + 1), X (e.symm j) i k :=
        finite_sum_of_matrices_entrywise r (fun j => X (e.symm j)) i k
      _ = ∑ j, X j i k := Fintype.sum_equiv e.symm
        (fun j : Fin (r + 1) => X (e.symm j) i k) (fun j : κ => X j i k) (fun j => rfl)

end Ising2D

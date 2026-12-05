/-
# 行列の共役は有限和を保つ（`Mat(2^M, ℂ)` の場合、**具体版**）

対応する人手証明のラベル: `matrix_conjugation_preserves_finite_sum`
（`structured-latex/content/000_calculation_formulae_00_09.ts`）の、`n → 2^M`（行列が `Mat(2^M, ℂ)`、Lean の `TensorPow M`）の場合。
`Mat(n, ℂ)`（添字 `Fin n`）の場合の具体版は `ClaimMatrixConjugationPreservesSums.lean` の `conj_finite_sum_of_matrices`。

**必要十分版**: `Ising2D/NecSuf/MatrixConjugationSum.lean` の `NecSuf.conj_finite_sum_matrix'`。
この具体版をその特殊化として得るのは `ClaimMatrixConjugationPreservesSumsFromNecSuf.lean` の `conj_finite_sum_tensorPow_of_necSuf`。

## 人手証明との対応

* 人手の正則な `B` とその逆行列 `B^{-1}` は、行列 `B`・`Binv : TensorPow M` で受ける。帰納法の鎖は `B^{-1}` と `B` の積を使わないので、
  逆行列の等式の仮定は置かない（本文の主張はこの主張に `Binv → B^{-1}` を入れたものである）。
  単元 `(TensorPow M)ˣ` と `Conjugation.T` で書かない理由は `ClaimTensorPowConjugationPreservesSum.lean` と同じである。
* 人手の `T_B(A) := (BA)B^{-1}` は Lean の `B * A * Binv` で、主張の両辺は `T_B` を定義どおりに開いた形で書く。
* 帰納法は、Lean では `r + 1` 項の和（`Fin (r + 1)` の上の和）について `r` の帰納法で書く。人手の `r ∈ ℤ_{≥1}` が Lean の `r + 1` に当たる。
  `def_finite_sum_of_matrices` の 2 つの式は `Fin.sum_univ_one`・`Fin.sum_univ_castSucc` で出す。
  `r = 1` の 2 行 ↔ `| 0` の `calc` の 2 段、帰納法の段の 4 行 ↔ `| r + 1` の `calc` の 4 段
  （`mat_conj` の和を保つことは `Mat(2^M, ℂ)` の具体版 `conj_add_tensorPow`（`ClaimTensorPowConjugationPreservesSum.lean`））。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowConjugationPreservesSum

namespace Ising2D

/-- **`matrix_conjugation_preserves_finite_sum`**（`Mat(2^M, ℂ)`）: `T_B(Σ_{j=1}^{r+1} X_j) = Σ_{j=1}^{r+1} T_B(X_j)`
（`T_B(X) = (BX)B^{-1}` を開いた形。`Binv` は `B^{-1}`。人手の `r` は Lean の `r + 1`）。`r` についての帰納法。 -/
theorem conj_finite_sum_tensorPow {M : ℕ} (B Binv : TensorPow M) :
    ∀ (r : ℕ) (X : Fin (r + 1) → TensorPow M),
      B * (∑ j, X j) * Binv = ∑ j, B * X j * Binv
  | 0, X =>
    calc B * (∑ j : Fin 1, X j) * Binv
        = B * X 0 * Binv := by rw [Fin.sum_univ_one]                         -- `def_finite_sum_of_matrices`
      _ = ∑ j : Fin 1, B * X j * Binv := (Fin.sum_univ_one (fun j => B * X j * Binv)).symm
                                                                              -- `def_finite_sum_of_matrices`（項 `T_B(X_j)`）
  | r + 1, X =>
    calc B * (∑ j : Fin (r + 2), X j) * Binv
        = B * ((∑ j : Fin (r + 1), X j.castSucc) + X (Fin.last _)) * Binv := by
          rw [Fin.sum_univ_castSucc]                                          -- `def_finite_sum_of_matrices`
      _ = B * (∑ j : Fin (r + 1), X j.castSucc) * Binv + B * X (Fin.last _) * Binv :=
          conj_add_tensorPow _ _ _ _                                          -- `mat_conj` の和を保つこと
      _ = (∑ j : Fin (r + 1), B * X j.castSucc * Binv) + B * X (Fin.last _) * Binv := by
          rw [conj_finite_sum_tensorPow B Binv r (fun j => X j.castSucc)]     -- 帰納法の仮定
      _ = ∑ j : Fin (r + 2), B * X j * Binv :=
          (Fin.sum_univ_castSucc (fun j => B * X j * Binv)).symm             -- `def_finite_sum_of_matrices`（項 `T_B(X_j)`）

end Ising2D

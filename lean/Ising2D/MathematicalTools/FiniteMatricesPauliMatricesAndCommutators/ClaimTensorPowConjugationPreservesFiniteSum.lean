/-
# 行列の共役は有限和を保つ（`Mat(2^M, ℂ)` の場合、**具体版**）

対応する人手証明のラベル: `matrix_conjugation_preserves_finite_sum`
（`structured-latex/content/000_calculation_formulae_00_09.ts`）の、`n → 2^M`（行列が `Mat(2^M, ℂ)`、Lean の `TensorPow M`）の場合。
`Mat(n, ℂ)`（添字 `Fin n`）の場合の具体版は `ClaimMatrixConjugationPreservesSums.lean` の `conj_finite_sum_of_matrices`。

**必要十分版**: `Ising2D/NecSuf/MatrixConjugationSum.lean` の `NecSuf.conj_finite_sum_matrix'`。
`TensorPow M` の場合をその特殊化として述べるのは `ClaimMatrixConjugationPreservesSumsFromNecSuf.lean` の `conj_finite_sum_tensorPow_of_necSuf`。

## 人手証明との対応

* 人手の正則な `B` とその逆行列 `B^{-1}` の受け方、`T_B(A) := (BA)B^{-1}` の書き方は `ClaimTensorPowConjugationPreservesSum.lean` と同じである。
  人手の `r ∈ ℤ_{≥1}` が Lean の `r + 1` に当たる。
* 本文の主張は任意の `n` の `Mat(n, ℂ)` について述べてあり、ここはその `n → 2^M` の場合である。両辺を番号で読んだ行列にし、
  `T_B` を番号で読むこと（`numberedMatrix_conj_tensorPow`）・有限和を番号で読むこと（`numberedMatrix_finite_sum`（`def_finite_sum_of_matrices`））と
  入れ替えて、添字 `Fin n` の行列の具体版 `conj_finite_sum_of_matrices`（人手の帰納法の 2 つの鎖と 1 対 1）を引く。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowConjugationPreservesSum

namespace Ising2D

/-- **`matrix_conjugation_preserves_finite_sum`**（`Mat(2^M, ℂ)`）: 正則な `B`（`B^{-1}` は `Binv`）について
`T_B(Σ_{j=1}^{r+1} X_j) = Σ_{j=1}^{r+1} T_B(X_j)`（`T_B(X) = (BX)B^{-1}` を開いた形。人手の `r` は Lean の `r + 1`）。
添字 `Fin n` の行列の具体版 `conj_finite_sum_of_matrices` を番号で読んだ行列に引く（`n → 2^M`）。 -/
theorem conj_finite_sum_tensorPow {M : ℕ} (B Binv : TensorPow M) (hB : B * Binv = 1) (hB' : Binv * B = 1)
    (r : ℕ) (X : Fin (r + 1) → TensorPow M) :
    B * (∑ j, X j) * Binv = ∑ j, B * X j * Binv := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  obtain ⟨U, hU⟩ := numberedMatrix_conj_tensorPow hord hσ B Binv hB hB'
  apply numberedMatrix_injective hord hσ                                       -- `def_complex_matrices`
  calc numberedMatrix σ (B * (∑ j, X j) * Binv)
      = Conjugation.T U (∑ j, numberedMatrix σ (X j)) := by
        rw [hU, numberedMatrix_finite_sum]                                     -- `T_B` を番号で読む, `def_finite_sum_of_matrices`
    _ = ∑ j, Conjugation.T U (numberedMatrix σ (X j)) :=
        conj_finite_sum_of_matrices U r _                                      -- `matrix_conjugation_preserves_finite_sum`
    _ = numberedMatrix σ (∑ j, B * X j * Binv) := by
        rw [numberedMatrix_finite_sum]
        simp only [hU]                                                         -- `def_finite_sum_of_matrices`, `T_B` を番号で読む

end Ising2D

/-
# 行列の共役はスカラー倍を保つ（`Mat(2^M, ℂ)` の場合、**具体版**）

対応する人手証明のラベル: `mat_conj`（`structured-latex/content/000_calculation_formulae_00_09.ts`）のスカラー倍を保つことの、
`n → 2^M`（行列が `Mat(2^M, ℂ)`、Lean の `TensorPow M`）の場合。
`Mat(n, ℂ)`（添字 `Fin n`）の場合の具体版は `ClaimMatrixConjugationPreservesSums.lean` の `conj_smul_matrix`。

**必要十分版**: `Ising2D/NecSuf/MatrixConjugationSum.lean` の `NecSuf.conj_smul_matrix'`。
`TensorPow M` の場合をその特殊化として述べるのは `ClaimMatrixConjugationPreservesSumsFromNecSuf.lean` の `conj_smul_tensorPow_of_necSuf`。

## 人手証明との対応

* 人手の正則な `B` とその逆行列 `B^{-1}` の受け方、`T_B(A) := (BA)B^{-1}` の書き方は `ClaimTensorPowConjugationPreservesSum.lean` と同じである。
* 本文の主張は任意の `n` の `Mat(n, ℂ)` について述べてあり、ここはその `n → 2^M` の場合である。両辺を番号で読んだ行列にし、
  `T_B` を番号で読むこと（`numberedMatrix_conj_tensorPow`）・スカラー倍を番号で読むこと（`numberedMatrix_smul`（`def_matrix_scalar_multiple`））と
  入れ替えて、添字 `Fin n` の行列の具体版 `conj_smul_matrix`（人手のスカラー倍の鎖の 4 行と 1 対 1）を引く。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowConjugationPreservesSum
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimIdentityAndScalarMultipleInTensorPowProduct

namespace Ising2D

/-- **`mat_conj`**（スカラー倍を保つ、`Mat(2^M, ℂ)`）: 正則な `B`（`B^{-1}` は `Binv`）について `T_B(αA) = α T_B(A)`
（`T_B(X) = (BX)B^{-1}` を開いた形）。添字 `Fin n` の行列の具体版 `conj_smul_matrix` を番号で読んだ行列に引く（`n → 2^M`）。 -/
theorem conj_smul_tensorPow {M : ℕ} (B Binv : TensorPow M) (hB : B * Binv = 1) (hB' : Binv * B = 1)
    (α : ℂ) (A : TensorPow M) :
    B * (α • A) * Binv = α • (B * A * Binv) := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  obtain ⟨U, hU⟩ := numberedMatrix_conj_tensorPow hord hσ B Binv hB hB'
  apply numberedMatrix_injective hord hσ                                       -- `def_complex_matrices`
  calc numberedMatrix σ (B * (α • A) * Binv)
      = Conjugation.T U (α • numberedMatrix σ A) := by
        rw [hU, numberedMatrix_smul]                                           -- `T_B` を番号で読む, `def_matrix_scalar_multiple`
    _ = α • Conjugation.T U (numberedMatrix σ A) :=
        conj_smul_matrix U _ _                                                 -- `mat_conj` のスカラー倍を保つこと
    _ = numberedMatrix σ (α • (B * A * Binv)) := by
        rw [numberedMatrix_smul, hU]                                           -- `def_matrix_scalar_multiple`, `T_B` を番号で読む

end Ising2D

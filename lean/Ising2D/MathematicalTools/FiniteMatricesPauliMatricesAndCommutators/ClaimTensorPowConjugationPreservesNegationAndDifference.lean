/-
# 行列の共役は符号反転と差を保つ（`Mat(2^M, ℂ)` の場合、**具体版**）

対応する人手証明のラベル: `matrix_conjugation_preserves_negation`, `matrix_conjugation_preserves_difference`
（`structured-latex/content/000_calculation_formulae_00_09.ts`）の、`n → 2^M`（行列が `Mat(2^M, ℂ)`、Lean の `TensorPow M`）の場合。
`Mat(n, ℂ)`（添字 `Fin n`）の場合の具体版は `ClaimMatrixConjugationPreservesDifference.lean` の `conj_neg_matrix`・`conj_sub_matrix`。

**必要十分版**: `Ising2D/NecSuf/MatrixConjugationNegSub.lean` の `NecSuf.conj_neg_matrix'`・`NecSuf.conj_sub_matrix'`。
`TensorPow M` の場合をその特殊化として述べるのは `ClaimMatrixConjugationPreservesDifferenceFromNecSuf.lean` の
`conj_neg_tensorPow_of_necSuf`・`conj_sub_tensorPow_of_necSuf`。

## 人手証明との対応

* 人手の正則な `B` とその逆行列 `B^{-1}` の受け方、`T_B(A) := (BA)B^{-1}` の書き方は `ClaimTensorPowConjugationPreservesSum.lean` と同じである。
* 本文の主張は任意の `n` の `Mat(n, ℂ)` について述べてあり、ここはその `n → 2^M` の場合である。両辺を番号で読んだ行列にし、
  `T_B` を番号で読むこと（`numberedMatrix_conj_tensorPow`）・符号反転と差を番号で読むこと（`numberedMatrix_neg`（`def_matrix_negation`）・
  `numberedMatrix_sub`（`def_matrix_difference`））と入れ替えて、添字 `Fin n` の行列の具体版 `conj_neg_matrix`・`conj_sub_matrix`
  （それぞれ人手の 4 行と 1 対 1）を引く。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowConjugationPreservesSum
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimMatrixConjugationPreservesDifference
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimNegationFactorsOutOfTensorPowProduct
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowDifferenceIsSumWithNegation

namespace Ising2D


/-- **`matrix_conjugation_preserves_difference`**（`Mat(2^M, ℂ)`）: 正則な `B`（`B^{-1}` は `Binv`）について `T_B(X - W) = T_B(X) - T_B(W)`
（`T_B(X) = (BX)B^{-1}` を開いた形）。添字 `Fin n` の行列の具体版 `conj_sub_matrix` を番号で読んだ行列に引く（`n → 2^M`）。 -/
theorem conj_sub_tensorPow {M : ℕ} (B Binv : TensorPow M) (hB : B * Binv = 1) (hB' : Binv * B = 1)
    (X W : TensorPow M) :
    B * (X - W) * Binv = B * X * Binv - B * W * Binv := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  obtain ⟨U, hU⟩ := numberedMatrix_conj_tensorPow hord hσ B Binv hB hB'
  apply numberedMatrix_injective hord hσ                                       -- `def_complex_matrices`
  calc numberedMatrix σ (B * (X - W) * Binv)
      = Conjugation.T U (numberedMatrix σ X - numberedMatrix σ W) := by
        rw [hU, numberedMatrix_sub]                                            -- `T_B` を番号で読む, `def_matrix_difference`
    _ = Conjugation.T U (numberedMatrix σ X) - Conjugation.T U (numberedMatrix σ W) :=
        conj_sub_matrix U _ _                                                  -- `matrix_conjugation_preserves_difference`
    _ = numberedMatrix σ (B * X * Binv - B * W * Binv) := by
        rw [numberedMatrix_sub, hU, hU]                                        -- `def_matrix_difference`, `T_B` を番号で読む

end Ising2D

/-
# 行列の共役は和を保つ（`Mat(2^M, ℂ)` の場合、**具体版**）

対応する人手証明のラベル: `mat_conj`（`structured-latex/content/000_calculation_formulae_00_09.ts`）の和を保つことの、
`n → 2^M`（行列が `Mat(2^M, ℂ)`、Lean の `TensorPow M`）の場合。
`Mat(n, ℂ)`（添字 `Fin n`）の場合の具体版は `ClaimMatrixConjugationPreservesSums.lean` の `conj_add_matrix`。

**必要十分版**: `Ising2D/NecSuf/MatrixConjugationSum.lean` の `NecSuf.conj_add_matrix'`。
`TensorPow M` の場合をその特殊化として述べるのは `ClaimMatrixConjugationPreservesSumsFromNecSuf.lean` の `conj_add_tensorPow_of_necSuf`。

## 人手証明との対応

* 人手の正則な `B` とその逆行列 `B^{-1}` は、行列 `B`・`Binv : TensorPow M` と、`B^{-1}` が `B` の逆行列であることの仮定
  `hB : B * Binv = 1`・`hB' : Binv * B = 1` で受ける。
* 人手の `T_B(A) := (BA)B^{-1}` は Lean の `B * A * Binv`（Lean の `x * y * z` は `(x * y) * z`）で、
  主張の両辺は `T_B` を定義どおりに開いた形で書く。
* 本文の主張は任意の `n` の `Mat(n, ℂ)` について述べてあり、ここはその `n → 2^M` の場合である。
  両辺を番号で読んだ行列（`numberedMatrix σ`、`TensorPowReadAsNumberedMatrix.lean`）にすると、`B`・`Binv` を番号で読んだ行列は
  互いに逆行列で（`numberedMatrix_mul`（`mat_mult`）・`numberedMatrix_one`（`def_identity_matrix`））、`T_B` を番号で読むことは
  その単元の `Conjugation.T` である（`numberedMatrix_conj_tensorPow`）。和を番号で読むこと（`numberedMatrix_add`（`def_matrix_sum`））と
  入れ替えて、添字 `Fin n` の行列の具体版 `conj_add_matrix`（人手の和の鎖の 4 行と 1 対 1）を引く。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.TensorPowReadAsNumberedMatrix
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimMatrixConjugationPreservesSums
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowMatMultDistributesOverSum

namespace Ising2D

/-- 本文にブロックの無い補助（`mat_conj` の `T_B`）: `B^{-1}` が `B` の逆行列なら、`T_B(X) = (BX)B^{-1}` を番号で読んだ行列は、
`B`・`B^{-1}` を番号で読んだ行列がなす単元 `U` の `T_U` を、`X` を番号で読んだ行列に施したものである。 -/
theorem numberedMatrix_conj_tensorPow {M n : ℕ} {σ : Fin n → Conf M}
    (hord : ∀ I : Conf M, ∃ k : Fin n, kroneckerNumbering I = finIndexToZZ n k)
    (hσ : ∀ k, kroneckerNumbering (σ k) = finIndexToZZ n k)
    (B Binv : TensorPow M) (hB : B * Binv = 1) (hB' : Binv * B = 1) :
    ∃ U : (Matrix (Fin n) (Fin n) ℂ)ˣ, ∀ X : TensorPow M,
      numberedMatrix σ (B * X * Binv) = Conjugation.T U (numberedMatrix σ X) := by
  refine ⟨⟨numberedMatrix σ B, numberedMatrix σ Binv, ?_, ?_⟩, fun X => ?_⟩
  · rw [← numberedMatrix_mul hord hσ, hB, numberedMatrix_one hσ]             -- `mat_mult`, `def_identity_matrix`
  · rw [← numberedMatrix_mul hord hσ, hB', numberedMatrix_one hσ]            -- `mat_mult`, `def_identity_matrix`
  · rw [numberedMatrix_mul hord hσ, numberedMatrix_mul hord hσ]; rfl          -- `mat_mult` を 2 か所、`T_B` の定義

/-- **`mat_conj`**（和を保つ、`Mat(2^M, ℂ)`）: 正則な `B`（`B^{-1}` は `Binv`）について `T_B(A + C) = T_B(A) + T_B(C)`
（`T_B(X) = (BX)B^{-1}` を開いた形）。添字 `Fin n` の行列の具体版 `conj_add_matrix` を番号で読んだ行列に引く（`n → 2^M`）。 -/
theorem conj_add_tensorPow {M : ℕ} (B Binv : TensorPow M) (hB : B * Binv = 1) (hB' : Binv * B = 1)
    (A C : TensorPow M) :
    B * (A + C) * Binv = B * A * Binv + B * C * Binv := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  obtain ⟨U, hU⟩ := numberedMatrix_conj_tensorPow hord hσ B Binv hB hB'
  apply numberedMatrix_injective hord hσ                                       -- `def_complex_matrices`
  calc numberedMatrix σ (B * (A + C) * Binv)
      = Conjugation.T U (numberedMatrix σ A + numberedMatrix σ C) := by
        rw [hU, numberedMatrix_add]                                            -- `T_B` を番号で読む, `def_matrix_sum`
    _ = Conjugation.T U (numberedMatrix σ A) + Conjugation.T U (numberedMatrix σ C) :=
        conj_add_matrix U _ _                                                  -- `mat_conj` の和を保つこと
    _ = numberedMatrix σ (B * A * Binv + B * C * Binv) := by
        rw [numberedMatrix_add, hU, hU]                                        -- `def_matrix_sum`, `T_B` を番号で読む

end Ising2D

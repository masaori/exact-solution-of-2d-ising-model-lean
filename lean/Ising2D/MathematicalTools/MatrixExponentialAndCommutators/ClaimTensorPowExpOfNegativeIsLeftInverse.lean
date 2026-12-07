/-
# `Mat(2^M, ℂ)` の行列について `exp(-A)exp(A) = I`（**具体版**）

対応する人手証明のラベル: `exp_of_negative_is_left_inverse`
（`structured-latex/content/009_eigenvalues_of_V.ts` の `eigenvalues_of_V_claim_exp_of_negative_is_left_inverse`）の、
行列が `Mat(2^M, ℂ)` の場合（`n → 2^M`）。人手の主張は任意の `n` について述べてあり、本文の引く側
（`A_θ` への帰着の章・対角化の章ほか）は `n → 2^{M_col}` で引く。
証明の中の `n` は `exists_inverse_of_kronecker_numbering` が与える数で、番号 `ν` が `𝓘_M` から `{1,…,n}` への全単射なので `2^M` に等しい（等しいことは証明に使わない）。

**必要十分版**: `Ising2D/NecSuf/ExpNegMulExp.lean`。具体版をその系として導くのは
`ClaimExpOfNegativeIsLeftInverseFromNecSuf.lean`（`matExp_neg_mul_matExp_tensorPow_of_necSuf`）。

## 人手証明との対応

人手の `Mat(2^M, ℂ)` の行列は成分を番号 `1,…,2^M` で持ち、Lean の `TensorPow M` は多重添字 `𝓘_M`（Lean の `Conf M`）で持つ。
`ν^{-1}`（Lean の `σ : Fin n → Conf M`、`exists_inverse_of_kronecker_numbering`）で番号へ移した成分 `A (σ i) (σ k)` が人手の `A_{ik}` である
（`DefinitionMatrixOperationsOverMultiIndices.lean` の冒頭）。主張は次の順に示す（`matExp_neg_mul_matExp_tensorPow`）。

* 行列の等号を、番号で読んだ成分の行列 `numberedMatrix σ`（`TensorPowReadAsNumberedMatrix.lean`）の等号にする
  （`numberedMatrix_injective`、`def_complex_matrices`）。
* 積・符号反転・単位行列を番号で読む（`numberedMatrix_mul`（`mat_mult`）・`numberedMatrix_neg`（`def_matrix_negation`）・
  `numberedMatrix_one`（`def_identity_matrix`））。指数を番号で読む（`numberedMatrix_matExp`。`def_exp` の級数の各項 `(k!)^{-1}A^k` は
  積とスカラー倍だけで書かれ、番号で読むことはそれらと入れ替わり、成分ごとに連続である）。
* 番号で読んだ成分の行列（`Fin n` の添字の行列）について、人手の主張の具体版（`ClaimExpOfNegativeIsLeftInverse.lean` の
  `matrixExp_neg_mul_matrixExp`）を引く。
-/
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimExpOfNegativeIsLeftInverse
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.TensorPowReadAsNumberedMatrix
import Ising2D.Representation

namespace Ising2D

open Matrix

set_option backward.isDefEq.respectTransparency false in
/-- 本文にブロックの無い補助（`def_exp` を番号で読む）: `A ∈ TensorPow M` の指数を `ν^{-1}`（Lean の `σ`）で番号へ移した成分の行列は、
番号で読んだ成分の行列 `numberedMatrix σ A` の指数である（Lean だけの段の補題。番号で読むことは和・積・単位行列と入れ替わり
（`numberedMatrix_add`・`numberedMatrix_mul`・`numberedMatrix_one`）、各成分が `A` の一つの成分なので連続であり、
連続な環の準同型は指数の級数と入れ替わる（`NormedSpace.map_exp`））。 -/
theorem numberedMatrix_matExp {M n : ℕ} {σ : Fin n → Conf M}
    (hord : ∀ I : Conf M, ∃ k : Fin n, kroneckerNumbering I = finIndexToZZ n k)
    (hσ : ∀ k, kroneckerNumbering (σ k) = finIndexToZZ n k) (A : TensorPow M) :
    numberedMatrix σ (matExp A) = NormedSpace.exp (numberedMatrix σ A) := by
  letI : NormedRing (TensorPow M) := Matrix.linftyOpNormedRing
  letI : NormedAlgebra ℚ (TensorPow M) := Matrix.linftyOpNormedAlgebra
  haveI : CompleteSpace (TensorPow M) := (inferInstance : CompleteSpace (Conf M → Conf M → ℂ))
  letI : NormedRing (Matrix (Fin n) (Fin n) ℂ) := Matrix.linftyOpNormedRing
  let f : TensorPow M →+* Matrix (Fin n) (Fin n) ℂ :=
    { toFun := numberedMatrix σ
      map_one' := numberedMatrix_one hσ
      map_mul' := numberedMatrix_mul hord hσ
      map_zero' := Matrix.ext fun _ _ => rfl
      map_add' := numberedMatrix_add }
  have hf : Continuous f :=
    continuous_pi fun i => continuous_pi fun k =>
      (continuous_apply (σ k)).comp (continuous_apply (σ i))
  exact NormedSpace.map_exp f hf A

/-- **`exp_of_negative_is_left_inverse`**（`Mat(2^M, ℂ)`）: `exp(-A)exp(A) = I`（`A ∈ TensorPow M`）。 -/
theorem matExp_neg_mul_matExp_tensorPow {M : ℕ} (A : TensorPow M) : matExp (-A) * matExp A = 1 := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  apply numberedMatrix_injective hord hσ                                     -- 行列の等号は成分ごと（`def_complex_matrices`）
  calc numberedMatrix σ (matExp (-A) * matExp A)
      = numberedMatrix σ (matExp (-A)) * numberedMatrix σ (matExp A) :=
        numberedMatrix_mul hord hσ _ _                                         -- `mat_mult` を番号で読む
    _ = NormedSpace.exp (numberedMatrix σ (-A)) * NormedSpace.exp (numberedMatrix σ A) := by
        rw [numberedMatrix_matExp hord hσ, numberedMatrix_matExp hord hσ]      -- `def_exp` を番号で読む
    _ = NormedSpace.exp (-numberedMatrix σ A) * NormedSpace.exp (numberedMatrix σ A) := by
        rw [numberedMatrix_neg]                                                -- `def_matrix_negation` を番号で読む
    _ = 1 := matrixExp_neg_mul_matrixExp _                                     -- `exp_of_negative_is_left_inverse`（`n → 2^M`）
    _ = numberedMatrix σ 1 := (numberedMatrix_one hσ).symm                     -- `def_identity_matrix` を番号で読む

end Ising2D

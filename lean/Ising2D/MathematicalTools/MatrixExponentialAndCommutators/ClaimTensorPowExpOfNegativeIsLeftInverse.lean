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
  積とスカラー倍だけで書かれ、番号で読むことはそれらと入れ替わり、行列のノルムを変えないので、級数の和とも入れ替わる）。
* 番号で読んだ成分の行列（`Fin n` の添字の行列）について、人手の主張の具体版（`ClaimExpOfNegativeIsLeftInverse.lean` の
  `matrixExp_neg_mul_matrixExp`）を引く。
-/
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.ClaimExpOfNegativeIsLeftInverse
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.TensorPowReadAsNumberedMatrix
import Ising2D.Representation
import Ising2D.MathematicalTools.MatrixExponentialAndCommutators.MatExpAsSeriesSum
import Ising2D.MathematicalTools.KroneckerProductAndMultiFactorBasis.DefinitionFiniteSumOverMultiIndices

namespace Ising2D

open Matrix Filter Topology

attribute [local instance] Matrix.frobeniusNormedAddCommGroup

set_option backward.isDefEq.respectTransparency false in
/-- 本文にブロックの無い補助（`def_exp` を番号で読む）: `A ∈ TensorPow M` の指数を `ν^{-1}`（Lean の `σ`）で番号へ移した成分の行列は、
番号で読んだ成分の行列 `numberedMatrix σ A` の指数である（Lean だけの段の補題。番号で読むことは和・積・単位行列と入れ替わり
（`numberedMatrix_add`・`numberedMatrix_mul`・`numberedMatrix_one`）、行列のノルムを変えないので、
`exp(A)` の級数の有限和の収束（`matExp_hasSum`）を番号で読んだものが `numberedMatrix σ A` の級数の収束である）。 -/
theorem numberedMatrix_matExp {M n : ℕ} {σ : Fin n → Conf M}
    (hord : ∀ I : Conf M, ∃ k : Fin n, kroneckerNumbering I = finIndexToZZ n k)
    (hσ : ∀ k, kroneckerNumbering (σ k) = finIndexToZZ n k) (A : TensorPow M) :
    numberedMatrix σ (matExp A) = NormedSpace.exp (numberedMatrix σ A) := by
  have hpow : ∀ m : ℕ, numberedMatrix σ (A ^ m) = numberedMatrix σ A ^ m := by
    intro m
    induction m with
    | zero => rw [pow_zero, pow_zero, numberedMatrix_one hσ]
    | succ m ih => rw [pow_succ, pow_succ, numberedMatrix_mul hord hσ, ih]
  -- 番号で読んでも行列のノルムは変わらない（`def_matrix_norm` の二重の和に番号を付ける）
  have hnorm (B : TensorPow M) : ‖numberedMatrix σ B‖ = ‖B‖ := by
    rw [matrix_norm_eq_sqrt_sum_sq, matrix_norm_eq_sqrt_sum_sq,
      finset_sum_conf_real_eq_finite_sum_over_multi_indices M n hord σ hσ]
    refine congrArg Real.sqrt (Finset.sum_congr rfl fun i _ => ?_)
    rw [finset_sum_conf_real_eq_finite_sum_over_multi_indices M n hord σ hσ]
    rfl
  -- 有限和を番号で読む
  have hfin (s : Finset ℕ) : ∑ k ∈ s, ((k.factorial : ℂ))⁻¹ • numberedMatrix σ A ^ k
      = numberedMatrix σ (∑ k ∈ s, ((k.factorial : ℂ))⁻¹ • A ^ k) := by
    induction s using Finset.induction_on with
    | empty => rw [Finset.sum_empty, Finset.sum_empty]; rfl
    | insert a s ha ih => rw [Finset.sum_insert ha, Finset.sum_insert ha, ih, numberedMatrix_add, ← hpow a]; rfl
  have hsum : HasSum (fun k : ℕ => ((k.factorial : ℂ))⁻¹ • numberedMatrix σ A ^ k) (numberedMatrix σ (matExp A)) := by
    refine tendsto_iff_norm_sub_tendsto_zero.2 ((tendsto_iff_norm_sub_tendsto_zero.1 (matExp_hasSum A)).congr fun s => ?_)
    rw [hfin s, ← hnorm]
    rfl
  rw [matrix_exp_eq_tsum, hsum.tsum_eq]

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

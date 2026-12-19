/-
# スカラー倍の単位行列は全行列と可換（`Mat(2^M, ℂ)` の場合、**具体版**）

対応する人手証明のラベル: `scalar_identity_commutes`
（`structured-latex/content/002_linear_space_general.ts`）の、`n → 2^M`（行列が `Mat(2^M, ℂ)`、Lean の `TensorPow M`）の場合。
`Mat(n, ℂ)`（添字 `Fin n`）の場合の具体版は `LemmaScalarIdentityCommutes.lean` の `scalar_identity_commutes`。

**必要十分版**: `Ising2D/NecSuf/ScalarCentral.lean` の `NecSuf.smul_one_sub_comm`。
この具体版と同じ主張をその特殊化として得るのは `LemmaScalarIdentityCommutesFromNecSuf.lean` の `scalar_identity_commutes_tensorPow_of_necSuf`。

## 人手証明との対応

本文の主張は任意の `n ∈ ℤ_{≥1}` の `Mat(n, ℂ)` について述べてあり、ここはその `n → 2^M` の場合である。

* 人手の交換子 `[cI, A] := (cI)A − A(cI)`（`def_ad_X_matrix`）は、`TensorPow M` では式 `(c • 1) * A - A * (c • 1)` をそのまま書く。
* 人手の `Mat(2^M, ℂ)` の行列は成分を番号 `1,…,2^M` で持ち、Lean の `TensorPow M` は多重添字で持つので、
  両辺を番号 `ν^{-1}`（`exists_inverse_of_kronecker_numbering` の `σ`）で読んだ `Fin n` の行列 `numberedMatrix σ`
  （`TensorPowReadAsNumberedMatrix.lean`）にする。差・積・スカラー倍・単位行列を番号で読むこと（`numberedMatrix_sub`・
  `numberedMatrix_mul`・`numberedMatrix_smul`・`numberedMatrix_one`）と入れ替えて、`Mat(n, ℂ)` の具体版の鎖
  `scalar_identity_commutes` を引く。その仮定 `n ≥ 1` は、多重添字の集合が空でない（全成分が `0` の多重添字がある）ことから出る。
  番号で読んだ行列が等しければもとの行列も等しいことは `numberedMatrix_injective`（`def_complex_matrices`）。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.LemmaScalarIdentityCommutes
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.TensorPowReadAsNumberedMatrix

namespace Ising2D

/-- **`scalar_identity_commutes`**（`Mat(2^M, ℂ)`）: `c ∈ ℂ`、`A ∈ Mat(2^M, ℂ)` について `[cI, A] = O`
（交換子を `(cI)A − A(cI)` と開いた形）。 -/
theorem scalar_identity_commutes_tensorPow {M : ℕ} (c : ℂ) (A : TensorPow M) :
    (c • (1 : TensorPow M)) * A - A * (c • (1 : TensorPow M)) = 0 := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  obtain ⟨k, _⟩ := hord (fun _ => 0)                                          -- 多重添字の集合は空でないので `n ≥ 1`
  apply numberedMatrix_injective hord hσ                                       -- `def_complex_matrices`
  calc numberedMatrix σ ((c • (1 : TensorPow M)) * A - A * (c • (1 : TensorPow M)))
      = (c • (1 : Matrix (Fin n) (Fin n) ℂ)) * numberedMatrix σ A
          - numberedMatrix σ A * (c • (1 : Matrix (Fin n) (Fin n) ℂ)) := by
        rw [numberedMatrix_sub, numberedMatrix_mul hord hσ, numberedMatrix_mul hord hσ,
          numberedMatrix_smul, numberedMatrix_one hσ]                          -- `def_matrix_difference`, `mat_mult`, `def_matrix_scalar_multiple`, `def_identity_matrix`
    _ = matrixCommutatorComplex ⟨n, Nat.succ_le_of_lt k.pos⟩
          (c • (1 : Matrix (Fin n) (Fin n) ℂ)) (numberedMatrix σ A) :=
        (matrixCommutatorComplex_def ⟨n, Nat.succ_le_of_lt k.pos⟩ _ _).symm    -- `def_matrix_commutator`
    _ = 0 := scalar_identity_commutes (Nat.succ_le_of_lt k.pos) c _           -- `scalar_identity_commutes`（`Mat(n, ℂ)`）
    _ = numberedMatrix σ (0 : TensorPow M) := Matrix.ext fun _ _ => rfl        -- `def_zero_matrix`

end Ising2D

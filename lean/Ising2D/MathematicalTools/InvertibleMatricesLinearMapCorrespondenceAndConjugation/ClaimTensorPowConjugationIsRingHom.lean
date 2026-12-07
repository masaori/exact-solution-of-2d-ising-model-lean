/-
# 共役写像の乗法性・単位性・合成則（`Mat(2^M, ℂ)` の場合、**具体版**）

対応する人手証明のラベル: `conjugation_is_ring_homomorphism`
（`structured-latex/content/000_calculation_formulae_45_46.ts`）の乗法性・単位性・合成則の、`n → 2^M`（行列が `Mat(2^M, ℂ)`、Lean の `TensorPow M`）の場合。
`Mat(n, ℂ)`（添字 `Fin n`）の場合の具体版は `ClaimConjugationIsRingHom.lean` の `conj_mul_matrix`・`conj_one_matrix`・
`conj_comp_matrix_of_chains`。

**必要十分版**: `Ising2D/NecSuf/Conjugation.lean` の `Conj.sandwich_mul`・`Conj.sandwich_one`。
この具体版をその特殊化として得るのは `ClaimConjugationIsRingHomFromNecSuf.lean` の `conj_mul_tensorPow_of_necSuf`・`conj_one_tensorPow_of_necSuf`。

## 人手証明との対応

本文の主張は任意の `n` の正則な `B ∈ Mat(n, ℂ)` について述べてあり、ここはその `n → 2^M` の場合である。

* 人手の正則な `B` とその逆行列 `B^{-1}` は、行列 `B`・`Binv : TensorPow M` と、`B^{-1}` が `B` の逆行列であることの仮定
  `hB : B * Binv = 1`・`hB' : Binv * B = 1`（本文の `BB^{-1} = B^{-1}B = I`）で受ける。
  Lean の単元 `(TensorPow M)ˣ` と `Conjugation.T` で主張を書かないのは、単元の記号が本文の定義の一覧
  （`lean/mathlib-symbols-defined-or-declared-in-text.txt`）に無いためである。
* 人手の `T_B(A) := (BA)B^{-1}`（`mat_conj`）は Lean の `B * A * Binv`（Lean の `x * y * z` は `(x * y) * z`）で、
  主張の両辺は `T_B` を定義どおりに開いた形で書く。
* 人手の `Mat(2^M, ℂ)` の行列は成分を番号 `1,…,2^M` で持ち、Lean の `TensorPow M` は多重添字で持つので、
  両辺を番号 `ν^{-1}`（`exists_inverse_of_kronecker_numbering` の `σ`）で読んだ `Fin n` の行列 `numberedMatrix σ`
  （`TensorPowReadAsNumberedMatrix.lean`）にする。`B`・`Binv` を番号で読んだ行列は互いに逆行列で、`T_B` を番号で読むことは
  その単元の `Conjugation.T` である（`numberedMatrix_conj_tensorPow`）。積・単位行列を番号で読むこと（`numberedMatrix_mul`（`mat_mult`）・
  `numberedMatrix_one`（`def_identity_matrix`））と入れ替えて、`Mat(n, ℂ)` の具体版の鎖 `conj_mul_matrix`・`conj_one_matrix`
  （`ClaimConjugationIsRingHom.lean`）を引く。番号で読んだ行列が等しければもとの行列も等しいことは `numberedMatrix_injective`（`def_complex_matrices`）。
* 合成則 `T_G ∘ T_H = T_{GH}` の `T_{GH}(X) = ((GH)X)(GH)^{-1}` は、本文の合成則の準備の鎖 `(GH)^{-1} = H^{-1}G^{-1}` のとおり
  `(GH)^{-1}` を `Hinv * Ginv` と書いて開いた形で述べる。番号で読んだ `G`・`Ginv` と `H`・`Hinv` がなす単元を `UG`・`UH` と置くと、
  `GH` の側は本文の合成則の準備の 2 本の鎖から組んだ単元 `mulUnitOfChains UG UH`（値が番号で読んだ `G H`、逆元が番号で読んだ
  `Hinv Ginv`）であり、`Mat(n, ℂ)` の具体版の鎖 `conj_comp_matrix_of_chains` を引く。
-/
import Ising2D.MathematicalTools.InvertibleMatricesLinearMapCorrespondenceAndConjugation.ClaimConjugationIsRingHom
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.TensorPowReadAsNumberedMatrix
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimTensorPowConjugationPreservesSum

namespace Ising2D.Conjugation

/-- **`conjugation_is_ring_homomorphism` の乗法性**（`Mat(2^M, ℂ)`）: 正則な `B`（`B^{-1}` は `Binv`）について `T_B(AC) = T_B(A)T_B(C)`
（`T_B(X) = (BX)B^{-1}` を開いた形）。 -/
theorem conj_mul_tensorPow {M : ℕ} (B Binv : TensorPow M) (hB : B * Binv = 1) (hB' : Binv * B = 1)
    (A C : TensorPow M) :
    B * (A * C) * Binv = (B * A * Binv) * (B * C * Binv) := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  obtain ⟨U, hU⟩ := numberedMatrix_conj_tensorPow hord hσ B Binv hB hB'
  apply numberedMatrix_injective hord hσ                                       -- `def_complex_matrices`
  calc numberedMatrix σ (B * (A * C) * Binv)
      = T U (numberedMatrix σ A * numberedMatrix σ C) := by
        rw [hU, numberedMatrix_mul hord hσ]                                    -- `T_B` を番号で読む, `mat_mult`
    _ = T U (numberedMatrix σ A) * T U (numberedMatrix σ C) :=
        conj_mul_matrix U _ _                                                  -- `conjugation_is_ring_homomorphism` の乗法性の鎖
    _ = numberedMatrix σ ((B * A * Binv) * (B * C * Binv)) := by
        rw [numberedMatrix_mul hord hσ, hU, hU]                                -- `mat_mult`, `T_B` を番号で読む

/-- **`conjugation_is_ring_homomorphism` の単位性**（`Mat(2^M, ℂ)`）: 正則な `B`（`B^{-1}` は `Binv`）について `T_B(I) = I`
（`T_B(I) = (BI)B^{-1}` を開いた形）。 -/
theorem conj_one_tensorPow {M : ℕ} (B Binv : TensorPow M) (hB : B * Binv = 1) (hB' : Binv * B = 1) :
    B * (1 : TensorPow M) * Binv = 1 := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  obtain ⟨U, hU⟩ := numberedMatrix_conj_tensorPow hord hσ B Binv hB hB'
  apply numberedMatrix_injective hord hσ                                       -- `def_complex_matrices`
  calc numberedMatrix σ (B * (1 : TensorPow M) * Binv)
      = T U (1 : Matrix (Fin n) (Fin n) ℂ) := by
        rw [hU, numberedMatrix_one hσ]                                         -- `T_B` を番号で読む, `def_identity_matrix`
    _ = 1 := conj_one_matrix U                                                 -- `conjugation_is_ring_homomorphism` の単位性の鎖
    _ = numberedMatrix σ (1 : TensorPow M) := (numberedMatrix_one hσ).symm      -- `def_identity_matrix`

/-- **`conjugation_is_ring_homomorphism` の合成則**（`Mat(2^M, ℂ)`）: 正則な `G`・`H`（`G^{-1}` は `Ginv`、`H^{-1}` は `Hinv`）について
`(T_G ∘ T_H)(X) = T_{GH}(X)`（`T_B(X) = (BX)B^{-1}` と `(GH)^{-1} = H^{-1}G^{-1}` で開いた形）。 -/
theorem conj_comp_tensorPow {M : ℕ} (G Ginv H Hinv : TensorPow M)
    (hG : G * Ginv = 1) (hG' : Ginv * G = 1) (hH : H * Hinv = 1) (hH' : Hinv * H = 1) (X : TensorPow M) :
    G * (H * X * Hinv) * Ginv = (G * H) * X * (Hinv * Ginv) := by
  obtain ⟨n, σ, hord, hσ⟩ := exists_inverse_of_kronecker_numbering M
  let UG : (Matrix (Fin n) (Fin n) ℂ)ˣ :=
    ⟨numberedMatrix σ G, numberedMatrix σ Ginv,
      by rw [← numberedMatrix_mul hord hσ, hG, numberedMatrix_one hσ],
      by rw [← numberedMatrix_mul hord hσ, hG', numberedMatrix_one hσ]⟩
  let UH : (Matrix (Fin n) (Fin n) ℂ)ˣ :=
    ⟨numberedMatrix σ H, numberedMatrix σ Hinv,
      by rw [← numberedMatrix_mul hord hσ, hH, numberedMatrix_one hσ],
      by rw [← numberedMatrix_mul hord hσ, hH', numberedMatrix_one hσ]⟩
  apply numberedMatrix_injective hord hσ                                       -- `def_complex_matrices`
  calc numberedMatrix σ (G * (H * X * Hinv) * Ginv)
      = T UG (T UH (numberedMatrix σ X)) := by
        simp only [numberedMatrix_mul hord hσ]; rfl                            -- `mat_mult`, `T_B` を番号で読む（`B → G, H`）
    _ = (T UG ∘ T UH) (numberedMatrix σ X) := rfl                              -- 写像の合成の定義
    _ = T (mulUnitOfChains UG UH) (numberedMatrix σ X) :=
        conj_comp_matrix_of_chains UG UH _                                     -- `conjugation_is_ring_homomorphism` の合成則の鎖
    _ = numberedMatrix σ ((G * H) * X * (Hinv * Ginv)) := by
        simp only [numberedMatrix_mul hord hσ]; rfl                            -- `mat_mult`, `T_B` を番号で読む（`B → GH`）

end Ising2D.Conjugation

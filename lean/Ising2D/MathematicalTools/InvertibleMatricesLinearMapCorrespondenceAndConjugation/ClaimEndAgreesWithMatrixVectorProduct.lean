/-
# 線型写像表示の値は行列と数ベクトルの積に等しい（**具体版**）

正本: `structured-latex/content/004_transfer_matrix.ts`
（`transfer_matrix_claim_end_agrees_with_matrix_vector_product`、ラベル **`end_agrees_with_matrix_vector_product`**）

## 人手の証明との対応

| 人手 | Lean |
| --- | --- |
| 準備: `(f_K)_{ν(L)} = δ_{K,L}` | `endBasisVec_apply`（`DefinitionEndIsomorphism.lean`）。主張の式変形の `(f_I)_{ν(L)} = δ_{I,L}` の段で使う |
| 準備: `(E_{I,J})_{ν(K),ν(L)} = δ_{I,K}δ_{J,L}` | `endBasisMat_apply`（同）。この証明の行列の基底展開で使う |
| 準備: 基底による展開 `A = Σ A_{ν(I),ν(J)}E_{I,J}`、`v = Σ v_{ν(K)}f_K` | `end_basis_matrix_expansion`・`end_basis_vector_expansion`。両方とも `finite_sum_of_matrices_entrywise` の具体版を使い、主鎖の行列・数ベクトルの展開に当てる |
| 主張の式変形の 1〜6 行（`A` の基底による展開、`end` の定義、線型写像の和とスカラー倍の値、`v` の基底による展開、`Θ_{I,J}` の線型性、`Θ_{I,J}(f_K) = δ_{J,K}f_I`） | `end_agrees_with_matrix_vector_product` の `calc` の基底による二つの展開、`endMap` と `endTheta` の線型性、`endTheta_endBasisVec` の段 |
| 7 行目（`δ_{J,K}` は `K = J` のときだけ `1`） | 対応する `calc` の段 |
| 8〜9 行目（`finite_sum_of_matrices_entrywise`、`def_matrix_scalar_multiple`） | 対応する `calc` の段 |
| 10 行目（`(f_I)_{ν(L)} = δ_{I,L}`） | 対応する `calc` の段（`endBasisVec_apply`） |
| 11 行目（`δ_{I,L}` は `I = L` のときだけ `1`） | 対応する `calc` の最後の段 |
| 12 行目（和の添字を `l = ν(J)` と付け替える） | 段にならない（下の注） |
| 「`Av := (end(A))(v)` と `mat_mult` の積 `Av` は同じ数ベクトル」 | `endMap_eq_mulVec`（Lean の `mat_mult` の行列と数ベクトルの積は `*ᵥ`） |

**注（人手との違い）**: 人手は `end` を基底上の値から線型に拡張する。Lean の `endMap` は
`Σ_{I,J} A_{I,J} • Θ_{I,J}(v)` を定義とし、行列の基底による展開と定義から得る線型性を当てる。
数ベクトルの基底による展開後は `endTheta` の線型性と基底上の値を当てる。人手の番号 `ν : 𝓘 → {1,…,2^M}` は、
Lean では数ベクトルと行列の添字が `I : Conf M` なので現れない。
-/
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimFiniteSumOfComplexZeros
import Ising2D.MathematicalTools.InvertibleMatricesLinearMapCorrespondenceAndConjugation.DefinitionEndIsomorphism
import Ising2D.MathematicalTools.InvertibleMatricesLinearMapCorrespondenceAndConjugation.ClaimEndIsAlgebraIsomorphism
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.ClaimFiniteSumOfMatricesEntrywise

namespace Ising2D

open Matrix

variable {M : ℕ}

/-- `Θ_{I,J}` の線型性を有限和へ繰り返す。 -/
private theorem endTheta_sum {ι : Type*} (s : Finset ι) (x : ι → Conf M → ℂ)
    (I J : Conf M) :
    endTheta I J (∑ k ∈ s, x k) = ∑ k ∈ s, endTheta I J (x k) := by
  classical
  induction s using Finset.induction_on with
  | empty =>
      rw [Finset.sum_empty, Finset.sum_empty]
      exact vec_finset_sum_zero_by_components _ _ fun _ _ => vec_zero_smul_by_components _
  | insert a t ha ih => rw [Finset.sum_insert ha, Finset.sum_insert ha, endTheta_add, ih]

/-- **人手 `end_agrees_with_matrix_vector_product`**: `((end(A))(v))_k = Σ_l A_{kl} v_l`。 -/
theorem end_agrees_with_matrix_vector_product (A : TensorPow M) (v : Conf M → ℂ) (L : Conf M) :
    endMap A v L = ∑ J : Conf M, A L J * v J := by
  calc endMap A v L
      = endMap (∑ I : Conf M, ∑ J : Conf M, A I J • endBasisMat I J) v L := by
        rw [sum_smul_endBasisMat A]
    _ = (∑ I : Conf M, ∑ J : Conf M, A I J • endTheta I J) v L := by
        simp only [endMap_sum, endMap_smul, endMap_endBasisMat]
    _ = (∑ I : Conf M, ∑ J : Conf M, A I J • endTheta I J v) L := by
        simp only [Finset.sum_apply, Pi.smul_apply]
    _ = (∑ I : Conf M, ∑ J : Conf M,
          A I J • endTheta I J (∑ K : Conf M, v K • endBasisVec K)) L := by
        rw [sum_smul_endBasisVec v]
    _ = (∑ I : Conf M, ∑ J : Conf M,
          A I J • ∑ K : Conf M, v K • endTheta I J (endBasisVec K)) L := by
        simp only [endTheta_sum, endTheta_smul]
    _ = (∑ I : Conf M, ∑ J : Conf M,
          A I J • ∑ K : Conf M, v K • (if K = J then endBasisVec I else (0 : Conf M → ℂ))) L := by
        simp only [endTheta_endBasisVec]
    _ = (∑ I : Conf M, ∑ J : Conf M, (A I J * v J) • endBasisVec I) L := by
        -- `δ_{J,K}` は `K = J` のときだけ `1` で他は `0`
        refine congrFun (?_ : (_ : Conf M → ℂ) = _) L
        refine Finset.sum_congr rfl fun I _ => ?_
        refine Finset.sum_congr rfl fun J _ => ?_
        rw [vec_finset_sum_single_by_components J, if_pos rfl, vec_smul_smul_by_components]
        intro K hK; rw [if_neg hK, vec_smul_zero_by_components]
    _ = ∑ I : Conf M, ∑ J : Conf M, (A I J * v J) * endBasisVec I L := by
        -- 一列行列の有限和として `finite_sum_of_matrices_entrywise` を二重の和へ適用
        simp only [vector_sum_apply_from_matrix, Pi.smul_apply, smul_eq_mul]
    _ = ∑ I : Conf M, ∑ J : Conf M, (A I J * v J) * (if I = L then 1 else 0) := by
        -- 上の `(f_I)_{ν(L)} = δ_{I,L}`
        simp only [endBasisVec_apply]
    _ = ∑ J : Conf M, A L J * v J := by
        -- `δ_{I,L}` は `I = L` のときだけ `1` で他は `0`
        rw [finite_sum_with_single_nonzero_term_fintype _ L]
        · simp only [if_true, complex_numbers_form_a_field_mul_one]
        · intro I hI
          exact finite_sum_of_complex_zeros_fintype _ fun J => by rw [if_neg hI, complex_times_zero_is_zero]

/-- 人手 `end_agrees_with_matrix_vector_product` の結び: `def_end_iso` の作用の記法 `Av := (end(A))(v)` と、
`mat_mult` の行列と数ベクトルの積 `Av`（Lean の `A *ᵥ v`）は同じ数ベクトルを表す。 -/
theorem endMap_eq_mulVec (A : TensorPow M) (v : Conf M → ℂ) : endMap A v = A *ᵥ v := by
  funext L
  rw [end_agrees_with_matrix_vector_product]
  rfl

end Ising2D

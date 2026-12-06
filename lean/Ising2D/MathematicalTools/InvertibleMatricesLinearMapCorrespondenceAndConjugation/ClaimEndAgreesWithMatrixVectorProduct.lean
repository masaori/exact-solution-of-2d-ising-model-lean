/-
# 線型写像表示の値は行列と数ベクトルの積に等しい（**具体版**）

正本: `structured-latex/content/004_transfer_matrix.ts`
（`transfer_matrix_claim_end_agrees_with_matrix_vector_product`、ラベル **`end_agrees_with_matrix_vector_product`**）

## 人手の証明との対応

| 人手 | Lean |
| --- | --- |
| 準備: 基底の成分 `(f_K)_{ν(L)} = δ_{K,L}`、`(E_{I,J})_{ν(K),ν(L)} = δ_{I,K}δ_{J,L}` | `endBasisVec_apply`・`endBasisMat_apply`（`DefinitionEndIsomorphism.lean`） |
| 準備: 基底による展開 `A = Σ A_{ν(I),ν(J)}E_{I,J}`、`v = Σ v_{ν(K)}f_K` | `sum_smul_endBasisMat`・`sum_smul_endBasisVec`（同） |
| 主張の式変形 | `end_agrees_with_matrix_vector_product` の `calc` |
| 「`Av := (end(A))(v)` と `mat_mult` の積 `Av` は同じ数ベクトル」 | `endMap_eq_mulVec`（Lean の `mat_mult` の行列と数ベクトルの積は `*ᵥ`） |

人手の番号 `ν : 𝓘 → {1,…,2^M}` は、Lean ではベクトルと行列の添字が `I : Conf M` そのものなので現れない
（`def_kronecker` の Lean と同じ）。最後の行の「和の添字を `l = ν(J)` と付け替える」は Lean では段にならない。
-/
import Ising2D.MathematicalTools.InvertibleMatricesLinearMapCorrespondenceAndConjugation.DefinitionEndIsomorphism

namespace Ising2D

open Matrix

variable {M : ℕ}

/-- **人手 `end_agrees_with_matrix_vector_product`**: `((end(A))(v))_k = Σ_l A_{kl} v_l`。 -/
theorem end_agrees_with_matrix_vector_product (A : TensorPow M) (v : Conf M → ℂ) (L : Conf M) :
    endMap A v L = ∑ J : Conf M, A L J * v J := by
  calc endMap A v L
      = (∑ I : Conf M, ∑ J : Conf M, A I J • endTheta I J v) L := by
        -- 上の基底による展開と、`end` は `end(E_{I,J}) = Θ_{I,J}` を線型に拡張したもの（`def_end_iso`）
        rw [endMap]
    _ = (∑ I : Conf M, ∑ J : Conf M,
          A I J • ∑ K : Conf M, v K • (if K = J then endBasisVec I else (0 : Conf M → ℂ))) L := by
        -- `Θ_{I,J}(v) = Θ_{I,J}(Σ_K v_K f_K) = Σ_K v_K Θ_{I,J}(f_K)`、`Θ_{I,J}(f_K) = δ_{J,K} f_I`（`def_end_iso`）
        rfl
    _ = (∑ I : Conf M, ∑ J : Conf M, (A I J * v J) • endBasisVec I) L := by
        -- `δ_{J,K}` は `K = J` のときだけ `1` で他は `0`
        refine congrFun (?_ : (_ : Conf M → ℂ) = _) L
        refine Finset.sum_congr rfl fun I _ => ?_
        refine Finset.sum_congr rfl fun J _ => ?_
        rw [Finset.sum_eq_single J, if_pos rfl, smul_smul]
        · intro K _ hK; rw [if_neg hK, smul_zero]
        · intro hJ; exact absurd (Finset.mem_univ J) hJ
    _ = ∑ I : Conf M, ∑ J : Conf M, (A I J * v J) * endBasisVec I L := by
        -- `finite_sum_of_matrices_entrywise`、`def_matrix_scalar_multiple` を各項へ同時に適用
        simp only [Finset.sum_apply, Pi.smul_apply, smul_eq_mul]
    _ = ∑ I : Conf M, ∑ J : Conf M, (A I J * v J) * (if I = L then 1 else 0) := by
        -- 上の `(f_I)_{ν(L)} = δ_{I,L}`
        simp only [endBasisVec_apply]
    _ = ∑ J : Conf M, A L J * v J := by
        -- `δ_{I,L}` は `I = L` のときだけ `1` で他は `0`
        rw [Finset.sum_eq_single L]
        · simp only [if_true, mul_one]
        · intro I _ hI
          exact Finset.sum_eq_zero fun J _ => by rw [if_neg hI, mul_zero]
        · intro hL; exact absurd (Finset.mem_univ L) hL

/-- 人手 `end_agrees_with_matrix_vector_product` の結び: `def_end_iso` の作用の記法 `Av := (end(A))(v)` と、
`mat_mult` の行列と数ベクトルの積 `Av`（Lean の `A *ᵥ v`）は同じ数ベクトルを表す。 -/
theorem endMap_eq_mulVec (A : TensorPow M) (v : Conf M → ℂ) : endMap A v = A *ᵥ v := by
  funext L
  rw [end_agrees_with_matrix_vector_product]
  rfl

end Ising2D

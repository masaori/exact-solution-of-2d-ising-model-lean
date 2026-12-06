/-
# 線型写像表示の値は行列と数ベクトルの積に等しい（**具体版**）

正本: `structured-latex/content/004_transfer_matrix.ts`
（`transfer_matrix_claim_end_agrees_with_matrix_vector_product`、ラベル **`end_agrees_with_matrix_vector_product`**）

## 人手の証明との対応

| 人手 | Lean |
| --- | --- |
| 準備: `(f_K)_{ν(L)} = δ_{K,L}` | `endBasisVec_apply`（`DefinitionEndIsomorphism.lean`）。主張の式変形の `(f_I)_{ν(L)} = δ_{I,L}` の段で使う |
| 準備: `(E_{I,J})_{ν(K),ν(L)} = δ_{I,K}δ_{J,L}` | `endBasisMat_apply`（同）。この証明では使わない（下の注） |
| 準備: 基底による展開 `A = Σ A_{ν(I),ν(J)}E_{I,J}`、`v = Σ v_{ν(K)}f_K` | `sum_smul_endBasisMat`・`sum_smul_endBasisVec`（同）。この証明では使わない（下の注） |
| 主張の式変形の 1〜6 行（`A` の基底による展開、`end` の定義、線型写像の和とスカラー倍の値、`v` の基底による展開、`Θ_{I,J}` の線型性、`Θ_{I,J}(f_K) = δ_{J,K}f_I`） | `end_agrees_with_matrix_vector_product` の `calc` の 1 段目（`endMap` の定義を開く）と 2 段目（`endTheta` の定義を開く。`rfl`） |
| 7 行目（`δ_{J,K}` は `K = J` のときだけ `1`） | `calc` の 3 段目 |
| 8〜9 行目（`finite_sum_of_matrices_entrywise`、`def_matrix_scalar_multiple`） | `calc` の 4 段目 |
| 10 行目（`(f_I)_{ν(L)} = δ_{I,L}`） | `calc` の 5 段目（`endBasisVec_apply`） |
| 11 行目（`δ_{I,L}` は `I = L` のときだけ `1`） | `calc` の 6 段目 |
| 12 行目（和の添字を `l = ν(J)` と付け替える） | 段にならない（下の注） |
| 「`Av := (end(A))(v)` と `mat_mult` の積 `Av` は同じ数ベクトル」 | `endMap_eq_mulVec`（Lean の `mat_mult` の行列と数ベクトルの積は `*ᵥ`） |

**注（人手との違い）**: 人手は `end` を基底の値 `end(E_{I,J}) := Θ_{I,J}` から線型に拡張したものとして定義するので、
準備の基底による展開と線型性の 5 行を経て `(end(A))(v) = Σ_{I,J} A_{I,J} Σ_K v_K Θ_{I,J}(f_K)` に着く。
Lean の `def_end_iso`（`endMap`・`endTheta`）は、この到達点 `endMap A v := Σ_{I,J} A_{I,J} • Θ_{I,J}(v)`、
`Θ_{I,J}(v) := Σ_K v_K • Θ_{I,J}(f_K)` をそのまま定義として置いている（`DefinitionEndIsomorphism.lean` の冒頭）。
そのため Lean の証明は 1〜6 行目を定義を開くだけで済ませ、準備の基底による展開（`sum_smul_endBasisMat`・`sum_smul_endBasisVec`）と
`(E_{I,J})` の成分（`endBasisMat_apply`）を使わない。人手の番号 `ν : 𝓘 → {1,…,2^M}` は、Lean ではベクトルと行列の添字が
`I : Conf M` そのものなので現れない（`def_kronecker` の Lean と同じ）。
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
        -- 人手の 1〜3 行目の到達点 `Σ A_{I,J}Θ_{I,J}(v)`: Lean の `end` の定義（`def_end_iso`）を開く
        rw [endMap]
    _ = (∑ I : Conf M, ∑ J : Conf M,
          A I J • ∑ K : Conf M, v K • (if K = J then endBasisVec I else (0 : Conf M → ℂ))) L := by
        -- 人手の 4〜6 行目の到達点 `Σ_K v_K δ_{J,K} f_I`: Lean の `Θ_{I,J}` の定義（`def_end_iso`）を開く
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

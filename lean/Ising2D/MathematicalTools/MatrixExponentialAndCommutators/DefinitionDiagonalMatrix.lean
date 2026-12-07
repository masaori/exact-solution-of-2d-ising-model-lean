/-
# 対角行列（具体版）

正本: `structured-latex/content/004_transfer_matrix.ts`
（`transfer_matrix_definition_diagonal_matrix`、ラベル **`def_diagonal_matrix`**）。

人手の定義: `D ∈ Mat(n,ℂ)` が、すべての `k, l` について `k ≠ l ⟹ D_{kl} = 0_ℂ` を満たすとき、`D` を対角行列と呼び、
`D_{kk}` を `D` の対角成分と呼ぶ。

Lean は対角行列を mathlib の `Matrix.diagonal d`（`(k, k)` 成分が `d k`、それ以外が `0`）で書く。人手の定義の条件を満たす
`D` が、対角成分 `D_{kk}` を並べた `Matrix.diagonal` に等しいことを `eq_diagonal_of_offDiag_eq_zero` で述べ、人手が
「`D` は対角行列」と書く段はこれで引く。成分ごとの比較で、`k = l` の成分は両辺とも `D_{kk}`、`k ≠ l` の成分は
仮定により `0_ℂ` である。行と列の添字は `ℂ` の行列の添字の型 `ι` で、人手の `{1,…,n}` に当たる。

定義の読み替えの補題なので、必要十分版は置かない。
-/
import Mathlib.Data.Matrix.Diagonal
import Mathlib.Data.Complex.Basic

namespace Ising2D

/-- **`def_diagonal_matrix`**: 非対角成分がすべて `0_ℂ` の行列 `D`（人手の対角行列）は、対角成分 `D_{kk}` を並べた
Lean の対角行列 `Matrix.diagonal` に等しい。 -/
theorem eq_diagonal_of_offDiag_eq_zero {ι : Type*} [DecidableEq ι] (D : Matrix ι ι ℂ)
    (hD : ∀ k l, k ≠ l → D k l = 0) : D = Matrix.diagonal (fun k => D k k) := by
  ext k l
  by_cases h : k = l
  · subst h
    rw [Matrix.diagonal_apply_eq]                      -- 対角成分 `D_{kk}`
  · rw [Matrix.diagonal_apply_ne _ h, hD k l h]        -- `k ≠ l` の成分は `0_ℂ`

end Ising2D

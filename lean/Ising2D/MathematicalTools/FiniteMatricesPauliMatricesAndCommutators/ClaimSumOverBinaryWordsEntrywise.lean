/-
# `{0,1}^r` の上の行列の和の成分は、成分の和に等しい（**具体版**）

正本: `structured-latex/content/002_linear_space_general.ts`
（`linear_space_general_claim_sum_over_binary_words_entrywise`、ラベル **`sum_over_binary_words_entrywise`**）

## 人手証明との対応

人手の `r ∈ ℤ_{≥1}` が Lean の `r + 1` に当たる。人手の `(ε', e)` は `Fin.snoc ε' e` である。
人手の左辺の行列の和（`def_sum_over_binary_words`）は `binaryWordMatrixSum`、右辺の複素数の和
（`def_sum_over_binary_words_of_complex_numbers`）は `binaryWordComplexSum`、`def_matrix_sum` は具体版 `matrix_sum_apply` である。

| 人手 | Lean |
| --- | --- |
| `r = 1` の 3 行（行列の和の定義 → `def_matrix_sum` → 複素数の和の定義を右辺から左辺へ） | `binaryWordMatrixSum_apply` の `0` の節の `calc` の 3 段 |
| `r → r + 1` の 4 行（行列の和の定義 → 帰納法の仮定 → `def_matrix_sum` を各項へ → 複素数の和の定義を右辺から左辺へ） | 同じ定理の `r + 1` の節の `calc` の 4 段 |

人手の帰納法は「`{0,1}^r` で添字付けられた `Mat(m,n,ℂ)` の元の全ての族について」示す。Lean では族 `X` を定理の引数に取る再帰で、
帰納法の仮定 `binaryWordMatrixSum_apply r _` を族 `ε' ↦ X_{(ε',1)} + X_{(ε',0)}` に使う。
-/
import Ising2D.MathematicalTools.FiniteMatricesPauliMatricesAndCommutators.DefinitionSumOverBinaryWords

namespace Ising2D

open Matrix

/-- **`sum_over_binary_words_entrywise`**: `(Σ_{ε∈{0,1}^r} X_ε)_{ik} = Σ_{ε∈{0,1}^r} (X_ε)_{ik}`（人手の `r` は Lean の `r + 1`）。 -/
theorem binaryWordMatrixSum_apply {m n : ℕ} :
    ∀ (r : ℕ) (X : (Fin (r + 1) → Fin 2) → Matrix (Fin m) (Fin n) ℂ) (i : Fin m) (k : Fin n),
      binaryWordMatrixSum r X i k = binaryWordComplexSum r (fun ε => X ε i k)
  | 0, X, i, k =>
    calc binaryWordMatrixSum 0 X i k
        = (X (fun _ => 1) + X (fun _ => 0)) i k := rfl                       -- `def_sum_over_binary_words`
      _ = X (fun _ => 1) i k + X (fun _ => 0) i k := matrix_sum_apply _ _ _ _ -- `def_matrix_sum`
      _ = binaryWordComplexSum 0 (fun ε => X ε i k) := rfl                    -- `def_sum_over_binary_words_of_complex_numbers` を右辺から左辺へ
  | r + 1, X, i, k =>
    calc binaryWordMatrixSum (r + 1) X i k
        = binaryWordMatrixSum r
            (fun ε' => X (Fin.snoc (α := fun _ => Fin 2) ε' 1) + X (Fin.snoc (α := fun _ => Fin 2) ε' 0)) i k := rfl
                                                                              -- `def_sum_over_binary_words`
      _ = binaryWordComplexSum r
            (fun ε' => (X (Fin.snoc (α := fun _ => Fin 2) ε' 1) + X (Fin.snoc (α := fun _ => Fin 2) ε' 0)) i k) :=
          binaryWordMatrixSum_apply r _ i k                                   -- 帰納法の仮定
      _ = binaryWordComplexSum r
            (fun ε' => X (Fin.snoc (α := fun _ => Fin 2) ε' 1) i k + X (Fin.snoc (α := fun _ => Fin 2) ε' 0) i k) :=
          congrArg (binaryWordComplexSum r) (funext fun _ => matrix_sum_apply _ _ _ _)
                                                                              -- `def_matrix_sum` を各項へ
      _ = binaryWordComplexSum (r + 1) (fun ε => X ε i k) := rfl              -- `def_sum_over_binary_words_of_complex_numbers` を右辺から左辺へ

end Ising2D

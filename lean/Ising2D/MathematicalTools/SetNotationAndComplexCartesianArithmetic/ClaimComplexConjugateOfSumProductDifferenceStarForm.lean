/-
# 複素共役は有限和・積を保つ: 添字 `Fin n`・`Finset.range` への読み替え（具体版）

対応する人手証明（正本は `structured-latex/content/005_exp_conjugation_proof.ts`）:
- `exp_conjugation_claim_complex_conjugate_of_sum`（ラベル `complex_conjugate_of_sum`）
- `exp_conjugation_claim_complex_conjugate_of_product`（ラベル `complex_conjugate_of_product`）

`complex_conjugate_star_finite_sum` は本文の `m ≥ 1` を `0 < n` として読み替え、
`complex_conjugate_of_finite_sum_succ` を引く。使う側の有限和も正の項数に限る。
`ClaimComplexConjugateOfSumProductDifference.lean` の具体版は、有限和の添字が `Fin (m + 1)` で、積は 2 因子である。使う側の和の添字は `Fin n`（`0 < n`）・`Finset.range N`（`0 < N`）、
積は `M` 個の因子なので、使う側がそのまま当てられる形へ読み替える。

| 人手 | Lean |
| --- | --- |
| `complex_conjugate_of_sum` の `m = n` | `complex_conjugate_star_finite_sum`（`n = m + 1` で `complex_conjugate_of_finite_sum_succ`） |
| `complex_conjugate_of_sum` の `m = N`（添字 `0, …, N − 1`） | `complex_conjugate_star_sum_range`（添字の付け替え `Finset.sum_range` と `complex_conjugate_star_finite_sum`） |
| `complex_conjugate_of_product` の反復適用（`M` 個の因子の有限積） | `complex_conjugate_star_finite_prod`（`def_finite_product_of_complex_numbers` で末尾の因子を外し、1 段ごとに `complex_conjugate_of_product_eq` を 1 回） |

- 有限積 `∏_{j=1}^{m} z_j` は人手 `def_finite_product_of_complex_numbers`（`∏_{j=1}^{1} z_j := z_1`、
  `∏_{j=1}^{m+1} z_j := (∏_{j=1}^{m} z_j) z_{m+1}`）で、Lean の `Fin m` の積との行き来は `Fin.prod_univ_one`・`Fin.prod_univ_castSucc`
  で行う（`finite_product_of_real_inclusions_is_real` と同じ）。
- 人手の添字 `0, …, N` の和（`def_exp` の部分和）は、`Finset.range (N + 1)` の和である（`complex_conjugate_star_sum_range` の `N → N + 1`）。`def_finite_sum_of_complex_numbers` の
  添字 `1, …, m` の和（Lean の `Fin (m + 1)` の和）との行き来は、mathlib の `Finset.sum_range`（`Σ_{m ∈ range n} f m = Σ_{i : Fin n} f i`）
  で行う（添字の付け方そのものは状態台帳の「有限和の添字の付け方」の件）。

項数がゼロの場合を含む必要十分版は `NecSuf/AdditiveMapPreservesFiniteSum.lean` の
`NecSuf.map_finSumLeftFromEmpty_of_map_add_of_map_zero'`（導出は `ClaimComplexConjugateOfSumFromNecSuf.lean`）。
ほかの宣言は読み替えの段だけなので、必要十分版を置かない。
-/
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexConjugate
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.ClaimComplexConjugateOfSumProductDifference
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionFiniteSumOverIndexSet
import Mathlib.Algebra.BigOperators.Fin

namespace Ising2D

/-- 添字 `Fin n` の `\overline{∏_j z_j} = ∏_j \overline{z_j}`（人手 `complex_conjugate_of_product` の反復適用）。
`n + 2` の段は、`def_finite_product_of_complex_numbers` で末尾の因子と残りの積に分けて `complex_conjugate_of_product` を 1 回当て、
残りの積に同じ主張（`n + 1`）を当てる。`n = 1` は `def_finite_product_of_complex_numbers` の `m = 1`。 -/
theorem complex_conjugate_star_finite_prod : ∀ (n : ℕ), 0 < n → (z : Fin n → ℂ) → star (∏ j, z j) = ∏ j, star (z j)
  | 0, h, _ => (Nat.not_lt_zero 0 h).elim
  | 1, _, z =>
    calc star (∏ j : Fin 1, z j)
        = star (z 0) := by rw [Fin.prod_univ_one]               -- `def_finite_product_of_complex_numbers`（`m = 1`）
      _ = ∏ j : Fin 1, star (z j) :=
          (Fin.prod_univ_one (fun j => star (z j))).symm        -- `def_finite_product_of_complex_numbers`（`m = 1`）
  | n + 2, _, z =>
    calc star (∏ j : Fin (n + 2), z j)
        = star ((∏ j : Fin (n + 1), z (Fin.castSucc j)) * z (Fin.last (n + 1))) := by
          rw [Fin.prod_univ_castSucc]                           -- `def_finite_product_of_complex_numbers`（`m → n + 1`）
      _ = star (∏ j : Fin (n + 1), z (Fin.castSucc j)) * star (z (Fin.last (n + 1))) :=
          complex_conjugate_of_product_eq _ _                        -- `complex_conjugate_of_product`
      _ = (∏ j : Fin (n + 1), star (z (Fin.castSucc j))) * star (z (Fin.last (n + 1))) := by
          rw [complex_conjugate_star_finite_prod (n + 1) (Nat.succ_pos n)] -- 残りの積に同じ主張（`n + 1`）
      _ = ∏ j : Fin (n + 2), star (z j) :=
          (Fin.prod_univ_castSucc (fun j => star (z j))).symm   -- `def_finite_product_of_complex_numbers`（`m → n + 1`）、右辺から左辺へ

/-- 正の項数 `0 < n` の有限和に、本文の `complex_conjugate_of_sum` を当てる。 -/
theorem complex_conjugate_star_finite_sum (n : ℕ) (hn : 0 < n) (z : Fin n → ℂ) :
    star (∑ j, z j) = ∑ j, star (z j) := by
  cases n with
  | zero => omega
  | succ m => exact complex_conjugate_of_finite_sum_succ m z

/-- 正の項数 `0 < N` に対する `0, …, N − 1` の `\overline{Σ_{m=0}^{N-1} z_m} = Σ_{m=0}^{N-1} \overline{z_m}`
（人手 `complex_conjugate_of_sum` の `m = N`。添字を `Fin N` へ付け替えて当てる）。 -/
theorem complex_conjugate_star_sum_range (N : ℕ) (hN : 0 < N) (z : ℕ → ℂ) :
    star (∑ m ∈ Finset.range N, z m) = ∑ m ∈ Finset.range N, star (z m) :=
  calc star (∑ m ∈ Finset.range N, z m)
      = star (∑ i : Fin N, z i) := by rw [Finset.sum_range]       -- 添字 `0, …, N − 1` を `Fin N` へ付け替える
    _ = ∑ i : Fin N, star (z i) :=
        complex_conjugate_star_finite_sum N hN (fun i => z i)        -- `complex_conjugate_of_sum` の `m = N`
    _ = ∑ m ∈ Finset.range N, star (z m) :=
        (Finset.sum_range (fun m => star (z m))).symm             -- 添字を `0, …, N − 1` へ戻す

end Ising2D

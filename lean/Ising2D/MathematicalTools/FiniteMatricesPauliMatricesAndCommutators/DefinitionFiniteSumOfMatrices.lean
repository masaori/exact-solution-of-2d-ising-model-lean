/-
# 行列の有限和と Lean の `Fin` の上の和（具体版）

正本: `structured-latex/content/002_linear_space_general.ts`
（`linear_space_general_definition_finite_sum_of_matrices`、ラベル **`def_finite_sum_of_matrices`**）。

人手は `r ∈ ℤ_{≥1}` と `X_1,…,X_r ∈ Mat(m,n,ℂ)` について、有限和を `r` についての帰納法で
`Σ_{j=1}^{1} X_j := X_1`、`Σ_{j=1}^{r+1} X_j := (Σ_{j=1}^{r} X_j) + X_{r+1}` と定める（左から順に足す。和は `def_matrix_sum`）。

Lean の具体版は和を mathlib の `Finset.sum`（`Fin r` の上の和）で書く。人手の `r` 項の族 `X_1,…,X_r` は Lean の
`X : Fin r → Mat(m,n,ℂ)` で、人手の `j` 番目の項は Lean の `X ⟨j − 1, _⟩` である。`Finset.sum` は本文の帰納法による定義とは
定義が違うので、`Fin` の上の `Finset.sum` が本文の帰納の二つの式を満たすことを補題一本で示す。二つの式は本文の定義を
一意に定めるので、`r ≥ 1` の和は本文の和と一致する。

- 一項の式: `Fin 1` の上の族 `X` について `Σ_{j : Fin 1} X_j = X_0`（人手の `Σ_{j=1}^{1} X_j = X_1`）。
- 帰納の式: `Fin (r+2)` の上の族 `X`（人手の `r + 1` 項、`r + 1 ≥ 2`）について、
  `Σ_{j : Fin (r+2)} X_j = (Σ_{j : Fin (r+1)} X_{castSucc j}) + X_{last}`（人手の `Σ_{j=1}^{r+1} X_j = (Σ_{j=1}^{r} X_j) + X_{r+1}`）。

人手の本文は和を定めるだけで、Lean の和との一致の主張を持たない。補題は Lean だけの段であり、
定義の一致を述べる補題なので、必要十分版は置かない。
-/
import ComponentwiseCalculationTactics
import Mathlib.Algebra.BigOperators.Fin
import Mathlib.Data.Matrix.Basic
import Mathlib.Data.Complex.Basic

namespace Ising2D

/-- 本文にブロックの無い補助: `def_finite_sum_of_matrices` の帰納の式（最後の項を右から足す）。添字の集合が `Fin n` でない行列にも使う。
`Fin (r + 2)` の番号の全体を、最後の番号と、それ以外の番号に分け、`Finset.sum` の最後の番号の項を外へ出す。 -/
theorem finset_sum_fin_matrix_succ {α β : Type*} (r : ℕ) (X : Fin (r + 2) → Matrix α β ℂ) :
    ∑ j, X j = (∑ j : Fin (r + 1), X j.castSucc) + X (Fin.last _) := by
  rw [Fin.univ_castSuccEmb, Finset.sum_cons, Finset.sum_map]
  change X (Fin.last _) + ∑ j : Fin (r + 1), X j.castSucc = _
  ext a b
  rw [Matrix.add_apply, Matrix.add_apply]
  -- `x + s = s + x`（実部と虚部ごとの計算）
  complex_by_components

/-- **`def_finite_sum_of_matrices`**: `Fin` の上の `Mat(m,n,ℂ)` の `Finset.sum` は、本文の行列の有限和の帰納の二つの式
（一項の式と、最後の項を右から足す帰納の式）を満たす（Lean だけの段の補題。上の説明を見よ）。 -/
theorem finset_sum_fin_matrix_eq_finite_sum_of_matrices {m n : ℕ} :
    (∀ X : Fin 1 → Matrix (Fin m) (Fin n) ℂ, ∑ j, X j = X 0) ∧
      ∀ (r : ℕ) (X : Fin (r + 2) → Matrix (Fin m) (Fin n) ℂ),
        ∑ j, X j = (∑ j : Fin (r + 1), X j.castSucc) + X (Fin.last _) :=
  ⟨fun X => Fin.sum_univ_one X,                -- 一項の式（`Fin 1` の元は `0` だけ）
    finset_sum_fin_matrix_succ⟩                 -- 帰納の式（最後の元とそれ以外に分ける）

end Ising2D

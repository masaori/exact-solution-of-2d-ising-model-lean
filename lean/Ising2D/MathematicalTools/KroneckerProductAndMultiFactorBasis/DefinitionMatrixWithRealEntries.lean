/-
# 成分がすべて実数の行列（定義）

正本: `structured-latex/content/002_linear_space_general.ts`
（`linear_space_general_definition_matrix_with_real_entries`、ラベル **`def_matrix_with_real_entries`**）

- 人手の `B ∈ Mat(m, n, ℂ)` の成分の番号 `p ∈ {1, …, m}`・`q ∈ {1, …, n}` は、Lean では行と列の添字の型 `α`・`β` の元である。
  `TensorPow M` の行列（人手の `Mat(2^M, ℂ)`）は添字が `Conf M` なので、添字の型を `Fin m`・`Fin n` に固定しない。
- 人手の前提 `m, n ∈ ℤ_{≥1}` は、添字の型の元の個数が 1 以上であることの証明 `hm`・`hn` を引数に取って持つ。
  この定義を当てる主張は、`m, n` に当てる行列の大きさが 1 以上であることを、本文が引く補題で示して渡す
  （`Mat(2^M, ℂ)` なら `card_conf_is_at_least_one`（`power_of_two_in_integers_is_at_least_one`））。
- 人手の `r_ℂ`（`inclusion_rr_to_cc`）は Lean の `(r : ℂ)` である。
-/
import Mathlib.Data.Matrix.Basic
import Mathlib.Data.Complex.Basic
import Mathlib.Data.Fintype.Card

namespace Ising2D

/-- **人手 `def_matrix_with_real_entries`**: `m, n ∈ ℤ_{≥1}`（`hm`・`hn`）の `B ∈ Mat(m,n,ℂ)` について、
すべての `p, q` で `B_{pq} = r_ℂ` を満たす `r ∈ ℝ` がある。 -/
def MatrixHasRealEntries {α β : Type*} [Fintype α] [Fintype β]
    (_hm : 1 ≤ Fintype.card α) (_hn : 1 ≤ Fintype.card β) (B : Matrix α β ℂ) : Prop :=
  ∀ p q, ∃ r : ℝ, B p q = (r : ℂ)

/-- `Mat(2, ℂ)` の大きさ `2` は `ℤ_{≥1}` の元（添字 `Fin 2` の元の個数は `2 ≥ 1`）。 -/
theorem card_fin_two_is_at_least_one : 1 ≤ Fintype.card (Fin 2) := by
  rw [Fintype.card_fin]
  exact Nat.le_succ 1

/-- 番号 `{1, …, n}`（Lean の `Fin n`）に元 `k` があれば `n ≥ 1`（Lean だけの段。`Mat(2^M, ℂ)` の行列を番号 `ν^{-1}` で
`Fin n` の行列へ移すとき、移した先の行列の大きさの前提に渡す）。 -/
theorem card_fin_is_at_least_one_of_mem {n : ℕ} (k : Fin n) : 1 ≤ Fintype.card (Fin n) := by
  rw [Fintype.card_fin]
  exact k.pos

end Ising2D

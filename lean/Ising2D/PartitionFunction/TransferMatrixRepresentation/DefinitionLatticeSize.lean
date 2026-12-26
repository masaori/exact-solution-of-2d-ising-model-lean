/-
# 格子サイズと格子

対応する人手証明（正本は `structured-latex/content/partition_function_transfer_matrix_representation.ts`）:

* `partition_function_2d_ising_001_definition_lattice_size`（ラベル **`def_lattice_size`**）

人手の定義: `M_col, N_row ∈ ℤ_{≥1}` を格子のサイズとし、格子は `N_row` 本の行と `M_col` 本の列からなる。

## 記号

* 人手の列数 `M_col`・行数 `N_row` は Lean の束縛変数 `M`・`Nrow : ℕ` である。
* 格子の行の添字 `{1,…,N_row}` は `Fin Nrow`、列の添字 `{1,…,M_col}` は `Fin M`（いずれも 0 始まり。
  人手の `i` が Lean の `(i : ℕ) + 1`）。格子のサイトの全体は、行の添字と列の添字の組の全体 `Fin Nrow × Fin M` である。
* 人手の `M_col, N_row ≥ 1` は、この定義と分配関数の定義（`def_partition_function_2d_ising`）が意味をもつためには要らないので、
  仮定に置かない。それを使う主張（`partition_function_via_transfer_matrix` の `N_row ≥ 1` など）がその都度仮定に置く。
-/
import Mathlib.Data.Fin.Basic

namespace Ising2D

/-- **人手 `def_lattice_size` の格子**: `N_row` 本の行と `M_col` 本の列からなる格子のサイトの全体
`{1,…,N_row}×{1,…,M_col}`（Lean では `Fin Nrow × Fin M`。第 1 成分が行、第 2 成分が列）。

English: The sites of the lattice, given as pairs (row, column). -/
abbrev LatticeSites (Nrow M : ℕ) : Type := Fin Nrow × Fin M

end Ising2D

/-
# 単位円と円弧の長さの定義（具体版）

参照用: `structured-latex/notes/trigonometry_and_polar_form_replaced_by_imported_properties.ts`。
（`calc_formulae_011_definition_unit_circle`、ラベル **`def_unit_circle`**。
`calc_formulae_012_definition_arc_length`、ラベル **`def_arc_length`**）

- 人手の `ℂ`（`definition_of_cc`）の台集合の元 `(x,y)` は Lean の `Complex` の実部 `x`・虚部 `y` の組で読む。
  単位円 `C_unit` は `x² + y² = 1` を満たす元の集合で、`unitCircleSet` がそれである。
- 人手は `P = (x,y), Q = (x',y') ∈ C_unit` について、弧 `PQ` の長さ `l(PQ)` を、齋藤微積分 命題 2.1.3 (1) を満たす
  ただ一つの実数として定め、存在と一意性を外部の書物に委ねる。Lean ではその実数を `arccos(xx' + yy')`
  （`P` と `Q` の間の短い方の弧の長さ）で読む。外部の書物の命題をこの値が満たすことは Lean では確かめない
  （人手の `arcsin` を mathlib の `Real.arcsin` で読むのと同じ扱い。`DefinitionArcsin.lean`）。
  人手が `l` を定めるのは `P, Q ∈ C_unit` のときだけで、`arcLength` のその外での値は人手の `l` に対応しない。

定義なので必要十分版は置かない。
-/
import Mathlib.Analysis.SpecialFunctions.Trigonometric.Inverse

namespace Ising2D

/-- **`def_unit_circle`**: 単位円 `C_unit := {(x,y) ∈ ℂ | x² + y² = 1}`。 -/
def unitCircleSet : Set ℂ := {z | z.re ^ 2 + z.im ^ 2 = 1}

/-- **`def_arc_length`**: `P = (x,y), Q = (x',y') ∈ C_unit` の弧 `PQ` の長さ `l(PQ)`。
人手が齋藤微積分 命題 2.1.3 (1) に委ねる実数を、Lean では `arccos(xx' + yy')` で読む。 -/
noncomputable def arcLength (P Q : ℂ) : ℝ := Real.arccos (P.re * Q.re + P.im * Q.im)

end Ising2D

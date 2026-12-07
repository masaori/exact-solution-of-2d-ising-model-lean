/-
# `arcsin` の定義（具体版）

正本: `structured-latex/content/000_calculation_formulae_10_19.ts`
（`calc_formulae_014_definition_inverse_trig_functions`、ラベル **`def_arcsin`**）

人手は `arcsin : [-1,1] → ℝ` を二つの式で定める。第一の式は `0 ≤ y ≤ 1` で `arcsin(y) := l(AP)`
（`A = (1,0)`、`P = (√(1-y²), y)`、`l` は `def_arc_length` の弧の長さ。齋藤微積分 命題 2.1.3 (1) に委ねた実数）、
第二の式は `-1 ≤ y' < 0` で `arcsin(y') := -arcsin(-y')` である。
Lean では人手の `arcsin` を mathlib の `Real.arcsin` で読む。`Real.arcsin` は `Real.sin` の `[-π/2, π/2]` 上の逆写像として
（順序同型の逆を `[-1,1]` の外へ定数で延ばして）定められており、弧の長さから定めたものではない。
弧の長さ `l` は Lean に対応する対象が無く、本文も外部の書物に委ねているので、第一の式は Lean では述べない
（`Real.arcsin` を第一の式の `f(y) := l(AP)` と読むことは、本文が外部の書物に委ねる二つの事実
（狭義単調増加と `f([0,1]) = [0,π/2]`）を `Real.arcsin` が満たすことで受ける。`ClaimArcsinIsBijection.lean` の
`arcsin_on_unit_interval_saito_facts`）。
第二の式を `Real.arcsin` が満たすことを補題一本 `real_arcsin_of_negative` で述べ、人手の証明が `def_arcsin` の第二の式を引く行は
具体版ではこの補題を引く。人手の `arcsin` の定義域は `[-1,1]` で、`Real.arcsin` のその外での値は人手の `arcsin` に対応しない。

定義であり、主張に固有の構造は定義の条件だけなので、必要十分版は置かない。
-/
import Mathlib.Analysis.SpecialFunctions.Trigonometric.Inverse

namespace Ising2D

/-- **`def_arcsin`**: 第二の式。`-1 ≤ y' < 0` なら `arcsin(y') = -arcsin(-y')`。 -/
theorem real_arcsin_of_negative (y' : ℝ) (_h1 : -1 ≤ y') (_h0 : y' < 0) :
    Real.arcsin y' = -Real.arcsin (-y') := by
  rw [Real.arcsin_neg, neg_neg]

end Ising2D

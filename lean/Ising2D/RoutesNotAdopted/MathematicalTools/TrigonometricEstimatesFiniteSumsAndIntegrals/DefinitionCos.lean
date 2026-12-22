/-
# `cos` の定義（具体版）

参照用: `structured-latex/notes/trigonometry_and_polar_form_replaced_by_imported_properties.ts`。
（`calc_formulae_014e_definition_cos`、ラベル **`def_cos`**）

人手は `-π/2 ≤ θ ≤ π/2` に対して `cos(θ) := √(1-(sin θ)²)^{(ℝ_{≥0})}` と定める（`sin` は `def_sin`、
`√·^{(ℝ_{≥0})}` は `definition_of_sqrt_r_positive`）。
Lean では人手の `cos` を mathlib の `Real.cos`（指数関数の級数から定めた関数）で、人手の `sin` を `Real.sin`（`DefinitionSin.lean`）で、
人手の `√·^{(ℝ_{≥0})}` を `Real.sqrt`（`DefinitionSqrtOfNonnegativeReal.lean`）で読む。`Real.cos` はこの式から定めたものではないので、
`θ ∈ [-π/2, π/2]` のとき `Real.cos θ` が定義の式を満たすことを補題一本 `real_cos_eq_sqrt_one_sub_sin_sq` で述べる。
人手の証明が `def_cos` を引く行は、具体版ではこの補題を引く。
人手の `cos` の定義域は `[-π/2, π/2]` で、`Real.cos` のその外での値は人手の `cos` に対応しない。

定義であり、主張に固有の構造は定義の式だけなので、必要十分版は置かない。
-/
import Mathlib.Analysis.SpecialFunctions.Trigonometric.Basic

namespace Ising2D

/-- **`def_cos`**: `θ ∈ [-π/2, π/2]` なら `cos θ = √(1 - (sin θ)^2)`。 -/
theorem real_cos_eq_sqrt_one_sub_sin_sq (θ : ℝ) (h1 : -(Real.pi / 2) ≤ θ) (h2 : θ ≤ Real.pi / 2) :
    Real.cos θ = Real.sqrt (1 - Real.sin θ ^ 2) :=
  Real.cos_eq_sqrt_one_sub_sin_sq h1 h2

end Ising2D

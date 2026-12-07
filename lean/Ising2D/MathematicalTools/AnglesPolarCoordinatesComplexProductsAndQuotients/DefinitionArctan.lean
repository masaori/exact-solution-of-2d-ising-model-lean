/-
# arctan の定義（**具体版**）

正本: `structured-latex/content/000_calculation_formulae_10_19.ts`
（`calc_formulae_014d_definition_arctan`、ラベル **`def_arctan`**）

人手は `x ∈ ℝ` について `arctan(x) := arcsin(x/√(1+x²)^{(ℝ_{≥0})})` と定める（`arcsin` は `def_arcsin`、`√` は
`definition_of_sqrt_r_positive`）。mathlib の `Real.arctan` は `tan` の `(−π/2, π/2)` での逆として定められており、この式から定めたものではないので、
Lean の `Real.arctan` を人手の `arctan` として使い、`Real.arctan x` が人手の定義の式に等しいことを補題一本 `real_arctan_eq_arcsin_div_sqrt` で述べる
（`arcsin` は Lean の `Real.arcsin`、`√` は `Real.sqrt`。`def_arcsin` は別の単位が受け持つ）。
人手の証明が `def_arctan` の式を引く行は、具体版ではこの補題を引く。

定義であり、主張に固有の構造は定義の式だけなので、必要十分版は置かない。
-/
import Mathlib.Analysis.SpecialFunctions.Trigonometric.Arctan

namespace Ising2D

/-- **`def_arctan`**: `arctan x = arcsin(x/√(1+x²))`。 -/
theorem real_arctan_eq_arcsin_div_sqrt (x : ℝ) :
    Real.arctan x = Real.arcsin (x / Real.sqrt (1 + x ^ 2)) :=
  Real.arctan_eq_arcsin x

end Ising2D

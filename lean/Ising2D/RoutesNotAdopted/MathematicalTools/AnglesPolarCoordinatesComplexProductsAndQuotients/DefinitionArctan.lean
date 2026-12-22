/-
# arctan の定義（**具体版**）

参照用: `structured-latex/notes/trigonometry_and_polar_form_replaced_by_imported_properties.ts`。
（`calc_formulae_014d_definition_arctan`、ラベル **`def_arctan`**）

人手は `x ∈ ℝ` について `arctan(x) := arcsin(x/√(1+x²)^{(ℝ_{≥0})})` と定める（`arcsin` は `def_arcsin`、`√` は
`definition_of_sqrt_r_positive`）。`arcsin` の定義域は `[-1,1]` なので、人手は引数 `x/√(1+x²)` がそこに入ることを
`arctan_argument_in_unit_interval` で受けてから `arcsin` を当てる。
mathlib の `Real.arctan` は `tan` の `(−π/2, π/2)` での逆として定められており、この式から定めたものではないので、
Lean の `Real.arctan` を人手の `arctan` として使い、`Real.arctan x` が人手の定義の式に等しいことを補題一本 `real_arctan_eq_arcsin_div_sqrt` で述べる
（`arcsin` は Lean の `Real.arcsin`、`√` は `Real.sqrt`。`def_arcsin` は別の単位が受け持つ）。
補題の証明は、引数 `x/√(1+x²)` が `[-1,1]` に入ること（`arctan_argument_in_unit_interval`）を使って
`sin(arcsin(x/√(1+x²))) = x/√(1+x²)` とし（`Real.sin_arcsin` は引数が `[-1,1]` に入ることを仮定にとる）、
`sin(arctan x) = x/√(1+x²)` と、`sin` が `[-π/2, π/2]` で単射であることから両辺を等しいとする。
人手の証明が `def_arctan` の式を引く行は、具体版ではこの補題を引く。

定義であり、主張に固有の構造は定義の式だけなので、必要十分版は置かない。
-/
import Mathlib.Analysis.SpecialFunctions.Trigonometric.Arctan
import Ising2D.RoutesNotAdopted.MathematicalTools.AnglesPolarCoordinatesComplexProductsAndQuotients.ClaimArctanArgumentInUnitInterval

namespace Ising2D

/-- **`def_arctan`**: `arctan x = arcsin(x/√(1+x²))`。 -/
theorem real_arctan_eq_arcsin_div_sqrt (x : ℝ) :
    Real.arctan x = Real.arcsin (x / Real.sqrt (1 + x ^ 2)) := by
  -- 引数 `x/√(1+x²)` は `arcsin` の定義域 `[-1,1]` に入る（`arctan_argument_in_unit_interval`）
  obtain ⟨_, hlow, hup⟩ := arctan_argument_in_unit_interval x
  refine Real.injOn_sin (Set.mem_Icc_of_Ioo (Real.arctan_mem_Ioo x))
    ⟨Real.neg_pi_div_two_le_arcsin _, Real.arcsin_le_pi_div_two _⟩ ?_
  calc Real.sin (Real.arctan x)
      = x / Real.sqrt (1 + x ^ 2) := Real.sin_arctan x
    _ = Real.sin (Real.arcsin (x / Real.sqrt (1 + x ^ 2))) :=
        (Real.sin_arcsin hlow hup).symm                             -- 引数が `[-1,1]` に入るので `sin ∘ arcsin` は恒等

end Ising2D

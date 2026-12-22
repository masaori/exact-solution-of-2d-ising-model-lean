/-
# ℂ の `√·`（**具体版**）

参照用: `structured-latex/notes/trigonometry_and_polar_form_replaced_by_imported_properties.ts`。
（`calculation_formulae_038_definition_sqrt_of_complex_number`、ラベル **`def_sqrt_cc`**）

人手は `z ∈ ℂ` について
`√z := φ_cartesian([(√(pr_1(φ_polar(z)))^{(ℝ_{≥0})}, ½·s_{[0,2π)}(pr_2(φ_polar(z))))]_∼)` と定める。
Lean の `sqrtCC` は同じ式を `phiCartesian`・`polarClass`・`Real.sqrt`・`polarPr1`・`polarPr2`・`phiPolar`・`angleSection` で書いたものである
（`definition_of_sqrt_r_positive`・`def_phi_cartesian`・`polar_equivalence_class`・`first_and_second_projections`・`def_phi_polar`・
`section_of_angle_representation`）。`pr_1(φ_polar(z)) ≥ 0` は人手の型 `pr_1 : (極座標表現) → ℝ_{≥0}` から来るが、
Lean の `polarPr1` は値を `ℝ` に取るので、同値類の第 1 成分に要る `√(…) ≥ 0` は `Real.sqrt_nonneg` で与える。
人手の本文はこのブロックで「半角の値域 `[0,π)` は現行の正弦・余弦の定義域を超え、逆方向写像が未完のため平方根写像の定義も未完」と書いている。
Lean では `cos`・`sin` を全実数上の `Real.cos`・`Real.sin` で読むので（`def_phi_cartesian` の注）、この定義は Lean では閉じている。

定義であり、主張に固有の構造は定義の式だけなので、必要十分版は置かない。
-/
import Ising2D.RoutesNotAdopted.MathematicalTools.AnglesPolarCoordinatesComplexProductsAndQuotients.DefinitionPhiPolar
import Ising2D.RoutesNotAdopted.MathematicalTools.AnglesPolarCoordinatesComplexProductsAndQuotients.DefinitionPhiCartesian
import Ising2D.RoutesNotAdopted.MathematicalTools.AnglesPolarCoordinatesComplexProductsAndQuotients.DefinitionFirstAndSecondProjections
import Ising2D.RoutesNotAdopted.MathematicalTools.AnglesPolarCoordinatesComplexProductsAndQuotients.DefinitionSectionOfAngleRepresentation

namespace Ising2D

/-- **`def_sqrt_cc`**: `√z := φ_cartesian([(√(pr_1(φ_polar(z))), ½·s_{[0,2π)}(pr_2(φ_polar(z))))]_∼)`。 -/
noncomputable def sqrtCC (z : ℂ) : ℂ :=
  phiCartesian (polarClass (Real.sqrt (polarPr1 (phiPolar z)))
    ((1 / 2) * angleSection (polarPr2 (phiPolar z))) (Real.sqrt_nonneg _))

end Ising2D

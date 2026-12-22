/-
# 第1座標, 第2座標（**具体版**）

参照用: `structured-latex/notes/trigonometry_and_polar_form_replaced_by_imported_properties.ts`。
（`calculation_formulae_030_definition_first_and_second_projections`、ラベル **`first_and_second_projections`**）

人手は `pr_1([(r,θ)]_∼) := r`、`pr_2([(r,θ)]_∼) := [0]_{∼_angle}（r = 0）、[θ]_{∼_angle}（r ≠ 0）` と定める。
Lean では代表元の式を商 `PolarRep` へ持ち上げて `polarPr1`・`polarPr2` とする。人手は右辺が代表元によらないことを書いていない。
Lean の持ち上げはそれを要するので `polarPr1_wd`・`polarPr2_wd` に書く（`polar_equivalence_class` の二つの場合ごとに）。
人手が引く形（代表元での値）は `polarPr1_mk`・`polarPr2_mk_of_eq_zero`・`polarPr2_mk_of_ne_zero` である。

定義であり、主張に固有の構造は定義の式だけなので、必要十分版は置かない。
-/
import Ising2D.RoutesNotAdopted.MathematicalTools.AnglesPolarCoordinatesComplexProductsAndQuotients.DefinitionPolarEquivalenceClass

namespace Ising2D

/-- `first_and_second_projections` の `pr_1` の右辺は代表元によらない。 -/
theorem polarPr1_wd (p q : PolarPair) (h : polarRel p q) : p.1.1 = q.1.1 := by
  rcases h with ⟨hp, hq⟩ | ⟨h, _⟩
  · rw [hp, hq]
  · exact h

/-- **`first_and_second_projections`** の `pr_1 : (極座標表現) → ℝ_{≥0}`、`[(r,θ)]_∼ ↦ r`。 -/
noncomputable def polarPr1 : PolarRep → ℝ := Quotient.lift (fun p : PolarPair => p.1.1) polarPr1_wd

/-- `first_and_second_projections` の `pr_2` の右辺は代表元によらない。 -/
theorem polarPr2_wd (p q : PolarPair) (h : polarRel p q) :
    (if p.1.1 = 0 then angleClass 0 else angleClass p.1.2)
      = (if q.1.1 = 0 then angleClass 0 else angleClass q.1.2) := by
  rcases h with ⟨hp, hq⟩ | ⟨h, ha⟩
  · rw [if_pos hp, if_pos hq]
  · by_cases hp : p.1.1 = 0
    · rw [if_pos hp, if_pos (h ▸ hp)]
    · rw [if_neg hp, if_neg (h ▸ hp)]
      exact Quotient.sound ha

/-- `first_and_second_projections` の `pr_2 : (極座標表現) → (角度表現)`。 -/
noncomputable def polarPr2 : PolarRep → AngleRep :=
  Quotient.lift (fun p : PolarPair => if p.1.1 = 0 then angleClass 0 else angleClass p.1.2) polarPr2_wd

/-- `first_and_second_projections`: `pr_1([(r,θ)]_∼) = r`。 -/
theorem polarPr1_mk (r θ : ℝ) (hr : 0 ≤ r) : polarPr1 (polarClass r θ hr) = r := rfl

/-- `first_and_second_projections`: `r = 0` なら `pr_2([(r,θ)]_∼) = [0]_{∼_angle}`。 -/
theorem polarPr2_mk_of_eq_zero (r θ : ℝ) (hr : 0 ≤ r) (h : r = 0) :
    polarPr2 (polarClass r θ hr) = angleClass 0 :=
  if_pos h

/-- `first_and_second_projections`: `r ≠ 0` なら `pr_2([(r,θ)]_∼) = [θ]_{∼_angle}`。 -/
theorem polarPr2_mk_of_ne_zero (r θ : ℝ) (hr : 0 ≤ r) (h : r ≠ 0) :
    polarPr2 (polarClass r θ hr) = angleClass θ :=
  if_neg h

end Ising2D

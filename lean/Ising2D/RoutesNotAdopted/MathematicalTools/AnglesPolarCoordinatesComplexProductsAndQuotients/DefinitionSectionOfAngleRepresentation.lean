/-
# 角度表現の切断（**具体版**）

参照用: `structured-latex/notes/trigonometry_and_polar_form_replaced_by_imported_properties.ts`。
（`calc_formulae_017_definition_section_of_angle_representation`、ラベル **`section_of_angle_representation`**）

人手は `[θ]_{∼_angle}` に対し、`0 ≤ θ − 2nπ < 2π` を満たすただ一つの `n ∈ ℤ`（`angle_section_existence_uniqueness`）を用いて
`s_{[0,2π)}([θ]_{∼_angle}) := θ − 2nπ` と定める。
Lean では、`angle_section_existence_uniqueness θ` の存在の側から選んだ整数を `angleSectionInt θ` とし、
`θ ↦ θ − 2·angleSectionInt θ·π` を商 `AngleRep` へ持ち上げたものを `angleSection` とする。
人手は右辺が代表元 `θ` の取り方によらないことを書いていない（定義の well-defined 性）。Lean の持ち上げはそれを要するので
`angleSection_wd` に書く: `θ − θ' = 2kπ` なら `n' + k` が `θ` の条件を満たし、一意性から `n = n' + k`、よって `θ − 2nπ = θ' − 2n'π`。
人手が引く形「`n` が条件を満たすなら `s_{[0,2π)}([θ]) = θ − 2nπ`」は `angleSection_mk` である。
人手の値域 `[0,2π)` は Lean では `ℝ` で、値が `[0,2π)` に入ることは `angleSectionInt_spec` が述べる。

定義であり、主張に固有の構造は定義の式だけなので、必要十分版は置かない。
-/
import Ising2D.RoutesNotAdopted.MathematicalTools.AnglesPolarCoordinatesComplexProductsAndQuotients.DefinitionAngleEquivalenceClass
import Ising2D.RoutesNotAdopted.MathematicalTools.AnglesPolarCoordinatesComplexProductsAndQuotients.ClaimAngleSectionExistenceUniqueness

namespace Ising2D

open Real

/-- `section_of_angle_representation` の `n`: `0 ≤ θ − 2nπ < 2π` を満たす整数（`angle_section_existence_uniqueness` の存在の側から選ぶ）。 -/
noncomputable def angleSectionInt (θ : ℝ) : ℤ := (angle_section_existence_uniqueness θ).exists.choose

/-- `section_of_angle_representation`: `angleSectionInt θ` は `0 ≤ θ − 2nπ < 2π` を満たす。 -/
theorem angleSectionInt_spec (θ : ℝ) :
    0 ≤ θ - 2 * (angleSectionInt θ : ℝ) * π ∧ θ - 2 * (angleSectionInt θ : ℝ) * π < 2 * π :=
  (angle_section_existence_uniqueness θ).exists.choose_spec

/-- `section_of_angle_representation`: 条件を満たす整数は `angleSectionInt θ` に等しい（`angle_section_existence_uniqueness` の一意性）。 -/
theorem angleSectionInt_eq (θ : ℝ) (n : ℤ)
    (hn : 0 ≤ θ - 2 * (n : ℝ) * π ∧ θ - 2 * (n : ℝ) * π < 2 * π) : angleSectionInt θ = n :=
  (angle_section_existence_uniqueness θ).unique (angleSectionInt_spec θ) hn

/-- `section_of_angle_representation` の右辺 `θ − 2nπ` は代表元によらない（人手は書いていない。Lean の持ち上げに要る）。 -/
theorem angleSection_wd (θ θ' : ℝ) (h : angleRel θ θ') :
    θ - 2 * (angleSectionInt θ : ℝ) * π = θ' - 2 * (angleSectionInt θ' : ℝ) * π := by
  obtain ⟨k, hk⟩ := h
  have hval : θ - 2 * ((angleSectionInt θ' + k : ℤ) : ℝ) * π = θ' - 2 * (angleSectionInt θ' : ℝ) * π := by
    push_cast; linear_combination hk
  have hn : angleSectionInt θ = angleSectionInt θ' + k := by
    apply angleSectionInt_eq
    rw [hval]
    exact angleSectionInt_spec θ'
  rw [← hval, hn]

/-- **`section_of_angle_representation`**: `s_{[0,2π)} : ℝ/∼_angle → ℝ`、`[θ] ↦ θ − 2nπ`。 -/
noncomputable def angleSection : AngleRep → ℝ :=
  Quotient.lift (fun θ : ℝ => θ - 2 * (angleSectionInt θ : ℝ) * π) angleSection_wd

/-- `section_of_angle_representation`: `n ∈ ℤ` が `0 ≤ θ − 2nπ < 2π` を満たすなら `s_{[0,2π)}([θ]_{∼_angle}) = θ − 2nπ`。 -/
theorem angleSection_mk (θ : ℝ) (n : ℤ)
    (hn : 0 ≤ θ - 2 * (n : ℝ) * π ∧ θ - 2 * (n : ℝ) * π < 2 * π) :
    angleSection (angleClass θ) = θ - 2 * (n : ℝ) * π := by
  show θ - 2 * (angleSectionInt θ : ℝ) * π = θ - 2 * (n : ℝ) * π
  rw [angleSectionInt_eq θ n hn]

end Ising2D

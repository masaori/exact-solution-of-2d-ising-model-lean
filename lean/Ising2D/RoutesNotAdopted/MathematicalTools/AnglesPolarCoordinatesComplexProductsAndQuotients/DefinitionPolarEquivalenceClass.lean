/-
# 極座標表現の同値類（**具体版**）

参照用: `structured-latex/notes/trigonometry_and_polar_form_replaced_by_imported_properties.ts`。
（`calc_formulae_019_definition_polar_equivalence_class`、ラベル **`polar_equivalence_class`**）

人手は `(r,θ),(r',θ') ∈ ℝ_{≥0} × ℝ` について `(r,θ) ∼ (r',θ') :⟺ r = r' = 0 ∨ (r = r' ∧ θ ∼_angle θ')` と定め、
商集合 `(ℝ_{≥0} × ℝ)/∼`（極座標表現）と同値類 `[(r,θ)]_∼` を置く。
Lean では `ℝ_{≥0} × ℝ` を部分型 `PolarPair := {p : ℝ × ℝ // 0 ≤ p.1}`、関係を `polarRel`、商集合を `PolarRep`、
同値類を `polarClass r θ hr`（`hr : 0 ≤ r`）とする。
人手は「と定めると、商集合が定まる」と書き、`∼` が同値関係であることを示していない。Lean の商はそれを要するので
`polarRel_equivalence` に書く（推移律は四つの場合に分ける）。

定義であり、主張に固有の構造は定義の式だけなので、必要十分版は置かない。
-/
import Ising2D.RoutesNotAdopted.MathematicalTools.AnglesPolarCoordinatesComplexProductsAndQuotients.DefinitionAngleEquivalenceClass

namespace Ising2D

/-- `polar_equivalence_class` の `ℝ_{≥0} × ℝ`。 -/
def PolarPair : Type := {p : ℝ × ℝ // 0 ≤ p.1}

/-- **`polar_equivalence_class`**: `(r,θ) ∼ (r',θ') :⟺ r = r' = 0 ∨ (r = r' ∧ θ ∼_angle θ')`。 -/
def polarRel (p q : PolarPair) : Prop :=
  (p.1.1 = 0 ∧ q.1.1 = 0) ∨ (p.1.1 = q.1.1 ∧ angleRel p.1.2 q.1.2)

/-- `polar_equivalence_class` の `∼` は同値関係である（人手は書いていない。Lean の商を作るのに要る）。 -/
theorem polarRel_equivalence : Equivalence polarRel where
  refl p := Or.inr ⟨rfl, angleRel_equivalence.refl _⟩
  symm := by
    rintro p q (⟨hp, hq⟩ | ⟨h, ha⟩)
    · exact Or.inl ⟨hq, hp⟩
    · exact Or.inr ⟨h.symm, angleRel_equivalence.symm ha⟩
  trans := by
    rintro p q s (⟨hp, hq⟩ | ⟨h, ha⟩) (⟨hq', hs⟩ | ⟨h', ha'⟩)
    · exact Or.inl ⟨hp, hs⟩
    · exact Or.inl ⟨hp, h' ▸ hq⟩
    · exact Or.inl ⟨h ▸ hq', hs⟩
    · exact Or.inr ⟨h.trans h', angleRel_equivalence.trans ha ha'⟩

/-- `polar_equivalence_class` の同値関係 `∼`。 -/
def polarSetoid : Setoid PolarPair := ⟨polarRel, polarRel_equivalence⟩

/-- `polar_equivalence_class` の商集合 `(ℝ_{≥0} × ℝ)/∼`（極座標表現）。 -/
def PolarRep : Type := Quotient polarSetoid

/-- `polar_equivalence_class` の同値類 `[(r,θ)]_∼`（`r ≥ 0`）。 -/
def polarClass (r θ : ℝ) (hr : 0 ≤ r) : PolarRep := Quotient.mk polarSetoid ⟨(r, θ), hr⟩

end Ising2D

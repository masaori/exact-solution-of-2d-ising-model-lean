/-
# 複素数から極座標同値類への写像（**具体版**）

参照用: `structured-latex/notes/trigonometry_and_polar_form_replaced_by_imported_properties.ts`。
（`calculation_formulae_027_definition_phi_polar`、ラベル **`def_phi_polar`**）

人手は `(x, y) ∈ ℂ` を六つの場合（`x > 0`／`x < 0, y ≥ 0`／`x < 0, y < 0`／`x = 0, y > 0`／`x = 0, y < 0`／`x = y = 0`）に分けて
極座標表現の同値類へ送る。Lean の `phiPolar` は同じ六つの場合を `if` で分けた定義である。人手の `(x, y)` は `z.re`・`z.im`、
`√·^{(ℝ_{≥0})}` は `Real.sqrt`（`definition_of_sqrt_r_positive`）、`arctan` は `Real.arctan`（`def_arctan`）、`π` は `Real.pi`。
各場合の第 1 成分が `≥ 0` であることは人手が書いていない（同値類 `[(r,θ)]_∼` は `r ∈ ℝ_{≥0}` を要する）。Lean はそれを定義の中で示す。
人手の証明が引く場合ごとの値は、引かれる二つの場合（`x > 0`、`x < 0, y ≥ 0`）を `phiPolar_mk_of_pos`・`phiPolar_mk_of_neg_of_nonneg` に置く。

定義であり、主張に固有の構造は定義の式だけなので、必要十分版は置かない。
-/
import Ising2D.RoutesNotAdopted.MathematicalTools.AnglesPolarCoordinatesComplexProductsAndQuotients.DefinitionPolarEquivalenceClass
import Ising2D.RoutesNotAdopted.MathematicalTools.AnglesPolarCoordinatesComplexProductsAndQuotients.DefinitionArctan
import Mathlib.Analysis.SpecialFunctions.Sqrt

namespace Ising2D

open Real

/-- **`def_phi_polar`**: `φ_polar : ℂ → (極座標表現)`（六つの場合）。 -/
noncomputable def phiPolar (z : ℂ) : PolarRep :=
  if 0 < z.re then
    polarClass (Real.sqrt (z.re ^ 2 + z.im ^ 2)) (Real.arctan (z.im / z.re)) (Real.sqrt_nonneg _)
  else if z.re < 0 then
    (if 0 ≤ z.im then
      polarClass (Real.sqrt (z.re ^ 2 + z.im ^ 2)) (Real.arctan (z.im / z.re) + π) (Real.sqrt_nonneg _)
    else
      polarClass (Real.sqrt (z.re ^ 2 + z.im ^ 2)) (Real.arctan (z.im / z.re) - π) (Real.sqrt_nonneg _))
  else if h : 0 < z.im then
    polarClass z.im (π / 2) h.le
  else if h' : z.im < 0 then
    polarClass (-z.im) (-(π / 2)) (neg_nonneg.2 h'.le)
  else
    polarClass 0 0 le_rfl

/-- `def_phi_polar` の `x > 0` の場合: `φ_polar(x, y) = [(√(x²+y²), arctan(y/x))]_∼`。 -/
theorem phiPolar_mk_of_pos (x y : ℝ) (hx : 0 < x) :
    phiPolar ⟨x, y⟩ = polarClass (Real.sqrt (x ^ 2 + y ^ 2)) (Real.arctan (y / x)) (Real.sqrt_nonneg _) :=
  if_pos hx

/-- `def_phi_polar` の `x < 0, y ≥ 0` の場合: `φ_polar(x, y) = [(√(x²+y²), arctan(y/x) + π)]_∼`。 -/
theorem phiPolar_mk_of_neg_of_nonneg (x y : ℝ) (hx : x < 0) (hy : 0 ≤ y) :
    phiPolar ⟨x, y⟩
      = polarClass (Real.sqrt (x ^ 2 + y ^ 2)) (Real.arctan (y / x) + π) (Real.sqrt_nonneg _) := by
  show (if 0 < x then _ else _) = _
  rw [if_neg (not_lt.2 hx.le)]
  show (if x < 0 then _ else _) = _
  rw [if_pos hx]
  show (if 0 ≤ y then _ else _) = _
  rw [if_pos hy]

end Ising2D

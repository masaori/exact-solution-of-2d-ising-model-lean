/-
# 極座標同値類から複素数への写像（**具体版**）

参照用: `structured-latex/notes/trigonometry_and_polar_form_replaced_by_imported_properties.ts`。
（`calculation_formulae_028_definition_phi_cartesian`、ラベル **`def_phi_cartesian`**）

人手は `φ_cartesian([(r,θ)]_∼) := (r cos θ, r sin θ)` と定め、代表元によらないことを
`[θ] = [θ'] ⟹ θ − θ' = 2nπ ⟹ cos θ = cos θ', sin θ = sin θ'` で述べる。人手の `(x, y) ∈ ℂ` は Lean の `⟨x, y⟩ : ℂ`。
人手の本文はこのブロックで、「正弦・余弦は `def_sin`・`def_cos` では主値区間に限られ、全実数上への拡張と周期性が未整備のため、
写像の定義と代表元独立性の説明は未完である」と書いている。Lean では `cos`・`sin` を全実数上の `Real.cos`・`Real.sin` で読み、
周期性は mathlib の `Real.cos_add_int_mul_two_pi`・`Real.sin_add_int_mul_two_pi` で受ける（本文の欠けを Lean だけで埋めている箇所）。
人手が書いていない `r = r' = 0` の場合（`0·cos θ = 0·cos θ'`）も `phiCartesian_wd` に書く。

定義であり、主張に固有の構造は定義の式だけなので、必要十分版は置かない。
-/
import Ising2D.RoutesNotAdopted.MathematicalTools.AnglesPolarCoordinatesComplexProductsAndQuotients.DefinitionPolarEquivalenceClass

namespace Ising2D

open Real

/-- `def_phi_cartesian` の右辺は代表元によらない。 -/
theorem phiCartesian_wd (p q : PolarPair) (h : polarRel p q) :
    (⟨p.1.1 * Real.cos p.1.2, p.1.1 * Real.sin p.1.2⟩ : ℂ)
      = ⟨q.1.1 * Real.cos q.1.2, q.1.1 * Real.sin q.1.2⟩ := by
  rcases h with ⟨hp, hq⟩ | ⟨h, n, hn⟩
  · rw [hp, hq, zero_mul, zero_mul, zero_mul, zero_mul]
  · have hθ : p.1.2 = q.1.2 + (n : ℝ) * (2 * π) := by linear_combination hn
    rw [h, hθ, Real.cos_add_int_mul_two_pi, Real.sin_add_int_mul_two_pi]

/-- **`def_phi_cartesian`**: `φ_cartesian([(r,θ)]_∼) := (r cos θ, r sin θ)`。 -/
noncomputable def phiCartesian : PolarRep → ℂ :=
  Quotient.lift (fun p : PolarPair => (⟨p.1.1 * Real.cos p.1.2, p.1.1 * Real.sin p.1.2⟩ : ℂ)) phiCartesian_wd

/-- `def_phi_cartesian`: 代表元での値 `φ_cartesian([(r,θ)]_∼) = (r cos θ, r sin θ)`。 -/
theorem phiCartesian_mk (r θ : ℝ) (hr : 0 ≤ r) :
    phiCartesian (polarClass r θ hr) = ⟨r * Real.cos θ, r * Real.sin θ⟩ := rfl

end Ising2D

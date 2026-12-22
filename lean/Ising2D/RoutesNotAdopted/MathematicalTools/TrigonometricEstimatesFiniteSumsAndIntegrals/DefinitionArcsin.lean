/-
# `arcsin` の定義（具体版）

参照用: `structured-latex/notes/trigonometry_and_polar_form_replaced_by_imported_properties.ts`。
（`calc_formulae_014_definition_inverse_trig_functions`、ラベル **`def_arcsin`**）

人手は `arcsin : [-1,1] → ℝ` を二つの式で定める。第一の式は `0 ≤ y ≤ 1` で `arcsin(y) := l(AP)`
（`A = (1,0)`、`P = (√(1-y²), y)`、`l` は `def_arc_length` の弧の長さ。齋藤微積分 命題 2.1.3 (1) に委ねた実数）、
第二の式は `-1 ≤ y' < 0` で `arcsin(y') := -arcsin(-y')` である。
Lean では人手の `arcsin` を mathlib の `Real.arcsin` で読む。`Real.arcsin` は `Real.sin` の `[-π/2, π/2]` 上の逆写像として
（順序同型の逆を `[-1,1]` の外へ定数で延ばして）定められており、弧の長さから定めたものではない。
第一の式を `Real.arcsin` が満たすことを `real_arcsin_eq_arcLength` で述べる: `0 ≤ y ≤ 1` で、`A = (1,0)` と
`P = arcsinPoint y = (√(1-y²), y)` について `P ∈ C_unit` かつ `Real.arcsin y = l(AP)`（`l` は `DefinitionUnitCircleAndArcLength.lean` の
`arcLength`）。第二の式を `Real.arcsin` が満たすことを `real_arcsin_of_negative` で述べる。人手の証明が `def_arcsin` の
第一の式・第二の式を引く行は、具体版ではそれぞれの補題を引く。人手の `arcsin` の定義域は `[-1,1]` で、`Real.arcsin` のその外での値は
人手の `arcsin` に対応しない。

定義であり、主張に固有の構造は定義の条件だけなので、必要十分版は置かない。
-/
import Mathlib.Analysis.SpecialFunctions.Trigonometric.Inverse
import Ising2D.RoutesNotAdopted.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionUnitCircleAndArcLength
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionSqrtOfNonnegativeReal

namespace Ising2D

/-- **`def_arcsin`**: 第一の式の点 `P := (√(1-y²)^{(ℝ_{≥0})}, y) ∈ ℂ`。 -/
noncomputable def arcsinPoint (y : ℝ) : ℂ := ⟨Real.sqrt (1 - y ^ 2), y⟩

/-- **`def_arcsin`**: 第一の式。`0 ≤ y ≤ 1` で、`A := (1,0)`、`P := (√(1-y²), y)` とおくと `P ∈ C_unit` で、
`arcsin(y) = l(AP)`。 -/
theorem real_arcsin_eq_arcLength (y : ℝ) (h0 : 0 ≤ y) (h1 : y ≤ 1) :
    arcsinPoint y ∈ unitCircleSet ∧ Real.arcsin y = arcLength ⟨1, 0⟩ (arcsinPoint y) := by
  have hy2 : 0 ≤ 1 - y ^ 2 := by nlinarith
  refine ⟨?_, ?_⟩
  · show (Real.sqrt (1 - y ^ 2)) ^ 2 + y ^ 2 = 1
    rw [(real_sqrt_nonneg_and_sq (1 - y ^ 2) hy2).2]; ring
  · show Real.arcsin y = Real.arccos (1 * Real.sqrt (1 - y ^ 2) + 0 * y)
    rw [one_mul, zero_mul, add_zero, Real.arcsin_eq_arccos h0]

/-- **`def_arcsin`**: 第二の式。`-1 ≤ y' < 0` なら `arcsin(y') = -arcsin(-y')`。 -/
theorem real_arcsin_of_negative (y' : ℝ) (_h1 : -1 ≤ y') (_h0 : y' < 0) :
    Real.arcsin y' = -Real.arcsin (-y') := by
  rw [Real.arcsin_neg, neg_neg]

end Ising2D

/-
# 複素共役と自分自身の積は絶対値の二乗の包含（具体版）

正本: `structured-latex/content/005_exp_conjugation_proof.ts`
（`exp_conjugation_claim_complex_conjugate_times_self`、ラベル **`complex_conjugate_times_self`**）。

## 人手証明との対応

| 人手 | Lean |
| --- | --- |
| 主張の 5 行 | `complex_conjugate_times_self` の `calc` の 5 段 |

- 人手の `z = (x,y)` は Lean の `⟨z.re, z.im⟩ : ℂ`、複素共役 `def_complex_conjugate` は `star`（具体版 `complex_star_mk` の段で受ける）、
  `definition_of_cc` の積は mathlib の ℂ の積の定義と同じ式なので、それを開く段は `rfl` である。
- 人手の絶対値 `def_abs_arg` は Lean の `‖z‖`（`DefinitionComplexAbsoluteValue.lean`）である。
  `abs_basic_properties` (1)（`|z|^2 = x^2 + y^2`）は具体版 `abs_basic_properties_sq` で受ける。
- `inclusion_rr_to_cc` の `r_ℂ = (r, 0)` は具体版 `complex_ofReal_eq_mk` で受ける。

## 必要十分版

置かない。主張は実部・虚部の成分の計算そのもので、取り払える構造が無い
（`definition_of_cc` の積の式と `def_complex_conjugate` の式と絶対値の二乗の式が効いている）。
-/
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexConjugate
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexNumbers
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.DefinitionComplexAbsoluteValue
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimAbsBasicProperties
import Mathlib.Tactic.Ring

namespace Ising2D

/-- **人手 `complex_conjugate_times_self`**: `z ∈ ℂ` について `\overline{z}\,z = (|z|^2)_ℂ`（人手の 5 行）。
`z = (x,y)` は Lean の `⟨z.re, z.im⟩`、`|z|` は `‖z‖`。 -/
theorem complex_conjugate_times_self (z : ℂ) :
    star z * z = ((‖z‖ ^ 2 : ℝ) : ℂ) :=
  calc star z * z
      = (⟨z.re, -z.im⟩ : ℂ) * (⟨z.re, z.im⟩ : ℂ) := by
        rw [← complex_star_mk z.re z.im]
                                                  -- 1 行目: `def_complex_conjugate`
    _ = (⟨z.re * z.re - (-z.im) * z.im, z.re * z.im + (-z.im) * z.re⟩ : ℂ) := rfl
                                                  -- 2 行目: `definition_of_cc` の積
    _ = (⟨z.re ^ 2 + z.im ^ 2, 0⟩ : ℂ) := by
        congr 1 <;> ring                          -- 3 行目: ℝ の四則
    _ = (⟨‖z‖ ^ 2, 0⟩ : ℂ) := by
        rw [abs_basic_properties_sq]
                                                  -- 4 行目: `abs_basic_properties` (1)
    _ = ((‖z‖ ^ 2 : ℝ) : ℂ) := (complex_ofReal_eq_mk _).symm
                                                  -- 5 行目: `inclusion_rr_to_cc`

end Ising2D

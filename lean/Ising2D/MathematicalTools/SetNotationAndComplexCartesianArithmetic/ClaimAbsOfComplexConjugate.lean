/-
# 複素共役の絶対値（**具体版**）

正本: `structured-latex/content/005_exp_conjugation_proof.ts`
（`exp_conjugation_claim_abs_of_complex_conjugate`、ラベル **`abs_of_complex_conjugate`**）

## 人手証明との対応

| 人手 | Lean |
| --- | --- |
| `z = (x, y)`（`definition_of_cc`） | `x := z.re`・`y := z.im`（`z = ⟨z.re, z.im⟩` は構造体の等式） |
| 1 行目: `def_complex_conjugate` | `calc` の 1 段目（`complex_star_mk`） |
| 2 行目: `def_complex_absolute_value` の `|(x, y)| = √(x²+y²)` | 2 段目（具体版 `def_complex_absolute_value`） |
| 3 行目: `ℝ` で `(-y)² = y²` | 3 段目（`neg_sq`） |
| 4 行目: `def_complex_absolute_value` を右辺から左辺へ | 4 段目 |

人手の `|·|`（`def_complex_absolute_value`）は Lean の `‖·‖`、人手の複素共役は Lean の `star` である。

必要十分版は置かない: `ℂ` の成分の計算だけで、取り除ける構造が無い。
-/
import Mathlib.Analysis.Complex.Basic
import Ising2D.MathematicalTools.SetNotationAndComplexCartesianArithmetic.DefinitionComplexConjugate
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.ClaimAbsBasicProperties

namespace Ising2D

/-- **人手 `abs_of_complex_conjugate`**: `z ∈ ℂ` について `|z̄| = |z|`（人手の 4 行の鎖と 1 対 1 の `calc`）。 -/
theorem abs_of_complex_conjugate (z : ℂ) : ‖star z‖ = ‖z‖ :=
  calc ‖star z‖
      = ‖(⟨z.re, -z.im⟩ : ℂ)‖ := congrArg _ (complex_star_mk z.re z.im)     -- `def_complex_conjugate`
    _ = Real.sqrt (z.re ^ 2 + (-z.im) ^ 2) :=
          (complex_norm_mk_eq_sqrt_sq_add_sq z.re (-z.im)).2.1                              -- `def_complex_absolute_value`
    _ = Real.sqrt (z.re ^ 2 + z.im ^ 2) := by rw [neg_sq]                   -- `ℝ` で `(-y)² = y²`
    _ = ‖z‖ := ((complex_norm_mk_eq_sqrt_sq_add_sq z.re z.im).2.1).symm                      -- `def_complex_absolute_value`

end Ising2D

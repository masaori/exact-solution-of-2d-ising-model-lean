/-
# `0 < π`（具体版）

正本: `structured-latex/content/000_calculation_formulae_10_19.ts`
（`calc_formulae_claim_pi_is_positive`、ラベル **`pi_is_positive`**）

本文が証明を省いた円周率の数値 `3.141592 ≤ π` を用い、
有理数の大小比較 `0 < 3.141592` とつなぐ。

必要十分版は置かない。主張は特定の実数 `π` の符号で、抽象度を上げる対象の構造を持たない。
-/
import Ising2D.MathematicalTools.TrigonometricEstimatesFiniteSumsAndIntegrals.TheoremRealCosSinAndPiUsedWithoutProof

namespace Ising2D

/-- **人手 `pi_is_positive`**: `0 < π`。 -/
theorem pi_is_positive : 0 < Real.pi :=
  calc (0 : ℝ)
    < 3.141592 := by norm_num
    _ ≤ Real.pi := imported_real_pi_bounds.1

end Ising2D
